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
      className={`my-2 ml-4 rounded-2xl border border-white/[0.08] bg-surface-raised/95 shadow-card flex flex-col transition-all duration-200 z-20 select-none overflow-hidden ${
        isCollapsed ? 'w-12' : 'w-60'
      }`}
    >
      {/* Palette Header */}
      <div className="h-11 border-b border-white/[0.06] px-3.5 flex items-center justify-between">
        {!isCollapsed && (
          <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-slate-400">
            Primitives
          </span>
        )}
        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand Palette' : 'Collapse Palette'}
          className="h-7 w-7 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.08] flex items-center justify-center transition-colors mx-auto"
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>

      {!isCollapsed && (
        <>
          {/* Search Filter */}
          <div className="p-2.5 border-b border-white/[0.06]">
            <div className="relative">
              <Search className="h-3 w-3 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search primitives..."
                className="w-full bg-surface-ground border border-white/[0.08] rounded-full pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-white/20 transition-colors font-mono"
              />
            </div>
          </div>

          {/* Component List */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-3">
            {PALETTE_CATEGORIES.map((category) => {
              const filteredItems = category.items.filter((item) =>
                item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.desc.toLowerCase().includes(searchQuery.toLowerCase())
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={category.category}>
                  <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1 px-1">
                    {category.category}
                  </h4>
                  <div className="space-y-1">
                    {filteredItems.map((item) => {
                      const IconComponent = ICON_MAP[item.icon] || Cpu;

                      return (
                        <div
                          key={item.type}
                          draggable
                          onDragStart={(e) => onDragStart(e, item.type, item.label)}
                          onClick={() => onAddComponent(item.type, item.label)}
                          className="group flex items-start gap-2 p-2 rounded-xl border border-white/[0.04] bg-surface-ground hover:bg-surface-card hover:border-white/[0.1] cursor-grab active:cursor-grabbing transition-colors"
                        >
                          <div className="p-1 rounded-lg bg-white/[0.06] text-slate-400 group-hover:text-white transition-colors shrink-0 mt-0.5">
                            <IconComponent className="h-3.5 w-3.5" />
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

          <div className="p-2 border-t border-white/[0.06] bg-surface-ground text-[10px] font-mono text-slate-500 text-center">
            Drag to canvas or click to add
          </div>
        </>
      )}
    </aside>
  );
}
