# Neighborhoodly contributor notes

## Overview and status
Ankara neighborhood information academic MVP. Geographic context is real-world place naming; all scores, residents, posts and reports are seeded fictional demonstration data. Do not call them verified public statistics.

## Stack and architecture
- Python 3.11+, FastAPI, Pydantic 2, SQLAlchemy 2, SQLite, passlib/bcrypt, Matplotlib SVG.
- Static HTML/CSS/vanilla JS in `Frontend`; REST calls use `Frontend/index.html`'s `api-base` meta setting (default `http://127.0.0.1:8000/api`).
- Backend is one FastAPI application in `Backend/neighborhoodly_api/app/main.py`. Database tables are declared there and initialized with `Base.metadata.create_all`; the idempotent seed fills missing neighborhood records without clearing existing data.
- Session middleware stores the user ID in a signed cookie. Keep protected operations checked on the backend. Public registration always sets role `resident`.

## Important paths
- `Frontend/index.html`, `css/style.css`, `js/app.js`: shared application shell and client behavior; `Frontend/pages/` has section entry points.
- `Backend/neighborhoodly_api/app/main.py`: models, schemas, idempotent seed/migration, API, chart generation, upload validation, and authorization.
- `Backend/neighborhoodly_api/tests/test_api.py`: isolated API/security tests. Set a separate temp SQLite and uploads path in tests.
- `Database/neighborhoodly.db`: generated local database; do not commit local changes.
- `Documentation/`: learner guides, endpoints, limitations, roadmap.
- `Rules/community-rules.pdf`: generated community policy PDF. Rebuild with `python Database/generate-rules-pdf.py`.

## Commands
From repository root: `python -m venv .venv`; `pip install -r requirements.txt`; `cd Backend/neighborhoodly_api`; `python run.py`. Serve `Frontend` separately on port 5500. Swagger: `/docs`. `start.ps1` automates both local servers. For tests install `Backend/neighborhoodly_api/requirements-dev.txt`, then run `python -m pytest Backend/neighborhoodly_api/tests -q`.

## Conventions
- Keep the project dependency-light and readable; no frontend frameworks.
- Label seeded values and assistant responses as illustrative records, never verified public statistics.
- Never return password hashes. Validate state changes and ownership in API functions.
- Do not add real complaint coordinates or resident identities without a documented, appropriate source.

## Verified status and remaining work
Implemented: public browse, map/heat layer, neighborhood index, facilities, accounts, profiles, uploads, private complaints, community posts/replies/likes, individual post details, notifications, saved assistant conversations, role-specific admin tools, charts and PDF. The page entry files share one client app rather than independent page bundles. Seeded scores, reports and facilities are illustrative; there is no official data feed. The API suite and JavaScript syntax checks pass. Browser inspection confirmed the frontend, map and 15 neighborhoods render without console errors, but the already-running local API process predates the post-detail endpoint and must be restarted for end-to-end route verification. See `Documentation/testing-guide.md` and `Documentation/known-issues.md` before claiming additional functionality.
