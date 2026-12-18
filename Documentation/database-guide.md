# Database guide

SQLite stores the project in one local file: `Database/neighborhoodly.db`. The app creates tables from SQLAlchemy models on startup and adds the two supported columns to older databases. Tables are `users`, `neighborhoods`, `complaints`, `posts`, `comments`, `likes`, `notifications`, `facilities`, `assistant_conversations`, `assistant_messages`, and `community_rules_acceptances`. Foreign keys connect dependent records to their owner, place, post, comment or conversation. Integer `id` fields are primary keys. Six quality dimensions currently live on the neighborhood row and the weighted total is calculated in Python.

No schema migration was needed for the heatmap or language toggle. Facilities and complaints already contain geographic coordinates and category/kind fields; the public map endpoint filters existing records and excludes complaint rows not marked public. Language preference stays in browser localStorage.

Inspect with Python's built-in sqlite3 (no MySQL tools required):

```powershell
python -c "import sqlite3; c=sqlite3.connect('Database/neighborhoodly.db'); print(c.execute('select username,role from users').fetchall())"
```

Other useful SQL: `SELECT name,district FROM neighborhoods;`; `SELECT status,count(*) FROM complaints GROUP BY status;`; `SELECT category,count(*) FROM complaints GROUP BY category ORDER BY count(*) DESC;`. Back up by copying the database while the app is stopped. Reset by deleting it while stopped and restarting. Seed users are fictional demo identities with reserved `example.com` email domains.
