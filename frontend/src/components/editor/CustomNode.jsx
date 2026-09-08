import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import {
  Database,
  Cpu,
  Layers,
  Globe,
  HardDrive,
  MessageSquare,
  Shield,
  Zap,
  Flame,
  AlertCircle,
  Network,
  Cog,
} from 'lucide-react';

export const COMPONENT_THEMES = {
  database: {
    name: 'Database',
    bg: 'bg-[#181824]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1a1a2e] !border-indigo-400/60',
  },
  cache: {
    name: 'Cache',
    bg: 'bg-[#221a16]',
    border: 'border-orange-500/30',
    selectedBorder: 'border-orange-400 ring-1 ring-orange-400/50',
    accentText: 'text-orange-300',
    iconColor: 'text-orange-400',
    subtleBorder: 'border-orange-500/20',
    dot: 'bg-orange-400',
    handle: '!bg-[#2b1f1a] !border-orange-400/60',
  },
  queue: {
    name: 'Queue',
    bg: 'bg-[#221e14]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2b2518] !border-amber-400/60',
  },
  gateway: {
    name: 'Gateway',
    bg: 'bg-[#1e1726]',
    border: 'border-purple-500/30',
    selectedBorder: 'border-purple-400 ring-1 ring-purple-400/50',
    accentText: 'text-purple-300',
    iconColor: 'text-purple-400',
    subtleBorder: 'border-purple-500/20',
    dot: 'bg-purple-400',
    handle: '!bg-[#261c33] !border-purple-400/60',
  },
  cdn: {
    name: 'Edge CDN',
    bg: 'bg-[#141f1f]',
    border: 'border-teal-500/30',
    selectedBorder: 'border-teal-400 ring-1 ring-teal-400/50',
    accentText: 'text-teal-300',
    iconColor: 'text-teal-400',
    subtleBorder: 'border-teal-500/20',
    dot: 'bg-teal-400',
    handle: '!bg-[#192b2a] !border-teal-400/60',
  },
  client: {
    name: 'Client',
    bg: 'bg-[#1c1c20]',
    border: 'border-zinc-500/30',
    selectedBorder: 'border-zinc-300 ring-1 ring-zinc-300/50',
    accentText: 'text-zinc-300',
    iconColor: 'text-zinc-300',
    subtleBorder: 'border-zinc-500/20',
    dot: 'bg-zinc-400',
    handle: '!bg-[#27272e] !border-zinc-400/60',
  },
  storage: {
    name: 'Storage',
    bg: 'bg-[#22171d]',
    border: 'border-rose-500/30',
    selectedBorder: 'border-rose-400 ring-1 ring-rose-400/50',
    accentText: 'text-rose-300',
    iconColor: 'text-rose-400',
    subtleBorder: 'border-rose-500/20',
    dot: 'bg-rose-400',
    handle: '!bg-[#2c1b24] !border-rose-400/60',
  },
  compute: {
    name: 'Service',
    bg: 'bg-[#15201b]',
    border: 'border-emerald-600/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#1c2c24] !border-emerald-400/60',
  },
  microservice: {
    name: 'Service',
    bg: 'bg-[#15201b]',
    border: 'border-emerald-600/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#1c2c24] !border-emerald-400/60',
  },
  worker: {
    name: 'Worker',
    bg: 'bg-[#1f1d17]',
    border: 'border-yellow-600/30',
    selectedBorder: 'border-yellow-400 ring-1 ring-yellow-400/50',
    accentText: 'text-yellow-300',
    iconColor: 'text-yellow-400',
    subtleBorder: 'border-yellow-500/20',
    dot: 'bg-yellow-400',
    handle: '!bg-[#2a261d] !border-yellow-400/60',
  },
};

export const CustomNode = memo(({ data, selected }) => {
  const type = data.type || data.category || 'microservice';
  const label = data.label || 'Component';
  const instances = data.instances || 1;
  const hasWarning = data.hasWarning;
  const theme = COMPONENT_THEMES[type] || COMPONENT_THEMES.microservice;

  // Render node body based on architectural component type
  switch (type) {
    // 1. DATABASE: Matte Slate-Indigo Architectural Cylinder
    case 'database':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          {/* Cylinder Top Cap */}
          <div
            className={`h-4 w-full rounded-[50%] border ${
              selected
                ? 'border-indigo-400 bg-[#242436]'
                : hasWarning
                ? 'border-red-500/80 bg-[#221a22]'
                : `${theme.border} bg-[#202030]`
            } flex items-center justify-center relative z-10`}
          >
            <div className="flex items-center gap-1.5">
              <Database className={`h-3 w-3 ${theme.iconColor}`} />
              <span className={`text-[11px] font-medium ${theme.accentText}`}>
                Database
              </span>
              {hasWarning && <AlertCircle className="h-3 w-3 text-red-400" />}
            </div>
          </div>

          {/* Cylinder Body */}
          <div
            className={`-mt-2 pt-3 pb-2 px-3 rounded-b-lg border border-t-0 ${theme.bg} ${
              selected
                ? theme.selectedBorder
                : hasWarning
                ? 'border-red-500/60'
                : theme.border
            }`}
          >
            <div className="font-medium text-xs text-white truncate text-center pt-1" title={label}>
              {label}
            </div>

            <div className={`flex items-center justify-between text-[11px] text-neutral-400 mt-2 pt-1.5 border-t ${theme.subtleBorder}`}>
              <span className="truncate">{data.technology || 'PostgreSQL'}</span>
              <span className="text-neutral-400">
                {instances} {instances > 1 ? 'nodes' : 'node'}
              </span>
            </div>
          </div>
        </div>
      );

    // 2. QUEUE: Matte Amber / Warm Ochre
    case 'queue':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className={`flex items-center gap-1.5 ${theme.accentText}`}>
                <MessageSquare className={`h-3.5 w-3.5 ${theme.iconColor}`} />
                <span className="text-xs font-medium">Queue</span>
              </div>
              <span className="text-[11px] text-neutral-400">{instances}p</span>
            </div>

            {/* Subtle FIFO slots indicator */}
            <div className="flex items-center gap-1 my-1.5 py-1 px-2 rounded bg-[#17140e] border border-amber-500/20">
              <div className="h-1.5 w-2 rounded-sm bg-amber-400/80" />
              <div className="h-1.5 w-2 rounded-sm bg-amber-400/50" />
              <div className="h-1.5 w-2 rounded-sm bg-amber-400/25" />
              <div className="flex-1 text-[10px] text-right text-amber-300/70 font-medium">FIFO</div>
            </div>

            <div className="font-medium text-xs text-white truncate text-center" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 3. GATEWAY: Matte Purple / Plum
    case 'gateway':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className={`flex items-center gap-1.5 ${theme.accentText}`}>
                <Network className={`h-3.5 w-3.5 ${theme.iconColor}`} />
                <span className="text-xs font-medium">Gateway</span>
              </div>
              {data.rateLimited && (
                <Shield className="h-3.5 w-3.5 text-purple-300" title="Rate Limited" />
              )}
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className={`flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t ${theme.subtleBorder}`}>
              <span className="truncate">{data.technology || 'Envoy'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );

    // 4. CACHE: Matte Warm Terracotta / Burnt Peach
    case 'cache':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              hasWarning
                ? 'border-red-500/60'
                : selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className={`flex items-center gap-1.5 ${theme.accentText}`}>
                <Flame className={`h-3.5 w-3.5 ${theme.iconColor}`} />
                <span className="text-xs font-medium">Cache</span>
              </div>
              <span className="text-[10px] text-orange-300/80 font-medium">&lt;1ms</span>
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className={`flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t ${theme.subtleBorder}`}>
              <span className="truncate">{data.technology || 'Redis'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );

    // 5. CLIENT: Matte Cool Titanium / Platinum
    case 'client':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className="flex items-center gap-2">
              <Globe className={`h-4 w-4 ${theme.iconColor} shrink-0`} />
              <div className="min-w-0 flex-1">
                <div className={`text-[10px] font-medium ${theme.accentText}`}>Client</div>
                <div className="font-medium text-xs text-white truncate" title={label}>
                  {label}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 6. CDN / EDGE: Matte Soft Teal / Verdigris
    case 'cdn':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className={`flex items-center gap-1.5 ${theme.accentText} mb-1.5`}>
              <Zap className={`h-3.5 w-3.5 ${theme.iconColor}`} />
              <span className="text-xs font-medium">Edge CDN</span>
            </div>
            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 7. OBJECT STORAGE: Matte Dusky Rose / Mauve
    case 'storage':
      return (
        <div
          className={`relative w-40 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className={`flex items-center gap-1.5 ${theme.accentText} mb-1.5`}>
              <HardDrive className={`h-3.5 w-3.5 ${theme.iconColor}`} />
              <span className="text-xs font-medium">Storage</span>
            </div>
            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 8. BACKGROUND WORKER: Matte Warm Bronze
    case 'worker':
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className={`flex items-center gap-1.5 ${theme.accentText}`}>
                <Cog className={`h-3.5 w-3.5 ${theme.iconColor}`} />
                <span className="text-xs font-medium">Worker</span>
              </div>
              <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className={`flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t ${theme.subtleBorder}`}>
              <span className="truncate">{data.technology || 'Async Queue'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );

    // 9. COMPUTE / MICROSERVICE (Default): Matte Eucalyptus / Sage
    default:
      return (
        <div
          className={`relative w-44 select-none transition-all duration-150 ${
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!w-2 !h-2 ${theme.handle} !-left-1`}
          />
          <Handle
            type="source"
            position={Position.Right}
            className={`!w-2 !h-2 ${theme.handle} !-right-1`}
          />

          <div
            className={`rounded-lg border ${theme.bg} p-3 ${
              selected ? theme.selectedBorder : theme.border
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className={`flex items-center gap-1.5 ${theme.accentText}`}>
                <Cpu className={`h-3.5 w-3.5 ${theme.iconColor}`} />
                <span className="text-xs font-medium">Service</span>
              </div>
              <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className={`flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t ${theme.subtleBorder}`}>
              <span className="truncate">{data.technology || 'Node / Go'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );
  }
});

CustomNode.displayName = 'CustomNode';
