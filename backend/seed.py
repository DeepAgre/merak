import json
from pathlib import Path
from sqlalchemy import select
from .database import Base, SessionLocal, engine
from .models import Faq, Offer, Product, Review


def seed():
    data = json.loads((Path(__file__).parent / "seed.json").read_text(encoding="utf-8"))
    Base.metadata.create_all(engine)
    with SessionLocal.begin() as db:
        for name, model in (("products", Product), ("offers", Offer), ("reviews", Review), ("faqs", Faq)):
            if db.scalar(select(model.id).limit(1)) is not None:
                continue
            for item in data[name]:
                values = {key: value for key, value in item.items() if key in model.__table__.columns.keys() and key != "id"}
                db.add(model(**values))


if __name__ == "__main__":
    seed()
    print("Sample content is ready. Existing content was not overwritten.")
