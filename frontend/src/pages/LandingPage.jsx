import React from 'react';
import {
  Layers,
  ShieldCheck,
  Play,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export function LandingPage({ onLaunchEditor, onOpenDashboard }) {
  return (
    <div className="min-h-full bg-chatgpt-black text-chatgpt-text flex flex-col select-none">
      {/* Hero Section */}
      <section className="relative px-6 py-16 md:py-24 overflow-hidden max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-chatgpt-green/30 bg-chatgpt-green/10 text-xs font-mono text-chatgpt-green mb-5">
          <Zap className="h-3 w-3 text-chatgpt-green" />
          <span>Architecture Modeling & Validation</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-medium tracking-tight text-white max-w-3xl leading-tight">
          Visual System Design for <br />
          <span className="text-chatgpt-muted">
            Distributed Systems
          </span>
        </h1>

        <p className="mt-4 text-sm md:text-base text-chatgpt-muted max-w-lg leading-relaxed">
          Design microservices, databases, caches, and queues on an infinite canvas.
          Validate architectures against deterministic reliability rules and simulate request flows.
        </p>

        {/* Action CTAs */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="md"
            variant="gpt"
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
      </section>

      {/* Feature Section */}
      <section className="px-6 py-12 border-t border-white/[0.08] bg-chatgpt-sidebar">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl border border-chatgpt-border bg-chatgpt-card shadow-chatgpt">
            <div className="p-2 rounded-xl bg-chatgpt-green/10 text-chatgpt-green border border-chatgpt-green/20 w-fit mb-2.5">
              <Layers className="h-4 w-4" />
            </div>
            <h3 className="text-xs font-medium text-white">System Design Canvas</h3>
            <p className="text-[11px] text-chatgpt-muted mt-1 leading-relaxed">
              Draggable primitives for API gateways, microservices, caches, and relational databases.
            </p>
          </div>

          <div className="p-4 rounded-2xl border border-chatgpt-border bg-chatgpt-card shadow-chatgpt">
            <div className="p-2 rounded-xl bg-chatgpt-green/10 text-chatgpt-green border border-chatgpt-green/20 w-fit mb-2.5">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h3 className="text-xs font-medium text-white">Deterministic Validation</h3>
            <p className="text-[11px] text-chatgpt-muted mt-1 leading-relaxed">
              Static analysis catching single points of failure, unshielded edges, and deep synchronous chains.
            </p>
          </div>

          <div className="p-4 rounded-2xl border border-chatgpt-border bg-chatgpt-card shadow-chatgpt">
            <div className="p-2 rounded-xl bg-chatgpt-green/10 text-chatgpt-green border border-chatgpt-green/20 w-fit mb-2.5">
              <Play className="h-4 w-4" />
            </div>
            <h3 className="text-xs font-medium text-white">Request Flow Simulation</h3>
            <p className="text-[11px] text-chatgpt-muted mt-1 leading-relaxed">
              Trace request traversal across directed graph edges with animated packets and latency estimation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
