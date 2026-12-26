import React, { useMemo } from 'react';
import {
  Sliders,
  Trash2,
  Shield,
  Info,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  AlertCircle,
  Wrench,
  Check,
  EyeOff,
  RotateCw,
} from 'lucide-react';
import { COMPONENT_THEMES } from './CustomNode';
import { ComponentLogo } from '../icons/ComponentLogos';

const STATEFUL_TYPES = new Set([
  'database',
  'nosql',
  'cache',
  'vectordb',
  'storage',
  'analytics',
  'timeseries',
]);

const RATE_LIMIT_TYPES = new Set(['gateway', 'waf', 'loadbalancer', 'websocket']);

export function RightInspector({
  selectedNode,
  onUpdateNodeData,
  onDeleteNode,
  findings = [],
  onDismissFinding,
  onApplyFix,
  onClose,
  isCollapsed = false,
  onToggleCollapse,
}) {
  const nodeFindings = useMemo(
    () => findings.filter((finding) => selectedNode && finding.relatedNodeIds?.includes(selectedNode.id)),
    [findings, selectedNode?.id]
  );

  if (isCollapsed) {
    return (
      <aside className="absolute right-0 top-2 z-50">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex h-8 w-8 items-center justify-center rounded-l-md border border-r-0 border-neutral-700 bg-[#181818] text-neutral-400 shadow-lg transition-colors hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          aria-label="Expand inspector"
          title="Expand inspector"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </aside>
    );
  }

  if (!selectedNode) {
    return (
      <aside className="relative h-full w-full max-w-[320px] sm:w-72 border-l border-neutral-800 bg-[#141414] flex flex-col select-none z-20 shrink-0 overflow-hidden">
        <div className="h-10 shrink-0 border-b border-neutral-800 px-3.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-white">Inspector</span>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            aria-label="Collapse inspector"
            title="Collapse inspector"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-5 text-center">
          <div className="h-9 w-9 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-400 mb-2">
            <Sliders className="h-4 w-4" />
          </div>
          <h3 className="text-xs font-medium text-white">No Selection</h3>
          <p className="text-[11px] text-neutral-400 mt-1 max-w-[170px]">
            Click any component on the canvas to inspect its topology.
          </p>

          <div className="mt-5 p-3 rounded-lg border border-neutral-800 bg-[#181818] text-xs text-left w-full space-y-2 text-neutral-400">
            <div className="flex items-center gap-1.5 text-white font-medium text-xs">
              <Info className="h-3.5 w-3.5 text-neutral-300" />
              <span>Shortcuts</span>
            </div>
            <div className="text-[11px]"><kbd className="px-1 py-0.5 rounded bg-[#111111] text-neutral-300 border border-neutral-700 font-sans">Del</kbd> Delete node or wire</div>
            <div className="text-[11px]"><kbd className="px-1 py-0.5 rounded bg-[#111111] text-neutral-300 border border-neutral-700 font-sans">Ctrl+Z</kbd> Undo</div>
            <div className="text-[11px]"><kbd className="px-1 py-0.5 rounded bg-[#111111] text-neutral-300 border border-neutral-700 font-sans">Space+Drag</kbd> Pan</div>
          </div>
        </div>
      </aside>
    );
  }

  const { data } = selectedNode;
  const nodeType = data.type || data.category || 'microservice';
  const theme = COMPONENT_THEMES[nodeType] || COMPONENT_THEMES.microservice;

  const handleChange = (field, value) => {
    onUpdateNodeData(selectedNode.id, {
      ...data,
      [field]: value,
    });
  };

  const isStateful = STATEFUL_TYPES.has(nodeType);
  const canRateLimit = RATE_LIMIT_TYPES.has(nodeType);

  return (
    <aside className="h-full w-full max-w-[320px] sm:w-72 border-l border-neutral-800 bg-[#141414] flex flex-col z-20 select-none shrink-0 overflow-hidden">
      {/* Inspector Header */}
      <div className="h-10 border-b border-neutral-800 px-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ComponentLogo
            type={nodeType}
            technology={data.technology}
            label={data.label}
            className="h-4 w-4"
          />
          <span className="text-xs font-semibold text-white">
            Inspector
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${theme.bg} ${theme.border} ${theme.accentText} capitalize`}>
          {theme.name}
        </span>
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          aria-label="Collapse inspector"
          title="Collapse inspector"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md text-base text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 md:hidden"
            aria-label="Close inspector"
          >
            ×
          </button>
        )}
      </div>

      {/* Form Fields */}
      <div className="p-3.5 space-y-3.5 text-xs overflow-y-auto flex-1 font-sans">
        {/* Active Reliability Warnings & Solutions for this Node */}
        {nodeFindings.length > 0 && (
          <div className="space-y-2.5 pb-3 border-b border-neutral-800">
            {nodeFindings.map((finding) => (
              <div
                key={finding.id}
                className="p-3.5 rounded-xl border border-white/[0.08] bg-gradient-to-b from-[#181818] to-[#121212] shadow-lg flex flex-col gap-2.5"
              >
                <div className="flex items-start gap-2">
                  <div
                    className={`mt-0.5 h-4 w-4 shrink-0 rounded-md flex items-center justify-center ${
                      finding.severity === 'critical'
                        ? 'text-rose-400 bg-rose-500/10'
                        : 'text-amber-400 bg-amber-500/10'
                    }`}
                  >
                    {finding.severity === 'critical' ? (
                      <ShieldAlert className="h-3 w-3" />
                    ) : (
                      <AlertCircle className="h-3 w-3" />
                    )}
                  </div>
                  <span className="font-semibold text-xs text-white leading-snug">
                    {finding.title}
                  </span>
                </div>

                <p className="text-[11px] text-neutral-400 leading-relaxed">
                  {finding.explanation}
                </p>

                {/* Architectural Suggestion Box */}
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/5 text-[11px] space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      Topology Fix
                    </span>
                  </div>
                  <p className="text-neutral-300 leading-relaxed">{finding.suggestedFix}</p>
                </div>

                {/* Actions: Apply Fix + Ignore Button */}
                <div className="flex items-center gap-2 pt-0.5">
                  {onApplyFix && (
                    <button
                      type="button"
                      onClick={() => onApplyFix(finding)}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-white text-neutral-950 hover:bg-neutral-200 font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer primary-pill-btn shadow-sm transition-all"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      <span>Apply Fix</span>
                    </button>
                  )}

                  {onDismissFinding && (
                    <button
                      type="button"
                      onClick={() => onDismissFinding(finding.id)}
                      className="py-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-400 hover:text-white font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      title="Ignore this topology rule"
                    >
                      <EyeOff className="h-3.5 w-3.5 text-neutral-400" />
                      <span>Ignore</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Node Label */}
        <div>
          <label className="block text-xs font-medium text-neutral-400 mb-1">
            Component Label
          </label>
          <input
            type="text"
            value={data.label || ''}
            onChange={(e) => handleChange('label', e.target.value)}
            className="w-full !bg-[#1c1c1c] border border-neutral-800 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-neutral-500 font-normal text-xs"
          />
        </div>

        {/* Card Layout & Orientation */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-neutral-400">
              Card Orientation
            </label>
            <button
              type="button"
              onClick={() =>
                handleChange(
                  'orientation',
                  data.orientation === 'vertical' ? 'horizontal' : 'vertical'
                )
              }
              className="text-[11px] text-neutral-400 hover:text-white flex items-center gap-1 px-1.5 py-0.5 rounded border border-transparent hover:border-neutral-700 cursor-pointer toolbar-action-btn"
              title="Flip layout 90°"
            >
              <RotateCw className="h-3 w-3" />
              <span>Flip</span>
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1 bg-[#1c1c1c] border border-neutral-800 rounded-lg p-1 shadow-inner">
            <button
              type="button"
              onClick={() => handleChange('orientation', 'horizontal')}
              className={`py-1 text-xs font-medium rounded cursor-pointer tactile-btn ${
                (data.orientation || 'horizontal') === 'horizontal'
                  ? 'bg-neutral-800 text-white shadow-sm border border-white/10'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Horizontal (Wide)
            </button>
            <button
              type="button"
              onClick={() => handleChange('orientation', 'vertical')}
              className={`py-1 text-xs font-medium rounded cursor-pointer tactile-btn ${
                data.orientation === 'vertical'
                  ? 'bg-neutral-800 text-white shadow-sm border border-white/10'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Vertical (Tall)
            </button>
          </div>
        </div>


        {/* Technology */}
        <div>
          <label className="block text-xs font-medium text-neutral-400 mb-1">
            Technology / Runtime
          </label>
          <input
            type="text"
            value={data.technology || ''}
            onChange={(e) => handleChange('technology', e.target.value)}
            placeholder="e.g. PostgreSQL, Redis, Go"
            className="w-full !bg-[#1c1c1c] border border-neutral-800 rounded-lg px-3 py-1.5 text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 text-xs"
          />
        </div>

        {/* Instances Stepper */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-neutral-400">
              Active Replicas / Units
            </label>
            <span className="text-xs font-medium text-white">{data.instances || 1}</span>
          </div>
          <div className="flex items-center gap-1 bg-[#1c1c1c] border border-neutral-800 rounded-lg p-1 shadow-inner">
            <button
              type="button"
              onClick={() => handleChange('instances', Math.max(1, (data.instances || 1) - 1))}
              className="h-6 w-6 rounded bg-neutral-800 text-white font-medium flex items-center justify-center cursor-pointer toolbar-action-btn"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              value={data.instances || 1}
              onChange={(e) => handleChange('instances', parseInt(e.target.value, 10) || 1)}
              className="flex-1 text-center bg-transparent text-white text-xs focus:outline-none font-medium"
            />
            <button
              type="button"
              onClick={() => handleChange('instances', (data.instances || 1) + 1)}
              className="h-6 w-6 rounded bg-neutral-800 text-white font-medium flex items-center justify-center cursor-pointer toolbar-action-btn"
            >
              +
            </button>
          </div>
          {data.instances === 1 && isStateful && (
            <p className="text-[11px] text-red-400 mt-1">
              Single Point of Failure (SPOF): no standby replica.
            </p>
          )}
        </div>

        {/* Replication Strategy */}
        {isStateful && (
          <div>
            <label className="block text-xs font-medium text-neutral-400 mb-1">
              Replication
            </label>
            <select
              value={data.replication || 'none'}
              onChange={(e) => handleChange('replication', e.target.value)}
              className="w-full !bg-[#1c1c1c] border border-neutral-800 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-neutral-500 text-xs"
            >
              <option value="none">Standalone (No Replica)</option>
              <option value="primary-standby">Primary-Standby</option>
              <option value="multi-region">Multi-Region</option>
              <option value="cluster">Clustered</option>
            </select>
          </div>
        )}

        {/* Rate Limiting */}
        {canRateLimit && (
          <div className="pt-2 border-t border-neutral-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-neutral-400" />
                <span className="text-white text-xs">Rate Limiting</span>
              </div>
              <input
                type="checkbox"
                checked={!!data.rateLimited}
                onChange={(e) => handleChange('rateLimited', e.target.checked)}
                className="h-4 w-4 rounded bg-neutral-900 border-neutral-700 accent-neutral-200 focus:ring-0 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Notes */}
        <div className="pt-2 border-t border-neutral-800">
          <label className="block text-xs font-medium text-neutral-400 mb-1">
            Notes
          </label>
          <textarea
            rows="2"
            value={data.notes || ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="SLA, QPS, notes..."
            className="w-full !bg-[#1c1c1c] border border-neutral-800 rounded-lg p-2.5 text-white placeholder:text-neutral-600 focus:outline-none focus:border-neutral-500 text-xs"
          />
        </div>

        {/* Actions */}
        <div className="pt-2 border-t border-neutral-800">
          <button
            type="button"
            onClick={() => onDeleteNode(selectedNode.id)}
            className="w-full py-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-red-500/40 text-neutral-400 hover:text-red-300 hover:bg-red-950/30 flex items-center justify-center gap-2 text-xs font-medium cursor-pointer tactile-btn"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove Component</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
