# Development roadmap

The core academic MVP is implemented. Useful next steps, if time permits:

1. Run and record a full desktop/mobile browser walkthrough on the student's local machine.
2. Split the single FastAPI module into small model, schema, router and service files once the course requires that structure.
3. Add reputable sourced facility or geographic data with clear provenance; never relabel the fictional demo records as official.
4. Add rate limiting, HTTPS-only cookie configuration, managed secrets and a formal migration tool before any internet deployment.
5. Consider an authenticated/moderated report-content queue and safer private storage for profile uploads.
6. Expand assistant rule tests and improve matching only where the data can support honest answers.

The current tests already cover the core role boundaries, complaint privacy, community interaction, uploads, notifications, assistant privacy/rules, scoring, chart and PDF endpoints.
