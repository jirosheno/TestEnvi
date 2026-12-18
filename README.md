# Neighborhoodly

Neighborhoodly is a university project for exploring Ankara neighborhood information. It uses FastAPI, SQLAlchemy and SQLite with a responsive HTML/CSS/vanilla JavaScript frontend.

**Data note:** Ankara place names and approximate center coordinates provide geographic context. Seeded accounts, scores, complaints, facility listings, and discussions are illustrative project records, not official measurements or real resident submissions.

## Run on Windows

1. Install Python 3.11 or newer.
2. From this folder run `powershell -ExecutionPolicy Bypass -File .\start.ps1`. This creates `.venv`, installs dependencies, starts the API and frontend, and opens the site.
3. Visit `http://127.0.0.1:5500`. API docs are at `http://127.0.0.1:8000/docs`.

To run the automated API tests, install `Backend\neighborhoodly_api\requirements-dev.txt` and run `python -m pytest Backend\neighborhoodly_api\tests -q`.

Manual setup:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
cd Backend\neighborhoodly_api
python run.py
```

In a second terminal, from the repository root: `python -m http.server 5500 --directory Frontend`.

The SQLite file is created and seeded automatically at `Database/neighborhoodly.db`. Seed initialization is idempotent and adds missing neighborhood records to existing databases without resetting accounts or reports. To reset local data, stop the server, remove that database file, and restart the API.

## Local demonstration accounts

The seed account passwords are intentionally shared demo credentials; do not reuse them outside a local class demonstration.

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `NeighborhoodlyDemo1!` |
| Supervisor | `supervisor` | `NeighborhoodlyDemo1!` |
| Resident | `resident` | `NeighborhoodlyDemo1!` |

Four additional demonstration residents (`resident2` through `resident5`) use the same local-only demo password.

New registrations receive the Resident role only. Use the Sign in button to log into a seeded account. A session cookie is used for local development.

## Implemented features

- Fifteen Ankara neighborhood records, six-dimension weighted illustrative scores, facilities, live database counts, searchable/filterable neighborhood cards and detail panels.
- Leaflet map with location markers and a data-driven red heat layer filtered by public reports or geocoded facilities, with OpenStreetMap attribution.
- Registration/login/logout, signed cookie sessions, password hashing, CSRF checks, role controls, profile privacy and image upload validation.
- Private complaint submission/status view, supervisor/admin status workflow, admin user activation and community moderation.
- Public compact community cards with individual post detail routes, neighborhood/topic/search filters, authenticated posts, image attachments, comments/replies, likes and notifications.
- Rule-based assistant answers from SQLite, private saved conversations for signed-in users, and temporary visitor chats.
- Matplotlib SVG quality comparison chart with light/dark styling and CSS animation; generated community-rules PDF.
- Responsive shared frontend in English and Turkish, with a persistent one-click language toggle, credited Ankara photo carousel, Lucide icons, persistent theme, notifications, and the original assistant chat.

## Current limitations

The required `Frontend/pages/*.html` entry points route into the shared application sections. Seeded scores, account identities, reports, facilities and posts are illustrative records, not official measurements or real resident submissions. Geographic names are checked against municipal sources; map centers are approximate. The heat layer uses actual geocoded records in the current database; a facility heat layer therefore visualizes illustrative seeded facility locations. Resident complaint locations remain private unless explicitly marked public. The assistant is deterministic Python rules, not an LLM; its rule logic remains unchanged and its displayed answers support English and Turkish. The original first-visit intro and assistant appearance are retained; map libraries, fonts, photos and tiles need an internet connection. See [data sources and interpretation](Documentation/data-sources.md).

The language preference is stored as `neighborhoodly-language` in localStorage (`en` or `tr`). The API stays at the `api-base` URL in `Frontend/index.html` and can be changed for another local backend address. No additional npm dependency is required.

See [AGENTS.md](AGENTS.md) and the guides in [Documentation](Documentation/) before extending it.
