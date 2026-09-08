import React from 'react';
import {
  Sliders,
  Trash2,
  Shield,
  Info,
} from 'lucide-react';
import { Button } from '../ui/Button';

export function RightInspector({
  selectedNode,
  onUpdateNodeData,
  onDeleteNode,
}) {
  if (!selectedNode) {
    return (
      <aside className="my-2 mr-4 w-72 rounded-2xl border border-white/[0.08] bg-surface-raised/95 shadow-card flex flex-col items-center justify-center p-6 text-center select-none z-20 overflow-hidden">
        <div className="h-10 w-10 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-slate-500 mb-2.5">
          <Sliders className="h-4 w-4" />
        </div>
        <h3 className="text-xs font-medium text-slate-200">No Component Selected</h3>
        <p className="text-[11px] text-slate-400 mt-1 max-w-[190px]">
          Click any component on the canvas to inspect its distributed topology.
        </p>

        <div className="mt-6 p-2.5 rounded-xl border border-white/[0.06] bg-surface-ground text-[11px] font-mono text-left w-full space-y-1.5 text-slate-500">
          <div className="flex items-center gap-1.5 text-slate-400 font-medium">
            <Info className="h-3 w-3 text-slate-400" />
            <span>Shortcuts</span>
          </div>
          <div><kbd className="px-1.5 py-0.2 rounded bg-surface-card text-slate-300">Del</kbd> Delete node</div>
          <div><kbd className="px-1.5 py-0.2 rounded bg-surface-card text-slate-300">Ctrl+Z</kbd> Undo action</div>
          <div><kbd className="px-1.5 py-0.2 rounded bg-surface-card text-slate-300">Space+Drag</kbd> Pan canvas</div>
        </div>
      </aside>
    );
  }

  const { data } = selectedNode;

  const handleChange = (field, value) => {
    onUpdateNodeData(selectedNode.id, {
      ...data,
      [field]: value,
    });
  };

  return (
    <aside className="my-2 mr-4 w-72 rounded-2xl border border-white/[0.08] bg-surface-raised/95 shadow-card flex flex-col z-20 select-none overflow-hidden">
      {/* Inspector Header */}
      <div className="h-11 border-b border-white/[0.06] px-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-200">
            Inspector
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] font-mono text-slate-400 uppercase">
          {data.category || 'node'}
        </span>
      </div>

      {/* Form Fields */}
      <div className="p-3.5 space-y-3 text-xs overflow-y-auto flex-1">
        {/* Node Label */}
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
            Label
          </label>
          <input
            type="text"
            value={data.label || ''}
            onChange={(e) => handleChange('label', e.target.value)}
            className="w-full bg-surface-ground border border-white/[0.08] rounded-xl px-3 py-1.5 text-white focus:outline-none focus:border-white/20 transition-colors font-medium text-xs"
          />
        </div>

        {/* Technology */}
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
            Technology / Runtime
          </label>
          <input
            type="text"
            value={data.technology || ''}
            onChange={(e) => handleChange('technology', e.target.value)}
            placeholder="e.g. PostgreSQL, Redis, Node.js"
            className="w-full bg-surface-ground border border-white/[0.08] rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-white/20 transition-colors text-xs font-mono"
          />
        </div>

        {/* Instances Stepper */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Active Replicas
            </label>
            <span className="text-[10px] font-mono text-slate-300">{data.instances || 1}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-surface-ground border border-white/[0.08] rounded-xl p-1">
            <button
              onClick={() => handleChange('instances', Math.max(1, (data.instances || 1) - 1))}
              className="h-6 w-6 rounded-lg bg-surface-card hover:bg-surface-hover text-slate-300 font-medium flex items-center justify-center transition-colors"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              value={data.instances || 1}
              onChange={(e) => handleChange('instances', parseInt(e.target.value, 10) || 1)}
              className="flex-1 text-center bg-transparent text-white font-mono text-xs focus:outline-none"
            />
            <button
              onClick={() => handleChange('instances', (data.instances || 1) + 1)}
              className="h-6 w-6 rounded-lg bg-surface-card hover:bg-surface-hover text-slate-300 font-medium flex items-center justify-center transition-colors"
            >
              +
            </button>
          </div>
          {data.instances === 1 && (data.category === 'database' || data.category === 'cache') && (
            <p className="text-[10px] text-soothe-rose mt-1 font-mono">
              Single Point of Failure (SPOF): no replica.
            </p>
          )}
        </div>

        {/* Replication Strategy */}
        {(data.category === 'database' || data.category === 'cache') && (
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
              Replication
            </label>
            <select
              value={data.replication || 'none'}
              onChange={(e) => handleChange('replication', e.target.value)}
              className="w-full bg-surface-ground border border-white/[0.08] rounded-xl px-3 py-1.5 text-slate-300 focus:outline-none focus:border-white/20 text-xs font-mono"
            >
              <option value="none">Standalone (No Replica)</option>
              <option value="primary-standby">Primary-Standby</option>
              <option value="multi-region">Multi-Region</option>
              <option value="cluster">Clustered</option>
            </select>
          </div>
        )}

        {/* Rate Limiting */}
        <div className="pt-2 border-t border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-slate-300">Rate Limiting</span>
            </div>
            <input
              type="checkbox"
              checked={!!data.rateLimited}
              onChange={(e) => handleChange('rateLimited', e.target.checked)}
              className="h-4 w-4 rounded bg-surface-ground border-white/20 text-indigo-500 focus:ring-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="pt-2 border-t border-white/[0.06]">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
            Notes
          </label>
          <textarea
            rows="2"
            value={data.notes || ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Document SLA, QPS, or design notes..."
            className="w-full bg-surface-ground border border-white/[0.08] rounded-xl p-2.5 text-slate-300 focus:outline-none focus:border-white/20 font-mono text-[11px]"
          />
        </div>

        {/* Actions */}
        <div className="pt-2 border-t border-white/[0.06]">
          <button
            onClick={() => onDeleteNode(selectedNode.id)}
            className="w-full py-1.5 rounded-xl bg-white/[0.04] hover:bg-soothe-rose/15 border border-white/[0.08] hover:border-soothe-rose/30 text-slate-400 hover:text-soothe-rose flex items-center justify-center gap-1.5 transition-colors text-xs font-medium"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove Component</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
