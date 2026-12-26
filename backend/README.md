# merak content backend

This FastAPI service stores products, offers, **sample** reviews and FAQs in PostgreSQL. Anyone can read published content at `GET /api/content`. Editing and image uploads require the private `X-Admin-Key` header. The storefront has no database credentials or admin key. Shopping and checkout remain a portfolio demonstration; this service does not accept orders or payments.

## Start on this computer

PostgreSQL 18 is installed here. The project has its own database on `127.0.0.1:5434`, separate from the existing PostgreSQL service. Its data lives in `%LOCALAPPDATA%\merak-postgres\data`. Credentials and the admin key are in `backend/.env`, which Git ignores. **Never share or commit that file.**

From the repository root in PowerShell:

```powershell
python -m backend.local_db start
backend\.venv\Scripts\python.exe -m uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

Open `http://127.0.0.1:8000/health` to check it. Then copy `.env.example` to `.env.local` in the repository root and run `npm run dev` in another terminal. The frontend uses the API when it is available and its local sample content if it is not.

For a new computer, install Python 3.11+ and PostgreSQL. Create a virtual environment, install `backend/requirements.txt`, configure a UTF-8 PostgreSQL database, and copy `backend/.env.example` to `backend/.env` with a real connection URL, a long random admin key and the frontend origin. On Windows with PostgreSQL 18 at the standard location, `python -m backend.local_db init` creates a separate local cluster, database and secret file once. Run `python -m backend.seed` once to add the sample catalogue; it skips tables that already have entries.

## Edit content without writing code

1. Start the backend and open `http://127.0.0.1:8000/manage`.
2. Find `ADMIN_API_KEY` in your private `backend/.env` file. Paste its value into **Private admin key** and select **Open content**. Keep it private. The manager keeps it only in the current tab's memory and clears it on reload.
3. Choose **Products**, **Offers**, **Reviews** or **FAQs**. Select **Edit** on an entry or **Add new**. Fill in the fields and save. The order number controls placement; lower numbers appear first. A hidden entry remains editable but does not appear on the public website.
4. For a product photo, select a JPEG, PNG or WebP under 5 MB in the product form. The uploaded URL fills the image field; select **Save changes** or **Add entry** afterward. Existing Unsplash photo IDs also work. For production, use persistent object storage; this local upload folder is not suitable for a disposable cloud instance.
5. Reload the storefront after editing. The API request is made when the page opens. **Delete** removes an entry permanently; use **Visible on website** to hide it temporarily.

For developers, `http://127.0.0.1:8000/docs` exposes the same admin operations. They require the `X-Admin-Key` header. The public `/api/content` endpoint requires no key.

For a new product, use this shape in the request body:

```json
{
  "slug": "rose-berry-cake",
  "name": "Rose berry cake",
  "category": "Celebration cakes",
  "price": 2200,
  "image": "photo-1464305795204-6f5bbfc7fb81",
  "note": "Rose · berries",
  "description": "A fictional sample description.",
  "tag": "Seasonal",
  "allergens": "Wheat, dairy, eggs",
  "sizes": ["500 g", "1 kg"],
  "featured": false,
  "published": true,
  "sort_order": 100
}
```

Offers use `text` and `action`; reviews use `name` and `text`; FAQs use `question` and `answer`. Each also accepts `published` and `sort_order`. Reviews must remain clearly identified as sample copy for this fictional store.

## Publishing

The Vercel site is a static frontend. The database on this computer is only reachable locally, so publishing database edits requires a hosted PostgreSQL database and an HTTPS host for FastAPI. Set `DATABASE_URL`, `ADMIN_API_KEY` and `FRONTEND_ORIGIN` on that host, run the seed command if you want sample content, and start `uvicorn backend.app:app`. Use persistent image storage before relying on uploads. Set `VITE_CONTENT_API_URL` to the API origin in Vercel, then rebuild the frontend. The API's public content endpoint needs no token; never put the admin key or database URL in a `VITE_` variable.

## Checks

Run `backend\.venv\Scripts\python.exe -m pytest backend/test_api.py -q` from the repository root to test public reads, admin authentication, create/edit/delete, published filtering and upload rejection against the local PostgreSQL database. The test creates and removes one temporary product.
