# Testing guide and verification status

## Automated checks

From the repository root, install test dependencies if needed and run:

```powershell
python -m compileall -q Backend\neighborhoodly_api
node --check Frontend\js\app.js
python -m pytest Backend\neighborhoodly_api\tests -q
```

The API tests isolate SQLite and uploads under a temporary directory. They cover health/public data, score weighting, SVG/PDF output, registration agreement and role locking, CSRF, password hashing, complaint privacy and priorities, login/logout, community posts/comments/replies/likes and district filtering, assistant rules and conversation ownership, notifications and private read access, uploads, and admin/supervisor boundaries.

## Local manual checks

Run `start.ps1`, then confirm the landing page shows seeded areas, stats, a map and public discussions. Try a theme switch and narrow browser width. Sign in as a Resident to submit a map-located report, post/comment/reply/like, update the profile, open notifications, and save an assistant conversation. Sign in as Supervisor and Admin to verify their separate dashboard controls. Swagger at `/docs` and the rules PDF at `/api/rules.pdf` are also useful checks.

## Verification recorded in this workspace

Automated Python compilation, JavaScript syntax, and API/security suite have passed in the workspace (10 tests). The suite creates actual Matplotlib SVG output and retrieves the generated PDF endpoint. Backend and static frontend startup were also checked over HTTP, including the API health route, seeded stats and discussion comments. An in-app browser was attempted but could not reach the local loopback ports, so viewport-level and click-through behavior has not been verified in that browser. External Leaflet, fonts and map tiles require network access. Run the local manual checks on the student's own Windows browser before a live presentation.
