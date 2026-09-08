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
} from 'lucide-react';

export const CustomNode = memo(({ data, selected }) => {
  const type = data.type || 'microservice';
  const label = data.label || 'Component';
  const instances = data.instances || 1;
  const hasWarning = data.hasWarning;

  // Render node body based on architectural component type
  switch (type) {
    // 1. DATABASE: Refined Architectural Cylinder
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          {/* Cylinder Top Cap */}
          <div
            className={`h-4 w-full rounded-[50%] border ${
              selected
                ? 'border-[#10a37f] bg-[#222222]'
                : hasWarning
                ? 'border-red-500/80 bg-[#1e1e1e]'
                : 'border-neutral-700 bg-[#222222]'
            } flex items-center justify-center relative z-10`}
          >
            <div className="flex items-center gap-1.5">
              <Database className="h-3 w-3 text-neutral-300" />
              <span className="text-[11px] font-medium text-neutral-300">
                Database
              </span>
              {hasWarning && <AlertCircle className="h-3 w-3 text-red-400" />}
            </div>
          </div>

          {/* Cylinder Body */}
          <div
            className={`-mt-2 pt-3 pb-2 px-3 rounded-b-lg border border-t-0 bg-[#191919] ${
              selected
                ? 'border-[#10a37f] ring-1 ring-[#10a37f]'
                : hasWarning
                ? 'border-red-500/60'
                : 'border-neutral-800'
            }`}
          >
            <div className="font-medium text-xs text-white truncate text-center pt-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-2 pt-1.5 border-t border-neutral-800/80">
              <span className="truncate">{data.technology || 'PostgreSQL'}</span>
              <span className="text-neutral-400">
                {instances} {instances > 1 ? 'nodes' : 'node'}
              </span>
            </div>
          </div>
        </div>
      );

    // 2. QUEUE: Message Queue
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <MessageSquare className="h-3.5 w-3.5 text-neutral-300" />
                <span className="text-xs font-medium">Queue</span>
              </div>
              <span className="text-[11px] text-neutral-400">{instances}p</span>
            </div>

            {/* Subtle FIFO slots indicator */}
            <div className="flex items-center gap-1 my-1.5 py-1 px-2 rounded bg-[#141414] border border-neutral-800">
              <div className="h-1.5 w-2 rounded-sm bg-neutral-400" />
              <div className="h-1.5 w-2 rounded-sm bg-neutral-600" />
              <div className="h-1.5 w-2 rounded-sm bg-neutral-800" />
              <div className="flex-1 text-[10px] text-right text-neutral-500 font-medium">FIFO</div>
            </div>

            <div className="font-medium text-xs text-white truncate text-center" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 3. GATEWAY: API Gateway / Reverse Proxy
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <Network className="h-3.5 w-3.5 text-neutral-300" />
                <span className="text-xs font-medium">Gateway</span>
              </div>
              {data.rateLimited && (
                <Shield className="h-3.5 w-3.5 text-neutral-400" title="Rate Limited" />
              )}
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t border-neutral-800">
              <span className="truncate">{data.technology || 'Envoy'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );

    // 4. CACHE: In-memory Cache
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              hasWarning
                ? 'border-red-500/60'
                : selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <Flame className="h-3.5 w-3.5 text-neutral-300" />
                <span className="text-xs font-medium">Cache</span>
              </div>
              <span className="text-[10px] text-neutral-400">&lt;1ms</span>
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t border-neutral-800">
              <span className="truncate">{data.technology || 'Redis'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );

    // 5. CLIENT: Client / Browser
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-neutral-300 shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] text-neutral-400 font-medium">Client</div>
                <div className="font-medium text-xs text-white truncate" title={label}>
                  {label}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 6. CDN / EDGE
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center gap-1.5 text-neutral-300 mb-1.5">
              <Zap className="h-3.5 w-3.5 text-neutral-300" />
              <span className="text-xs font-medium">Edge CDN</span>
            </div>
            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>
          </div>
        </div>
      );

    // 7. OBJECT STORAGE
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
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center gap-1.5 text-neutral-300 mb-1.5">
              <HardDrive className="h-3.5 w-3.5 text-neutral-300" />
              <span className="text-xs font-medium">Storage</span>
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
            selected ? 'scale-[1.01]' : ''
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-left-1"
          />
          <Handle
            type="source"
            position={Position.Right}
            className="!w-2 !h-2 !bg-[#262626] !border !border-neutral-600 !-right-1"
          />

          <div
            className={`rounded-lg border bg-[#191919] p-3 ${
              selected ? 'border-[#10a37f] ring-1 ring-[#10a37f]' : 'border-neutral-800'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <Cpu className="h-3.5 w-3.5 text-neutral-300" />
                <span className="text-xs font-medium">Service</span>
              </div>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>

            <div className="font-medium text-xs text-white truncate text-center py-1" title={label}>
              {label}
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-1.5 pt-1.5 border-t border-neutral-800">
              <span className="truncate">{data.technology || 'Node / Go'}</span>
              <span>{instances}x</span>
            </div>
          </div>
        </div>
      );
  }
});

CustomNode.displayName = 'CustomNode';
