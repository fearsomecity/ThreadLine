import express from 'express';
import { authenticateToken } from './auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { config } from '../config/env.js';
import { normalizeArchitectureGraph } from '../utils/validation.js';

const router = express.Router();
const aiRateLimit = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 30,
  keyPrefix: 'ai-teacher',
});

const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || 'gemini-3.5-flash-lite';

const VALID_MODES = new Set(['architect', 'audit', 'scale', 'tutor']);
const VALID_SCALES = new Set(['1k', '100k', '1m']);
const VALID_CATEGORIES = new Set(['reliability', 'security', 'scalability', 'cost', 'observability', 'architecture']);

const MAX_ATTACHMENTS = 3;
const MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024;
const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function matchesImageSignature(buffer, mimeType) {
  if (!buffer || buffer.length < 12) return false;
  if (mimeType === 'image/png') {
    const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    return pngSig.every((byte, idx) => buffer[idx] === byte);
  }
  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

export function validateImageAttachments(rawAttachments) {
  if (rawAttachments === undefined || rawAttachments === null) {
    return { value: [] };
  }
  if (!Array.isArray(rawAttachments)) {
    return { error: 'Attachments must be an array.' };
  }
  if (rawAttachments.length > MAX_ATTACHMENTS) {
    return { error: `You can attach up to ${MAX_ATTACHMENTS} images per message.` };
  }

  const sanitized = [];
  for (let i = 0; i < rawAttachments.length; i += 1) {
    const item = rawAttachments[i];
    if (!item || typeof item !== 'object') {
      return { error: `Attachment ${i + 1} is invalid.` };
    }

    let mimeType = typeof item.mimeType === 'string' ? item.mimeType.trim().toLowerCase() : '';
    let base64Data = typeof item.data === 'string' ? item.data.trim() : '';

    const dataUrlMatch = base64Data.match(/^data:([^;]+);base64,(.+)$/s);
    if (dataUrlMatch) {
      if (!mimeType) mimeType = dataUrlMatch[1].trim().toLowerCase();
      base64Data = dataUrlMatch[2].trim();
    }

    if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
      return { error: `Attachment ${i + 1} must be a PNG, JPEG, or WebP image.` };
    }
    if (!base64Data || !/^[A-Za-z0-9+/=]+$/.test(base64Data)) {
      return { error: `Attachment ${i + 1} contains invalid image data.` };
    }

    const buffer = Buffer.from(base64Data, 'base64');
    if (buffer.length === 0 || buffer.length > MAX_ATTACHMENT_BYTES) {
      return { error: `Attachment ${i + 1} exceeds the 2 MB image limit.` };
    }
    if (!matchesImageSignature(buffer, mimeType)) {
      return { error: `Attachment ${i + 1} does not match a valid ${mimeType} file.` };
    }

    sanitized.push({
      mimeType,
      data: buffer.toString('base64'),
      name: typeof item.name === 'string' ? item.name.slice(0, 80) : `image-${i + 1}`,
    });
  }

  return { value: sanitized };
}

const VALID_NODE_TYPES = [
  'client', 'dns', 'cdn', 'waf', 'gateway', 'loadbalancer', 'reverse_proxy',
  'nat_gateway', 'internet_gateway', 'vpn', 'service_mesh', 'ingress',
  'circuit_breaker', 'websocket',
  'compute', 'microservice', 'serverless', 'k8s', 'graphql', 'worker',
  'scheduler', 'etl', 'asg', 'edge_worker', 'gpu', 'monolith', 'ai',
  'database', 'read_replica', 'nosql', 'graphdb', 'kv_store', 'cache',
  'vectordb', 'storage', 'block_storage', 'shared_fs', 'datalake', 'analytics',
  'search', 'timeseries', 'cdc',
  'queue', 'pubsub', 'dlq', 'streaming', 'webhook', 'media_server', 'sse',
  'notification',
  'auth', 'observability', 'vault', 'bastion', 'cert_manager', 'ddos_shield',
  'audit_log', 'firewall', 'log_aggregator', 'metrics_store', 'tracing',
  'alerting', 'health_probe',
  'embedding', 'feature_store', 'ai_guardrails', 'model_registry',
  'payment_gateway', 'email_sms', 'maps_geo', 'cms',
  'github', 'cicd', 'registry', 'terraform',
];

const STATEFUL_TYPES = new Set([
  'database', 'nosql', 'cache', 'vectordb', 'storage', 'analytics',
  'timeseries', 'graphdb', 'kv_store', 'search', 'datalake',
]);

const MODE_INSTRUCTIONS = {
  architect: [
    'MODE: ARCHITECT (Design & Build)',
    '- When asked to create, design, or build a system, output the full clean architecture with `actionType: "replace_canvas"` and realistic tech stacks, replica counts, protocols, and edge labels.',
    '- When asked to ADD or MODIFY part of an existing canvas (e.g., "add Redis cache", "add auth", "add Kafka queue"), PRESERVE existing nodes/edges and return the complete updated graph with `actionType: "patch_nodes"`.',
    '- Include a realistic architecture scorecard, capacity estimate for the target scale, and 2-3 sharp engineering trade-offs.',
  ].join('\n'),
  audit: [
    'MODE: AUDIT (Staff Security & Reliability Red-Team)',
    '- Brutally evaluate the current topology for SPOFs, missing WAF/auth/rate-limiting, unencrypted paths, missing dead-letter queues, missing observability, cache stampedes, fan-out bottlenecks, and data-loss risks.',
    '- Populate `flawsFound` with exact `affectedNodeIds` matching the canvas IDs.',
    '- If the user asks to fix flaws (or explicitly asks for an improved diagram), set `actionType: "apply_fix"` and return the hardened topology preserving existing node IDs where possible.',
  ].join('\n'),
  scale: [
    'MODE: SCALE (Capacity Planning & Cost Engineering)',
    '- Perform concrete back-of-the-envelope calculations for the selected scale target (peak RPS, read/write ratio, storage growth, bandwidth, cache hit ratio, estimated monthly infra cost range).',
    '- Identify the #1 bottleneck that breaks first at 10x traffic and suggest exact replica counts, partitioning/sharding, CDN caching, or async queue decoupling.',
    '- If proposing a scaled-out diagram, set `actionType: "apply_fix"` with updated instance counts and scaling primitives (loadbalancer, cache, read_replica, queue, asg).',
  ].join('\n'),
  tutor: [
    'MODE: TUTOR (Clear Systems Mentor)',
    '- Explain concepts clearly with concrete analogies, concise bullet points, and direct references to the components currently on the canvas.',
    '- Leave `actionType: "none"` unless the user explicitly asks to draw or modify the canvas.',
    '- Still include helpful `followUps` that guide the learner deeper.',
  ].join('\n'),
};

const SCALE_LABELS = {
  '1k': '~1K DAU / <50 peak RPS (lean startup / MVP)',
  '100k': '~100K DAU / ~500-2K peak RPS (growth production)',
  '1m': '1M+ DAU / 10K-50K+ peak RPS (high-scale multi-AZ)',
};

function analyzeTopology(nodes = [], edges = []) {
  const inDegree = new Map();
  const outDegree = new Map();
  for (const n of nodes) {
    inDegree.set(n.id, 0);
    outDegree.set(n.id, 0);
  }
  for (const e of edges) {
    if (inDegree.has(e.target)) inDegree.set(e.target, inDegree.get(e.target) + 1);
    if (outDegree.has(e.source)) outDegree.set(e.source, outDegree.get(e.source) + 1);
  }

  const entryNodes = nodes.filter((n) => (inDegree.get(n.id) || 0) === 0).map((n) => n.data?.label || n.id);
  const isolatedNodes = nodes
    .filter((n) => (inDegree.get(n.id) || 0) === 0 && (outDegree.get(n.id) || 0) === 0 && nodes.length > 1)
    .map((n) => `${n.data?.label || n.id} (${n.id})`);
  const spofNodes = nodes
    .filter((n) => {
      const t = n.data?.type || n.data?.category;
      const inst = Number(n.data?.instances ?? 1);
      return inst <= 1 && (STATEFUL_TYPES.has(t) || ['gateway', 'loadbalancer', 'microservice', 'compute'].includes(t));
    })
    .map((n) => `${n.data?.label || n.id} (${n.id})`);

  return { entryNodes, isolatedNodes, spofNodes };
}

function buildArchitectureSummary({ projectName, nodes = [], edges = [], findings = [], selectedNode = null, scaleTarget = '100k' }) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const stats = analyzeTopology(nodes, edges);

  const nodeLines = nodes.slice(0, 60).map((n) => {
    const d = n.data || {};
    const extras = [];
    if (d.technology) extras.push(d.technology);
    if (d.instances !== undefined) extras.push(`${d.instances}x`);
    if (d.rateLimited) extras.push('rate-limited');
    return `- id="${n.id}" "${d.label || n.id}" (type: ${d.type || d.category || 'component'}${extras.length ? ', ' + extras.join(', ') : ''})`;
  });

  const edgeLines = edges.slice(0, 80).map((e) => {
    const src = nodeMap.get(e.source)?.data?.label || e.source;
    const tgt = nodeMap.get(e.target)?.data?.label || e.target;
    return `- "${src}" (${e.source}) -> "${tgt}" (${e.target})${e.label ? ` [${e.label}]` : ''}`;
  });

  const findingLines = findings.slice(0, 20).map(
    (f) => `- [${(f.severity || 'info').toUpperCase()}] ${f.title}: ${f.explanation} (nodes: ${(f.relatedNodeIds || []).join(', ') || 'n/a'})`
  );

  const selectedLine = selectedNode
    ? `"${selectedNode.data?.label || selectedNode.id}" (id=${selectedNode.id}, type: ${selectedNode.data?.type || 'component'}, tech: ${selectedNode.data?.technology || 'Standard'}, instances: ${selectedNode.data?.instances ?? 1})`
    : 'None';

  return [
    `Project: "${projectName || 'Untitled Architecture'}"`,
    `Target Scale: ${SCALE_LABELS[scaleTarget] || SCALE_LABELS['100k']}`,
    `Selected Component: ${selectedLine}`,
    `Graph Insights:`,
    `  - Entry nodes: ${stats.entryNodes.length ? stats.entryNodes.join(', ') : '(none)'}`,
    `  - Isolated/orphan nodes: ${stats.isolatedNodes.length ? stats.isolatedNodes.join(', ') : '(none)'}`,
    `  - Single-instance SPOF candidates: ${stats.spofNodes.length ? stats.spofNodes.join(', ') : '(none)'}`,
    `Components (${nodes.length}):\n${nodeLines.length ? nodeLines.join('\n') : '(empty canvas)'}`,
    `Connections (${edges.length}):\n${edgeLines.length ? edgeLines.join('\n') : '(no connections yet)'}`,
    `Static Rule Warnings (${findings.length}):\n${findingLines.length ? findingLines.join('\n') : '(none)'}`,
  ].join('\n\n');
}

/**
 * Deterministic layered left-to-right auto-layout (BFS topological depth) so
 * generated or patched graphs never overlap regardless of raw LLM coordinates.
 */
function autoLayoutGraph(nodes, edges) {
  if (!Array.isArray(nodes) || nodes.length === 0) return nodes;

  const adj = new Map();
  const inDeg = new Map();
  for (const n of nodes) {
    adj.set(n.id, []);
    inDeg.set(n.id, 0);
  }
  for (const e of edges) {
    if (adj.has(e.source) && inDeg.has(e.target)) {
      adj.get(e.source).push(e.target);
      inDeg.set(e.target, inDeg.get(e.target) + 1);
    }
  }

  const layer = new Map();
  const queue = [];
  for (const n of nodes) {
    if ((inDeg.get(n.id) || 0) === 0) {
      layer.set(n.id, 0);
      queue.push(n.id);
    }
  }

  const visits = new Map();
  while (queue.length > 0) {
    const curr = queue.shift();
    const currLayer = layer.get(curr) || 0;
    for (const next of adj.get(curr) || []) {
      const count = (visits.get(next) || 0) + 1;
      visits.set(next, count);
      if (count > nodes.length) continue; // guard against cycles
      const nextLayer = Math.min(currLayer + 1, 10);
      if (!layer.has(next) || layer.get(next) < nextLayer) {
        layer.set(next, nextLayer);
        queue.push(next);
      }
    }
  }

  let maxLayer = 0;
  for (const l of layer.values()) maxLayer = Math.max(maxLayer, l);
  for (const n of nodes) {
    if (!layer.has(n.id)) layer.set(n.id, maxLayer === 0 ? 0 : Math.min(maxLayer, 1));
  }

  const columns = new Map();
  for (const n of nodes) {
    const l = layer.get(n.id) || 0;
    if (!columns.has(l)) columns.set(l, []);
    columns.get(l).push(n);
  }

  let maxRows = 1;
  for (const col of columns.values()) maxRows = Math.max(maxRows, col.length);

  const COL_GAP = 250;
  const ROW_GAP = 165;
  const centerY = 80 + ((maxRows - 1) * ROW_GAP) / 2;

  const positioned = new Map();
  for (const [colIdx, colNodes] of columns.entries()) {
    const startY = centerY - ((colNodes.length - 1) * ROW_GAP) / 2;
    colNodes.forEach((n, rowIdx) => {
      positioned.set(n.id, {
        x: Math.round(60 + colIdx * COL_GAP),
        y: Math.round(Math.max(40, startY + rowIdx * ROW_GAP)),
      });
    });
  }

  return nodes.map((n) => ({
    ...n,
    position: positioned.get(n.id) || n.position,
  }));
}

function sanitizeCanvasPayload(rawNodes, rawEdges) {
  if (!Array.isArray(rawNodes) || rawNodes.length === 0) {
    return { nodes: null, edges: null };
  }

  const validSet = new Set(VALID_NODE_TYPES);
  const nodeIds = new Set();

  const nodes = rawNodes.slice(0, 60).map((n, idx) => {
    const rawId = String(n?.id || `ai_node_${idx + 1}`).replace(/[^A-Za-z0-9_.:-]/g, '_').slice(0, 64);
    const id = nodeIds.has(rawId) ? `${rawId}_${idx + 1}` : rawId;
    nodeIds.add(id);

    const rawType = String(n?.data?.type || n?.type || 'microservice').toLowerCase();
    const safeType = validSet.has(rawType) ? rawType : 'microservice';
    const instances = Math.max(1, Math.min(10000, Math.floor(Number(n?.data?.instances) || 2)));

    return {
      id,
      type: 'customNode',
      position: {
        x: Number.isFinite(Number(n?.position?.x)) ? Number(n.position.x) : 60 + (idx % 5) * 250,
        y: Number.isFinite(Number(n?.position?.y)) ? Number(n.position.y) : 100 + Math.floor(idx / 5) * 165,
      },
      zIndex: 10,
      data: {
        label: String(n?.data?.label || safeType).slice(0, 80),
        type: safeType,
        category: safeType,
        technology: String(n?.data?.technology || 'Standard').slice(0, 80),
        instances,
        rateLimited: Boolean(n?.data?.rateLimited ?? (safeType === 'gateway' || safeType === 'waf')),
      },
    };
  });

  const edgeIds = new Set();
  const edges = (Array.isArray(rawEdges) ? rawEdges : [])
    .slice(0, 120)
    .filter((e) => {
      const s = String(e?.source || '');
      const t = String(e?.target || '');
      return s && t && s !== t && nodeIds.has(s) && nodeIds.has(t);
    })
    .map((e, idx) => {
      const rawId = String(e.id || `ai_edge_${idx + 1}_${e.source}_${e.target}`)
        .replace(/[^A-Za-z0-9_.:-]/g, '_')
        .slice(0, 96);
      const id = edgeIds.has(rawId) ? `${rawId}_${idx + 1}` : rawId;
      edgeIds.add(id);
      return {
        id,
        source: String(e.source),
        target: String(e.target),
        ...(e.label ? { label: String(e.label).slice(0, 48) } : {}),
        animated: true,
        style: { stroke: '#737373', strokeWidth: 1.5 },
      };
    });

  const laidOutNodes = autoLayoutGraph(nodes, edges);
  return { nodes: laidOutNodes, edges };
}

function computeGraphDiff(currentNodes = [], currentEdges = [], nextNodes = [], nextEdges = []) {
  const prevNodeMap = new Map(currentNodes.map((n) => [n.id, n]));
  const nextNodeMap = new Map(nextNodes.map((n) => [n.id, n]));

  let added = 0;
  let removed = 0;
  let modified = 0;
  const addedLabels = [];

  for (const [id, n] of nextNodeMap.entries()) {
    const prev = prevNodeMap.get(id);
    if (!prev) {
      added += 1;
      if (addedLabels.length < 4) addedLabels.push(n.data?.label || id);
    } else if (
      prev.data?.instances !== n.data?.instances ||
      prev.data?.rateLimited !== n.data?.rateLimited ||
      prev.data?.technology !== n.data?.technology ||
      prev.data?.type !== n.data?.type
    ) {
      modified += 1;
    }
  }
  for (const id of prevNodeMap.keys()) {
    if (!nextNodeMap.has(id)) removed += 1;
  }

  return {
    added,
    removed,
    modified,
    edgeDelta: nextEdges.length - currentEdges.length,
    addedLabels,
  };
}

function clampScore(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  return Math.max(0, Math.min(100, Math.round(num)));
}

function sanitizeScore(rawScore) {
  if (!rawScore || typeof rawScore !== 'object') return null;
  const reliability = clampScore(rawScore.reliability);
  const security = clampScore(rawScore.security);
  const scalability = clampScore(rawScore.scalability);
  const cost = clampScore(rawScore.cost);
  if ([reliability, security, scalability, cost].some((v) => v === null)) return null;
  const overall = clampScore(rawScore.overall) ?? Math.round((reliability + security + scalability + cost) / 4);
  return { overall, reliability, security, scalability, cost };
}

function parseJsonResponse(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '');
  return JSON.parse(cleaned);
}

// @route   POST /api/ai/teach
// @desc    Advanced AI System Architect, Auditor, Capacity Planner & Mentor
router.post('/teach', authenticateToken, aiRateLimit, async (req, res) => {
  try {
    const {
      question,
      projectName,
      nodes = [],
      edges = [],
      findings = [],
      selectedNode = null,
      history = [],
      attachments: rawAttachments = [],
      mode: rawMode = 'architect',
      scaleTarget: rawScale = '100k',
    } = req.body || {};

    const mode = VALID_MODES.has(rawMode) ? rawMode : 'architect';
    const scaleTarget = VALID_SCALES.has(rawScale) ? rawScale : '100k';

    const validatedAttachments = validateImageAttachments(rawAttachments);
    if (validatedAttachments.error) {
      return res.status(400).json({
        success: false,
        error: 'ValidationError',
        message: validatedAttachments.error,
      });
    }
    const attachments = validatedAttachments.value;

    const trimmedQuestion = typeof question === 'string' ? question.trim() : '';
    if ((!trimmedQuestion && attachments.length === 0) || trimmedQuestion.length > 2_500) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Please enter a question or attach an image (prompt up to 2,500 characters).',
      });
    }
    const effectiveQuestion =
      trimmedQuestion ||
      'Analyze the attached image(s) in the context of system design. Explain the components, data flow, potential issues, and improvements.';

    const graph = normalizeArchitectureGraph(nodes, edges);
    if (graph.errors) {
      return res.status(400).json({
        success: false,
        error: 'ValidationError',
        message: graph.errors[0],
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return res.status(503).json({
        success: false,
        error: 'AiServiceUnavailable',
        message: config.isProduction
          ? 'AI Architect is not configured for this environment.'
          : 'GEMINI_API_KEY is not set in backend/.env. Add your Google AI Studio key and restart the backend.',
      });
    }

    const archContext = buildArchitectureSummary({
      projectName,
      nodes: graph.value.nodes,
      edges: graph.value.edges,
      findings,
      selectedNode,
      scaleTarget,
    });

    const validNodeIds = new Set(graph.value.nodes.map((n) => n.id));

    const systemInstruction = [
      'You are Threadline AI — a Principal Distributed Systems Architect, Security Reviewer, and clear mentor.',
      'Be concrete, concise, and opinionated like a real staff engineer. Use **bold** sparingly for key terms and short bullets.',
      '',
      MODE_INSTRUCTIONS[mode],
      '',
      'Return STRICT valid JSON matching this schema:',
      '{',
      '  "reply": "Sharp, structured response using short paragraphs/bullets.",',
      '  "actionType": "none" | "replace_canvas" | "apply_fix" | "patch_nodes",',
      '  "score": { "overall": 0-100, "reliability": 0-100, "security": 0-100, "scalability": 0-100, "cost": 0-100 },',
      '  "capacityEstimate": { "rps": "~1,500 peak RPS", "storage": "~400 GB/yr", "monthlyCost": "$650 - $1,100/mo", "bottleneck": "Primary DB writes" },',
      '  "flawsFound": [{ "severity": "critical"|"warning"|"info", "category": "security"|"reliability"|"scalability"|"cost"|"observability"|"architecture", "title": "...", "reason": "...", "fix": "...", "affectedNodeIds": ["existing-id"] }],',
      '  "tradeoffs": [{ "decision": "...", "pros": "...", "cons": "...", "alternative": "..." }],',
      '  "followUps": ["3 short, specific next-step prompts tailored to this canvas"],',
      '  "nodes": [{ "id": "n1", "data": { "label": "...", "type": "gateway", "technology": "Envoy", "instances": 3, "rateLimited": true } }],',
      '  "edges": [{ "id": "e1", "source": "n1", "target": "n2", "label": "HTTPS" }]',
      '}',
      '',
      `Valid node data.type values ONLY: ${VALID_NODE_TYPES.join(', ')}.`,
      'Rules:',
      '- Leave `nodes` and `edges` as [] when `actionType` is "none".',
      '- Set `score` and `capacityEstimate` to null only if completely irrelevant (e.g., pure vocabulary question on an empty canvas).',
      '- Every `affectedNodeIds` entry should reference an actual node id from the current canvas when reviewing existing nodes.',
      '- Keep `followUps` strictly actionable and specific to this exact system (max 3 items, each under 65 chars).',
      '- If the user attaches image(s) (architecture diagrams, whiteboard sketches, screenshots, or errors), carefully analyze them directly. If asked to recreate or improve the diagram in an image, return it in `nodes` and `edges` with `actionType: "replace_canvas"` or `"patch_nodes"`.',
      '- Note: The backend automatically computes optimal non-overlapping x/y coordinates, so focus on clean node IDs, rich technology names, accurate instance counts, and meaningful edge labels.',
    ].join('\n');

    const contents = [];
    for (const msg of (Array.isArray(history) ? history : []).slice(-10)) {
      if (!msg?.content || typeof msg.content !== 'string') continue;
      contents.push({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content.slice(0, 1_500) }],
      });
    }

    const userParts = [
      {
        text: `Current Threadline Canvas Context:\n${archContext}\n\nUser Request: ${effectiveQuestion}`,
      },
      ...attachments.map((img) => ({
        inline_data: {
          mime_type: img.mimeType,
          data: img.data,
        },
      })),
    ];

    contents.push({
      role: 'user',
      parts: userParts,
    });

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: mode === 'audit' ? 0.2 : mode === 'scale' ? 0.25 : 0.4,
          maxOutputTokens: 4096,
          responseMimeType: 'application/json',
        },
      }),
    });

    const geminiData = await geminiRes.json();

    if (!geminiRes.ok) {
      const upstreamMsg = geminiData?.error?.message || 'Gemini API request failed';
      console.error('[AI Architect Upstream Error]:', geminiRes.status, upstreamMsg);
      return res.status(geminiRes.status >= 500 ? 502 : 400).json({
        success: false,
        error: 'GeminiApiError',
        message: config.isProduction
          ? 'Unable to process AI request right now.'
          : upstreamMsg,
      });
    }

    const rawText =
      geminiData?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join('\n') || '';

    let parsed = null;
    try {
      parsed = parseJsonResponse(rawText);
    } catch {
      parsed = { reply: rawText || 'I could not generate a structured response right now.', actionType: 'none' };
    }

    const rawAction = ['replace_canvas', 'apply_fix', 'patch_nodes'].includes(parsed.actionType)
      ? parsed.actionType
      : 'none';
    const { nodes: safeNodes, edges: safeEdges } =
      rawAction !== 'none' ? sanitizeCanvasPayload(parsed.nodes, parsed.edges) : { nodes: null, edges: null };

    const actionType = safeNodes ? rawAction : 'none';
    const diff = safeNodes ? computeGraphDiff(graph.value.nodes, graph.value.edges, safeNodes, safeEdges || []) : null;

    const capacityEstimate =
      parsed.capacityEstimate && typeof parsed.capacityEstimate === 'object'
        ? {
            rps: String(parsed.capacityEstimate.rps || '').slice(0, 60),
            storage: String(parsed.capacityEstimate.storage || '').slice(0, 60),
            monthlyCost: String(parsed.capacityEstimate.monthlyCost || '').slice(0, 60),
            bottleneck: String(parsed.capacityEstimate.bottleneck || '').slice(0, 90),
          }
        : null;

    const hasCapacity = capacityEstimate && (capacityEstimate.rps || capacityEstimate.monthlyCost || capacityEstimate.storage);

    return res.json({
      success: true,
      mode,
      scaleTarget,
      reply: typeof parsed.reply === 'string' ? parsed.reply.slice(0, 10_000) : 'Here is my analysis.',
      actionType,
      nodes: safeNodes || [],
      edges: safeEdges || [],
      diff,
      score: sanitizeScore(parsed.score),
      capacityEstimate: hasCapacity ? capacityEstimate : null,
      flawsFound: Array.isArray(parsed.flawsFound)
        ? parsed.flawsFound.slice(0, 12).map((flaw) => ({
            severity: ['critical', 'warning', 'info'].includes(flaw?.severity) ? flaw.severity : 'info',
            category: VALID_CATEGORIES.has(flaw?.category) ? flaw.category : 'architecture',
            title: String(flaw?.title || 'Architecture observation').slice(0, 160),
            reason: String(flaw?.reason || '').slice(0, 800),
            fix: String(flaw?.fix || '').slice(0, 800),
            affectedNodeIds: Array.isArray(flaw?.affectedNodeIds)
              ? flaw.affectedNodeIds
                  .map((id) => String(id))
                  .filter((id) => validNodeIds.has(id))
                  .slice(0, 6)
              : [],
          }))
        : [],
      tradeoffs: Array.isArray(parsed.tradeoffs)
        ? parsed.tradeoffs.slice(0, 5).map((t) => ({
            decision: String(t?.decision || '').slice(0, 120),
            pros: String(t?.pros || '').slice(0, 300),
            cons: String(t?.cons || '').slice(0, 300),
            alternative: String(t?.alternative || '').slice(0, 240),
          })).filter((t) => t.decision)
        : [],
      followUps: Array.isArray(parsed.followUps)
        ? parsed.followUps
            .map((item) => String(item || '').trim().slice(0, 85))
            .filter(Boolean)
            .slice(0, 3)
        : [],
    });
  } catch (err) {
    console.error('[AI Architect Error]:', err);
    return res.status(500).json({
      success: false,
      error: 'ServerError',
      message: 'Unable to reach the AI Architect right now.',
    });
  }
});

export default router;
