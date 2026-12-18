# Frontend guide

`Frontend/index.html` provides the shared semantic shell: navigation, map, stats/preview mount points, login and notification dialogs, and the assistant widget. `css/style.css` defines the dark/light tokens, controls, responsive layouts and reduced-motion styles. `js/app.js` owns the shared API helper and renders neighborhood, facility, discussion, complaint, profile, dashboard and assistant behavior.

The shared shell references SVG/ICO/Apple touch favicons and exposes a one-click EN/TR toggle. The selected locale is saved under `neighborhoodly-language`; the lightweight dictionary translates interface strings while leaving authored posts and comments intact. Primary action buttons use blue, with orange used for category labels and accents. The intro overlay was removed. The hero carousel remains.

Map controls select report or facility records and category. They call `/api/map/heatmap` and update the existing Leaflet heat layer. BoopFace 0.10.3 is loaded as the official native Web Component module; the launcher opens the existing chat panel and mirrors assistant states. If that module cannot load, a symbol fallback still opens the same panel. No frontend npm build is needed.

Serve the `Frontend` folder over HTTP (the provided script uses port 5500) because browsers restrict fetch behavior on `file://`. The API base URL is the `API` constant at the top of `js/app.js`. The `pages/*.html` files redirect into the matching hash section of this shared app. Do not return private records from public views and do not expose privileged tools by relying on client-side hiding; backend checks remain authoritative.
