import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ComponentLogo } from '../icons/ComponentLogos';
import { ThreadlineWeaveMark } from '../ui/ThreadlineWeaveMark';

const SCENARIOS = [
  {
    id: '3-tier',
    label: '3-Tier Web App',
    nodes: [
      { id: 'cdn', type: 'cdn', name: 'Edge CDN', tech: 'Cloudflare', meta: 'Edge', x: 9, y: 50, color: 'border-orange-500/35 bg-[#1a1412]' },
      { id: 'gw', type: 'gateway', name: 'API Gateway', tech: 'Kong / Envoy', meta: '3x', x: 33, y: 50, color: 'border-purple-500/35 bg-[#181320]' },
      { id: 'svc', type: 'compute', name: 'Core API', tech: 'Node.js', meta: '4x', x: 59, y: 50, color: 'border-rose-500/35 bg-[#1c1317]' },
      { id: 'redis', type: 'cache', name: 'Redis Cache', tech: 'Redis 7', meta: '3x', x: 85, y: 24, color: 'border-red-500/35 bg-[#1c1214]' },
      { id: 'db', type: 'database', name: 'Primary DB', tech: 'PostgreSQL 16', meta: '2x', x: 85, y: 76, color: 'border-indigo-500/35 bg-[#131522]' },
    ],
    edges: [
      { from: 'cdn', to: 'gw' },
      { from: 'gw', to: 'svc' },
      { from: 'svc', to: 'redis' },
      { from: 'svc', to: 'db' },
    ],
    checks: [
      { ok: true, text: 'Rate limiting active on API Gateway' },
      { ok: true, text: 'Cache-aside shielding primary database' },
      { ok: true, text: 'Multi-node PostgreSQL replica configured' },
    ],
  },
  {
    id: 'event',
    label: 'Event-Driven Kafka',
    nodes: [
      { id: 'gw', type: 'gateway', name: 'Ingress GW', tech: 'Envoy', meta: '2x', x: 10, y: 50, color: 'border-purple-500/35 bg-[#181320]' },
      { id: 'ord', type: 'microservice', name: 'Order Service', tech: 'Go gRPC', meta: '3x', x: 35, y: 50, color: 'border-rose-500/35 bg-[#1c1317]' },
      { id: 'kfk', type: 'streaming', name: 'Kafka Bus', tech: 'Apache Kafka', meta: '3x', x: 61, y: 50, color: 'border-sky-500/35 bg-[#111922]' },
      { id: 'wrk', type: 'worker', name: 'Billing Worker', tech: 'Worker', meta: '4x', x: 86, y: 24, color: 'border-amber-500/35 bg-[#1b1711]' },
      { id: 'mdb', type: 'nosql', name: 'Ledger Store', tech: 'MongoDB', meta: '3x', x: 86, y: 76, color: 'border-emerald-500/35 bg-[#111c16]' },
    ],
    edges: [
      { from: 'gw', to: 'ord' },
      { from: 'ord', to: 'kfk' },
      { from: 'kfk', to: 'wrk' },
      { from: 'kfk', to: 'mdb' },
    ],
    checks: [
      { ok: true, text: 'Order and billing decoupled via Kafka' },
      { ok: true, text: '3-broker quorum avoids single point of failure' },
      { ok: true, text: 'No synchronous cascade bottleneck' },
    ],
  },
  {
    id: 'ai-rag',
    label: 'RAG Inference',
    nodes: [
      { id: 'waf', type: 'waf', name: 'Edge WAF', tech: 'Cloudflare', meta: 'WAF', x: 10, y: 50, color: 'border-emerald-500/35 bg-[#111c16]' },
      { id: 'k8s', type: 'k8s', name: 'RAG Router', tech: 'Kubernetes', meta: '4x', x: 36, y: 50, color: 'border-blue-500/35 bg-[#121824]' },
      { id: 'vec', type: 'vectordb', name: 'Vector Index', tech: 'Pinecone', meta: '2x', x: 63, y: 24, color: 'border-indigo-500/35 bg-[#141624]' },
      { id: 'llm', type: 'ai', name: 'LLM Inference', tech: 'vLLM GPU', meta: '2x', x: 63, y: 76, color: 'border-purple-500/35 bg-[#191322]' },
      { id: 'obs', type: 'observability', name: 'Telemetry', tech: 'Prometheus', meta: 'Metrics', x: 87, y: 50, color: 'border-orange-500/35 bg-[#1d1511]' },
    ],
    edges: [
      { from: 'waf', to: 'k8s' },
      { from: 'k8s', to: 'vec' },
      { from: 'k8s', to: 'llm' },
      { from: 'llm', to: 'obs' },
    ],
    checks: [
      { ok: true, text: 'WAF protection active at edge' },
      { ok: true, text: 'Vector retrieval isolated from GPU pool' },
      { ok: false, text: 'Add a semantic cache layer to cut inference load' },
    ],
  },
];

export function HeroArchitecturePreview({ onTryAction }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [hoveredNode, setHoveredNode] = useState(null);

  const scenario = SCENARIOS[scenarioIdx];
  const nodeMap = new Map(scenario.nodes.map((n) => [n.id, n]));
  const passedChecks = scenario.checks.filter((check) => check.ok).length;
  const allChecksPassed = passedChecks === scenario.checks.length;

  return (
    <div className="w-full max-w-5xl mx-auto mt-10">
      <div className="relative rounded-2xl border border-dashed border-rose-400/20 bg-[#121214]/90 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Clean Toolbar Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-white/[0.08] bg-black/30">
          <div className="flex items-center gap-1 p-0.5 rounded-xl bg-white/[0.04] border border-white/[0.07]">
            {SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setHoveredNode(null);
                }}
                className={`px-3 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  idx === scenarioIdx
                    ? 'bg-neutral-800 text-white border border-white/10'
                    : 'text-neutral-400 hover:text-white border border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onTryAction}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white text-neutral-950 hover:bg-neutral-200 text-[11px] font-semibold transition-colors cursor-pointer"
          >
            <span>Open in Canvas</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        {/* Interactive Canvas Area */}
        <div className="relative h-[290px] sm:h-[320px] w-full overflow-hidden bg-[#0f1013]">
          {/* Dot Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />

          {/* Desktop / Tablet Interactive Node Graph */}
          <div className="hidden sm:block relative h-full w-full">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full pointer-events-none">
              {scenario.edges.map((edge) => {
                const src = nodeMap.get(edge.from);
                const tgt = nodeMap.get(edge.to);
                if (!src || !tgt) return null;
                const midX = (src.x + tgt.x) / 2;
                const d = `M ${src.x} ${src.y} C ${midX} ${src.y}, ${midX} ${tgt.y}, ${tgt.x} ${tgt.y}`;
                const highlighted = hoveredNode === edge.from || hoveredNode === edge.to;

                return (
                  <g key={`${edge.from}-${edge.to}`}>
                    <path
                      d={d}
                      fill="none"
                      stroke={highlighted ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.16)'}
                      strokeWidth={highlighted ? '0.55' : '0.4'}
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke={highlighted ? '#93c5fd' : 'rgba(148, 163, 184, 0.55)'}
                      strokeWidth={highlighted ? '0.7' : '0.45'}
                      strokeDasharray="1.8 2.6"
                      className="tl-flow-edge"
                      vectorEffect="non-scaling-stroke"
                    />
                  </g>
                );
              })}
            </svg>

            {scenario.nodes.map((node) => {
              const isHovered = hoveredNode === node.id;
              return (
                <div
                  key={node.id}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-36 rounded-xl border p-2.5 backdrop-blur-md transition-all duration-150 cursor-pointer ${
                    node.color
                  } ${
                    isHovered
                      ? 'scale-105 border-white/40 shadow-[0_14px_32px_rgba(0,0,0,0.7)] z-20'
                      : 'shadow-[0_10px_24px_rgba(0,0,0,0.5)] z-10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[9px] font-medium uppercase tracking-wider text-neutral-400">
                      {node.tech}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-400">
                      {node.meta}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-lg bg-black/45 border border-white/10 flex items-center justify-center shrink-0">
                      <ComponentLogo type={node.type} technology={node.tech} label={node.name} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="text-[11px] font-semibold text-white truncate">{node.name}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Compact Node Grid */}
          <div className="grid sm:hidden grid-cols-2 gap-2.5 p-4 h-full content-center">
            {scenario.nodes.slice(0, 4).map((node) => (
              <div key={node.id} className={`rounded-xl border p-2.5 ${node.color}`}>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-black/45 border border-white/10 flex items-center justify-center shrink-0">
                    <ComponentLogo type={node.type} technology={node.tech} label={node.name} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 text-left">
                    <div className="text-[11px] font-semibold text-white truncate">{node.name}</div>
                    <div className="text-[10px] text-neutral-400 truncate">{node.tech}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rule Audit Footer */}
        <div className="border-t border-white/[0.08] bg-[#101114]/90 px-4 py-3.5 sm:px-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5 md:w-44 md:shrink-0 md:border-r md:border-white/[0.08]">
              {allChecksPassed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              ) : (
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
              )}
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-neutral-500">Rule audit</p>
                <p className="mt-0.5 text-xs font-medium text-neutral-200">
                  {passedChecks} of {scenario.checks.length} checks passed
                </p>
              </div>
            </div>

            <ul className="grid gap-y-2 md:flex-1 md:grid-cols-3 md:divide-x md:divide-white/[0.08]">
              {scenario.checks.map((check, i) => (
                <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-neutral-300 md:px-3 first:md:pl-0 last:md:pr-0">
                  <ThreadlineWeaveMark className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {!check.ok && <span className="mr-1.5 text-amber-400">Review</span>}
                    {check.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
