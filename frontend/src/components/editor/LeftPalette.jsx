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
      className={`h-full border-r border-chatgpt-border bg-chatgpt-sidebar flex flex-col transition-all duration-200 z-20 select-none shrink-0 overflow-hidden ${
        isCollapsed ? 'w-12' : 'w-60'
      }`}
    >
      {/* Palette Header */}
      <div className="h-10 border-b border-chatgpt-border px-3 flex items-center justify-between">
        {!isCollapsed && (
          <span className="text-xs font-semibold text-white">
            Primitives
          </span>
        )}
        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand Palette' : 'Collapse Palette'}
          className="h-6 w-6 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors mx-auto"
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>

      {!isCollapsed && (
        <>
          {/* Search Filter */}
          <div className="p-2 border-b border-chatgpt-border">
            <div className="relative">
              <Search className="h-3 w-3 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search primitives..."
                className="w-full !bg-[#1c1c1c] !text-white border border-neutral-800 rounded-lg pl-7 pr-2.5 py-1.5 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-chatgpt-green transition-colors"
              />
            </div>
          </div>

          {/* Component List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-3">
            {PALETTE_CATEGORIES.map((category) => {
              const filteredItems = category.items.filter((item) =>
                item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.desc.toLowerCase().includes(searchQuery.toLowerCase())
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={category.category}>
                  <h4 className="text-[11px] font-medium text-neutral-400 px-1 mb-1">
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
                          className="group flex items-start gap-2 p-1.5 rounded-xl border border-transparent hover:border-chatgpt-green/30 hover:bg-chatgpt-card cursor-grab active:cursor-grabbing transition-all"
                        >
                          <div className="p-1 rounded-lg bg-white/[0.04] text-chatgpt-muted group-hover:text-chatgpt-green group-hover:bg-chatgpt-green/10 transition-colors shrink-0 mt-0.5">
                            <IconComponent className="h-3.5 w-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-chatgpt-text group-hover:text-white truncate">
                                {item.label}
                              </span>
                              <GripVertical className="h-3 w-3 text-chatgpt-dimmed opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[9px] text-chatgpt-dimmed truncate mt-0.5">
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

          <div className="p-2 border-t border-chatgpt-border bg-chatgpt-main text-[9px] font-mono text-chatgpt-dimmed text-center">
            Drag to canvas or click to add
          </div>
        </>
      )}
    </aside>
  );
}
