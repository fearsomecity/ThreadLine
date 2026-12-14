import React, { useEffect, useRef } from 'react';
import {
  Layers,
  ShieldCheck,
  Share2,
  ArrowRight,
  Github,
  Linkedin,
  Globe,
  ExternalLink,
  Mail,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PixelHeroHeading } from '../components/ui/PixelHeroHeading';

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
      <section className="relative z-10 px-5 sm:px-6 pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24 max-w-4xl mx-auto text-center flex flex-col items-center w-full">
        {/* Interactive Pixel Hover Heading */}
        <PixelHeroHeading />

        <p className="mt-5 text-sm md:text-base text-neutral-300 max-w-lg leading-relaxed drop-shadow-sm">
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

        {/* Seamless Feature Indicators (No Box) */}
        <div className="mt-10 pt-8 border-t border-white/5 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-center max-w-2xl">
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold text-neutral-200 tracking-wide">Interactive Canvas</span>
            <span className="text-[11px] text-neutral-400 mt-0.5">Drag-and-drop node graph</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold text-neutral-200 tracking-wide">Deterministic Rules</span>
            <span className="text-[11px] text-neutral-400 mt-0.5">Automated architecture audit</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold text-neutral-200 tracking-wide">Topology Sharing</span>
            <span className="text-[11px] text-neutral-400 mt-0.5">Read-only team tokens</span>
          </div>
        </div>
      </section>

      {/* Bottom Section — Features + Developer Connect */}
      <section className="relative z-10 px-6 pt-16 pb-10 border-t border-neutral-800/80 bg-[#121212]/75 backdrop-blur-xl mt-auto">
        {/* Feature cards */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="p-4 rounded-xl border border-neutral-800/90 bg-neutral-900/60 backdrop-blur-sm hover:border-neutral-700/80 transition-all duration-200">
            <div className="p-2 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 w-fit mb-2.5">
              <Layers className="h-4 w-4" />
            </div>
            <h3 className="text-xs font-medium text-white">System Design Canvas</h3>
            <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
              Draggable primitives for API gateways, microservices, caches, and relational databases.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-neutral-800/90 bg-neutral-900/60 backdrop-blur-sm hover:border-neutral-700/80 transition-all duration-200">
            <div className="p-2 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 w-fit mb-2.5">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h3 className="text-xs font-medium text-white">Deterministic Validation</h3>
            <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
              Static analysis catching single points of failure, unshielded edges, and deep synchronous chains.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-neutral-800/90 bg-neutral-900/60 backdrop-blur-sm hover:border-neutral-700/80 transition-all duration-200">
            <div className="p-2 rounded-md bg-teal-500/10 text-teal-400 border border-teal-500/20 w-fit mb-2.5">
              <Share2 className="h-4 w-4" />
            </div>
            <h3 className="text-xs font-medium text-white">Shareable Architecture</h3>
            <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
              Share diagrams with team members and reviewers using secure read-only links and versioned schemas.
            </p>
          </div>
        </div>

        {/* Developer connect strip */}
        <div className="max-w-4xl mx-auto border-t border-neutral-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: name + tagline */}
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-white">Aditya Sharma</p>
            <p className="text-xs text-neutral-500 mt-0.5">Want to connect?</p>
          </div>

          {/* Right: links */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href="https://github.com/fearsomecity"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-neutral-800 hover:border-neutral-600 hover:bg-white/5 text-neutral-300 hover:text-white text-xs font-medium transition-all duration-200"
            >
              <Github style={{ width: '14px', height: '14px' }} />
              GitHub
            </a>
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
              href="https://port-adi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-neutral-800 hover:border-indigo-700/50 hover:bg-indigo-500/5 text-neutral-300 hover:text-white text-xs font-medium transition-all duration-200"
            >
              <Globe style={{ width: '14px', height: '14px', color: '#818cf8' }} />
              Portfolio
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
      </section>
    </div>
  );
}
