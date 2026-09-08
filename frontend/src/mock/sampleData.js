export const SAMPLE_PROJECTS = [
  {
    id: 'proj-1',
    name: 'High-Throughput E-Commerce Platform',
    description: 'Multi-region distributed retail system with Redis caching, Kafka event streaming, and PostgreSQL read-replicas.',
    nodeCount: 8,
    edgeCount: 9,
    updatedAt: '12 minutes ago',
    status: 'warning',
    issuesCount: { critical: 1, warning: 2, info: 1 },
    environment: 'production',
  },
  {
    id: 'proj-2',
    name: 'Real-Time Financial Settlement Pipeline',
    description: 'Event-driven payment processing engine with idempotent consumer queues and audited transaction logs.',
    nodeCount: 6,
    edgeCount: 7,
    updatedAt: '2 hours ago',
    status: 'healthy',
    issuesCount: { critical: 0, warning: 1, info: 2 },
    environment: 'production',
  },
  {
    id: 'proj-3',
    name: 'IoT Telemetry Ingestion Hub',
    description: 'MQTT to Kafka ingestion gateway with time-series cold storage in S3 and live dashboard websockets.',
    nodeCount: 5,
    edgeCount: 4,
    updatedAt: 'Yesterday',
    status: 'critical',
    issuesCount: { critical: 2, warning: 1, info: 0 },
    environment: 'staging',
  },
];

export const PROJECT_TEMPLATES = [
  {
    id: 'blank',
    name: 'Blank Canvas',
    description: 'Start from scratch with an empty distributed system workspace.',
    icon: 'Layers',
    nodeCount: 0,
  },
  {
    id: '3-tier',
    name: 'Scalable 3-Tier Web App',
    description: 'CDN -> API Gateway -> Load-Balanced Microservice -> Relational DB + Redis Cache.',
    icon: 'Server',
    nodeCount: 5,
  },
  {
    id: 'event-driven',
    name: 'Event-Driven Microservices',
    description: 'API services decoupled through Kafka message brokers and asynchronous workers.',
    icon: 'Cpu',
    nodeCount: 7,
  },
  {
    id: 'cqrs',
    name: 'CQRS & Read-Replica Topology',
    description: 'Segregated write-master DB and read-replicas optimized for heavy read query workloads.',
    icon: 'Database',
    nodeCount: 6,
  },
];

export const PALETTE_CATEGORIES = [
  {
    category: 'Edge & Ingress',
    items: [
      { type: 'client', label: 'Client / Browser', icon: 'Globe', desc: 'Web apps, mobile clients, IoT devices' },
      { type: 'cdn', label: 'CDN Edge', icon: 'Zap', desc: 'Edge caching, DDoS mitigation, SSL termination' },
      { type: 'gateway', label: 'API Gateway / LB', icon: 'Network', desc: 'Reverse proxy, routing, rate limiting' },
    ],
  },
  {
    category: 'Compute & Processing',
    items: [
      { type: 'compute', label: 'Microservice', icon: 'Cpu', desc: 'Stateless application service (Go, Node, Java)' },
      { type: 'worker', label: 'Background Worker', icon: 'Cog', desc: 'Asynchronous task runner, job processor' },
    ],
  },
  {
    category: 'Data & State',
    items: [
      { type: 'database', label: 'Relational Database', icon: 'Database', desc: 'ACID storage (PostgreSQL, MySQL)' },
      { type: 'cache', label: 'In-Memory Cache', icon: 'Flame', desc: 'Sub-millisecond reads (Redis, Memcached)' },
      { type: 'storage', label: 'Object Storage', icon: 'HardDrive', desc: 'Blob storage for assets (S3, GCS)' },
    ],
  },
  {
    category: 'Messaging & Async',
    items: [
      { type: 'queue', label: 'Message Queue / PubSub', icon: 'MessageSquare', desc: 'Decoupled event pipeline (Kafka, RabbitMQ)' },
    ],
  },
];

export const INITIAL_SAMPLE_NODES = [
  {
    id: 'node-client',
    type: 'customNode',
    position: { x: 80, y: 180 },
    data: {
      label: 'Web & Mobile Clients',
      category: 'client',
      technology: 'React / Next.js',
      instances: 10000,
    },
  },
  {
    id: 'node-gateway',
    type: 'customNode',
    position: { x: 320, y: 180 },
    data: {
      label: 'Cloudflare / API Gateway',
      category: 'gateway',
      technology: 'Envoy / Kong',
      instances: 3,
      rateLimited: true,
      authenticated: true,
    },
  },
  {
    id: 'node-order-service',
    type: 'customNode',
    position: { x: 580, y: 100 },
    data: {
      label: 'Order Processing Service',
      category: 'compute',
      technology: 'Node.js Express',
      instances: 4,
      rateLimited: false,
    },
  },
  {
    id: 'node-inventory-service',
    type: 'customNode',
    position: { x: 580, y: 280 },
    data: {
      label: 'Inventory Service',
      category: 'compute',
      technology: 'Go gRPC',
      instances: 2,
      rateLimited: false,
    },
  },
  {
    id: 'node-redis',
    type: 'customNode',
    position: { x: 860, y: 80 },
    data: {
      label: 'Product Redis Cache',
      category: 'cache',
      technology: 'Redis Cluster',
      instances: 3,
      cachingStrategy: 'read-through',
      replication: 'primary-standby',
    },
  },
  {
    id: 'node-postgres',
    type: 'customNode',
    position: { x: 860, y: 240 },
    data: {
      label: 'Primary Postgres DB',
      category: 'database',
      technology: 'PostgreSQL 16',
      instances: 1, // Will trigger SPOF warning
      replication: 'none',
    },
  },
  {
    id: 'node-kafka',
    type: 'customNode',
    position: { x: 580, y: 440 },
    data: {
      label: 'Event Bus (Kafka)',
      category: 'queue',
      technology: 'Apache Kafka',
      instances: 3,
    },
  },
];

export const INITIAL_SAMPLE_EDGES = [
  { id: 'e1', source: 'node-client', target: 'node-gateway', label: 'HTTPS / JSON', animated: true },
  { id: 'e2', source: 'node-gateway', target: 'node-order-service', label: 'HTTP/2', animated: true },
  { id: 'e3', source: 'node-gateway', target: 'node-inventory-service', label: 'gRPC', animated: true },
  { id: 'e4', source: 'node-order-service', target: 'node-redis', label: 'TCP / Sub-ms', animated: false },
  { id: 'e5', source: 'node-order-service', target: 'node-postgres', label: 'SQL Pool', animated: false },
  { id: 'e6', source: 'node-order-service', target: 'node-kafka', label: 'Async Publish', animated: true },
];

export const SAMPLE_RULES_FINDINGS = [
  {
    id: 'rule-spof-1',
    ruleId: 'SPOF_DATABASE',
    severity: 'critical',
    title: 'Single Point of Failure: Database without High Availability',
    explanation: 'Primary Postgres DB has 1 active instance and no configured standby or replica. A single node crash will result in complete service outage.',
    evidence: 'Node "Primary Postgres DB" has instances=1 and replication="none".',
    suggestedFix: 'Configure Primary-Standby replication or multi-AZ cluster with automatic failover.',
    relatedNodeIds: ['node-postgres'],
  },
  {
    id: 'rule-sync-chain',
    ruleId: 'SYNCHRONOUS_CHAIN_LATENCY',
    severity: 'warning',
    title: 'Deep Synchronous Dependency Chain',
    explanation: 'Client -> Gateway -> Order Service -> Inventory Service spans multiple blocking network hops. Downstream jitter directly degrades client latency.',
    evidence: 'Synchronous chain depth = 3 hops.',
    suggestedFix: 'Decouple non-essential order steps using an asynchronous message queue or event bus.',
    relatedNodeIds: ['node-client', 'node-gateway', 'node-order-service', 'node-inventory-service'],
  },
  {
    id: 'rule-cache-hit',
    ruleId: 'UNPROTECTED_READ_PATH',
    severity: 'info',
    title: 'Inventory Service Queries Database Directly',
    explanation: 'Inventory Service queries database without checking an in-memory cache first, risking connection saturation under sudden read spikes.',
    evidence: 'Direct edge between Inventory Service and Postgres without cache intermediary.',
    suggestedFix: 'Add a cache-aside query step to Redis before hitting Postgres.',
    relatedNodeIds: ['node-inventory-service', 'node-postgres'],
  },
];
