# 🧵 Threadline — Complete Project Technical Documentation & Architecture Specification

> **A Developer-First Distributed System Visualizer & Architecture Reliability Validation Platform**  
> *Transforming static architecture diagrams into executable, explainable, and deterministic engineering artifacts.*

---

## 📌 1. Executive Summary

In modern cloud engineering, architecture diagrams created in tools like draw.io, Miro, or generic whiteboard tools are **passive and dumb**. They are visual images that cannot validate whether a system will actually survive production traffic, failover gracefully, or bottleneck on cascading latency.

**Threadline** bridges the gap between whiteboard diagramming and cloud architecture validation. It is an interactive, browser-based visual modeling platform engineered specifically for distributed systems. Beyond canvas drag-and-drop, Threadline features a **real-time deterministic rules engine** that analyzes the underlying topology graph (nodes, directed edges, protocols, and redundancy parameters) using graph algorithms. It flags single points of failure (SPOFs), missing caching tiers, unshielded internal datastores, and deep synchronous latency chains before a single line of infrastructure-as-code (IaC) is deployed.

---

## ⚙️ 2. Functional Requirements (Functionalities)

### 2.1. Infinite Interactive Architecture Canvas
- **Graph Workspace**: Built on React Flow (`@xyflow/react`), offering 60 FPS panning, multi-tier zooming (with mini-map navigation and zoom-to-fit controls), grid snapping, and collision detection.
- **Custom Distributed Nodes**: 20+ specialized component types across 5 infrastructure domains:
  1. **Edge & Ingress**: Clients (Web/Mobile), Cloudflare Edge CDN, Route 53 DNS, Cloudflare/AWS WAF, Envoy/Kong API Gateway, Application Load Balancers (ALB), WebSockets.
  2. **Compute & Orchestration**: Node.js/Express Services, Go Microservices, AWS Lambda Serverless, Kubernetes (EKS) Clusters, Apollo GraphQL Federation, Celery/Temporal Workers, AI Models (OpenAI/Claude/vLLM).
  3. **State & Datastores**: PostgreSQL, MongoDB Atlas, Redis Cluster, Pinecone/Milvus Vector DBs, AWS S3 Glacier, ClickHouse/Snowflake Analytics, Elasticsearch, TimescaleDB.
  4. **Messaging & Streaming**: RabbitMQ / AWS SQS Queues, Apache Kafka / Redpanda Event Streams, Twilio / Firebase Notification services.
  5. **Security & Observability**: Clerk/Auth0 OIDC, Datadog / OpenTelemetry Tracing, HashiCorp Vault / AWS KMS.
- **Dynamic Directed Edges**: Directional edges indicating synchronous HTTP/gRPC traffic, asynchronous pub/sub streams, or database query connections.

### 2.2. Real-Time Deterministic Reliability Analysis Engine
- **Graph Representation**: Converts active canvas components into an in-memory directed adjacency graph ($G = (V, E)$) tracking incoming and outgoing connection sets.
- **Static Reliability Analysis Rules**:
  1. **Single Point of Failure (SPOF) on Datastores (`SPOF_DATABASE`)**: Flags any database, cache, or storage node configured with `instances <= 1` without an active standby or replication cluster.
  2. **Direct Public Datastore Access (`UNSHIELDED_PUBLIC_DATASTORE`)**: Identifies edges connecting client ingress directly to internal databases or caches, bypassing API gateways or reverse proxies.
  3. **Ingress Without Rate Limiting (`UNSHIELDED_INGRESS_RATE_LIMIT`)**: Detects API Gateways and WAF layers that do not have rate-limiting enforcement enabled.
  4. **Unprotected Database Read Paths (`UNPROTECTED_READ_PATH`)**: Flags high-throughput read paths between microservices and relational/document databases lacking an in-memory cache-aside tier (e.g., Redis).
  5. **Deep Synchronous Latency Chains (`SYNCHRONOUS_CHAIN_LATENCY`)**: Uses Depth-First Search (DFS) with cycle detection to identify paths exceeding 4+ synchronous network hops from ingress to leaf nodes that risk compounding tail latencies.
  6. **Stateless Service Without Redundancy (`SINGLE_INSTANCE_COMPUTE`)**: Detects microservices or compute workers with `instances = 1`, which cannot support zero-downtime rolling updates or automated failover.
  7. **Orphaned / Disconnected Components (`ORPHANED_COMPONENT`)**: Highlights isolated nodes with 0 incoming and 0 outgoing edges.
- **Visual Alert Overlays**: Warning badges and amber/red perimeter rings appear directly on affected canvas nodes in real time.

### 2.3. Automated Remediation & Finding Management
- **One-Click Quick Fixes**: The analysis panel provides contextual "Fix" buttons that automatically update node configurations (e.g., automatically bumping replicas to $2+$, or enabling gateway rate limits).
- **Rule Dismissal & Restoration**: Engineers can dismiss specific findings with a single click if intentional, with the ability to review ignored findings and restore them at any time.
- **Camera Focus**: Clicking any finding in the analysis drawer automatically pans and centers the canvas camera directly onto the offending node at $1.2\times$ magnification.

### 2.4. Right-Hand Inspector & Configuration Panel
- **Parameter Tuning**: Select any component to inspect and adjust:
  - Component label and custom display name.
  - Active replica / instance count ($1$ to $10,000+$).
  - Rate-limiting toggles and failure domain specifications.
  - Underpinned technology selector (e.g., swap PostgreSQL for MongoDB or Redis for Memcached).
- **Contextual Diagnostics**: Displays specific warnings and recommendations directly tied to the selected node.

### 2.5. Persistence, Templates & Autosave
- **Pre-Built Architectural Blueprints**:
  - *Scalable 3-Tier Web Application* (CDN $\to$ API Gateway $\to$ Microservice $\to$ Relational DB + Redis Cache).
  - *Event-Driven Microservices* (Ingress services decoupled via Kafka message brokers and asynchronous consumers).
  - *CQRS & Read-Replica Topology* (Segregated write-master DB and distributed read replicas).
  - *Blank Slate Canvas*.
- **Debounced Autosave**: Changes to nodes or edges trigger a debounced save ($1,200\text{ ms}$) syncing to MongoDB Atlas with live status indicators (`unsaved` $\to$ `saving` $\to$ `saved`).
- **Project Dashboard**: Multi-project management supporting creating, editing, renaming, and deleting architectural projects.

### 2.6. User Tenancy & Sharing
- **Secure Authentication**: User sign-up and sign-in backed by JWT (JSON Web Tokens) and bcrypt password hashing.
- **Guest / Demo Mode**: Instant access to the editor without mandatory account creation.
- **Read-Only Collaboration**: Generation of shareable project tokens and public view URLs for team reviews, design docs, and portfolio showcases.

---

## 🛡️ 3. Non-Functional Requirements (Non-Functionalities)

| Dimension | Specification | Implementation Strategy |
| :--- | :--- | :--- |
| **Performance** | $\le 16\text{ ms}$ frame budget (60 FPS); $< 5\text{ ms}$ rule engine execution | Client-side React Flow hardware-accelerated canvas; memoized rules execution via `useMemo([nodes, edges])` avoids redundant re-computations. |
| **Scalability** | $\ge 250+$ concurrent nodes & edges per diagram; linear API scaling | Linear graph analysis algorithms ($\mathcal{O}(V + E)$); stateless backend architecture deployed with horizontal auto-scaling compatibility. |
| **Reliability** | Zero data loss on network drops; graceful offline degradation | Debounced autosave + offline local storage fallback. If MongoDB connection fails, the frontend preserves state locally without crashing. |
| **Security** | OWASP Top 10 compliance; strict multi-tenant data isolation | Bcrypt password hashing ($10$ rounds); JWT Bearer authentication on protected endpoints; user-scoped queries (`userId` index) preventing unauthorized project access. |
| **Maintainability** | Modular, decoupled micro-architecture | Strict separation of concerns between canvas presentation (`frontend/components/editor`), business logic (`services/rulesEngine.js`), and REST API services (`backend/routes`). |
| **Usability** | Professional developer dark-mode aesthetic | Ergonomic dark-mode design system (`#0d0d0d`, `#141414`) with Lucide icons, clear typography, keyboard shortcuts (e.g., `Ctrl+S` / `Cmd+S`), and collapsible panels for smaller viewports. |

---

## 💻 4. Technology Stack & Dependencies

```mermaid
graph TD
    subgraph Frontend ["Frontend (Client SPA)"]
        React["React 18 & Vite"]
        ReactFlow["@xyflow/react (React Flow)"]
        Tailwind["Tailwind CSS"]
        Lucide["Lucide React Icons"]
        Zustand["React State & Memoization"]
        RulesEngine["Deterministic Rules Engine (Graph Algorithms)"]
    end

    subgraph Backend ["Backend (Node / Express API)"]
        Express["Express.js Server"]
        AuthMiddleware["JWT Authentication Guard"]
        ProjectRoutes["Project & Canvas CRUD Routes"]
        Bcrypt["Bcrypt.js Hashing"]
    end

    subgraph Database ["Database Layer"]
        MongoDB["MongoDB Atlas (NoSQL)"]
        Mongoose["Mongoose ODM (User & Project Schemas)"]
    end

    Frontend -->|REST API over HTTPS| Backend
    Backend -->|Mongoose Driver| Database
```

### Detailed Tech Stack Matrix

- **Frontend Core**:
  - **React 18**: Component-driven SPA architecture.
  - **Vite**: Ultra-fast module bundler with Hot Module Replacement (HMR).
  - **React Flow (`@xyflow/react`)**: Interactive node-based graph editor with custom node rendering, handles, and bezier edge routing.
  - **Tailwind CSS**: Utility-first CSS framework providing a sleek developer-tool dark theme.
  - **Lucide React**: Clean, modern iconography for infrastructure components and status alerts.
- **Backend Core**:
  - **Node.js (v18+/v22+)**: Asynchronous event-driven JavaScript runtime.
  - **Express.js**: Lightweight RESTful routing framework.
  - **JSON Web Tokens (`jsonwebtoken`)**: Stateless token-based user authentication.
  - **Bcrypt.js**: Cryptographic password salting and hashing.
  - **CORS & Dotenv**: Cross-Origin Resource Sharing control and environment variable isolation.
- **Database & Data Modeling**:
  - **MongoDB Atlas**: Scalable cloud NoSQL document store ideal for polymorphic node and edge graph schemas.
  - **Mongoose ODM**: Strongly typed data modeling, indexing, and JSON lifecycle transforms.
- **DevOps & Infrastructure**:
  - **Render (`render.yaml`)**: Cloud web service hosting with continuous deployment.
  - **Vercel**: Edge-optimized static asset and frontend deployment.
  - **npm Workspaces**: Unified monorepo structure managing dependencies across frontend and backend.

---

## 🔄 5. System Architecture & End-to-End Workflow

### 5.1. User Journey Workflow

```mermaid
sequenceDiagram
    autonumber
    actor User as Engineer / User
    participant FE as React Frontend
    participant RE as Rules Engine (Client)
    participant BE as Express Backend
    participant DB as MongoDB Atlas

    User->>FE: Open Threadline & Log In / Continue as Guest
    FE->>BE: POST /api/auth/login (JWT returned)
    FE->>BE: GET /api/projects (Fetch user diagrams)
    BE->>DB: Project.find({ userId })
    DB-->>BE: Return projects
    BE-->>FE: Populate Dashboard

    User->>FE: Select Template or Open Existing Architecture
    FE->>FE: Render Infinite Canvas (React Flow)
    
    loop Real-time Editing Loop
        User->>FE: Drag Node / Connect Edge / Change Replicas
        FE->>RE: analyzeArchitecture(nodes, edges)
        RE->>RE: Build Adjacency Graph + Run DFS
        RE-->>FE: Return Findings (Critical, Warning, Info)
        FE->>FE: Annotate Nodes with Warning Rings & Update Panel
        FE->>FE: Trigger Debounced Autosave (1200ms)
        FE->>BE: PUT /api/projects/:id ({ nodes, edges, name })
        BE->>DB: Project.findOneAndUpdate(...)
        DB-->>BE: Save Confirmed
        BE-->>FE: Status: 'saved'
    end

    User->>FE: Click One-Click Fix (e.g. Add Replica)
    FE->>FE: Mutate targetNode.data.instances = 2
    FE->>RE: Re-evaluate graph -> Warning clears automatically
```

### 5.2. Deterministic Graph Traversal Algorithm (Synchronous Latency Chain Detection)
1. Filter all ingress components (Client, CDN, Ingress Gateway, WAF, DNS).
2. For each ingress component, execute a recursive Depth-First Search (`checkSyncDepth`):
   - Traverse outgoing directed edges.
   - Stop or decouple whenever an asynchronous broker (Message Queue, Kafka Topic) is encountered.
   - Maintain a recursion visited path to prevent cycles.
   - If path length $\ge 4$ synchronous hops, return a `SYNCHRONOUS_CHAIN_LATENCY` finding highlighting the entire causal chain (e.g. `Client → Gateway → Auth → ServiceA → ServiceB → DB`).

---

## 🗄️ 6. Data Models & Schemas

### 6.1. Project Model (`backend/src/models/Project.js`)
```javascript
{
  userId: { type: Schema.Types.Mixed, required: true, index: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  nodes: [
    {
      id: String,
      type: "customNode",
      position: { x: Number, y: Number },
      data: {
        label: String,
        type: String,         // 'gateway', 'microservice', 'database', etc.
        technology: String,   // 'PostgreSQL', 'Redis', etc.
        instances: Number,    // Active replica count
        rateLimited: Boolean, // Ingress protection
        hasWarning: Boolean
      }
    }
  ],
  edges: [
    {
      id: String,
      source: String,
      target: String,
      type: "smoothstep"
    }
  ],
  template: { type: String, default: 'blank' },
  status: { type: String, default: 'healthy' },
  timestamps: true // createdAt, updatedAt
}
```

### 6.2. User Model (`backend/src/models/User.js`)
```javascript
{
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  password: { type: String, default: null }, // Nullable for guest/OAuth accounts
  avatar: { type: String, default: '' },
  timestamps: true
}

---

## 🎯 7. Technical Interview & Portfolio Defense Guide

When discussing Threadline in engineering interviews:

### Q1: "Why did you build Threadline?"
> *"I noticed that every engineering team draws architecture diagrams on generic tools like Miro or Draw.io, but those tools have no semantic understanding of systems. They can't tell if a database has zero replicas, or if a frontend service talks directly to a private database without a gateway. I built Threadline to treat architecture diagrams as executable engineering specifications, pairing an interactive canvas with a deterministic reliability rules engine."*

### Q2: "What was the most challenging technical problem you solved?"
> *"Balancing 60 FPS canvas responsiveness with real-time graph analysis. Whenever nodes or edges move or update, running graph traversals on every render can cause frame drops. I solved this by:
> 1. Decoupling visual position changes from structural topology changes.
> 2. Formulating the rules engine around adjacency maps with memoized evaluations $\mathcal{O}(V + E)$.
> 3. Implementing cycle-safe DFS path traversal that ignores asynchronous boundaries (like message queues) to isolate true synchronous latency chains."*

### Q3: "Why choose client-side evaluation instead of running the rules on the backend?"
> *"Client-side evaluation provides sub-millisecond instant feedback to the engineer as they connect edges, without network roundtrips or server latency. However, because diagrams serialize to versioned JSON (`schemaVersion: 1`), the exact same rule engine code is modular and can be run as a CI/CD GitHub Action or server-side hook before merging infrastructure pull requests."*
---

## 8. Current implementation and operations notes

The client runs React Flow and the deterministic rules engine locally so topology feedback remains immediate. The Express API owns authentication, project persistence, server-issued share tokens, and optional AI Teacher requests. HTTP calls are centralized in `frontend/src/services/apiClient.js`; the browser uses Vite's `/api` proxy locally and `VITE_API_URL` in a deployed frontend.

### Security controls

- The application no longer embeds a database URI or a production JWT fallback in source code.
- Production requires `MONGO_URI` and `JWT_SECRET`; a missing development JWT secret is generated in memory and expires on server restart.
- Project create and update requests validate graph shape, identifiers, connections, string lengths, and graph size before MongoDB receives them.
- AI requests require an authenticated user, are rate limited, and keep the provider key on the server.
- Google sign-in uses the authorization-code flow with a CSRF state cookie, the stable Google `sub` identifier, and a single-use five-minute client handoff code.
- A project remains private until its owner explicitly enables the read-only share link. Simply opening Share does not publish it.

### Deployment health checks

Use `GET /api/health` for process liveness and `GET /api/ready` for database readiness. The Render manifest uses `/api/ready` so an API instance is only considered ready after MongoDB is available. Configure `TRUST_PROXY=true` only when deployed behind a known proxy, and set `CORS_ORIGIN` to the exact deployed frontend origin.

### Verification

The automated suite covers health responses, response security headers, unauthenticated AI access, and project graph validation. Run `npm run test:backend` for Jest tests and `npm run build:frontend` for the production Vite build.

> **Source-of-truth note:** Earlier sections describe the original product intent and possible roadmap. The checked-in code, [ARCHITECTURE.md](ARCHITECTURE.md), and the environment examples define the current production behavior.
