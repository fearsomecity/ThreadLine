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
        title: `Only 1 copy of ${node.data?.label || 'Database'} (No Backup)`,
        explanation: `Your "${node.data?.label || 'Database'}" is running on just 1 machine. If that single machine crashes or restarts, your entire app will go down because there is no backup copy ready to take over.`,
        evidence: `Currently set to ${instances} copy (recommended: at least 2 copies).`,
        suggestedFix: `Click "Apply Fix" or set Instances to 2+ in the Inspector so a backup copy is always ready.`,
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
        title: `Users connect directly to ${targetNode.data?.label || 'Database'}`,
        explanation: `"${sourceNode.data?.label}" talks straight to your "${targetNode.data?.label}" with no security gate in between. Anyone on the internet could try to access or attack your data directly.`,
        evidence: `Direct link: "${sourceNode.data?.label}" → "${targetNode.data?.label}".`,
        suggestedFix: `Click "Apply Fix" to place an API Gateway in between to check permissions and protect your data.`,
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
        title: `No traffic limit on ${node.data?.label || 'Gateway'}`,
        explanation: `"${node.data?.label || 'Gateway'}" does not limit how many requests a single user can send. A sudden flood of traffic or spam bots could overload and crash your servers.`,
        evidence: `Rate Limiting is currently turned off on "${node.data?.label}".`,
        suggestedFix: `Click "Apply Fix" or turn on Rate Limiting in the Inspector to block excessive requests.`,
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
          title: `Missing fast Cache before ${targetNode.data?.label || 'Database'}`,
          explanation: `"${sourceNode.data?.label}" asks the main database for data every single time. Adding a fast memory cache (like Redis) keeps popular data ready so your database doesn't get slowed down.`,
          evidence: `Direct connection from "${sourceNode.data?.label}" to "${targetNode.data?.label}" with no cache.`,
          suggestedFix: `Click "Apply Fix" to add a Redis Cache for faster reads and less database load.`,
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
        title: `Too many step-by-step waits (${deepChain.length - 1} steps in a row)`,
        explanation: `A user request has to wait for ${deepChain.length - 1} services one after another before getting an answer. If just one step is slow, the whole app feels slow for the user.`,
        evidence: `Request chain: ${chainNames}`,
        suggestedFix: `Click "Apply Fix" to insert a Message Queue so background work can happen later without making the user wait.`,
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
        title: `Only 1 copy of ${node.data?.label || 'Service'} running`,
        explanation: `"${node.data?.label || 'Service'}" only has 1 running copy. If it crashes or you update your code, users will see errors until it comes back up.`,
        evidence: `Currently set to 1 instance on "${node.data?.label}".`,
        suggestedFix: `Click "Apply Fix" or increase Instances to 2+ so another copy stays online during crashes or updates.`,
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
          title: `${node.data?.label || 'Component'} is not connected`,
          explanation: `This box isn't connected to anything else on your canvas yet, so no traffic can reach it.`,
          evidence: `No incoming or outgoing arrows on "${node.data?.label}".`,
          suggestedFix: `Click "Apply Fix" to connect it automatically, or drag an arrow to/from another component.`,
          relatedNodeIds: [node.id],
        });
      }
    });
  }

  return findings;
}
