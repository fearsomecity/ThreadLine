/**
 * Deterministic Reliability Rules Engine
 * Statically analyzes architecture nodes and edges to detect:
 * - Single Points of Failure (SPOF)
 * - Unshielded public endpoints (Direct Client -> DB/Cache)
 * - Missing caching tiers on high-read paths
 * - Deep synchronous cascading latency chains
 * - Un-rate-limited API gateways
 * - Stateless services without redundancy
 * - Orphaned / disconnected components
 */

export function analyzeArchitecture(nodes = [], edges = []) {
  if (!nodes || nodes.length === 0) return [];

  const findings = [];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  // Adjacency graph
  const outgoing = new Map();
  const incoming = new Map();
  nodes.forEach((n) => {
    outgoing.set(n.id, []);
    incoming.set(n.id, []);
  });

  edges.forEach((e) => {
    if (outgoing.has(e.source)) outgoing.get(e.source).push(e.target);
    if (incoming.has(e.target)) incoming.get(e.target).push(e.source);
  });

  // 1. RULE: Single Point of Failure (SPOF) on Database, Datastore, or Storage
  nodes.forEach((node) => {
    const type = node.data?.type || node.data?.category;
    const instances = Number(node.data?.instances || 1);
    const isDatastore = ['database', 'nosql', 'storage', 'vectordb', 'timeseries', 'analytics'].includes(type);

    if (isDatastore && instances <= 1) {
      findings.push({
        id: `rule-spof-${node.id}`,
        ruleId: 'SPOF_DATABASE',
        severity: 'critical',
        title: `Single Point of Failure: ${node.data?.label || 'Datastore'} without High Availability`,
        explanation: `${node.data?.label || 'Datastore'} has 1 active instance and no configured standby or replica. A single node crash will result in a total service outage.`,
        evidence: `Configured replicas = ${instances} (minimum recommended for HA failover is 2).`,
        suggestedFix: `Increase active replicas to 2+ or configure Primary-Standby replication with automated failover in the Inspector.`,
        relatedNodeIds: [node.id],
      });
    }
  });

  // 2. RULE: Direct Public Access to Stateful Storage or Internal Services
  edges.forEach((edge) => {
    const sourceNode = nodeMap.get(edge.source);
    const targetNode = nodeMap.get(edge.target);
    if (!sourceNode || !targetNode) return;

    const sourceType = sourceNode.data?.type || sourceNode.data?.category;
    const targetType = targetNode.data?.type || targetNode.data?.category;
    const isTargetDatastore = ['database', 'nosql', 'cache', 'storage', 'vectordb', 'timeseries'].includes(targetType);

    if (sourceType === 'client' && isTargetDatastore) {
      findings.push({
        id: `rule-public-db-${edge.id}`,
        ruleId: 'UNSHIELDED_PUBLIC_DATASTORE',
        severity: 'critical',
        title: `Direct Public Access to ${targetNode.data?.label || 'Datastore'}`,
        explanation: `Client connects directly to internal datastore without passing through an API Gateway or Reverse Proxy, exposing internal ports and bypassing security validation.`,
        evidence: `Direct connection: "${sourceNode.data?.label}" → "${targetNode.data?.label}".`,
        suggestedFix: `Route traffic through an API Gateway or WAF with TLS termination, rate limiting, and token authentication.`,
        relatedNodeIds: [sourceNode.id, targetNode.id],
      });
    }
  });

  // 3. RULE: API Gateway or Ingress without Rate Limiting
  nodes.forEach((node) => {
    const type = node.data?.type || node.data?.category;
    if ((type === 'gateway' || type === 'waf') && !node.data?.rateLimited) {
      findings.push({
        id: `rule-gateway-ratelimit-${node.id}`,
        ruleId: 'UNSHIELDED_INGRESS_RATE_LIMIT',
        severity: 'warning',
        title: `Ingress Gateway without Rate Limiting: ${node.data?.label || 'Gateway'}`,
        explanation: `API Gateway / Ingress does not have rate limiting enabled, leaving downstream microservices vulnerable to sudden traffic spikes, brute-force requests, and denial-of-service.`,
        evidence: `Rate Limiting is disabled on "${node.data?.label}".`,
        suggestedFix: `Enable rate limiting in the Inspector panel for this Gateway component.`,
        relatedNodeIds: [node.id],
      });
    }
  });

  // 4. RULE: Unprotected Database Read Path (Service -> DB without Cache)
  edges.forEach((edge) => {
    const sourceNode = nodeMap.get(edge.source);
    const targetNode = nodeMap.get(edge.target);
    if (!sourceNode || !targetNode) return;

    const sourceType = sourceNode.data?.type || sourceNode.data?.category;
    const targetType = targetNode.data?.type || targetNode.data?.category;

    if ((sourceType === 'microservice' || sourceType === 'compute' || sourceType === 'graphql') && (targetType === 'database' || targetType === 'nosql')) {
      const sourceConnectedToCache = outgoing.get(sourceNode.id)?.some((tid) => {
        const t = nodeMap.get(tid);
        return (t?.data?.type || t?.data?.category) === 'cache';
      });

      if (!sourceConnectedToCache) {
        findings.push({
          id: `rule-cache-${edge.id}`,
          ruleId: 'UNPROTECTED_READ_PATH',
          severity: 'info',
          title: `Direct Database Queries without In-Memory Cache Tier`,
          explanation: `Service queries primary database without an in-memory cache intermediary, risking database connection pool exhaustion under heavy read spikes.`,
          evidence: `Direct query edge from "${sourceNode.data?.label}" to "${targetNode.data?.label}".`,
          suggestedFix: `Add a cache-aside query step (e.g. Redis) before querying the primary database.`,
          relatedNodeIds: [sourceNode.id, targetNode.id],
        });
      }
    }
  });

  // 5. RULE: Deep Synchronous Dependency Chain
  // Search for longest paths starting from client or ingress
  const ingressNodes = nodes.filter((n) => {
    const t = n.data?.type || n.data?.category;
    return t === 'client' || t === 'cdn' || t === 'gateway' || t === 'dns' || t === 'waf' || t === 'loadbalancer';
  });

  const checkSyncDepth = (currId, currentPath) => {
    const children = outgoing.get(currId) || [];
    if (children.length === 0 || currentPath.length >= 6) {
      if (currentPath.length >= 4) {
        return currentPath;
      }
      return null;
    }

    for (const childId of children) {
      if (currentPath.includes(childId)) continue; // Avoid cycle
      const childNode = nodeMap.get(childId);
      const childType = childNode?.data?.type || childNode?.data?.category;
      // Queues and streaming decouple sync chains
      if (childType === 'queue' || childType === 'streaming') continue;

      const result = checkSyncDepth(childId, [...currentPath, childId]);
      if (result) return result;
    }
    return null;
  };

  for (const ingress of ingressNodes) {
    const deepChain = checkSyncDepth(ingress.id, [ingress.id]);
    if (deepChain && deepChain.length >= 4) {
      const chainNames = deepChain.map((id) => nodeMap.get(id)?.data?.label || id).join(' → ');
      findings.push({
        id: `rule-sync-chain-${ingress.id}`,
        ruleId: 'SYNCHRONOUS_CHAIN_LATENCY',
        severity: 'warning',
        title: `Deep Synchronous Dependency Chain (${deepChain.length - 1} hops)`,
        explanation: `Sequential synchronous network hops create cascading latency bottlenecks. Downstream jitter directly degrades end-to-end client latency.`,
        evidence: `Synchronous path: ${chainNames}`,
        suggestedFix: `Decouple non-critical order steps using an asynchronous message broker or event queue (e.g. Kafka or RabbitMQ).`,
        relatedNodeIds: deepChain,
      });
      break; // Report once per architecture
    }
  }

  // 6. RULE: Stateless Service without Redundancy
  nodes.forEach((node) => {
    const type = node.data?.type || node.data?.category;
    const instances = Number(node.data?.instances || 1);

    if ((type === 'microservice' || type === 'compute' || type === 'graphql') && instances <= 1) {
      findings.push({
        id: `rule-compute-spof-${node.id}`,
        ruleId: 'SINGLE_INSTANCE_COMPUTE',
        severity: 'warning',
        title: `Service without Redundancy: ${node.data?.label || 'Microservice'}`,
        explanation: `Stateless application service has only 1 active instance. Any crash, node failure, or deployment restart will result in downtime.`,
        evidence: `Instances = 1 on "${node.data?.label}".`,
        suggestedFix: `Increase instances to 2+ behind a load balancer to enable rolling deployments and high availability.`,
        relatedNodeIds: [node.id],
      });
    }
  });

  // 7. RULE: Orphaned / Disconnected Component
  const containerTypes = new Set(['vpc', 'subnet', 'ec2', 'az', 'region', 'docker']);
  if (nodes.length > 1) {
    nodes.forEach((node) => {
      const nodeType = node.data?.type || node.data?.category;
      if (node.type === 'containerNode' || containerTypes.has(nodeType)) return;
      const inc = incoming.get(node.id) || [];
      const out = outgoing.get(node.id) || [];
      if (inc.length === 0 && out.length === 0) {
        findings.push({
          id: `rule-orphan-${node.id}`,
          ruleId: 'ORPHANED_COMPONENT',
          severity: 'info',
          title: `Orphaned Component: ${node.data?.label || 'Component'}`,
          explanation: `This component is isolated and has no connections to the rest of the system architecture.`,
          evidence: `0 incoming and 0 outgoing edges on "${node.data?.label}".`,
          suggestedFix: `Connect this component to the diagram or delete it if not needed.`,
          relatedNodeIds: [node.id],
        });
      }
    });
  }

  return findings;
}
