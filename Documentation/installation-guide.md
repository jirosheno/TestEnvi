# Installation guide

Install Python 3.11+, open PowerShell in the repository root, then run `powershell -ExecutionPolicy Bypass -File .\start.ps1`. The script creates `.venv`, installs root `requirements.txt`, launches API and static frontend, and opens the browser. If script execution is restricted, follow the manual commands in README. API docs: `http://127.0.0.1:8000/docs`.

SQLite is generated on first API startup, seeded only when no neighborhood rows exist. Delete `Database/neighborhoodly.db` with the app stopped to reset the demo.
