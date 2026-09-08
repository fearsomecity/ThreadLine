import React from 'react';
import {
  Layers,
  ShieldCheck,
  Play,
  ArrowRight,
  Database,
  Cpu,
  Flame,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export function LandingPage({ onLaunchEditor, onOpenDashboard }) {
  return (
    <div className="min-h-full bg-dark-950 text-slate-200 flex flex-col select-none">
      {/* Hero Section */}
      <section className="relative px-6 py-16 md:py-24 overflow-hidden max-w-5xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-dark-700 bg-dark-900 text-xs font-mono text-slate-400 mb-5">
          <Zap className="h-3 w-3 text-accent-blue" />
          <span>Architecture Modeling & Deterministic Validation</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-100 max-w-3xl leading-tight">
          Visual System Design for <br />
          <span className="text-accent-blue">
            Distributed Systems
          </span>
        </h1>

        <p className="mt-4 text-sm md:text-base text-slate-400 max-w-xl leading-relaxed">
          Design microservices, databases, caches, and queues on an infinite canvas.
          Validate architectures against deterministic reliability rules and simulate request flows.
        </p>

        {/* Action CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="md"
            variant="accent"
            icon={ArrowRight}
            onClick={onLaunchEditor}
          >
            Launch Visualizer
          </Button>

          <Button
            size="md"
            variant="secondary"
            onClick={onOpenDashboard}
          >
            Explore Projects
          </Button>
        </div>

        {/* Muted Architecture Preview Card */}
        <div className="mt-12 w-full max-w-3xl rounded-xl border border-dark-700 bg-dark-900 p-4 shadow-soft text-left">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-dark-800">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-dark-700 inline-block" />
              <span className="h-2.5 w-2.5 rounded-full bg-dark-700 inline-block" />
              <span className="h-2.5 w-2.5 rounded-full bg-dark-700 inline-block" />
              <span className="ml-2 font-mono text-[11px] text-slate-500">
                system-spec.v1.json
              </span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-dark-850 text-accent-emerald border border-dark-700">
              Deterministic Engine Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 py-2">
            <div className="p-2.5 rounded border border-dark-800 bg-dark-850">
              <div className="text-[9px] font-mono text-slate-400">EDGE</div>
              <div className="font-medium text-xs text-slate-200 mt-0.5">Cloudflare CDN</div>
              <div className="text-[10px] text-slate-500 font-mono mt-1.5">Edge Cache + WAF</div>
            </div>

            <div className="p-2.5 rounded border border-dark-800 bg-dark-850">
              <div className="text-[9px] font-mono text-slate-400">SERVICE</div>
              <div className="font-medium text-xs text-slate-200 mt-0.5">Order Service</div>
              <div className="text-[10px] text-slate-500 font-mono mt-1.5">4 Replicas (HA)</div>
            </div>

            <div className="p-2.5 rounded border border-dark-800 bg-dark-850">
              <div className="text-[9px] font-mono text-slate-400">CACHE</div>
              <div className="font-medium text-xs text-slate-200 mt-0.5">Redis Cluster</div>
              <div className="text-[10px] text-slate-500 font-mono mt-1.5">Read-Through</div>
            </div>

            <div className="p-2.5 rounded border border-dark-800 bg-dark-850">
              <div className="text-[9px] font-mono text-slate-400">DATABASE</div>
              <div className="font-medium text-xs text-slate-200 mt-0.5">PostgreSQL</div>
              <div className="text-[10px] text-accent-rose font-mono mt-1.5">⚠️ 1 Inst (SPOF)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="px-6 py-12 border-t border-dark-800 bg-dark-900/30">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-lg border border-dark-700 bg-dark-900 shadow-soft">
            <div className="p-2 rounded bg-dark-800 text-slate-300 w-fit mb-3 border border-dark-700">
              <Layers className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-medium text-slate-200">System Design Canvas</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Draggable primitives for API gateways, microservices, caches, and relational databases.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-dark-700 bg-dark-900 shadow-soft">
            <div className="p-2 rounded bg-dark-800 text-slate-300 w-fit mb-3 border border-dark-700">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-medium text-slate-200">Deterministic Validation</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Static analysis catching single points of failure, unshielded edges, and deep synchronous chains.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-dark-700 bg-dark-900 shadow-soft">
            <div className="p-2 rounded bg-dark-800 text-slate-300 w-fit mb-3 border border-dark-700">
              <Play className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-medium text-slate-200">Request Flow Simulation</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Trace request traversal across directed graph edges with animated packets and latency estimation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
