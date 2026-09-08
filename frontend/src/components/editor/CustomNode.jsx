import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  Globe,
  Zap,
  Network,
  Cpu,
  Database,
  Flame,
  HardDrive,
  MessageSquare,
  AlertCircle,
  Shield,
} from 'lucide-react';

export const CustomNode = memo(({ data, selected }) => {
  const category = data.category || 'compute';
  const hasWarning = data.instances === 1 && (category === 'database' || category === 'cache');
  const label = data.label || 'Component';
  const instances = data.instances || 1;

  // Render soothing, pill-styled architectural nodes inspired by modern AI interfaces
  switch (category) {
    // 1. DATABASE: Soothing Cylinder Capsule
    case 'database':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          {/* Cylinder Top Ellipse */}
          <div
            className={`h-4.5 w-full rounded-[50%] border ${
              selected
                ? 'border-indigo-400 bg-surface-card'
                : hasWarning
                ? 'border-soothe-rose/70 bg-surface-card'
                : 'border-white/[0.12] bg-surface-card'
            } flex items-center justify-center relative z-10 shadow-sm`}
          >
            <div className="flex items-center gap-1.5">
              <Database className="h-2.5 w-2.5 text-soothe-sky" />
              <span className="text-[9px] font-mono tracking-wider text-slate-300">DATABASE</span>
              {hasWarning && <AlertCircle className="h-2.5 w-2.5 text-soothe-rose" />}
            </div>
          </div>

          {/* Cylinder Body */}
          <div
            className={`-mt-2.5 pt-3 pb-2.5 px-3 rounded-b-2xl border border-t-0 bg-surface-raised shadow-card ${
              selected
                ? 'border-indigo-400 ring-1 ring-indigo-400/25'
                : hasWarning
                ? 'border-soothe-rose/60'
                : 'border-white/[0.08]'
            }`}
          >
            <div className="w-full border-b border-white/[0.05] my-1" />

            <div className="font-medium text-xs text-white truncate text-center" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate text-slate-400 font-mono">{data.technology || 'PostgreSQL'}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full font-mono text-[9px] ${
                  hasWarning
                    ? 'bg-soothe-rose/15 text-soothe-rose border border-soothe-rose/30 font-medium'
                    : 'bg-white/[0.06] text-slate-300'
                }`}
              >
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 2. QUEUE: Sleek Capsule with FIFO Buffer Pills
    case 'queue':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-surface-raised p-3 shadow-card ${
              selected ? 'border-indigo-400 ring-1 ring-indigo-400/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <MessageSquare className="h-2.5 w-2.5 text-soothe-amber" />
                <span className="text-[9px] font-mono tracking-wider text-slate-300 uppercase">
                  QUEUE
                </span>
              </div>
              <span className="text-[9px] font-mono text-slate-400">{instances}p</span>
            </div>

            {/* Segmented Queue Slot Bars */}
            <div className="flex items-center gap-1 my-1.5 py-1 px-2 rounded-xl bg-surface-ground border border-white/[0.05]">
              <div className="h-2 w-1.5 rounded-full bg-soothe-amber/80" />
              <div className="h-2 w-1.5 rounded-full bg-soothe-amber/60" />
              <div className="h-2 w-1.5 rounded-full bg-soothe-amber/35" />
              <div className="flex-1 text-[8px] font-mono text-right text-slate-500">FIFO</div>
            </div>

            <div className="font-medium text-xs text-white truncate text-center" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 3. API GATEWAY: Soft Rounded Gateway Card
    case 'gateway':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-surface-raised p-3 shadow-card ${
              selected ? 'border-indigo-400 ring-1 ring-indigo-400/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <Network className="h-2.5 w-2.5 text-soothe-sky" />
                <span className="text-[9px] font-mono tracking-wider text-slate-300 uppercase">
                  GATEWAY
                </span>
              </div>
              {data.rateLimited && (
                <div title="Rate Limiting Active" className="p-0.5 rounded-full bg-soothe-emerald/10 text-soothe-emerald">
                  <Shield className="h-3 w-3" />
                </div>
              )}
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1.5 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate text-slate-400 font-mono">{data.technology || 'Kong/Envoy'}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/[0.06] text-slate-300 font-mono text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 4. CACHE: Warm Soothing Flame Pill
    case 'cache':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-surface-raised p-3 shadow-card ${
              hasWarning
                ? 'border-soothe-rose/60'
                : selected
                ? 'border-indigo-400 ring-1 ring-indigo-400/25'
                : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <Flame className="h-2.5 w-2.5 text-soothe-rose" />
                <span className="text-[9px] font-mono tracking-wider text-slate-300 uppercase">
                  CACHE
                </span>
              </div>
              <span className="text-[8px] font-mono px-1.5 py-0.2 rounded-full bg-white/[0.06] text-slate-300">
                &lt;1ms
              </span>
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1.5 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate text-slate-400 font-mono">{data.technology || 'Redis'}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/[0.06] text-slate-300 font-mono text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 5. CLIENT: Rounded Pill Capsule
    case 'client':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-full border bg-surface-raised px-3.5 py-2 shadow-card ${
              selected ? 'border-indigo-400 ring-1 ring-indigo-400/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-full bg-white/[0.08] text-soothe-sky shrink-0">
                <Globe className="h-3 w-3" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[8px] font-mono text-slate-400 uppercase tracking-wider">
                  CLIENT
                </div>
                <div className="font-medium text-xs text-white truncate" title={label}>
                  {label}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 6. CDN / EDGE: Rounded Shield
    case 'cdn':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-surface-raised p-3 shadow-card ${
              selected ? 'border-indigo-400 ring-1 ring-indigo-400/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] mb-1.5">
              <Zap className="h-2.5 w-2.5 text-soothe-amber" />
              <span className="text-[9px] font-mono tracking-wider text-slate-300 uppercase">
                EDGE / CDN
              </span>
            </div>
            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 7. OBJECT STORAGE: Layered Canister Capsule
    case 'storage':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-surface-raised p-3 shadow-card ${
              selected ? 'border-indigo-400 ring-1 ring-indigo-400/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] mb-1.5">
              <HardDrive className="h-2.5 w-2.5 text-soothe-emerald" />
              <span className="text-[9px] font-mono tracking-wider text-slate-300 uppercase">
                STORAGE
              </span>
            </div>
            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 8. COMPUTE / MICROSERVICE (Default)
    default:
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.02]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2.5 !h-2.5 !bg-surface-raised !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-surface-raised p-3 shadow-card ${
              selected ? 'border-indigo-400 ring-1 ring-indigo-400/25' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <Cpu className="h-2.5 w-2.5 text-soothe-violet" />
                <span className="text-[9px] font-mono tracking-wider text-slate-300 uppercase">
                  SERVICE
                </span>
              </div>
              <div className="h-1.5 w-1.5 rounded-full bg-soothe-emerald/80" />
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1.5 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate text-slate-400 font-mono">{data.technology || 'Node/Go'}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/[0.06] text-slate-300 font-mono text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );
  }
});

CustomNode.displayName = 'CustomNode';
