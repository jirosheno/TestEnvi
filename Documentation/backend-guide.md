# Backend guide

The single-file API prototype is `Backend/neighborhoodly_api/app/main.py`. It creates SQLAlchemy tables, seeds an empty database, validates request bodies with Pydantic models, and exposes routes under `/api`. `run.py` starts Uvicorn. Add new protected routes by resolving the current session user and enforcing role/ownership before returning or changing private data. Keep responses as dictionaries with deliberate public fields; never serialize a User model or its password hash.
