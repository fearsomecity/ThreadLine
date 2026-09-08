import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  Globe,
  Zap,
  Network,
  Cpu,
  Cog,
  Database,
  Flame,
  HardDrive,
  MessageSquare,
  AlertTriangle,
  Shield,
  Layers,
} from 'lucide-react';

export const CustomNode = memo(({ data, selected }) => {
  const category = data.category || 'compute';
  const hasWarning = data.instances === 1 && (category === 'database' || category === 'cache');
  const label = data.label || 'Node';
  const instances = data.instances || 1;

  // Render distinct architectural symbols per category
  switch (category) {
    // 1. DATABASE: Distinct Storage Cylinder / Barrel
    case 'database':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 group ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-blue-900 !border-2 !border-blue-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-blue-900 !border-2 !border-blue-400 !-right-1.5"
          />

          {/* Cylinder Top Cap */}
          <div
            className={`h-5 w-full rounded-[50%] border-2 ${
              hasWarning
                ? 'border-accent-rose bg-accent-rose/20'
                : selected
                ? 'border-brand-400 bg-blue-950'
                : 'border-blue-500/80 bg-blue-950/80'
            } flex items-center justify-center relative z-10`}
          >
            <div className="flex items-center gap-1">
              <Database className="h-3 w-3 text-blue-400" />
              <span className="text-[9px] font-mono font-bold tracking-wider text-blue-300">DB</span>
              {hasWarning && (
                <AlertTriangle className="h-2.5 w-2.5 text-accent-rose animate-bounce" />
              )}
            </div>
          </div>

          {/* Cylinder Body */}
          <div
            className={`-mt-2.5 pt-3 pb-2 px-2.5 rounded-b-xl border-2 border-t-0 bg-dark-900/95 ${
              hasWarning
                ? 'border-accent-rose'
                : selected
                ? 'border-brand-400'
                : 'border-blue-500/80'
            }`}
          >
            {/* Cylinder Rib line */}
            <div className="w-full border-b border-blue-500/30 my-1" />

            <div className="font-semibold text-xs text-white truncate text-center" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1.5 pt-1 border-t border-dark-800">
              <span className="truncate text-blue-400">{data.technology || 'PostgreSQL'}</span>
              <span
                className={`px-1 py-0.2 rounded text-[9px] ${
                  hasWarning
                    ? 'bg-accent-rose/20 text-accent-rose font-bold'
                    : 'bg-dark-800 text-slate-300'
                }`}
              >
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 2. QUEUE / EVENT BUS: Conveyor Pipe with Segmented Buffer Lanes
    case 'queue':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-amber-900 !border-2 !border-amber-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-amber-900 !border-2 !border-amber-400 !-right-1.5"
          />

          {/* Queue Pipe Container */}
          <div
            className={`rounded-xl border-2 bg-dark-900/95 p-2.5 ${
              selected ? 'border-amber-400' : 'border-amber-500/70'
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="p-1 rounded bg-amber-500/10 text-amber-400 shrink-0">
                  <MessageSquare className="h-3 w-3" />
                </div>
                <span className="text-[9px] font-mono font-bold uppercase text-amber-400 tracking-wider">
                  QUEUE
                </span>
              </div>
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-dark-800 text-amber-300">
                {instances}p
              </span>
            </div>

            {/* Segmented Queue Slot Bars */}
            <div className="flex items-center gap-1 my-1.5 py-1 px-1.5 rounded bg-dark-950 border border-amber-500/30">
              <div className="h-2.5 w-1.5 rounded-sm bg-amber-400/80 animate-pulse" />
              <div className="h-2.5 w-1.5 rounded-sm bg-amber-400/60" />
              <div className="h-2.5 w-1.5 rounded-sm bg-amber-400/40" />
              <div className="h-2.5 w-1.5 rounded-sm bg-amber-400/20" />
              <div className="flex-1 text-[8px] font-mono text-right text-slate-500 pr-0.5">FIFO</div>
            </div>

            <div className="font-semibold text-xs text-white truncate text-center" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 3. API GATEWAY / LOAD BALANCER: Chamfered Diamond Router
    case 'gateway':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-brand-900 !border-2 !border-brand-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-brand-900 !border-2 !border-brand-400 !-right-1.5"
          />

          <div
            className={`rounded-xl border-2 bg-dark-900/95 p-2.5 ${
              selected ? 'border-brand-400' : 'border-brand-500/70'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <div className="p-1 rounded bg-brand-500/10 text-brand-400">
                  <Network className="h-3 w-3" />
                </div>
                <span className="text-[9px] font-mono font-bold uppercase text-brand-400 tracking-wider">
                  GATEWAY
                </span>
              </div>
              {data.rateLimited && (
                <span title="Rate Limited" className="text-accent-emerald">
                  <Shield className="h-3 w-3" />
                </span>
              )}
            </div>

            {/* Split traffic arrow symbol */}
            <div className="font-semibold text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1 pt-1 border-t border-dark-800">
              <span className="truncate text-brand-400">{data.technology || 'Kong/Envoy'}</span>
              <span className="px-1 py-0.2 rounded bg-dark-800 text-slate-300 text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 4. CACHE: Glowing Fast-Memory Pill
    case 'cache':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(244,63,94,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-rose-900 !border-2 !border-rose-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-rose-900 !border-2 !border-rose-400 !-right-1.5"
          />

          <div
            className={`rounded-2xl border-2 bg-dark-900/95 p-2.5 ${
              hasWarning
                ? 'border-accent-rose'
                : selected
                ? 'border-accent-rose'
                : 'border-rose-500/70'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <div className="p-1 rounded-full bg-rose-500/15 text-accent-rose animate-pulse">
                  <Flame className="h-3 w-3" />
                </div>
                <span className="text-[9px] font-mono font-bold uppercase text-accent-rose tracking-wider">
                  CACHE
                </span>
              </div>
              <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-rose-500/10 text-rose-300 border border-rose-500/30">
                &lt;1ms
              </span>
            </div>

            <div className="font-semibold text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1 pt-1 border-t border-dark-800">
              <span className="truncate text-rose-400">{data.technology || 'Redis'}</span>
              <span className="px-1 py-0.2 rounded bg-dark-800 text-slate-300 text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 5. CLIENT / BROWSER: Compact Device Capsule
    case 'client':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]' : ''
          }`}
        >
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-cyan-900 !border-2 !border-cyan-400 !-right-1.5"
          />

          <div
            className={`rounded-full border-2 bg-dark-900/95 px-3 py-2 ${
              selected ? 'border-accent-cyan' : 'border-cyan-500/70'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-full bg-cyan-500/15 text-accent-cyan shrink-0">
                <Globe className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[8px] font-mono font-bold text-accent-cyan uppercase tracking-wider">
                  CLIENT
                </div>
                <div className="font-semibold text-xs text-white truncate" title={label}>
                  {label}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 6. CDN / EDGE: Shield Node
    case 'cdn':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-amber-900 !border-2 !border-amber-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-amber-900 !border-2 !border-amber-400 !-right-1.5"
          />

          <div
            className={`rounded-xl border-2 bg-dark-900/95 p-2.5 ${
              selected ? 'border-amber-400' : 'border-amber-500/70'
            }`}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <div className="p-1 rounded bg-amber-500/15 text-accent-amber">
                <Zap className="h-3 w-3" />
              </div>
              <span className="text-[9px] font-mono font-bold uppercase text-accent-amber tracking-wider">
                EDGE / CDN
              </span>
            </div>
            <div className="font-semibold text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 7. OBJECT STORAGE: Layered Disc Canister
    case 'storage':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-emerald-900 !border-2 !border-emerald-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-emerald-900 !border-2 !border-emerald-400 !-right-1.5"
          />

          <div
            className={`rounded-xl border-2 bg-dark-900/95 p-2.5 ${
              selected ? 'border-emerald-400' : 'border-emerald-500/70'
            }`}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <div className="p-1 rounded bg-emerald-500/15 text-emerald-400">
                <HardDrive className="h-3 w-3" />
              </div>
              <span className="text-[9px] font-mono font-bold uppercase text-emerald-400 tracking-wider">
                S3 / STORAGE
              </span>
            </div>
            <div className="font-semibold text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 8. COMPUTE / MICROSERVICE (Default): Compact Processor Chip with Micro Pin Accents
    default:
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(139,92,246,0.6)]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-violet-900 !border-2 !border-violet-400 !-left-1.5"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-violet-900 !border-2 !border-violet-400 !-right-1.5"
          />

          <div
            className={`rounded-xl border-2 bg-dark-900/95 p-2.5 ${
              selected ? 'border-accent-violet' : 'border-violet-500/70'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <div className="p-1 rounded bg-violet-500/15 text-accent-violet">
                  <Cpu className="h-3 w-3" />
                </div>
                <span className="text-[9px] font-mono font-bold uppercase text-accent-violet tracking-wider">
                  SERVICE
                </span>
              </div>
              <div className="h-2 w-2 rounded-full bg-accent-emerald animate-ping opacity-75" />
            </div>

            <div className="font-semibold text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-1 pt-1 border-t border-dark-800">
              <span className="truncate text-violet-400">{data.technology || 'Node.js/Go'}</span>
              <span className="px-1 py-0.2 rounded bg-dark-800 text-slate-300 text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );
  }
});

CustomNode.displayName = 'CustomNode';
