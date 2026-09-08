import React from 'react';
import {
  Sliders,
  Trash2,
  Layers,
  Shield,
  Copy,
  Info,
  Server,
  Database,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../ui/Button';

export function RightInspector({
  selectedNode,
  onUpdateNodeData,
  onDeleteNode,
  isCollapsed,
  onToggleCollapse,
}) {
  if (!selectedNode) {
    return (
      <aside className="w-80 border-l border-dark-800 bg-dark-950 flex flex-col items-center justify-center p-6 text-center select-none z-20">
        <div className="h-12 w-12 rounded-xl bg-dark-900 border border-dark-800 flex items-center justify-center text-slate-500 mb-3 shadow-inner">
          <Sliders className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-slate-200">No Component Selected</h3>
        <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
          Click any node on the infinite canvas to inspect and configure its distributed topology.
        </p>

        <div className="mt-8 p-3 rounded-lg border border-dark-800 bg-dark-900/60 text-[11px] font-mono text-left w-full space-y-2 text-slate-400">
          <div className="flex items-center gap-1.5 text-slate-300 font-semibold">
            <Info className="h-3.5 w-3.5 text-accent-cyan" />
            <span>Shortcuts</span>
          </div>
          <div><kbd className="px-1 py-0.5 rounded bg-dark-800 text-white">Del</kbd> Delete node</div>
          <div><kbd className="px-1 py-0.5 rounded bg-dark-800 text-white">Ctrl+Z</kbd> Undo action</div>
          <div><kbd className="px-1 py-0.5 rounded bg-dark-800 text-white">Space+Drag</kbd> Pan canvas</div>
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
    <aside className="w-80 border-l border-dark-800 bg-dark-950 flex flex-col z-20 select-none overflow-y-auto">
      {/* Inspector Header */}
      <div className="h-12 border-b border-dark-800 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-brand-500" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
            Node Inspector
          </span>
        </div>
        <span className="px-1.5 py-0.5 rounded bg-dark-850 border border-dark-700 text-[10px] font-mono text-slate-400 uppercase">
          {data.category || 'node'}
        </span>
      </div>

      {/* Form Fields */}
      <div className="p-4 space-y-4 text-xs">
        {/* Node Label */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
            Component Label
          </label>
          <input
            type="text"
            value={data.label || ''}
            onChange={(e) => handleChange('label', e.target.value)}
            className="w-full bg-dark-900 border border-dark-700 rounded-md px-3 py-1.5 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors font-medium"
          />
        </div>

        {/* Technology / Implementation */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
            Technology Stack
          </label>
          <input
            type="text"
            value={data.technology || ''}
            onChange={(e) => handleChange('technology', e.target.value)}
            placeholder="e.g. PostgreSQL, Redis, Kafka, Node.js"
            className="w-full bg-dark-900 border border-dark-700 rounded-md px-3 py-1.5 text-slate-200 focus:outline-none focus:border-brand-500 transition-colors"
          />
        </div>

        {/* Instances Stepper */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Active Instances / Replicas
            </label>
            <span className="text-[11px] font-mono text-brand-400">{data.instances || 1}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleChange('instances', Math.max(1, (data.instances || 1) - 1))}
              className="px-3 py-1 rounded bg-dark-900 border border-dark-700 hover:bg-dark-850 text-slate-200 font-bold"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              value={data.instances || 1}
              onChange={(e) => handleChange('instances', parseInt(e.target.value, 10) || 1)}
              className="flex-1 text-center bg-dark-900 border border-dark-700 rounded py-1 text-slate-200 font-mono focus:outline-none focus:border-brand-500"
            />
            <button
              onClick={() => handleChange('instances', (data.instances || 1) + 1)}
              className="px-3 py-1 rounded bg-dark-900 border border-dark-700 hover:bg-dark-850 text-slate-200 font-bold"
            >
              +
            </button>
          </div>
          {data.instances === 1 && (data.category === 'database' || data.category === 'cache') && (
            <p className="text-[10px] text-accent-rose mt-1 font-mono">
              ⚠️ Warning: 1 instance constitutes a Single Point of Failure (SPOF).
            </p>
          )}
        </div>

        {/* Replication Strategy (For DB / State) */}
        {(data.category === 'database' || data.category === 'cache') && (
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
              Replication Topology
            </label>
            <select
              value={data.replication || 'none'}
              onChange={(e) => handleChange('replication', e.target.value)}
              className="w-full bg-dark-900 border border-dark-700 rounded-md px-3 py-1.5 text-slate-200 focus:outline-none focus:border-brand-500"
            >
              <option value="none">None (Standalone)</option>
              <option value="primary-standby">Primary-Standby (Failover)</option>
              <option value="multi-region">Multi-Region Replicated</option>
              <option value="cluster">Clustered / Sharded</option>
            </select>
          </div>
        )}

        {/* Rate Limiting Toggle (For Gateway / Compute) */}
        <div className="pt-2 border-t border-dark-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-accent-cyan" />
              <span className="text-slate-200 font-medium">Rate Limiting</span>
            </div>
            <input
              type="checkbox"
              checked={!!data.rateLimited}
              onChange={(e) => handleChange('rateLimited', e.target.checked)}
              className="h-4 w-4 rounded bg-dark-900 border-dark-700 text-brand-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            Enforces token-bucket or sliding-window rate limit on ingress traffic.
          </p>
        </div>

        {/* Notes / Documentation */}
        <div className="pt-2 border-t border-dark-800">
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
            Architecture Notes
          </label>
          <textarea
            rows="3"
            value={data.notes || ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Document SLAs, failure domains, or throughput assumptions..."
            className="w-full bg-dark-900 border border-dark-700 rounded-md p-2 text-slate-300 focus:outline-none focus:border-brand-500 font-mono text-[11px]"
          />
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-dark-800">
          <Button
            size="sm"
            variant="danger"
            icon={Trash2}
            className="w-full"
            onClick={() => onDeleteNode(selectedNode.id)}
          >
            Remove Component
          </Button>
        </div>
      </div>
    </aside>
  );
}
