export const SAMPLE_PROJECTS = [];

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
    nodeCount: 6,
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
    name: 'Read / Write Split (CQRS)',
    description: 'Separate write and read services with a cache and read-replica database for fast queries.',
    icon: 'Database',
    nodeCount: 7,
  },
];

export const TEMPLATE_DEFINITIONS = {
  blank: {
    nodes: [],
    edges: [],
  },
  '3-tier': {
    nodes: [
      {
        id: 'node-client',
        type: 'customNode',
        position: { x: 80, y: 180 },
        data: { label: 'Web & Mobile Clients', type: 'client', technology: 'React / Next.js', instances: 10000 },
      },
      {
        id: 'node-cdn',
        type: 'customNode',
        position: { x: 300, y: 180 },
        data: { label: 'Cloudflare Edge CDN', type: 'cdn', technology: 'Cloudflare', instances: 1 },
      },
      {
        id: 'node-gateway',
        type: 'customNode',
        position: { x: 520, y: 180 },
        data: { label: 'API Gateway / Reverse Proxy', type: 'gateway', technology: 'Envoy / Kong', instances: 3, rateLimited: true },
      },
      {
        id: 'node-app',
        type: 'customNode',
        position: { x: 760, y: 180 },
        data: { label: 'Application Microservice', type: 'microservice', technology: 'Node.js Express', instances: 4 },
      },
      {
        id: 'node-redis',
        type: 'customNode',
        position: { x: 1020, y: 80 },
        data: { label: 'Redis Cache Cluster', type: 'cache', technology: 'Redis 7', instances: 3 },
      },
      {
        id: 'node-postgres',
        type: 'customNode',
        position: { x: 1020, y: 260 },
        data: { label: 'Primary Postgres DB', type: 'database', technology: 'PostgreSQL 16', instances: 2 },
      },
    ],
    edges: [
      { id: 'e1', source: 'node-client', target: 'node-cdn', label: 'HTTPS', animated: true },
      { id: 'e2', source: 'node-cdn', target: 'node-gateway', label: 'Origin Pull', animated: true },
      { id: 'e3', source: 'node-gateway', target: 'node-app', label: 'HTTP/2', animated: true },
      { id: 'e4', source: 'node-app', target: 'node-redis', label: 'TCP / Sub-ms', animated: false },
      { id: 'e5', source: 'node-app', target: 'node-postgres', label: 'SQL Pool', animated: false },
    ],
  },
  'event-driven': {
    nodes: [
      {
        id: 'node-client',
        type: 'customNode',
        position: { x: 80, y: 200 },
        data: { label: 'Client Apps', type: 'client', technology: 'iOS / Web', instances: 5000 },
      },
      {
        id: 'node-gateway',
        type: 'customNode',
        position: { x: 300, y: 200 },
        data: { label: 'API Gateway', type: 'gateway', technology: 'Kong Gateway', instances: 2, rateLimited: true },
      },
      {
        id: 'node-order-service',
        type: 'customNode',
        position: { x: 530, y: 200 },
        data: { label: 'Order Processing Service', type: 'microservice', technology: 'Go gRPC', instances: 3 },
      },
      {
        id: 'node-kafka',
        type: 'customNode',
        position: { x: 770, y: 200 },
        data: { label: 'Kafka Event Bus', type: 'queue', technology: 'Apache Kafka', instances: 3 },
      },
      {
        id: 'node-payment',
        type: 'customNode',
        position: { x: 1010, y: 100 },
        data: { label: 'Payment Worker', type: 'microservice', technology: 'Node.js', instances: 2 },
      },
      {
        id: 'node-notification',
        type: 'customNode',
        position: { x: 1010, y: 290 },
        data: { label: 'Notification Service', type: 'microservice', technology: 'Python', instances: 2 },
      },
      {
        id: 'node-orders-db',
        type: 'customNode',
        position: { x: 1250, y: 200 },
        data: { label: 'Orders Document DB', type: 'database', technology: 'MongoDB Atlas', instances: 3 },
      },
    ],
    edges: [
      { id: 'e1', source: 'node-client', target: 'node-gateway', label: 'HTTPS', animated: true },
      { id: 'e2', source: 'node-gateway', target: 'node-order-service', label: 'gRPC', animated: true },
      { id: 'e3', source: 'node-order-service', target: 'node-kafka', label: 'Publish Event', animated: true },
      { id: 'e4', source: 'node-kafka', target: 'node-payment', label: 'Consume: OrderCreated', animated: true },
      { id: 'e5', source: 'node-kafka', target: 'node-notification', label: 'Consume: OrderCreated', animated: true },
      { id: 'e6', source: 'node-payment', target: 'node-orders-db', label: 'Update Status', animated: false },
    ],
  },
  cqrs: {
    nodes: [
      {
        id: 'node-client',
        type: 'customNode',
        position: { x: 80, y: 220 },
        data: { label: 'Web Clients', type: 'client', technology: 'Next.js', instances: 5000 },
      },
      {
        id: 'node-gateway',
        type: 'customNode',
        position: { x: 300, y: 220 },
        data: { label: 'API Gateway', type: 'gateway', technology: 'Envoy', instances: 2 },
      },
      {
        id: 'node-command',
        type: 'customNode',
        position: { x: 540, y: 110 },
        data: { label: 'Command (Write) Service', type: 'microservice', technology: 'Java Spring', instances: 2 },
      },
      {
        id: 'node-query',
        type: 'customNode',
        position: { x: 540, y: 320 },
        data: { label: 'Query (Read) Service', type: 'microservice', technology: 'Go', instances: 4 },
      },
      {
        id: 'node-master-db',
        type: 'customNode',
        position: { x: 790, y: 110 },
        data: { label: 'Master DB (Writes)', type: 'database', technology: 'PostgreSQL 16', instances: 1 },
      },
      {
        id: 'node-replica-db',
        type: 'customNode',
        position: { x: 790, y: 320 },
        data: { label: 'Read Replica Pool', type: 'database', technology: 'PostgreSQL 16', instances: 3 },
      },
      {
        id: 'node-cache',
        type: 'customNode',
        position: { x: 1040, y: 320 },
        data: { label: 'Query Cache Layer', type: 'cache', technology: 'Redis Cluster', instances: 2 },
      },
    ],
    edges: [
      { id: 'e1', source: 'node-client', target: 'node-gateway', label: 'HTTPS', animated: true },
      { id: 'e2', source: 'node-gateway', target: 'node-command', label: 'POST / PUT', animated: true },
      { id: 'e3', source: 'node-gateway', target: 'node-query', label: 'GET Queries', animated: true },
      { id: 'e4', source: 'node-command', target: 'node-master-db', label: 'Write ACID', animated: false },
      { id: 'e5', source: 'node-master-db', target: 'node-replica-db', label: 'Async CDC Stream', animated: true },
      { id: 'e6', source: 'node-query', target: 'node-cache', label: 'Cache Lookup', animated: false },
      { id: 'e7', source: 'node-query', target: 'node-replica-db', label: 'Read Query', animated: false },
    ],
  },
};

export function getTemplateData(templateId) {
  return TEMPLATE_DEFINITIONS[templateId] || TEMPLATE_DEFINITIONS.blank;
}

export const PALETTE_CATEGORIES = [
  {
    category: 'Edge & Ingress',
    items: [
      { type: 'client', label: 'Client / Browser', icon: 'Globe', desc: 'Web apps, mobile clients, IoT devices' },
      { type: 'dns', label: 'DNS & Traffic Director', icon: 'Radio', desc: 'Geo-routing, latency-based routing, health checks' },
      { type: 'cdn', label: 'CDN Edge', icon: 'Zap', desc: 'Edge caching, DDoS mitigation, SSL termination' },
      { type: 'waf', label: 'WAF & Security Shield', icon: 'ShieldCheck', desc: 'Web application firewall, rate limit, bot protection' },
      { type: 'gateway', label: 'API Gateway', icon: 'Network', desc: 'Reverse proxy, auth validation, routing' },
      { type: 'loadbalancer', label: 'Load Balancer (L4/L7)', icon: 'GitFork', desc: 'High availability traffic distributor' },
      { type: 'reverse_proxy', label: 'Reverse Proxy', icon: 'Shuffle', desc: 'Routes requests to internal servers & SSL' },
      { type: 'nat_gateway', label: 'NAT Gateway', icon: 'ArrowUpRight', desc: 'Safe outbound internet access for private servers' },
      { type: 'internet_gateway', label: 'Internet Gateway', icon: 'LogIn', desc: 'Connects a private network (VPC) to the internet' },
      { type: 'vpn', label: 'VPN / Private Tunnel', icon: 'Shield', desc: 'Encrypted tunnel between networks or data centers' },
      { type: 'service_mesh', label: 'Service Mesh', icon: 'Share2', desc: 'Service-to-service mTLS, retries & routing' },
      { type: 'ingress', label: 'Ingress Controller', icon: 'DoorOpen', desc: 'Manages external access into a cluster' },
      { type: 'circuit_breaker', label: 'Circuit Breaker', icon: 'Unplug', desc: 'Stops calling failing services to prevent cascades' },
      { type: 'websocket', label: 'WebSocket / Realtime', icon: 'Wifi', desc: 'Bi-directional persistent connections & push' },
    ],
  },
  {
    category: 'Compute & Orchestration',
    items: [
      { type: 'compute', label: 'Microservice', icon: 'Cpu', desc: 'Stateless application service' },
      { type: 'serverless', label: 'Serverless Function', icon: 'Sparkles', desc: 'Event-driven stateless function' },
      { type: 'k8s', label: 'Container Cluster', icon: 'Boxes', desc: 'Container orchestration & service pods' },
      { type: 'graphql', label: 'GraphQL / BFF Gateway', icon: 'Workflow', desc: 'Backend-for-Frontend schema aggregation' },
      { type: 'worker', label: 'Background Worker', icon: 'Cog', desc: 'Asynchronous task runner & job processor' },
      { type: 'scheduler', label: 'Cron / Job Scheduler', icon: 'CalendarClock', desc: 'Triggers tasks automatically on a schedule' },
      { type: 'etl', label: 'Batch / ETL Pipeline', icon: 'Filter', desc: 'Processes large data volumes in scheduled batches' },
      { type: 'asg', label: 'Auto Scaling Group', icon: 'TrendingUp', desc: 'Automatically adds or removes server copies' },
      { type: 'edge_worker', label: 'Edge Worker', icon: 'Zap', desc: 'Runs lightweight code near the user location' },
      { type: 'gpu', label: 'GPU / ML Compute Node', icon: 'Cpu', desc: 'High-memory compute for AI training or inference' },
      { type: 'monolith', label: 'Monolith / Legacy App', icon: 'Server', desc: 'Single unified backend application' },
      { type: 'ai', label: 'AI Model / LLM Inference', icon: 'Bot', desc: 'Generative AI & model inference service' },
    ],
  },
  {
    category: 'Data & State',
    items: [
      { type: 'database', label: 'Relational Database', icon: 'Database', desc: 'ACID relational storage' },
      { type: 'read_replica', label: 'Read Replica', icon: 'Copy', desc: 'Read-only DB copy offloading primary read traffic' },
      { type: 'nosql', label: 'NoSQL / Document DB', icon: 'Layers', desc: 'Flexible schema document or wide-column store' },
      { type: 'graphdb', label: 'Graph Database', icon: 'Share2', desc: 'Stores connected relationships & social graphs' },
      { type: 'kv_store', label: 'Distributed Key-Value', icon: 'Key', desc: 'Cluster config, coordination & leader election' },
      { type: 'cache', label: 'In-Memory Cache', icon: 'Flame', desc: 'Sub-millisecond RAM reads' },
      { type: 'vectordb', label: 'Vector Database', icon: 'Brain', desc: 'Embedding similarity search for AI & RAG' },
      { type: 'storage', label: 'Object Storage', icon: 'HardDrive', desc: 'Scalable blob storage for files & media' },
      { type: 'block_storage', label: 'Block Storage', icon: 'Disc', desc: 'Persistent disk volume attached to a VM' },
      { type: 'shared_fs', label: 'Shared File System', icon: 'FolderSync', desc: 'Network drive shared across multiple servers' },
      { type: 'datalake', label: 'Data Lake', icon: 'Waves', desc: 'Raw structured & unstructured data at massive scale' },
      { type: 'analytics', label: 'Data Warehouse / OLAP', icon: 'BarChart3', desc: 'Analytical & reporting queries' },
      { type: 'search', label: 'Search Engine', icon: 'Search', desc: 'Full-text search & inverted indexing' },
      { type: 'timeseries', label: 'Time-Series Database', icon: 'Clock', desc: 'Metrics & sensor event logs over time' },
      { type: 'cdc', label: 'Change Data Capture (CDC)', icon: 'RefreshCw', desc: 'Streams database changes in real time' },
    ],
  },
  {
    category: 'Messaging & Streaming',
    items: [
      { type: 'queue', label: 'Message Queue', icon: 'MessageSquare', desc: 'FIFO buffer & decoupled background tasks' },
      { type: 'pubsub', label: 'Pub/Sub Topic', icon: 'Megaphone', desc: 'Broadcasts events to multiple subscribers at once' },
      { type: 'dlq', label: 'Dead-Letter Queue (DLQ)', icon: 'Inbox', desc: 'Holds failed messages safely for retry & debugging' },
      { type: 'streaming', label: 'Event Streaming', icon: 'Waves', desc: 'High-throughput distributed event log' },
      { type: 'webhook', label: 'Webhook Dispatcher', icon: 'Send', desc: 'Outbound HTTP event delivery with retries' },
      { type: 'media_server', label: 'Media / WebRTC Server', icon: 'Video', desc: 'Live audio, video streaming & peer connections' },
      { type: 'sse', label: 'SSE / Push Stream', icon: 'Radio', desc: 'One-way live updates pushed from server to client' },
      { type: 'notification', label: 'Notification Hub', icon: 'Bell', desc: 'Push notifications, SMS & email alerts' },
    ],
  },
  {
    category: 'Security & Observability',
    items: [
      { type: 'auth', label: 'Auth & Identity (IAM)', icon: 'KeyRound', desc: 'OIDC, OAuth & JWT authentication' },
      { type: 'observability', label: 'APM & Observability', icon: 'Activity', desc: 'System health & performance overview' },
      { type: 'vault', label: 'Secrets & Key Vault', icon: 'Lock', desc: 'Encryption key management & secrets store' },
      { type: 'bastion', label: 'Bastion / Jump Host', icon: 'Terminal', desc: 'Secure admin entry point into private networks' },
      { type: 'cert_manager', label: 'SSL / TLS Cert Manager', icon: 'FileCheck', desc: 'Issues & renews HTTPS encryption certificates' },
      { type: 'ddos_shield', label: 'DDoS Protection Shield', icon: 'ShieldAlert', desc: 'Absorbs & blocks massive traffic floods' },
      { type: 'audit_log', label: 'Audit Log / SIEM', icon: 'FileText', desc: 'Records access & security compliance logs' },
      { type: 'firewall', label: 'Network Firewall / ACL', icon: 'BrickWall', desc: 'Subnet-level packet allow/block rules' },
      { type: 'log_aggregator', label: 'Log Aggregator', icon: 'ScrollText', desc: 'Collects & searches logs from all services' },
      { type: 'metrics_store', label: 'Metrics Store', icon: 'Gauge', desc: 'Stores CPU, memory, latency & error metrics' },
      { type: 'tracing', label: 'Distributed Tracing', icon: 'GitCommitHorizontal', desc: 'Tracks a single request across microservices' },
      { type: 'alerting', label: 'Alerting Hub', icon: 'Siren', desc: 'Triggers alerts when errors or latency spike' },
      { type: 'health_probe', label: 'Health Check / Probe', icon: 'HeartPulse', desc: 'Periodically pings services to detect crashes' },
    ],
  },
  {
    category: 'AI & ML Pipeline',
    items: [
      { type: 'embedding', label: 'Embedding Service', icon: 'Sparkles', desc: 'Converts text, images or audio into vectors' },
      { type: 'feature_store', label: 'Feature Store', icon: 'Table', desc: 'Serves pre-computed ML features with low latency' },
      { type: 'ai_guardrails', label: 'AI Guardrails / Filter', icon: 'ShieldCheck', desc: 'Blocks unsafe prompts & sensitive data leaks' },
      { type: 'model_registry', label: 'Model Registry', icon: 'Archive', desc: 'Versions & stores trained AI/ML models' },
    ],
  },
  {
    category: 'External Services',
    items: [
      { type: 'payment_gateway', label: 'Payment Gateway', icon: 'CreditCard', desc: 'Processes cards, UPI & checkout transactions' },
      { type: 'email_sms', label: 'Email / SMS Gateway', icon: 'Mail', desc: 'Sends transactional emails, OTPs & alerts' },
      { type: 'maps_geo', label: 'Maps / Geolocation API', icon: 'MapPin', desc: 'Geocoding, routing & distance calculations' },
      { type: 'cms', label: 'Headless CMS', icon: 'BookOpen', desc: 'Manages articles, pages & media via API' },
    ],
  },
  {
    category: 'DevOps & CI/CD',
    items: [
      { type: 'github', label: 'GitHub Repo / Actions', icon: 'Github', desc: 'Git repository, PR checks & CI/CD workflows' },
      { type: 'cicd', label: 'CI/CD Pipeline', icon: 'GitBranch', desc: 'Automated build, test & deploy runner' },
      { type: 'registry', label: 'Container Registry', icon: 'Package', desc: 'Container image store & versioning' },
      { type: 'terraform', label: 'IaC / Provisioner', icon: 'Terminal', desc: 'Declarative infrastructure provisioning' },
    ],
  },
  {
    category: 'Environments & Containers',
    items: [
      { type: 'vpc', label: 'VPC Network Box', icon: 'Cloud', desc: 'Resizable private network boundary (10.0.0.0/16)' },
      { type: 'subnet', label: 'Subnet / Security Zone', icon: 'Shield', desc: 'Public/Private subnet & security group box' },
      { type: 'ec2', label: 'VM / Compute Host Box', icon: 'Server', desc: 'Resizable virtual machine host container' },
      { type: 'az', label: 'Availability Zone', icon: 'Layers', desc: 'Fault-isolated datacenter zone container' },
      { type: 'region', label: 'Cloud Region Box', icon: 'Globe', desc: 'Multi-AZ geographic region boundary' },
      { type: 'docker', label: 'Container Host Box', icon: 'Box', desc: 'Container runtime environment box' },
      { type: 'namespace', label: 'Cluster Namespace Box', icon: 'Layers', desc: 'Logical isolation box inside a cluster' },
      { type: 'onprem', label: 'On-Premise Data Center', icon: 'Server', desc: 'Boundary for self-hosted / local servers' },
      { type: 'external', label: 'External / 3rd-Party Zone', icon: 'Globe', desc: 'Boundary grouping external SaaS APIs' },
    ],
  },
];

export const INITIAL_SAMPLE_NODES = TEMPLATE_DEFINITIONS['3-tier'].nodes;
export const INITIAL_SAMPLE_EDGES = TEMPLATE_DEFINITIONS['3-tier'].edges;

export const SAMPLE_RULES_FINDINGS = [
  {
    id: 'rule-spof-1',
    ruleId: 'SPOF_DATABASE',
    severity: 'critical',
    title: 'Single Point of Failure: Database without High Availability',
    explanation: 'Database has 1 active instance and no configured standby or replica. A single node crash will result in complete service outage.',
    evidence: 'Database instances = 1 and replication = "none".',
    suggestedFix: 'Configure Primary-Standby replication or multi-AZ cluster with automatic failover.',
    relatedNodeIds: ['node-postgres', 'node-master-db'],
  },
  {
    id: 'rule-sync-chain',
    ruleId: 'SYNCHRONOUS_CHAIN_LATENCY',
    severity: 'warning',
    title: 'Deep Synchronous Dependency Chain',
    explanation: 'Client -> Gateway -> Service spans multiple blocking network hops. Downstream jitter directly degrades client latency.',
    evidence: 'Synchronous chain depth = 3 hops.',
    suggestedFix: 'Decouple non-essential order steps using an asynchronous message queue or event bus.',
    relatedNodeIds: ['node-client', 'node-gateway', 'node-app'],
  },
  {
    id: 'rule-cache-hit',
    ruleId: 'UNPROTECTED_READ_PATH',
    severity: 'info',
    title: 'Service Queries Database Directly',
    explanation: 'Service queries database without checking an in-memory cache first, risking connection saturation under sudden read spikes.',
    evidence: 'Direct edge between Service and Database without cache intermediary.',
    suggestedFix: 'Add a cache-aside query step to Redis before hitting primary DB.',
    relatedNodeIds: ['node-app', 'node-postgres'],
  },
];
