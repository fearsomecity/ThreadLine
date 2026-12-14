# Threadline 🧵

> **A Developer-First Distributed System Visualizer & Architecture Validation Platform**  
> Build, validate, and share distributed system topologies using structured schemas and deterministic reliability rules.

---

## ⚡ Overview

**Threadline** turns static architecture diagrams into executable, explainable engineering artifacts. Similar in spirit to a specialized Figma for cloud infrastructure, users place system components (Gateways, Microservices, Databases, Caches, Message Brokers, Storage, CDNs) onto an infinite canvas and connect them to represent traffic flows. 

Unlike generic diagram tools, Threadline understands distributed system semantics:
- **Versioned Architecture Schemas**: Diagrams are serialized to typed JSON (`schemaVersion: 1`) allowing version migrations, imports, and exports.
- **Deterministic Rules Engine**: Real-time static analysis detecting Single Points of Failure (SPOFs), missing caching tiers on high-read paths, unshielded public endpoints, and cascading synchronous latency bottlenecks.
- **Read-Only Sharing**: Secure read-only tokens for team reviews and portfolio showcases.

---

## 🏗️ Architecture & Stack

Threadline is built with a modern **MERN** architecture:

- **Frontend**:
  - React 18 & Vite
  - React Flow (`@xyflow/react`) for graph canvas rendering
  - Tailwind CSS + Lucide Icons (custom dark developer-tool design system)
  - React state hooks for canvas state, autosave, and history management
- **Backend**:
  - Node.js & **Express**
  - MongoDB & Mongoose for persistence
  - JWT Authentication & Bcrypt password hashing
  - Modular Deterministic Rules Engine with zero external dependencies
- **Code Hygiene**:
  - Clean separation: `backend/` and `frontend/`
  - Zero hard-coded secrets (`dotenv`)
  - Backward compatibility via `schemaVersion` validation

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+` or `v22+`
- npm `v9+` or `v11+`
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or MongoDB Atlas URI)

### Quick Start

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/threadline.git
   cd threadline
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   npm --prefix backend install
   npm --prefix frontend install
   ```

3. **Configure Environment Variables**:
   - Backend: Copy `backend/.env.example` to `backend/.env`
   - Frontend: Copy `frontend/.env.example` to `frontend/.env`

4. **Run Both Frontend and Backend Concurrently**:
   ```bash
   npm run dev
   ```
   - **Frontend**: http://localhost:5173
   - **Backend API**: http://localhost:5000 (Health: http://localhost:5000/api/health)

---

## 🧪 Testing & Verification

```bash
# Run backend tests (Health check, Rules Engine, API suites)
npm run test:backend

# Test frontend build
npm run build:frontend
```

---

## 📂 Project Structure

```text
Threadline/
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection and environment validation
│   │   ├── controllers/     # Route logic
│   │   ├── middleware/      # Error handlers, auth guards
│   │   ├── models/          # Mongoose models (User, Project)
│   │   ├── routes/          # Express route definitions
│   │   ├── rules/           # Deterministic architecture rules engine
│   │   ├── app.js           # Express app setup
│   │   └── server.js        # Server listener
│   ├── tests/               # Unit and integration test suites
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/             # API client services
│   │   ├── components/      # UI components (Canvas, Palette, Inspector, Analysis)
│   │   ├── App.jsx          # Root view & router
│   │   ├── index.css        # Tailwind & canvas styling
│   │   └── main.jsx         # React DOM entrypoint
│   ├── vite.config.js       # Vite config with API proxy
│   ├── tailwind.config.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── .prettierrc
└── package.json             # Monorepo workspaces configuration
```

---

## 📄 License
MIT
## Production configuration

Copy the checked-in examples before running locally:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Set a real `MONGO_URI` and a long random `JWT_SECRET` on the API. `GEMINI_API_KEY` is optional and only enables the authenticated AI Teacher. Local development uses Vite's `/api` proxy; a deployed frontend must set `VITE_API_URL` to the API origin plus `/api`, and the API's `CORS_ORIGIN` must match the frontend origin exactly.

### Google authentication

To enable Google sign-in and sign-up, create a **Web application** OAuth client in Google Cloud. Add its client ID, client secret, the exact `GOOGLE_OAUTH_REDIRECT_URI`, and `FRONTEND_URL` to the backend environment. For local development, register exactly `http://localhost:5001/api/auth/google/callback`; Google requires the exact scheme, host, port, and path. The server handles the authorization-code callback and the browser receives only a single-use, five-minute handoff code in the URL fragment.

The production API exposes `/api/health` for liveness and `/api/ready` for database readiness. See [ARCHITECTURE.md](ARCHITECTURE.md) for runtime boundaries, security decisions, and deployment behavior.

## Security and sharing behavior

- Projects are always queried under their authenticated owner.
- Architecture payloads are validated and bounded before persistence.
- Auth and AI endpoints are rate limited; AI access requires a signed-in user and keeps provider credentials on the server.
- Share links are private by default. Opening the Share dialog never publishes a project; the owner must explicitly enable read-only access.
