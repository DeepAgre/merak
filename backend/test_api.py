from io import BytesIO
from pathlib import Path
from uuid import uuid4

from fastapi.testclient import TestClient

from .app import app
from .config import settings


def test_public_content_and_admin_lifecycle():
    client = TestClient(app)
    key = {"X-Admin-Key": settings.admin_api_key}
    assert client.get("/health").json() == {"status": "ok"}
    assert client.get("/admin/products").status_code == 401
    assert client.post("/admin/products", json={}).status_code == 401
    assert client.get("/api/content").status_code == 200
    slug = f"api-test-{uuid4().hex}"
    payload = {
        "slug": slug, "name": "Test cake", "category": "Celebration cakes",
        "price": 1200, "image": "photo-test", "note": "A test item",
        "description": "Temporary API test product", "allergens": "Wheat",
        "sizes": ["500 g"], "published": False,
    }
    created = client.post("/admin/products", headers=key, json=payload)
    assert created.status_code == 201, created.text
    item_id = created.json()["id"]
    try:
        assert slug not in [p["slug"] for p in client.get("/api/content").json()["products"]]
        assert slug in [p["slug"] for p in client.get("/admin/products", headers=key).json()]
        assert client.post("/admin/products", headers=key, json=payload).status_code == 409
        payload["published"] = True
        payload["price"] = 1300
        changed = client.put(f"/admin/products/{item_id}", headers=key, json=payload)
        assert changed.status_code == 200, changed.text
        assert any(p["slug"] == slug and p["price"] == 1300 for p in client.get("/api/content").json()["products"])
    finally:
        assert client.delete(f"/admin/products/{item_id}", headers=key).status_code == 204
    assert slug not in [p["slug"] for p in client.get("/api/content").json()["products"]]


def test_upload_rejects_non_image():
    client = TestClient(app)
    key = {"X-Admin-Key": settings.admin_api_key}
    assert client.post("/admin/media/upload", files={"file": ("x.txt", BytesIO(b"hello"), "text/plain")}).status_code == 401
    assert client.post("/admin/media/upload", headers=key, files={"file": ("x.txt", BytesIO(b"hello"), "text/plain")}).status_code == 415
    assert client.post("/admin/media/upload", headers=key, files={"file": ("x.png", BytesIO(b"hello"), "image/png")}).status_code == 415
    image = b"\x89PNG\r\n\x1a\n" + b"test-image-bytes"
    uploaded = client.post("/admin/media/upload", headers=key, files={"file": ("x.png", BytesIO(image), "image/png")})
    assert uploaded.status_code == 200, uploaded.text
    url = uploaded.json()["url"]
    filename = url.rsplit("/", 1)[-1]
    try:
        assert client.get(f"/media/{filename}").content == image
    finally:
        (Path(settings.upload_dir) / filename).unlink(missing_ok=True)
