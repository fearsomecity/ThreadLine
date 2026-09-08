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

const CATEGORY_STYLES = {
  client: {
    icon: Globe,
    borderColor: 'border-accent-cyan/50',
    headerBg: 'bg-accent-cyan/10',
    textColor: 'text-accent-cyan',
    tag: 'CLIENT',
  },
  cdn: {
    icon: Zap,
    borderColor: 'border-accent-amber/50',
    headerBg: 'bg-accent-amber/10',
    textColor: 'text-accent-amber',
    tag: 'EDGE/CDN',
  },
  gateway: {
    icon: Network,
    borderColor: 'border-brand-500/50',
    headerBg: 'bg-brand-500/10',
    textColor: 'text-brand-400',
    tag: 'GATEWAY',
  },
  compute: {
    icon: Cpu,
    borderColor: 'border-accent-violet/50',
    headerBg: 'bg-accent-violet/10',
    textColor: 'text-accent-violet',
    tag: 'SERVICE',
  },
  worker: {
    icon: Cog,
    borderColor: 'border-slate-500/50',
    headerBg: 'bg-slate-500/10',
    textColor: 'text-slate-300',
    tag: 'WORKER',
  },
  database: {
    icon: Database,
    borderColor: 'border-blue-500/50',
    headerBg: 'bg-blue-500/10',
    textColor: 'text-blue-400',
    tag: 'DATABASE',
  },
  cache: {
    icon: Flame,
    borderColor: 'border-accent-rose/50',
    headerBg: 'bg-accent-rose/10',
    textColor: 'text-accent-rose',
    tag: 'CACHE',
  },
  storage: {
    icon: HardDrive,
    borderColor: 'border-emerald-500/50',
    headerBg: 'bg-emerald-500/10',
    textColor: 'text-emerald-400',
    tag: 'STORAGE',
  },
  queue: {
    icon: MessageSquare,
    borderColor: 'border-amber-500/50',
    headerBg: 'bg-amber-500/10',
    textColor: 'text-amber-400',
    tag: 'QUEUE/BUS',
  },
};

export const CustomNode = memo(({ data, selected }) => {
  const category = data.category || 'compute';
  const style = CATEGORY_STYLES[category] || CATEGORY_STYLES.compute;
  const Icon = style.icon;

  const hasWarning = data.instances === 1 && (category === 'database' || category === 'cache');

  return (
    <div
      className={`w-64 rounded-xl border bg-dark-900 shadow-2xl transition-all duration-150 select-none ${
        selected
          ? 'border-brand-500 ring-2 ring-brand-500/40 shadow-glow'
          : hasWarning
          ? 'border-accent-rose/60 hover:border-accent-rose'
          : 'border-dark-700 hover:border-dark-600'
      }`}
    >
      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-dark-700 !border-2 !border-accent-cyan hover:!scale-125 transition-transform"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="!w-3 !h-3 !bg-dark-700 !border-2 !border-brand-500 hover:!scale-125 transition-transform"
      />

      {/* Header */}
      <div className={`px-3 py-2 border-b border-dark-800 rounded-t-xl flex items-center justify-between ${style.headerBg}`}>
        <div className="flex items-center gap-2 min-w-0">
          <Icon className={`h-4 w-4 ${style.textColor} shrink-0`} />
          <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400 truncate">
            {style.tag}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {hasWarning && (
            <span title="Single Point of Failure Warning" className="text-accent-rose">
              <AlertTriangle className="h-3.5 w-3.5" />
            </span>
          )}
          {data.rateLimited && (
            <span title="Rate Limiting Enabled" className="text-accent-emerald">
              <Shield className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-3">
        <div className="font-semibold text-xs text-white truncate mb-1">
          {data.label || 'Unnamed Node'}
        </div>
        
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-2 pt-2 border-t border-dark-800">
          <span className="truncate">{data.technology || 'Generic'}</span>
          <span className={`px-1.5 py-0.5 rounded text-[10px] border ${
            data.instances === 1
              ? 'bg-accent-rose/10 text-accent-rose border-accent-rose/30'
              : 'bg-dark-800 text-slate-300 border-dark-700'
          }`}>
            {data.instances} {data.instances === 1 ? 'inst' : 'insts'}
          </span>
        </div>
      </div>
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
