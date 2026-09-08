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

  // ChatGPT Matte Black Node Styling (Zero Blue, pure monochrome elegance)
  switch (category) {
    // 1. DATABASE: Matte Black Cylinder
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          {/* Cylinder Top Cap */}
          <div
            className={`h-4.5 w-full rounded-[50%] border ${
              selected
                ? 'border-white bg-chatgpt-hover'
                : hasWarning
                ? 'border-red-400/80 bg-chatgpt-card'
                : 'border-white/15 bg-chatgpt-hover'
            } flex items-center justify-center relative z-10`}
          >
            <div className="flex items-center gap-1.5">
              <Database className="h-2.5 w-2.5 text-chatgpt-text" />
              <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                DATABASE
              </span>
              {hasWarning && <AlertCircle className="h-2.5 w-2.5 text-red-400" />}
            </div>
          </div>

          {/* Cylinder Body */}
          <div
            className={`-mt-2.5 pt-3 pb-2.5 px-3 rounded-b-2xl border border-t-0 bg-chatgpt-card shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : hasWarning
                ? 'border-red-400/60'
                : 'border-white/10'
            }`}
          >
            <div className="w-full border-b border-white/[0.06] my-1" />

            <div className="font-medium text-xs text-chatgpt-text truncate text-center" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-chatgpt-muted mt-2 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate font-mono">{data.technology || 'PostgreSQL'}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full font-mono text-[9px] ${
                  hasWarning
                    ? 'bg-red-400/10 text-red-300 border border-red-400/30'
                    : 'bg-white/[0.06] text-chatgpt-muted'
                }`}
              >
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 2. QUEUE: Matte Queue Capsule with Segmented Slots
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-chatgpt-card p-3 shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <MessageSquare className="h-2.5 w-2.5 text-chatgpt-text" />
                <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                  QUEUE
                </span>
              </div>
              <span className="text-[9px] font-mono text-chatgpt-muted">{instances}p</span>
            </div>

            {/* Segmented Queue Slot Bars */}
            <div className="flex items-center gap-1 my-1.5 py-1 px-2 rounded-xl bg-chatgpt-sidebar border border-white/[0.06]">
              <div className="h-2 w-1.5 rounded-full bg-white/80" />
              <div className="h-2 w-1.5 rounded-full bg-white/50" />
              <div className="h-2 w-1.5 rounded-full bg-white/25" />
              <div className="flex-1 text-[8px] font-mono text-right text-chatgpt-dimmed">FIFO</div>
            </div>

            <div className="font-medium text-xs text-chatgpt-text truncate text-center" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 3. GATEWAY: Matte Gateway Capsule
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-chatgpt-card p-3 shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <Network className="h-2.5 w-2.5 text-chatgpt-text" />
                <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                  GATEWAY
                </span>
              </div>
              {data.rateLimited && (
                <div title="Rate Limited" className="p-0.5 rounded-full bg-white/[0.08] text-white">
                  <Shield className="h-3 w-3" />
                </div>
              )}
            </div>

            <div className="font-medium text-xs text-chatgpt-text truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-chatgpt-muted mt-1.5 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate font-mono">{data.technology || 'Envoy/Kong'}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/[0.06] text-chatgpt-muted font-mono text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 4. CACHE: Matte Cache Capsule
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-chatgpt-card p-3 shadow-chatgpt ${
              hasWarning
                ? 'border-red-400/60'
                : selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <Flame className="h-2.5 w-2.5 text-chatgpt-text" />
                <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                  CACHE
                </span>
              </div>
              <span className="text-[8px] font-mono px-1.5 py-0.2 rounded-full bg-white/[0.06] text-chatgpt-muted">
                &lt;1ms
              </span>
            </div>

            <div className="font-medium text-xs text-chatgpt-text truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-chatgpt-muted mt-1.5 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate font-mono">{data.technology || 'Redis'}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/[0.06] text-chatgpt-muted font-mono text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );

    // 5. CLIENT: Rounded Device Pill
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-full border bg-chatgpt-card px-3.5 py-2 shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-full bg-white/[0.08] text-chatgpt-text shrink-0">
                <Globe className="h-3 w-3" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[8px] font-mono text-chatgpt-dimmed uppercase tracking-wider">
                  CLIENT
                </div>
                <div className="font-medium text-xs text-chatgpt-text truncate" title={label}>
                  {label}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 6. CDN / EDGE: Matte Edge Shield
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-chatgpt-card p-3 shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] mb-1.5">
              <Zap className="h-2.5 w-2.5 text-chatgpt-text" />
              <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                EDGE / CDN
              </span>
            </div>
            <div className="font-medium text-xs text-chatgpt-text truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 7. OBJECT STORAGE: Matte Storage Canister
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-chatgpt-card p-3 shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] mb-1.5">
              <HardDrive className="h-2.5 w-2.5 text-chatgpt-text" />
              <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                STORAGE
              </span>
            </div>
            <div className="font-medium text-xs text-chatgpt-text truncate text-center py-1" title={label}>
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
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-chatgpt-sidebar !border !border-white/20 !-right-1"
          />

          <div
            className={`rounded-2xl border bg-chatgpt-card p-3 shadow-chatgpt ${
              selected ? 'border-chatgpt-green ring-2 ring-chatgpt-green/40 shadow-[0_0_16px_rgba(16,163,127,0.3)]' : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08]">
                <Cpu className="h-2.5 w-2.5 text-chatgpt-text" />
                <span className="text-[9px] font-mono tracking-wider text-chatgpt-muted uppercase">
                  SERVICE
                </span>
              </div>
              <div className="h-1.5 w-1.5 rounded-full bg-white/70" />
            </div>

            <div className="font-medium text-xs text-chatgpt-text truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[10px] text-chatgpt-muted mt-1.5 pt-1.5 border-t border-white/[0.06]">
              <span className="truncate font-mono">{data.technology || 'Node/Go'}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-white/[0.06] text-chatgpt-muted font-mono text-[9px]">
                {instances} inst
              </span>
            </div>
          </div>
        </div>
      );
  }
});

CustomNode.displayName = 'CustomNode';
