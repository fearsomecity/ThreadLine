import React from 'react';
import { SphericalBallMark } from '../ui/SphericalBallMark';
import { ComponentLogo } from '../icons/ComponentLogos';

export function AuthSchematicPanel({
  mode = 'login',
  activeStep = 'idle',
  isSubmitting = false,
  onGoHome,
}) {
  const isRegister = mode === 'register';
  const stepActive = isSubmitting || activeStep === 'typing';

  return (
    <div className="relative flex flex-col justify-between p-6 md:p-7 bg-[#0c0d10] border-b md:border-b-0 md:border-r border-white/[0.08] overflow-hidden">
      {/* Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Brand Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2.5 focus:outline-none group cursor-pointer"
        >
          <SphericalBallMark className="h-10 w-10 transition-transform group-hover:scale-105" />
          <div className="text-left">
            <div className="font-display text-base font-semibold text-white tracking-tight leading-tight">
              Threadline
            </div>
            <div className="text-[10px] text-neutral-400">
              {isRegister ? 'New Workspace Provisioning' : 'Workspace Access'}
            </div>
          </div>
        </button>

        <span className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[10px] text-neutral-300">
          {isSubmitting ? 'HANDSHAKE' : isRegister ? 'SIGN UP' : 'SIGN IN'}
        </span>
      </div>

      {/* Live 3-Node Auth Schematic */}
      <div className="relative z-10 my-5 md:my-6 py-2">
        <div className="relative flex flex-col gap-5">
          {/* Vertical Connecting Thread Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 140"
            className="absolute left-[23px] top-6 h-[calc(100%-48px)] w-6 pointer-events-none"
          >
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="140"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
            />
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="140"
              stroke={stepActive ? '#7dd3fc' : 'rgba(148,163,184,0.6)'}
              strokeWidth="1.8"
              strokeDasharray="4 4"
              className="tl-flow-edge"
            />
          </svg>

          {/* Node 1: Client */}
          <div className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#14161b]/95 border border-white/10 shadow-md">
            <div className="h-9 w-9 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center shrink-0">
              <ComponentLogo type="client" technology="React" label="Client" className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <div className="text-xs font-semibold text-white truncate">Your Browser</div>
              <div className="text-[10px] text-neutral-400 font-mono truncate">
                TLS + Origin Verified
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
          </div>

          {/* Node 2: Auth Gate */}
          <div
            className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl border shadow-md transition-colors duration-200 ${
              stepActive
                ? 'bg-[#171923] border-sky-400/50'
                : 'bg-[#14161b]/95 border-white/10'
            }`}
          >
            <div className="h-9 w-9 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center shrink-0">
              <ComponentLogo type="auth" technology="OAuth / JWT" label="Identity" className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <div className="text-xs font-semibold text-white truncate">
                {isRegister ? 'Identity Registration' : 'Identity Verification'}
              </div>
              <div className="text-[10px] text-neutral-400 font-mono truncate">
                {isSubmitting ? 'Issuing signed session…' : 'bcrypt • Google OIDC • JWT'}
              </div>
            </div>
            <span
              className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                isSubmitting
                  ? 'bg-sky-400 animate-pulse'
                  : stepActive
                  ? 'bg-sky-400'
                  : 'bg-neutral-500'
              }`}
            />
          </div>

          {/* Node 3: Workspace */}
          <div className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#14161b]/95 border border-white/10 shadow-md">
            <div className="h-9 w-9 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center shrink-0">
              <ComponentLogo type="k8s" technology="Workspace" label="Workspace" className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <div className="text-xs font-semibold text-white truncate">Threadline Canvas</div>
              <div className="text-[10px] text-neutral-400 font-mono truncate">
                Topologies • Rules • Share Links
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-neutral-600 shrink-0" />
          </div>
        </div>
      </div>

      {/* Subtle Bottom Footer Note */}
      <div className="relative z-10 hidden md:flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-3 border-t border-white/[0.06]">
        <span>SESSION_GUARD: ACTIVE</span>
        <span>HS256</span>
      </div>
    </div>
  );
}
