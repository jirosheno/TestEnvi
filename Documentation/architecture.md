# Architecture

The browser loads static files from port 5500 and sends credentialed REST requests to FastAPI on port 8000. FastAPI uses a signed session cookie, validates JSON with Pydantic, checks roles/ownership in request handlers, and reads/writes SQLite through SQLAlchemy. Matplotlib generates an SVG chart from database scores at request time. Leaflet loads map tiles from an external tile provider and includes attribution.

The MVP keeps models, routes and small services together in `app/main.py` to make the prototype easy to run. As the project grows, move models, routers and scoring/assistant logic into the folders in the target structure.
