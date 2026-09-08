import React from 'react';
import {
  Layers,
  ShieldCheck,
  Play,
  Share2,
  ArrowRight,
  Database,
  Cpu,
  Flame,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export function LandingPage({ onLaunchEditor, onOpenDashboard, onGoToLogin }) {
  return (
    <div className="min-h-full bg-dark-950 text-slate-100 flex flex-col">
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-28 overflow-hidden max-w-6xl mx-auto text-center flex flex-col items-center">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-600/15 blur-[120px] pointer-events-none -z-10 rounded-full" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-dark-700 bg-dark-900/80 text-xs font-mono text-slate-300 mb-6 shadow-sm">
          <Zap className="h-3.5 w-3.5 text-accent-cyan" />
          <span>Turn static diagrams into executable, validated architectures</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-tight md:leading-tight">
          Visual System Design & <br />
          <span className="bg-gradient-to-r from-brand-500 via-accent-cyan to-accent-violet bg-clip-text text-transparent">
            Architecture Validation
          </span>
        </h1>

        <p className="mt-5 text-base md:text-lg text-slate-400 max-w-2xl leading-relaxed">
          Like Figma for distributed systems. Place clients, microservices, caches, and queues on an infinite canvas.
          Validate against deterministic reliability rules and simulate real-time request flows.
        </p>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            variant="accent"
            icon={ArrowRight}
            onClick={onLaunchEditor}
          >
            Launch Visualizer
          </Button>

          <Button
            size="lg"
            variant="secondary"
            onClick={onOpenDashboard}
          >
            Explore Projects
          </Button>
        </div>

        {/* Interactive Architecture Mock Banner */}
        <div className="mt-14 w-full max-w-4xl rounded-2xl border border-dark-800 bg-dark-900/90 p-4 shadow-2xl relative overflow-hidden text-left">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-dark-800">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-accent-rose/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-accent-amber/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-accent-emerald/80 inline-block" />
              <span className="ml-3 font-mono text-xs text-slate-400">
                system-architecture-spec.v1.json
              </span>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/30">
              Deterministic Engine Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 py-4">
            <div className="p-3 rounded-lg bg-dark-850 border border-dark-700">
              <div className="text-[10px] font-mono text-accent-cyan">EDGE</div>
              <div className="font-semibold text-xs text-white mt-1">Cloudflare CDN</div>
              <div className="text-[11px] text-slate-400 font-mono mt-2">DDoS + Rate Limit</div>
            </div>

            <div className="p-3 rounded-lg bg-dark-850 border border-dark-700">
              <div className="text-[10px] font-mono text-accent-violet">COMPUTE</div>
              <div className="font-semibold text-xs text-white mt-1">Order Service</div>
              <div className="text-[11px] text-slate-400 font-mono mt-2">4 Replicas (HA)</div>
            </div>

            <div className="p-3 rounded-lg bg-dark-850 border border-dark-700">
              <div className="text-[10px] font-mono text-accent-rose">CACHE</div>
              <div className="font-semibold text-xs text-white mt-1">Redis Cluster</div>
              <div className="text-[11px] text-slate-400 font-mono mt-2">Read-Through</div>
            </div>

            <div className="p-3 rounded-lg bg-dark-850 border border-dark-700">
              <div className="text-[10px] font-mono text-blue-400">DATABASE</div>
              <div className="font-semibold text-xs text-white mt-1">PostgreSQL 16</div>
              <div className="text-[11px] text-accent-rose font-mono mt-2 flex items-center gap-1">
                <span>⚠️ 1 Inst (SPOF)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-6 py-16 border-t border-dark-800 bg-dark-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Engineered for Production Architects
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              Beyond simple drawing: turn system boxes into validated specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-dark-800 bg-dark-900/60">
              <div className="p-2.5 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 w-fit mb-4">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">Visual Infinite Canvas</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Smooth drag-and-drop primitives for Cloudfront, Kong, Microservices, Redis, Kafka, and PostgreSQL with customizable topologies.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-dark-800 bg-dark-900/60">
              <div className="p-2.5 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan w-fit mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">Deterministic Rules Engine</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Automatic static analysis detecting Single Points of Failure, unprotected public edges, un-cached high-read paths, and sync latency chains.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-dark-800 bg-dark-900/60">
              <div className="p-2.5 rounded-lg bg-accent-violet/10 border border-accent-violet/20 text-accent-violet w-fit mb-4">
                <Play className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-white">Request Flow Simulation</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Trace packets and request flows across directed edges with animated token traversal, latency budgets, and failure resilience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
