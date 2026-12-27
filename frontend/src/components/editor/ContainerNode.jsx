import React, { memo } from 'react';
import { Handle, Position, NodeResizer } from '@xyflow/react';
import {
  Cloud,
  Server,
  Shield,
  Globe,
  Layers,
  Box,
} from 'lucide-react';

export const CONTAINER_TYPES = new Set([
  'vpc',
  'subnet',
  'ec2',
  'az',
  'region',
  'docker',
  'namespace',
  'onprem',
  'external',
]);

const CONTAINER_THEMES = {
  vpc: {
    tag: 'VPC',
    icon: Cloud,
    bg: 'bg-sky-500/[0.04]',
    headerBg: 'bg-sky-500/10',
    border: 'border-sky-500/40',
    selectedBorder: 'border-sky-400',
    text: 'text-sky-300',
    resizerColor: '#38bdf8',
  },
  subnet: {
    tag: 'SUBNET',
    icon: Shield,
    bg: 'bg-emerald-500/[0.04]',
    headerBg: 'bg-emerald-500/10',
    border: 'border-emerald-500/40',
    selectedBorder: 'border-emerald-400',
    text: 'text-emerald-300',
    resizerColor: '#34d399',
  },
  ec2: {
    tag: 'EC2 / VM',
    icon: Server,
    bg: 'bg-amber-500/[0.04]',
    headerBg: 'bg-amber-500/10',
    border: 'border-amber-500/40',
    selectedBorder: 'border-amber-400',
    text: 'text-amber-300',
    resizerColor: '#fbbf24',
  },
  az: {
    tag: 'AVAILABILITY ZONE',
    icon: Layers,
    bg: 'bg-violet-500/[0.04]',
    headerBg: 'bg-violet-500/10',
    border: 'border-violet-500/40',
    selectedBorder: 'border-violet-400',
    text: 'text-violet-300',
    resizerColor: '#a78bfa',
  },
  region: {
    tag: 'CLOUD REGION',
    icon: Globe,
    bg: 'bg-indigo-500/[0.04]',
    headerBg: 'bg-indigo-500/10',
    border: 'border-indigo-500/40',
    selectedBorder: 'border-indigo-400',
    text: 'text-indigo-300',
    resizerColor: '#818cf8',
  },
  docker: {
    tag: 'DOCKER HOST',
    icon: Box,
    bg: 'bg-cyan-500/[0.04]',
    headerBg: 'bg-cyan-500/10',
    border: 'border-cyan-500/40',
    selectedBorder: 'border-cyan-400',
    text: 'text-cyan-300',
    resizerColor: '#22d3ee',
  },
  namespace: {
    tag: 'NAMESPACE',
    icon: Layers,
    bg: 'bg-purple-500/[0.04]',
    headerBg: 'bg-purple-500/10',
    border: 'border-purple-500/40',
    selectedBorder: 'border-purple-400',
    text: 'text-purple-300',
    resizerColor: '#c084fc',
  },
  onprem: {
    tag: 'ON-PREMISE',
    icon: Server,
    bg: 'bg-zinc-500/[0.05]',
    headerBg: 'bg-zinc-500/15',
    border: 'border-zinc-500/40',
    selectedBorder: 'border-zinc-300',
    text: 'text-zinc-300',
    resizerColor: '#d4d4d8',
  },
  external: {
    tag: 'EXTERNAL ZONE',
    icon: Globe,
    bg: 'bg-rose-500/[0.04]',
    headerBg: 'bg-rose-500/10',
    border: 'border-rose-500/40',
    selectedBorder: 'border-rose-400',
    text: 'text-rose-300',
    resizerColor: '#fb7185',
  },
};

export const ContainerNode = memo(({ data, selected }) => {
  const type = data.type || data.category || 'vpc';
  const theme = CONTAINER_THEMES[type] || CONTAINER_THEMES.vpc;
  const Icon = theme.icon;

  return (
    <div
      className={`group relative w-full h-full min-w-[240px] min-h-[160px] rounded-xl border-2 border-dashed transition-colors select-none ${
        theme.bg
      } ${selected ? theme.selectedBorder : theme.border}`}
    >
      <NodeResizer
        isVisible={selected}
        minWidth={240}
        minHeight={160}
        color={theme.resizerColor}
        handleStyle={{ width: 8, height: 8, borderRadius: 2 }}
      />

      {/* Optional connection handles on container boundary */}
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className={`!w-2.5 !h-2.5 !rounded-full !border !bg-neutral-900 !border-neutral-400 transition-opacity ${
          selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        className={`!w-2.5 !h-2.5 !rounded-full !border !bg-neutral-900 !border-neutral-400 transition-opacity ${
          selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      {/* Top Header Strip */}
      <div
        className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-t-[10px] border-b border-white/5 ${theme.headerBg}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Icon className={`h-3.5 w-3.5 shrink-0 ${theme.text}`} />
          <span className={`text-[10px] font-mono font-semibold tracking-wider ${theme.text}`}>
            {theme.tag}
          </span>
          <span className="tl-selectable-text nodrag !select-text text-xs font-medium text-white truncate">
            {data.label || theme.tag}
          </span>
        </div>
        {data.technology && (
          <span className="tl-selectable-text nodrag !select-text text-[10px] font-mono text-neutral-400 shrink-0 px-1.5 py-0.5 rounded bg-black/30 border border-white/5">
            {data.technology}
          </span>
        )}
      </div>

      {/* Drop Hint */}
      <div className="absolute bottom-2 right-3 text-[10px] text-neutral-500 pointer-events-none">
        Drop components inside
      </div>
    </div>
  );
});

ContainerNode.displayName = 'ContainerNode';
