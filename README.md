# Threadline 🧵

> **A Developer-First Distributed System Visualizer & Architecture Validation Platform**  
> Build, validate, simulate, and share distributed system topologies using structured schemas, deterministic reliability rules, and interactive canvas simulation.

---

## ⚡ Overview

**Threadline** turns static architecture diagrams into executable, explainable engineering artifacts. Similar in spirit to a specialized Figma for cloud infrastructure, users place system components (Gateways, Microservices, Databases, Caches, Message Brokers, Storage, CDNs) onto an infinite canvas and connect them to represent traffic flows. 

Unlike generic diagram tools, Threadline understands distributed system semantics:
- **Versioned Architecture Schemas**: Diagrams are serialized to typed JSON (`schemaVersion: 1`) allowing version migrations, imports, and exports.
- **Deterministic Rules Engine**: Real-time static analysis detecting Single Points of Failure (SPOFs), missing caching tiers on high-read paths, unshielded public endpoints, and cascading synchronous latency bottlenecks.
- **Request Flow Simulation**: Graph pathing visualizer demonstrating request life cycles and packet transit through services.
- **Read-Only Sharing**: Secure read-only tokens for team reviews and portfolio showcases.

---

## 🏗️ Architecture & Stack

Threadline is built with a modern **MERN** architecture:

- **Frontend**:
  - React 18 & Vite
  - React Flow (`@xyflow/react`) for graph canvas rendering
  - Tailwind CSS + Lucide Icons (custom dark developer-tool design system)
  - Zustand for reactive canvas state & history management (Undo/Redo)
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
