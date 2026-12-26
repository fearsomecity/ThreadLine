import React, { useEffect, useRef } from 'react';
import {
  Layers,
  ShieldCheck,
  Share2,
  ArrowRight,
  Linkedin,
  Mail,
  Bot,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PixelHeroHeading } from '../components/ui/PixelHeroHeading';
import { ThreadlineWeaveMark } from '../components/ui/ThreadlineWeaveMark';
import { HeroArchitecturePreview } from '../components/landing/HeroArchitecturePreview';
import { ComponentLogo } from '../components/icons/ComponentLogos';

const ECOSYSTEM_STACK = [
  { type: 'k8s', tech: 'Kubernetes', label: 'Kubernetes' },
  { type: 'database', tech: 'PostgreSQL 16', label: 'PostgreSQL' },
  { type: 'cache', tech: 'Redis 7', label: 'Redis' },
  { type: 'streaming', tech: 'Apache Kafka', label: 'Kafka' },
  { type: 'cdn', tech: 'Cloudflare', label: 'Cloudflare' },
  { type: 'registry', tech: 'Docker', label: 'Docker' },
  { type: 'nosql', tech: 'MongoDB', label: 'MongoDB' },
  { type: 'graphql', tech: 'GraphQL', label: 'GraphQL' },
  { type: 'terraform', tech: 'Terraform', label: 'Terraform' },
  { type: 'ai', tech: 'vLLM / OpenAI', label: 'LLM Inference' },
  { type: 'vectordb', tech: 'Pinecone', label: 'Vector DB' },
  { type: 'github', tech: 'GitHub', label: 'GitHub' },
];

export function LandingPage({
  user,
  onLaunchEditor,
  onOpenDashboard,
  onGoToLogin,
  onGoToRegister,
}) {
  const backdropRef = useRef(null);
  const scrollFrameRef = useRef(null);

  const handleScroll = (e) => {
    if (scrollFrameRef.current) return;
    const scrollTop = e.currentTarget.scrollTop;
    scrollFrameRef.current = window.requestAnimationFrame(() => {
      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(0, ${scrollTop * -0.22}px, 0) scale(1.08)`;
      }
      scrollFrameRef.current = null;
    });
  };

  useEffect(() => () => {
    if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current);
  }, []);

  const primaryAction = user ? onLaunchEditor : onGoToRegister;

  return (
    <div
      onScroll={handleScroll}
      className="relative min-h-full flex-1 overflow-y-auto overflow-x-hidden bg-[#0d0d0d] text-chatgpt-text flex flex-col select-none"
    >
      {/* Full-bleed Parallax Particle Video Background */}
      <div className="sticky top-0 h-0 w-full z-0 pointer-events-none overflow-visible">
        <div
          ref={backdropRef}
          className="absolute top-0 left-0 w-full h-[110vh] overflow-hidden pointer-events-none"
          style={{
            transform: 'translate3d(0, 0, 0) scale(1.08)',
            willChange: 'transform',
          }}
        >
          <video
            src="/hero-preview.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="w-full h-full object-cover opacity-65 mix-blend-screen"
          />

          {/* Seamless ambient depth overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-[#0d0d0d]/90" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/80 via-transparent to-[#0d0d0d]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(13,13,13,0)_20%,_#0d0d0d_85%)]" />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 px-5 sm:px-6 pt-28 pb-14 sm:pt-32 md:pt-36 md:pb-18 max-w-6xl mx-auto text-center flex flex-col items-center w-full">
        {/* Interactive Pixel Hover Heading */}
        <PixelHeroHeading />

        <p className="mt-5 text-sm md:text-base text-neutral-300 max-w-xl leading-relaxed drop-shadow-sm">
          Design microservices, databases, caches, and queues on an infinite canvas.
          Validate architectures against deterministic reliability rules and distributed system best practices.
        </p>

        {/* Action CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          {user ? (
            <>
              <Button
                size="md"
                variant="gpt"
                icon={ArrowRight}
                onClick={onLaunchEditor}
                className="!bg-white !text-neutral-900 hover:!bg-neutral-200 shadow-lg font-medium px-5"
              >
                Launch Visualizer
              </Button>

              <Button
                size="md"
                variant="secondary"
                onClick={onOpenDashboard}
                className="border-neutral-700/80 bg-neutral-900/80 backdrop-blur hover:border-neutral-500 text-white"
              >
                Explore Projects
              </Button>
            </>
          ) : (
            <>
              <Button
                size="md"
                variant="gpt"
                onClick={onGoToRegister}
                icon={ArrowRight}
                className="!bg-white !text-neutral-900 hover:!bg-neutral-200 shadow-lg font-medium px-5"
              >
                Get Started Free
              </Button>

              <Button
                size="md"
                variant="secondary"
                onClick={onGoToLogin}
                className="border-neutral-700/80 bg-neutral-900/80 backdrop-blur hover:border-neutral-500 text-white"
              >
                Sign In to Workspace
              </Button>
            </>
          )}
        </div>

        {/* Interactive Architecture Preview */}
        <HeroArchitecturePreview onTryAction={primaryAction} />
      </section>

      {/* Infrastructure and capabilities */}
      <section className="relative z-10 px-5 sm:px-6 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-dashed border-rose-400/20 bg-[#121317]/90 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
            <ThreadlineWeaveMark className="pointer-events-none absolute right-3 top-3 h-4 w-4 opacity-50" />
            <ThreadlineWeaveMark className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 rotate-180 opacity-50" />
            <div className="p-5 sm:p-7 md:p-9">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-sky-300/70">Infrastructure</p>
                  <h2 className="text-base font-semibold text-white sm:text-lg">Built-in Infrastructure Primitives</h2>
                </div>
                <span className="text-xs text-neutral-500">Edge, Compute, Data, Messaging, AI &amp; DevOps</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {ECOSYSTEM_STACK.map((item) => (
                  <div
                    key={item.label}
                    className="group flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/50">
                      <ComponentLogo type={item.type} technology={item.tech} label={item.label} className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-medium text-neutral-300 transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="my-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-indigo-300/70">Capabilities</p>
                  <h2 className="text-base font-semibold text-white sm:text-lg">Everything to design with confidence</h2>
                </div>
                <span className="text-xs text-neutral-500">Design, validate, and share</span>
              </div>

              <div className="mt-4">
                <div className="group flex items-start gap-4 border-t border-white/[0.07] py-5">
                  <div className="mt-0.5 shrink-0 rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-2.5 text-indigo-300">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">Visual Topology Canvas</h3>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-neutral-400">
                      Drag gateways, microservices, caches, queues, and databases onto an infinite canvas with cloud VPC &amp; subnet boundaries.
                    </p>
                  </div>
                  <span className="hidden pt-1 font-mono text-[10px] tracking-[0.18em] text-indigo-200/45 sm:block">01</span>
                </div>

                <div className="group flex items-start gap-4 border-t border-white/[0.07] py-5">
                  <div className="mt-0.5 shrink-0 rounded-xl border border-amber-400/20 bg-amber-500/10 p-2.5 text-amber-300">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">Deterministic Rule Audit</h3>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-neutral-400">
                      Static analysis catches single points of failure, missing edge rate limits, uncached DB hotspots, and deep synchronous chains.
                    </p>
                  </div>
                  <span className="hidden pt-1 font-mono text-[10px] tracking-[0.18em] text-amber-200/45 sm:block">02</span>
                </div>

                <div className="group flex items-start gap-4 border-t border-white/[0.07] py-5">
                  <div className="mt-0.5 shrink-0 rounded-xl border border-purple-400/20 bg-purple-500/10 p-2.5 text-purple-300">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">AI System Teacher</h3>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-neutral-400">
                      Generate starting architectures from plain requirements or ask for targeted reliability fixes right inside the editor.
                    </p>
                  </div>
                  <span className="hidden pt-1 font-mono text-[10px] tracking-[0.18em] text-purple-200/45 sm:block">03</span>
                </div>

                <div className="group flex items-start gap-4 border-t border-white/[0.07] py-5 last:pb-0">
                  <div className="mt-0.5 shrink-0 rounded-xl border border-teal-400/20 bg-teal-500/10 p-2.5 text-teal-300">
                    <Share2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">Read-Only Share Links</h3>
                    <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-neutral-400">
                      Share architecture diagrams with teammates and reviewers using read-only links without exposing edit access.
                    </p>
                  </div>
                  <span className="hidden pt-1 font-mono text-[10px] tracking-[0.18em] text-teal-200/45 sm:block">04</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Connect Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-neutral-800/80 bg-[#0d0d0d]/95 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">Aditya Sharma</p>
            <p className="text-xs text-neutral-500 mt-0.5">Want to connect?</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href="https://linkedin.com/in/aditya-sharma097"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-neutral-800 hover:border-[#0a66c2]/50 hover:bg-[#0a66c2]/8 text-neutral-300 hover:text-white text-xs font-medium transition-all duration-200"
            >
              <Linkedin style={{ width: '14px', height: '14px', color: '#0a66c2' }} />
              LinkedIn
            </a>
            <a
              href="mailto:sharma.adi1217@gmail.com"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-neutral-800 hover:border-neutral-600 hover:bg-white/5 text-neutral-300 hover:text-white text-xs font-medium transition-all duration-200"
            >
              <Mail style={{ width: '14px', height: '14px' }} />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
