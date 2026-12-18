# Authentication and roles

Passwords are hashed with bcrypt via passlib. The API issues a signed session cookie after login; `SameSite=Lax` and credentialed local CORS are configured. State-changing requests require a session-bound CSRF token from `/api/auth/csrf`, sent in `X-CSRF-Token`. Registration requires the rules agreement, records its version and timestamp, and always creates a resident. Client input cannot choose a role. Complaint reads and notification/conversation access are owner-scoped; admin and supervisor role checks are done on the server. Admin-only user and moderation endpoints reject supervisors and residents.

The demo secret is generated per process unless `SESSION_SECRET` is set. Set a long random value through the environment for a stable local session; never commit it. Production use would also need HTTPS-only cookies, managed secrets, rate limits and deployment hardening.
