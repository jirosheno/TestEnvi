# Known issues

- The individual files in `Frontend/pages/` are simple entry points into the shared single-page app, not independent page implementations.
- Scores, seeded resident identities, complaint content, facility listings and seeded discussion content are illustrative. There is no official data import or municipal integration.
- Map tiles, Leaflet, heat plugin, Lucide icons, fonts, BoopFace, and carousel photographs load from external providers and require internet access. The report heat layer uses only explicitly public geocoded records; the facility layer uses existing geocoded facility rows. A category with no located rows is reported as empty rather than filled with simulated points. New resident reports remain private.
- The assistant is rule-based and honest about gaps, but the question matching is intentionally limited and does not use a language model.
- Image uploads are size/type limited and re-encoded; no malware scanning or moderation review queue exists.
- Uploaded files are served from the local static `/uploads` path. Do not treat avatar image URLs as confidential; deployment needing private pictures should use authenticated media delivery.
- Signed sessions and CSRF checks are implemented for this local app. Rate limiting, secure HTTPS cookie mode, secret management and a production database migration system are not configured for deployment.
- The API suite and JavaScript syntax checks cover the application code. Browser inspection confirmed the frontend renders, OSM attribution and 15 neighborhoods appear, and there were no console errors. The browser was connected to an older already-running API process; restart the updated backend before verifying the individual post endpoint end to end.
- External fonts, Leaflet and map tiles require network access. A tile service may throttle use; retain attribution.
