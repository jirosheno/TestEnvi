# File-by-file learning path

Follow this order to understand the working MVP. Paths are relative to the repository root.

## 1. Setup and app entry points

| Path | Purpose and dependencies | Build/test order and expected result |
|---|---|---|
| `requirements.txt` | Installs the backend requirements file. | Create the Python environment first; `pip install -r requirements.txt` installs FastAPI, SQLAlchemy, Matplotlib, Pillow and related packages. |
| `Backend/neighborhoodly_api/requirements.txt` | Runtime package list for the API. | Install before importing `app.main`; pip should finish without errors. |
| `Backend/neighborhoodly_api/requirements-dev.txt` | Adds pytest and HTTPX for tests. | Install after runtime packages, then run the test command below. |
| `Backend/neighborhoodly_api/run.py` | Starts Uvicorn on `127.0.0.1:8000` with reload disabled for reliable Windows startup. | Create after the package and requirements; run from `Backend/neighborhoodly_api`. The API should expose `/api/health` and `/docs`. |
| `start.ps1` | Creates `.venv`, installs requirements, launches the API and static frontend, waits for API health, then opens the browser. | Run from the repository root using the README command. |

## 2. Backend and data

| Path | Purpose and dependencies | Build/test order and expected result |
|---|---|---|
| `Backend/neighborhoodly_api/app/__init__.py` | Marks the API app folder as an importable Python package. | Needed before importing `app.main`. |
| `Backend/neighborhoodly_api/app/main.py` | Defines SQLAlchemy models, SQLite setup and seed data, Pydantic request validation, session and CSRF checks, role-protected routes, assistant rules, SVG chart, and upload handling. | Read after `run.py` and requirements. Importing it creates/migrates the database and idempotently seeds demo data. `/api/health` should report success. |
| `Backend/neighborhoodly_api/tests/test_api.py` | Isolated API/security tests using a temporary SQLite file and upload directory. | Run with `python -m pytest Backend\\neighborhoodly_api\\tests -q`; tests should pass without altering the demo database. |
| `Backend/neighborhoodly_api/.env.example` | Documents the optional `SESSION_SECRET` environment variable. The app reads the environment directly; it does not automatically load this file. | Copy a generated random secret into the current shell environment when a stable local cookie secret is needed. Never commit a real secret. |
| `Database/neighborhoodly.db` | Generated local SQLite database, not source code. | Created and seeded automatically when the API starts. Inspect or back up only with the app stopped. |
| `Database/database-design.md` | Short table and relationship overview. | Read alongside `Documentation/database-guide.md`. |
| `Database/generate-rules-pdf.py` | Builds the community rules PDF using only Python's standard library. | Run `python Database/generate-rules-pdf.py`; the output should begin with `%PDF-1.4`. |
| `Rules/community-rules.pdf` | Rules shown to users and linked during registration. | Open from the site footer or `/api/rules.pdf`. |

## 3. Frontend

| Path | Purpose and dependencies | Build/test order and expected result |
|---|---|---|
| `Frontend/index.html` | Semantic shared app shell: navigation, dialogs, assistant widget, map dependencies, and mount points. | Serve the `Frontend` folder on port 5500 after starting the API. The page should request public data from port 8000. |
| `Frontend/css/style.css` | CSS variables, dark/light themes, responsive layouts, rounded controls, map/chat/cards, reduced-motion behavior and animations. | Loaded by `index.html`; check with a desktop and narrow viewport. |
| `Frontend/js/app.js` | Shared REST client and interface logic for browse/search, maps, reports, community, notifications, profile, dashboard, assistant, and theme. | Depends on the DOM IDs in `index.html` and API at port 8000. `node --check Frontend\\js\\app.js` verifies JavaScript syntax. |
| `Frontend/pages/*.html` | Direct-entry redirects into relevant sections of the shared app. | Open a file directly; it should redirect to `index.html` with the appropriate hash. These are not separate app bundles. |

## 4. Documentation and maintenance

| Path | Purpose | Read/use |
|---|---|---|
| `README.md` | Project overview, startup instructions, demo accounts, implemented features and limits. | Start here. |
| `AGENTS.md` | Architecture, paths, commands, data cautions, status and conventions for future contributors. | Read before making changes. |
| `Documentation/` | Installation, architecture, endpoint, database, security, assistant, design, community, testing, troubleshooting, limitations and roadmap guides. | Use the guide related to the feature being changed; keep it in sync with code. |

## How the files work together

The browser serves `Frontend/index.html` and its CSS/JS from port 5500. JavaScript sends credentialed REST requests to FastAPI on port 8000. Request handlers validate input, enforce session/CSRF/role/ownership rules and use SQLAlchemy to read or update SQLite. Demo seed data is inserted only when the neighborhood table is empty. Matplotlib produces the SVG quality chart on request; the PDF is a static generated asset. Leaflet and tile providers load over the internet and retain attribution.
