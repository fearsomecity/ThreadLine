# Threadline Architecture

Threadline is a two-service application. The React client renders and validates architecture graphs in the browser; the Express API owns identity, durable project data, public share links, and the optional AI Teacher integration.

## Runtime boundaries

```text
Browser (React + React Flow)
  ├─ deterministic rules engine, undo/redo, responsive editor UI
  ├─ local cache and offline save fallback
  └─ REST client (/api in development, VITE_API_URL in production)
           │
           ▼
Express API
  ├─ auth, project, health, AI routes
  ├─ validation, rate limiting, CORS, security headers
  └─ Mongoose data access
           │
           ▼
MongoDB
  ├─ users
  └─ projects, including graph JSON and share metadata
```

## Frontend

`frontend/src/pages` owns page-level composition. `components/editor` owns the React Flow workspace, while `services/rulesEngine.js` is a pure client-side graph analysis boundary. `services/apiClient.js` is the common HTTP transport; feature services build small calls on top of it.

The editor remains intentionally optimistic. It records structural graph changes in undo history, writes a short-lived browser backup, then debounces a project save. If the API is unavailable, the project remains available locally and is promoted on a later save when an authenticated API is available.

## Backend

Routes are intentionally thin:

- `routes/auth.js` validates credentials, hashes passwords with bcrypt, issues signed JWTs, and verifies tokens.
- Google authentication uses a server-side authorization-code flow. A SameSite state cookie protects the callback from CSRF, the Google `sub` claim identifies the account, and a one-time code transfers the completed sign-in to the SPA without exposing provider credentials.
- `routes/projects.js` scopes every database query by authenticated `userId`, validates graph payloads, and creates high-entropy read-only share tokens.
- `routes/ai.js` requires an authenticated user, limits traffic, bounds the supplied graph context, and keeps the Gemini key on the server.
- `utils/validation.js` is the server-side boundary for project names, graph cardinality, node IDs, connections, and UI-safe graph fields.

The database model keeps `Project.userId` as `Mixed` for compatibility with existing persisted records. Queries handle both legacy string IDs and ObjectIds. A future migration can standardize this field only after a backup and production data audit.

## Security and reliability decisions

- Production requires `MONGO_URI` and `JWT_SECRET`; no database URI or signing secret is embedded in source.
- Development without `JWT_SECRET` receives an ephemeral process-only secret, so a restart invalidates local sessions instead of using a predictable fallback.
- The API disables `X-Powered-By`, adds baseline response security headers, uses allowlisted CORS origins, limits auth and AI traffic, and returns generic production errors.
- Project updates accept a bounded graph of at most 500 nodes and 1,500 edges. Nodes and edges must be submitted together, avoiding a partial update that silently corrupts a topology.
- Share links are private by default. Opening the share dialog does not publish a project; the owner must explicitly enable public read-only access.

## Health and deployment

`GET /api/health` is a liveness endpoint. `GET /api/ready` is a readiness endpoint and returns `503` until MongoDB is connected. Render should use `/api/ready` for its service health check.

Local Vite requests use `/api`, which is proxied to `http://localhost:5001`. A deployed static frontend must define `VITE_API_URL` with the deployed API origin and `/api` suffix. Configure `CORS_ORIGIN` on the API with the exact frontend origin, `TRUST_PROXY=true` behind Render, and never commit any real environment file.

For Google authentication, configure `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_OAUTH_REDIRECT_URI`, and `FRONTEND_URL` on the backend. Register the exact callback URL in Google Cloud; production callbacks must use HTTPS.
