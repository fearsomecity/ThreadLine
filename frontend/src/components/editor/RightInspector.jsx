import React from 'react';
import {
  Sliders,
  Trash2,
  Shield,
  Info,
} from 'lucide-react';

export function RightInspector({
  selectedNode,
  onUpdateNodeData,
  onDeleteNode,
}) {
  if (!selectedNode) {
    return (
      <aside className="my-2 mr-4 w-64 rounded-2xl border border-chatgpt-border bg-chatgpt-sidebar shadow-chatgpt flex flex-col items-center justify-center p-5 text-center select-none z-20 overflow-hidden">
        <div className="h-9 w-9 rounded-full bg-chatgpt-green/10 border border-chatgpt-green/30 flex items-center justify-center text-chatgpt-green mb-2">
          <Sliders className="h-4 w-4" />
        </div>
        <h3 className="text-xs font-medium text-white">No Selection</h3>
        <p className="text-[11px] text-chatgpt-dimmed mt-1 max-w-[170px]">
          Click any component on the canvas to inspect its topology.
        </p>

        <div className="mt-5 p-2.5 rounded-xl border border-white/[0.08] bg-chatgpt-card text-[10px] font-mono text-left w-full space-y-1.5 text-chatgpt-dimmed">
          <div className="flex items-center gap-1.5 text-white font-medium">
            <Info className="h-3 w-3 text-chatgpt-green" />
            <span>Shortcuts</span>
          </div>
          <div><kbd className="px-1 rounded bg-chatgpt-black text-chatgpt-text border border-white/10">Del</kbd> Delete node</div>
          <div><kbd className="px-1 rounded bg-chatgpt-black text-chatgpt-text border border-white/10">Ctrl+Z</kbd> Undo</div>
          <div><kbd className="px-1 rounded bg-chatgpt-black text-chatgpt-text border border-white/10">Space+Drag</kbd> Pan</div>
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
    <aside className="my-2 mr-4 w-64 rounded-2xl border border-chatgpt-border bg-chatgpt-sidebar shadow-chatgpt flex flex-col z-20 select-none overflow-hidden">
      {/* Inspector Header */}
      <div className="h-10 border-b border-chatgpt-border px-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="h-3.5 w-3.5 text-chatgpt-green" />
          <span className="text-[11px] font-mono uppercase tracking-wider text-white font-medium">
            Inspector
          </span>
        </div>
        <span className="px-2 py-0.2 rounded-full bg-chatgpt-green/10 border border-chatgpt-green/30 text-[9px] font-mono text-chatgpt-green uppercase">
          {data.category || 'node'}
        </span>
      </div>

      {/* Form Fields */}
      <div className="p-3 space-y-3 text-xs overflow-y-auto flex-1">
        {/* Node Label */}
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
            Label
          </label>
          <input
            type="text"
            value={data.label || ''}
            onChange={(e) => handleChange('label', e.target.value)}
            className="w-full bg-chatgpt-card border border-chatgpt-border rounded-xl px-2.5 py-1.5 text-chatgpt-text focus:outline-none focus:border-white/20 transition-colors font-medium text-xs"
          />
        </div>

        {/* Technology */}
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
            Technology / Runtime
          </label>
          <input
            type="text"
            value={data.technology || ''}
            onChange={(e) => handleChange('technology', e.target.value)}
            placeholder="e.g. PostgreSQL, Redis, Node.js"
            className="w-full bg-chatgpt-card border border-chatgpt-border rounded-xl px-2.5 py-1.5 text-chatgpt-text focus:outline-none focus:border-white/20 transition-colors text-xs font-mono"
          />
        </div>

        {/* Instances Stepper */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed">
              Active Replicas
            </label>
            <span className="text-[10px] font-mono text-chatgpt-text">{data.instances || 1}</span>
          </div>
          <div className="flex items-center gap-1 bg-chatgpt-card border border-chatgpt-border rounded-xl p-1">
            <button
              onClick={() => handleChange('instances', Math.max(1, (data.instances || 1) - 1))}
              className="h-6 w-6 rounded-lg bg-chatgpt-hover hover:bg-chatgpt-elevated text-chatgpt-text font-medium flex items-center justify-center transition-colors"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              value={data.instances || 1}
              onChange={(e) => handleChange('instances', parseInt(e.target.value, 10) || 1)}
              className="flex-1 text-center bg-transparent text-chatgpt-text font-mono text-xs focus:outline-none"
            />
            <button
              onClick={() => handleChange('instances', (data.instances || 1) + 1)}
              className="h-6 w-6 rounded-lg bg-chatgpt-hover hover:bg-chatgpt-elevated text-chatgpt-text font-medium flex items-center justify-center transition-colors"
            >
              +
            </button>
          </div>
          {data.instances === 1 && (data.category === 'database' || data.category === 'cache') && (
            <p className="text-[9px] text-red-400 mt-1 font-mono">
              Single Point of Failure (SPOF): no replica.
            </p>
          )}
        </div>

        {/* Replication Strategy */}
        {(data.category === 'database' || data.category === 'cache') && (
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
              Replication
            </label>
            <select
              value={data.replication || 'none'}
              onChange={(e) => handleChange('replication', e.target.value)}
              className="w-full bg-chatgpt-card border border-chatgpt-border rounded-xl px-2.5 py-1.5 text-chatgpt-text focus:outline-none focus:border-white/20 text-xs font-mono"
            >
              <option value="none">Standalone (No Replica)</option>
              <option value="primary-standby">Primary-Standby</option>
              <option value="multi-region">Multi-Region</option>
              <option value="cluster">Clustered</option>
            </select>
          </div>
        )}

        {/* Rate Limiting */}
        <div className="pt-2 border-t border-chatgpt-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-chatgpt-muted" />
              <span className="text-chatgpt-text">Rate Limiting</span>
            </div>
            <input
              type="checkbox"
              checked={!!data.rateLimited}
              onChange={(e) => handleChange('rateLimited', e.target.checked)}
              className="h-4 w-4 rounded bg-chatgpt-card border-white/20 text-white focus:ring-0 cursor-pointer"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="pt-2 border-t border-chatgpt-border">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
            Notes
          </label>
          <textarea
            rows="2"
            value={data.notes || ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="SLA, QPS, notes..."
            className="w-full bg-chatgpt-card border border-chatgpt-border rounded-xl p-2 text-chatgpt-text focus:outline-none focus:border-white/20 font-mono text-[10px]"
          />
        </div>

        {/* Actions */}
        <div className="pt-2 border-t border-chatgpt-border">
          <button
            onClick={() => onDeleteNode(selectedNode.id)}
            className="w-full py-1.5 rounded-xl bg-white/[0.04] hover:bg-red-500/20 border border-white/[0.08] hover:border-red-500/30 text-chatgpt-muted hover:text-red-300 flex items-center justify-center gap-1.5 transition-colors text-xs font-medium"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove Component</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
