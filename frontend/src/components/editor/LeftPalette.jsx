import React, { useState } from 'react';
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
  Search,
  ChevronLeft,
  ChevronRight,
  GripVertical,
} from 'lucide-react';
import { PALETTE_CATEGORIES } from '../../mock/sampleData';

const ICON_MAP = {
  Globe,
  Zap,
  Network,
  Cpu,
  Cog,
  Database,
  Flame,
  HardDrive,
  MessageSquare,
};

export function LeftPalette({ onAddComponent, isCollapsed, onToggleCollapse }) {
  const [searchQuery, setSearchQuery] = useState('');

  const onDragStart = (event, nodeType, label) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-label', label);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside
      className={`border-r border-dark-800 bg-dark-950 flex flex-col transition-all duration-200 z-20 select-none ${
        isCollapsed ? 'w-12' : 'w-64'
      }`}
    >
      {/* Palette Header */}
      <div className="h-12 border-b border-dark-800 px-3 flex items-center justify-between">
        {!isCollapsed && (
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
            Primitives Palette
          </span>
        )}
        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand Palette' : 'Collapse Palette'}
          className="p-1 rounded text-slate-400 hover:text-white hover:bg-dark-900 transition-colors mx-auto"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {!isCollapsed && (
        <>
          {/* Search Filter */}
          <div className="p-3 border-b border-dark-800/80">
            <div className="relative">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search primitives..."
                className="w-full bg-dark-900 border border-dark-700/80 rounded-md pl-8 pr-2.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-brand-500 transition-colors font-mono"
              />
            </div>
          </div>

          {/* Component List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {PALETTE_CATEGORIES.map((category) => {
              const filteredItems = category.items.filter((item) =>
                item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.desc.toLowerCase().includes(searchQuery.toLowerCase())
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={category.category}>
                  <h4 className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2 px-1">
                    {category.category}
                  </h4>
                  <div className="space-y-1.5">
                    {filteredItems.map((item) => {
                      const IconComponent = ICON_MAP[item.icon] || Cpu;

                      return (
                        <div
                          key={item.type}
                          draggable
                          onDragStart={(e) => onDragStart(e, item.type, item.label)}
                          onClick={() => onAddComponent(item.type, item.label)}
                          className="group flex items-start gap-2.5 p-2 rounded-lg border border-dark-800 bg-dark-900/60 hover:bg-dark-850 hover:border-dark-700 cursor-grab active:cursor-grabbing transition-all hover:shadow-md"
                        >
                          <div className="p-1.5 rounded-md bg-dark-800 border border-dark-700 text-slate-300 group-hover:text-accent-cyan group-hover:border-accent-cyan/30 transition-colors shrink-0 mt-0.5">
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-slate-200 group-hover:text-white truncate">
                                {item.label}
                              </span>
                              <GripVertical className="h-3 w-3 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[10px] text-slate-500 truncate mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Tip Footer */}
          <div className="p-3 border-t border-dark-800/80 bg-dark-900/40 text-[11px] font-mono text-slate-500 text-center">
            Drag to canvas or click to add
          </div>
        </>
      )}
    </aside>
  );
}
