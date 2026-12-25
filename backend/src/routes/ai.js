import express from 'express';
import { authenticateToken } from './auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { config } from '../config/env.js';
import { normalizeArchitectureGraph } from '../utils/validation.js';

const router = express.Router();
const aiRateLimit = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 20,
  keyPrefix: 'ai-teacher',
});

const GEMINI_MODEL = 'gemini-3.5-flash-lite';

const VALID_NODE_TYPES = [
  'client', 'dns', 'cdn', 'waf', 'gateway', 'loadbalancer', 'websocket',
  'compute', 'microservice', 'serverless', 'k8s', 'graphql', 'worker', 'ai',
  'database', 'nosql', 'cache', 'vectordb', 'storage', 'analytics', 'search', 'timeseries',
  'queue', 'streaming', 'notification',
  'auth', 'observability', 'vault',
  'github', 'cicd', 'registry', 'terraform',
];

function buildArchitectureSummary({ projectName, nodes = [], edges = [], findings = [], selectedNode = null }) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const nodeLines = nodes.slice(0, 40).map((n) => {
    const d = n.data || {};
    const extras = [];
    if (d.technology) extras.push(d.technology);
    if (d.instances !== undefined) extras.push(`${d.instances}x`);
    if (d.rateLimited) extras.push('rate-limited');
    return `- id="${n.id}" "${d.label || n.id}" (type: ${d.type || d.category || 'component'}${extras.length ? ', ' + extras.join(', ') : ''})`;
  });

  const edgeLines = edges.slice(0, 50).map((e) => {
    const src = nodeMap.get(e.source)?.data?.label || e.source;
    const tgt = nodeMap.get(e.target)?.data?.label || e.target;
    return `- "${src}" (${e.source}) -> "${tgt}" (${e.target})${e.label ? ` [${e.label}]` : ''}`;
  });

  const findingLines = findings.slice(0, 15).map(
    (f) => `- [${(f.severity || 'info').toUpperCase()}] ${f.title}: ${f.explanation}`
  );

  const selectedLine = selectedNode
    ? `"${selectedNode.data?.label || selectedNode.id}" (id=${selectedNode.id}, type: ${selectedNode.data?.type || 'component'}, tech: ${selectedNode.data?.technology || 'Standard'}, instances: ${selectedNode.data?.instances ?? 1})`
    : 'None';

  return [
    `Project: "${projectName || 'Untitled Architecture'}"`,
    `Selected Component: ${selectedLine}`,
    `Components (${nodes.length}):\n${nodeLines.length ? nodeLines.join('\n') : '(empty canvas)'}`,
    `Connections (${edges.length}):\n${edgeLines.length ? edgeLines.join('\n') : '(no connections yet)'}`,
    `Static Rule Warnings (${findings.length}):\n${findingLines.length ? findingLines.join('\n') : '(none)'}`,
  ].join('\n\n');
}

function sanitizeCanvasPayload(rawNodes, rawEdges) {
  if (!Array.isArray(rawNodes) || rawNodes.length === 0) {
    return { nodes: null, edges: null };
  }

  const validSet = new Set(VALID_NODE_TYPES);
  const nodeIds = new Set();

  const nodes = rawNodes.map((n, idx) => {
    const id = String(n?.id || `ai_node_${idx + 1}`);
    nodeIds.add(id);
    const rawType = String(n?.data?.type || n?.type || 'microservice').toLowerCase();
    const safeType = validSet.has(rawType) ? rawType : 'microservice';
    const x = Number.isFinite(Number(n?.position?.x)) ? Number(n.position.x) : 80 + (idx % 4) * 260;
    const y = Number.isFinite(Number(n?.position?.y)) ? Number(n.position.y) : 120 + Math.floor(idx / 4) * 180;

    return {
      id,
      type: 'customNode',
      position: { x, y },
      zIndex: 10,
      data: {
        label: String(n?.data?.label || safeType),
        type: safeType,
        category: safeType,
        technology: String(n?.data?.technology || 'Standard'),
        instances: Math.max(1, Number(n?.data?.instances) || 2),
        rateLimited: Boolean(n?.data?.rateLimited ?? (safeType === 'gateway' || safeType === 'waf')),
      },
    };
  });

  const edges = (Array.isArray(rawEdges) ? rawEdges : [])
    .filter((e) => e?.source && e?.target && nodeIds.has(String(e.source)) && nodeIds.has(String(e.target)))
    .map((e, idx) => ({
      id: String(e.id || `ai_edge_${idx + 1}_${e.source}_${e.target}`),
      source: String(e.source),
      target: String(e.target),
      label: e.label ? String(e.label) : undefined,
      animated: true,
      style: { stroke: '#737373', strokeWidth: 1.5 },
    }));

  return { nodes, edges };
}

// @route   POST /api/ai/teach
// @desc    AI System Design Teacher, Architect & Flaw Reviewer powered by Gemini REST API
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
    } = req.body || {};

    if (!question || typeof question !== 'string' || !question.trim() || question.trim().length > 2_000) {
      return res.status(400).json({
        success: false,
        error: 'BadRequest',
        message: 'Please enter a question or requirement for the AI Teacher.',
      });
    }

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
          ? 'AI Teacher is not configured for this environment.'
          : 'GEMINI_API_KEY is not set in backend/.env. Add your Google AI Studio key and restart the backend.',
      });
    }

    const archContext = buildArchitectureSummary({
      projectName,
      nodes: graph.value.nodes,
      edges: graph.value.edges,
      findings,
      selectedNode,
    });

    const systemInstruction = [
      'You are Threadline AI Teacher & System Architect — a friendly, practical distributed systems mentor.',
      'You can do THREE things:',
      '1. TEACH & CLEAR DOUBTS: Explain concepts simply using real-world analogies and short bullet points.',
      '2. DESIGN & CREATE SYSTEMS: When the user asks to design, create, or build an architecture (e.g. "design an e-commerce app", "build a chat system"), generate a clean, beginner-friendly explanation AND output the complete architecture in `nodes` and `edges` with `actionType: "replace_canvas"`.',
      '3. FIND BUGS, FLAWS & FIX THEM: When the user asks to review, audit, or find bugs/flaws in their design (or based on their scale/security requirements), identify real architectural flaws (missing auth, missing cache, SPOF, no async queue, missing observability/monitoring, tight coupling, security gaps) in `flawsFound`. If they ask to fix them, set `actionType: "apply_fix"` and return the improved `nodes` and `edges`.',
      '',
      'Always respond with valid JSON matching this exact schema:',
      '{',
      '  "reply": "Clear, beginner-friendly explanation with short bullet points and 1 helpful follow-up question.",',
      '  "actionType": "none" | "replace_canvas" | "apply_fix",',
      '  "flawsFound": [{ "severity": "critical" | "warning" | "info", "title": "...", "reason": "...", "fix": "..." }],',
      '  "nodes": [{ "id": "n1", "position": { "x": 80, "y": 180 }, "data": { "label": "...", "type": "gateway", "technology": "...", "instances": 2, "rateLimited": true } }],',
      '  "edges": [{ "id": "e1", "source": "n1", "target": "n2", "label": "HTTPS" }]',
      '}',
      '',
      `Valid node data.type values ONLY: ${VALID_NODE_TYPES.join(', ')}.`,
      'When generating nodes, lay them out cleanly left-to-right (x: 80, 340, 600, 860, 1120; y: 80, 240, 400) so nothing overlaps. Leave `nodes` and `edges` as [] when actionType is "none".',
    ].join('\n');

    const contents = [];
    for (const msg of (Array.isArray(history) ? history : []).slice(-8)) {
      if (!msg?.content || typeof msg.content !== 'string') continue;
      contents.push({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content.slice(0, 1_200) }],
      });
    }

    contents.push({
      role: 'user',
      parts: [
        {
          text: `Current Threadline Canvas Context:\n${archContext}\n\nUser Request: ${question.trim()}`,
        },
      ],
    });

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const geminiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 2048,
          responseMimeType: 'application/json',
        },
      }),
    });

    const geminiData = await geminiRes.json();

    if (!geminiRes.ok) {
      const upstreamMsg = geminiData?.error?.message || 'Gemini API request failed';
      console.error('[AI Teacher Upstream Error]:', geminiRes.status, upstreamMsg);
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
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reply: rawText || 'I could not generate a response right now.', actionType: 'none' };
    }

    const actionType = ['replace_canvas', 'apply_fix'].includes(parsed.actionType)
      ? parsed.actionType
      : 'none';
    const { nodes: safeNodes, edges: safeEdges } =
      actionType !== 'none' ? sanitizeCanvasPayload(parsed.nodes, parsed.edges) : { nodes: null, edges: null };

    return res.json({
      success: true,
      reply: typeof parsed.reply === 'string' ? parsed.reply.slice(0, 8_000) : 'Here is what I found.',
      actionType: safeNodes ? actionType : 'none',
      nodes: safeNodes || [],
      edges: safeEdges || [],
      flawsFound: Array.isArray(parsed.flawsFound)
        ? parsed.flawsFound.slice(0, 12).map((flaw) => ({
            severity: ['critical', 'warning', 'info'].includes(flaw?.severity) ? flaw.severity : 'info',
            title: String(flaw?.title || 'Architecture observation').slice(0, 160),
            reason: String(flaw?.reason || '').slice(0, 800),
            fix: String(flaw?.fix || '').slice(0, 800),
          }))
        : [],
    });
  } catch (err) {
    console.error('[AI Teacher Error]:', err);
    return res.status(500).json({
      success: false,
      error: 'ServerError',
      message: 'Unable to reach the AI Teacher right now.',
    });
  }
});

export default router;
