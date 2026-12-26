from contextlib import asynccontextmanager
from hmac import compare_digest
from pathlib import Path
from uuid import uuid4

from fastapi import Body, Depends, FastAPI, File, Header, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import ValidationError
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .config import settings
from .database import Base, engine, get_db
from .models import Faq, Offer, Product, Review
from .schemas import FaqInput, OfferInput, ProductInput, ReviewInput

resources = {"products": (Product, ProductInput), "offers": (Offer, OfferInput), "reviews": (Review, ReviewInput), "faqs": (Faq, FaqInput)}
settings.upload_dir.mkdir(parents=True, exist_ok=True)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    Base.metadata.create_all(engine)
    yield


app = FastAPI(title="merak content API", version="1.0.0", lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=[origin.strip() for origin in settings.frontend_origin.split(",")], allow_methods=["GET"], allow_headers=["*"], allow_credentials=False)
app.mount("/media", StaticFiles(directory=settings.upload_dir), name="media")


@app.get("/manage", include_in_schema=False)
def manage():
    return FileResponse(Path(__file__).parent / "manage.html", headers={"Cache-Control": "no-store"})


def require_admin(x_admin_key: str | None = Header(default=None)):
    if not x_admin_key or not compare_digest(x_admin_key, settings.admin_api_key):
        raise HTTPException(status_code=401, detail="Admin key required")


def resource(name: str):
    if name not in resources:
        raise HTTPException(status_code=404, detail="Unknown content type")
    return resources[name]


def fields(row):
    return {column.name: getattr(row, column.name) for column in row.__table__.columns}


@app.get("/health")
def health(db: Session = Depends(get_db)):
    db.execute(select(Product.id).limit(1))
    return {"status": "ok"}


@app.get("/api/content")
def public_content(db: Session = Depends(get_db)):
    result = {}
    for name, (model, _) in resources.items():
        rows = db.scalars(select(model).where(model.published.is_(True)).order_by(model.sort_order, model.id)).all()
        result[name] = [fields(row) for row in rows]
    return result


@app.get("/admin/{name}", dependencies=[Depends(require_admin)])
def list_content(name: str, db: Session = Depends(get_db)):
    model, _ = resource(name)
    return [fields(row) for row in db.scalars(select(model).order_by(model.sort_order, model.id)).all()]


@app.post("/admin/{name}", status_code=201, dependencies=[Depends(require_admin)])
def create_content(name: str, payload: dict = Body(...), db: Session = Depends(get_db)):
    model, schema = resource(name)
    try:
        values = schema.model_validate(payload).model_dump()
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=exc.errors()) from exc
    row = model(**values)
    db.add(row)
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="This URL name already exists") from exc
    db.refresh(row)
    return fields(row)


@app.put("/admin/{name}/{item_id}", dependencies=[Depends(require_admin)])
def update_content(name: str, item_id: str, payload: dict = Body(...), db: Session = Depends(get_db)):
    model, schema = resource(name)
    row = db.get(model, item_id)
    if row is None:
        raise HTTPException(status_code=404, detail="Entry not found")
    try:
        values = schema.model_validate(payload).model_dump()
    except ValidationError as exc:
        raise HTTPException(status_code=422, detail=exc.errors()) from exc
    for key, value in values.items():
        setattr(row, key, value)
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="This URL name already exists") from exc
    db.refresh(row)
    return fields(row)


@app.delete("/admin/{name}/{item_id}", status_code=204, dependencies=[Depends(require_admin)])
def delete_content(name: str, item_id: str, db: Session = Depends(get_db)):
    model, _ = resource(name)
    row = db.get(model, item_id)
    if row is None:
        raise HTTPException(status_code=404, detail="Entry not found")
    db.delete(row)
    db.commit()


@app.post("/admin/media/upload", dependencies=[Depends(require_admin)])
async def upload_image(request: Request, file: UploadFile = File(...)):
    extensions = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}
    if file.content_type not in extensions:
        raise HTTPException(status_code=415, detail="Use JPEG, PNG, or WebP")
    content = await file.read(5_000_001)
    if len(content) > 5_000_000:
        raise HTTPException(status_code=413, detail="Image must be 5 MB or smaller")
    signatures = {
        "image/jpeg": content.startswith(b"\xff\xd8\xff"),
        "image/png": content.startswith(b"\x89PNG\r\n\x1a\n"),
        "image/webp": content.startswith(b"RIFF") and content[8:12] == b"WEBP",
    }
    if not signatures[file.content_type]:
        raise HTTPException(status_code=415, detail="File content does not match its image type")
    name = f"{uuid4().hex}{extensions[file.content_type]}"
    path = Path(settings.upload_dir) / name
    path.write_bytes(content)
    return {"url": str(request.base_url).rstrip("/") + f"/media/{name}"}
