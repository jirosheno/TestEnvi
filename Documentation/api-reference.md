# API reference

FastAPI provides interactive OpenAPI documentation at `http://127.0.0.1:8000/docs`. JSON errors use FastAPI's `detail` field. Mutating requests require a CSRF token fetched from `/api/auth/csrf` and passed in `X-CSRF-Token`.

| Method | Route | Access and purpose |
|---|---|---|
| GET | `/api/health` | Public API/database health check. |
| GET | `/api/auth/csrf` | Creates/returns the browser session's CSRF token. |
| POST | `/api/auth/register` | Public registration; requires rules agreement; always creates a Resident. |
| POST | `/api/auth/login`, `/api/auth/logout` | Login and session logout; CSRF protected. |
| GET | `/api/auth/me` | Signed-in user's own basic profile. |
| PATCH | `/api/profile` | Signed-in user's name, biography and visibility. |
| POST | `/api/uploads?kind=avatar|post` | Signed-in validated image upload, max 2 MB, re-encoded to JPEG. |
| GET | `/api/profile/activity` | Signed-in user's posts, comments and complaints. |
| GET | `/api/users/{username}` | Public profile only when its owner enabled visibility. |
| GET | `/api/stats`, `/api/neighborhoods`, `/api/neighborhoods/{id}` | Current platform record counts, searchable area list and neighborhood detail. Neighborhood query accepts `q`, `district`, and `min_score`. |
| GET | `/api/map/reports` | Public coordinates/category/status only for records explicitly marked public. No private report text or identity. |
| GET | `/api/facilities` | Public illustrative facilities; optional `kind` filter. |
| GET/POST | `/api/complaints` | Signed-in resident gets own reports and may submit; reviewers see operational report records. |
| GET/POST | `/api/community/posts` | Public read/search/filter; residents can post. Filters: `q`, `neighborhood_id`, `district`, `category`. |
| GET | `/api/community/posts/{id}` | Public individual post details with comments and likes. |
| POST | `/api/community/posts/{id}/comments`, `/like` | Signed-in comment/reply and like toggle. |
| DELETE | `/api/admin/posts/{id}`, `/api/admin/comments/{id}` | Admin moderation. |
| GET | `/api/notifications` | Signed-in user's notifications only. |
| POST | `/api/notifications/{id}/read`, `/api/notifications/read` | Mark one owned notice or all owned notices as read. |
| POST | `/api/assistant` | Public deterministic, database-backed rule assistant; authenticated messages are saved privately. |
| GET/POST | `/api/assistant/conversations` | Signed-in conversation list and create-new action. |
| GET/DELETE | `/api/assistant/conversations/{id}` | Signed-in owner-only conversation details/deletion. |
| GET | `/api/insights/quality.svg` | Public Matplotlib SVG; `theme=dark|light`. |
| GET | `/api/rules.pdf` | Public community rules PDF. |
| GET | `/api/admin/summary` | Admin or Supervisor operational report summary. |
| PATCH | `/api/admin/complaints/{id}` | Admin or Supervisor status/priority update. Status changes notify the report owner. |
| GET | `/api/admin/users` | Admin only; lists accounts for administration. |
| PATCH | `/api/admin/users/{id}/block`, `/unblock` | Admin only; activate/deactivate an account. |

All state-changing routes use server-side authorization and CSRF validation. Complaint reads, user profile updates, notifications, uploads and assistant conversations are scoped to the authenticated owner where applicable. Admin and Supervisor capabilities are checked on the server; public registration cannot assign privileged roles.
