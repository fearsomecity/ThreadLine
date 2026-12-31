const MAX_NODES = 500;
const MAX_EDGES = 1_500;
const SAFE_IDENTIFIER = /^[A-Za-z0-9_.:-]{1,128}$/;

const hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
const isPlainObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);

function text(value, label, { max, required = false } = {}) {
  if (value === undefined && !required) return { value: undefined };
  if (typeof value !== 'string') return { error: `${label} must be text.` };
  const normalized = value.trim();
  if (required && !normalized) return { error: `${label} is required.` };
  if (max && normalized.length > max) return { error: `${label} must be ${max} characters or fewer.` };
  return { value: normalized };
}

function finiteNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(-1_000_000, Math.min(1_000_000, parsed)) : fallback;
}

function safeStyle(value) {
  if (!isPlainObject(value)) return undefined;
  const entries = Object.entries(value).filter(([key, item]) =>
    /^[A-Za-z][A-Za-z0-9-]*$/.test(key) &&
    (typeof item === 'string' || typeof item === 'number' || typeof item === 'boolean')
  );
  return Object.fromEntries(entries.slice(0, 30));
}

function normalizeNode(node, index) {
  if (!isPlainObject(node)) return { error: `Node ${index + 1} must be an object.` };
  const id = String(node.id || '').trim();
  if (!SAFE_IDENTIFIER.test(id)) return { error: `Node ${index + 1} has an invalid id.` };

  const data = isPlainObject(node.data) ? node.data : {};
  const label = text(data.label || id, `Node ${index + 1} label`, { max: 120, required: true });
  const nodeType = text(data.type || data.category || 'microservice', `Node ${index + 1} type`, { max: 64, required: true });
  const technology = text(data.technology || 'Standard', `Node ${index + 1} technology`, { max: 160, required: true });
  const category = text(data.category || nodeType.value, `Node ${index + 1} category`, { max: 64, required: true });
  if (label.error || nodeType.error || technology.error || category.error) {
    return { error: label.error || nodeType.error || technology.error || category.error };
  }

  const rawInstances = Number(data.instances ?? 1);
  if (!Number.isFinite(rawInstances) || rawInstances < 1 || rawInstances > 100_000) {
    return { error: `Node ${index + 1} instances must be between 1 and 100000.` };
  }

  const normalized = {
    id,
    type: text(node.type || 'customNode', `Node ${index + 1} renderer`, { max: 64, required: true }).value,
    position: {
      x: finiteNumber(node.position?.x),
      y: finiteNumber(node.position?.y),
    },
    data: {
      label: label.value,
      type: nodeType.value,
      category: category.value,
      technology: technology.value,
      instances: Math.floor(rawInstances),
      rateLimited: Boolean(data.rateLimited),
      ...(data.orientation === 'vertical' ? { orientation: 'vertical' } : {}),
    },
  };

  if (SAFE_IDENTIFIER.test(String(node.parentId || ''))) normalized.parentId = String(node.parentId);
  if (Number.isFinite(Number(node.zIndex))) normalized.zIndex = Number(node.zIndex);
  const style = safeStyle(node.style);
  if (style) normalized.style = style;

  return { value: normalized };
}

function normalizeEdge(edge, index, nodeIds) {
  if (!isPlainObject(edge)) return { error: `Connection ${index + 1} must be an object.` };
  const source = String(edge.source || '').trim();
  const target = String(edge.target || '').trim();
  const id = String(edge.id || `edge_${index + 1}`).trim();
  if (!SAFE_IDENTIFIER.test(id) || !nodeIds.has(source) || !nodeIds.has(target)) {
    return { error: `Connection ${index + 1} references an invalid component.` };
  }
  if (source === target) return { error: `Connection ${index + 1} cannot connect a component to itself.` };

  const normalized = {
    id,
    source,
    target,
    ...(typeof edge.type === 'string' && edge.type.length <= 64 ? { type: edge.type } : {}),
    ...(typeof edge.label === 'string' && edge.label.length <= 120 ? { label: edge.label.trim() } : {}),
    ...(typeof edge.sourceHandle === 'string' && edge.sourceHandle.length <= 64 ? { sourceHandle: edge.sourceHandle } : {}),
    ...(typeof edge.targetHandle === 'string' && edge.targetHandle.length <= 64 ? { targetHandle: edge.targetHandle } : {}),
    animated: Boolean(edge.animated),
  };
  if (isPlainObject(edge.data) && (edge.data.layout === 'orthogonal' || edge.data.layout === 'bezier')) {
    normalized.data = { layout: edge.data.layout };
  }
  const style = safeStyle(edge.style);
  if (style) normalized.style = style;
  return { value: normalized };
}

export function normalizeArchitectureGraph(nodes, edges) {
  const errors = [];
  if (!Array.isArray(nodes) || !Array.isArray(edges)) {
    return { errors: ['Nodes and connections must be arrays.'] };
  }
  if (nodes.length > MAX_NODES || edges.length > MAX_EDGES) {
    return { errors: [`Architectures support up to ${MAX_NODES} components and ${MAX_EDGES} connections.`] };
  }

  const normalizedNodes = [];
  const nodeIds = new Set();
  nodes.forEach((node, index) => {
    const result = normalizeNode(node, index);
    if (result.error) errors.push(result.error);
    else if (nodeIds.has(result.value.id)) errors.push(`Component id "${result.value.id}" is duplicated.`);
    else {
      nodeIds.add(result.value.id);
      normalizedNodes.push(result.value);
    }
  });

  const normalizedEdges = [];
  const edgeIds = new Set();
  edges.forEach((edge, index) => {
    const result = normalizeEdge(edge, index, nodeIds);
    if (result.error) errors.push(result.error);
    else if (edgeIds.has(result.value.id)) errors.push(`Connection id "${result.value.id}" is duplicated.`);
    else {
      edgeIds.add(result.value.id);
      normalizedEdges.push(result.value);
    }
  });

  return errors.length > 0 ? { errors } : { value: { nodes: normalizedNodes, edges: normalizedEdges } };
}

export function normalizeProjectPayload(payload, { creating = false } = {}) {
  if (!isPlainObject(payload)) return { errors: ['Request body must be an object.'] };
  const value = {};
  const errors = [];

  if (hasOwn(payload, 'name') || creating) {
    const name = text(payload.name ?? 'Untitled Architecture', 'Project name', { max: 120, required: true });
    if (name.error) errors.push(name.error);
    else value.name = name.value;
  }
  if (hasOwn(payload, 'description') || creating) {
    const description = text(payload.description ?? '', 'Project description', { max: 2_000 });
    if (description.error) errors.push(description.error);
    else value.description = description.value || '';
  }
  if (hasOwn(payload, 'template') || creating) {
    const template = text(payload.template ?? 'blank', 'Template', { max: 64, required: true });
    if (template.error) errors.push(template.error);
    else value.template = template.value;
  }

  const hasNodes = hasOwn(payload, 'nodes');
  const hasEdges = hasOwn(payload, 'edges');
  const includesGraph = hasNodes || hasEdges || creating;
  if (includesGraph) {
    if (!creating && hasNodes !== hasEdges) {
      errors.push('Update nodes and connections together to keep the architecture consistent.');
      return { errors };
    }
    const graph = normalizeArchitectureGraph(payload.nodes ?? [], payload.edges ?? []);
    if (graph.errors) errors.push(...graph.errors);
    else Object.assign(value, graph.value);
  }

  if (!creating && Object.keys(value).length === 0 && errors.length === 0) {
    errors.push('Provide at least one project field to update.');
  }

  return errors.length > 0 ? { errors } : { value };
}

export function isValidEmail(value) {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}
