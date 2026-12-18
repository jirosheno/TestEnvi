# Troubleshooting

- **Browser says it cannot reach API:** run the backend from `Backend/neighborhoodly_api` and check `http://127.0.0.1:8000/api/health`.
- **Dependency install cannot resolve host:** check network/DNS and retry `pip install -r requirements.txt`.
- **CORS error:** serve the frontend on localhost port 5500 (the configured development origin).
- **SQLite locked:** stop duplicate API processes before resetting the database.
- **Map is blank:** Leaflet and tile layers need internet access; check browser network and retain map attribution.
- **Chart says Matplotlib unavailable:** install the declared requirements, then reload the SVG URL.
- **Forgot demo database state:** stop the API, remove `Database/neighborhoodly.db`, restart, and the seed will be recreated.
