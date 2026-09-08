import React from 'react';
import {
  Sliders,
  Trash2,
  Shield,
  Info,
} from 'lucide-react';
import { COMPONENT_THEMES } from './CustomNode';

export function RightInspector({
  selectedNode,
  onUpdateNodeData,
  onDeleteNode,
}) {
  if (!selectedNode) {
    return (
      <aside className="h-full w-72 border-l border-neutral-800 bg-[#141414] flex flex-col items-center justify-center p-5 text-center select-none z-20 shrink-0 overflow-hidden">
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
          <div className="text-[11px]"><kbd className="px-1 py-0.5 rounded bg-[#111111] text-neutral-300 border border-neutral-700 font-sans">Del</kbd> Delete node</div>
          <div className="text-[11px]"><kbd className="px-1 py-0.5 rounded bg-[#111111] text-neutral-300 border border-neutral-700 font-sans">Ctrl+Z</kbd> Undo</div>
          <div className="text-[11px]"><kbd className="px-1 py-0.5 rounded bg-[#111111] text-neutral-300 border border-neutral-700 font-sans">Space+Drag</kbd> Pan</div>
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

  return (
    <aside className="h-full w-72 border-l border-neutral-800 bg-[#141414] flex flex-col z-20 select-none shrink-0 overflow-hidden">
      {/* Inspector Header */}
      <div className="h-10 border-b border-neutral-800 px-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-neutral-300" />
          <span className="text-xs font-semibold text-white">
            Inspector
          </span>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${theme.bg} ${theme.border} ${theme.accentText} capitalize`}>
          {theme.name}
        </span>
      </div>

      {/* Form Fields */}
      <div className="p-3.5 space-y-3.5 text-xs overflow-y-auto flex-1 font-sans">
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
              Active Replicas
            </label>
            <span className="text-xs font-medium text-white">{data.instances || 1}</span>
          </div>
          <div className="flex items-center gap-1 bg-[#1c1c1c] border border-neutral-800 rounded-lg p-1">
            <button
              onClick={() => handleChange('instances', Math.max(1, (data.instances || 1) - 1))}
              className="h-6 w-6 rounded bg-neutral-800 hover:bg-neutral-700 text-white font-medium flex items-center justify-center transition-colors"
            >
              -
            </button>
            <input
              type="number"
              min="1"
              value={data.instances || 1}
              onChange={(e) => handleChange('instances', parseInt(e.target.value, 10) || 1)}
              className="flex-1 text-center bg-transparent text-white text-xs focus:outline-none"
            />
            <button
              onClick={() => handleChange('instances', (data.instances || 1) + 1)}
              className="h-6 w-6 rounded bg-neutral-800 hover:bg-neutral-700 text-white font-medium flex items-center justify-center transition-colors"
            >
              +
            </button>
          </div>
          {data.instances === 1 && (data.category === 'database' || data.category === 'cache' || data.type === 'database') && (
            <p className="text-[11px] text-red-400 mt-1">
              Single Point of Failure (SPOF): no replica.
            </p>
          )}
        </div>

        {/* Replication Strategy */}
        {(data.category === 'database' || data.category === 'cache' || data.type === 'database' || data.type === 'cache') && (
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
            onClick={() => onDeleteNode(selectedNode.id)}
            className="w-full py-2 rounded-lg bg-neutral-900 hover:bg-red-500/20 border border-neutral-800 hover:border-red-500/30 text-neutral-400 hover:text-red-300 flex items-center justify-center gap-2 transition-colors text-xs font-medium"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove Component</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
