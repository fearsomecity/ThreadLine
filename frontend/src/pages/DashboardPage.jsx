import React, { useState } from 'react';
import {
  Layers,
  Search,
  Plus,
  Compass,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Copy,
  Clock,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export function DashboardPage({
  projects,
  onOpenProject,
  onOpenNewProject,
  onDeleteProject,
  onDuplicateProject,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalNodes = projects.reduce((acc, p) => acc + (p.nodeCount || 0), 0);
  const criticalIssuesCount = projects.reduce(
    (acc, p) => acc + (p.issuesCount?.critical || 0),
    0
  );

  return (
    <div className="max-w-5xl w-full mx-auto px-6 py-7 flex-1 flex flex-col select-none">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-dark-700">
        <div>
          <h1 className="text-xl font-semibold text-slate-100 tracking-tight">
            Architectures
          </h1>
          <p className="text-xs text-slate-400 mt-0.5 font-mono">
            System topologies and deterministic reliability profiles.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={onOpenNewProject}
        >
          New Architecture
        </Button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-5">
        <div className="p-3.5 rounded-lg border border-dark-700 bg-dark-900 shadow-soft">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-1">
            <span>TOTAL DESIGNS</span>
            <Layers className="h-3.5 w-3.5 text-slate-500" />
          </div>
          <div className="text-xl font-semibold text-slate-100">{projects.length}</div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            {totalNodes} components placed
          </div>
        </div>

        <div className="p-3.5 rounded-lg border border-dark-700 bg-dark-900 shadow-soft">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-1">
            <span>VALIDATED HEALTHY</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-accent-emerald" />
          </div>
          <div className="text-xl font-semibold text-slate-100">
            {projects.filter((p) => p.status === 'healthy').length}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Zero single-point-of-failure risks
          </div>
        </div>

        <div className="p-3.5 rounded-lg border border-dark-700 bg-dark-900 shadow-soft">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-1">
            <span>CRITICAL SPOF DETECTED</span>
            <AlertCircle className="h-3.5 w-3.5 text-accent-rose" />
          </div>
          <div className="text-xl font-semibold text-accent-rose">
            {criticalIssuesCount}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Single instance without standby
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-5">
        <div className="relative w-full sm:w-72">
          <Search className="h-3 w-3 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search architectures..."
            className="w-full bg-dark-900 border border-dark-700 rounded-md pl-7 pr-2.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-dark-500 transition-colors font-mono"
          />
        </div>

        <div className="flex items-center gap-1 self-end sm:self-auto bg-dark-900 border border-dark-700 rounded-md p-0.5 text-xs font-mono">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-2 py-1 rounded transition-colors ${
              statusFilter === 'all'
                ? 'bg-dark-800 text-slate-200 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('healthy')}
            className={`px-2 py-1 rounded transition-colors ${
              statusFilter === 'healthy'
                ? 'bg-dark-800 text-accent-emerald font-medium'
                : 'text-slate-400 hover:text-accent-emerald'
            }`}
          >
            Healthy
          </button>
          <button
            onClick={() => setStatusFilter('warning')}
            className={`px-2 py-1 rounded transition-colors ${
              statusFilter === 'warning'
                ? 'bg-dark-800 text-accent-amber font-medium'
                : 'text-slate-400 hover:text-accent-amber'
            }`}
          >
            Warnings
          </button>
          <button
            onClick={() => setStatusFilter('critical')}
            className={`px-2 py-1 rounded transition-colors ${
              statusFilter === 'critical'
                ? 'bg-dark-800 text-accent-rose font-medium'
                : 'text-slate-400 hover:text-accent-rose'
            }`}
          >
            Critical
          </button>
        </div>
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="flex-1 min-h-[220px] flex flex-col items-center justify-center p-8 rounded-lg border border-dashed border-dark-700 bg-dark-900/30 text-center">
          <Layers className="h-8 w-8 text-slate-600 mb-2.5" />
          <h3 className="text-xs font-medium text-slate-300">No Architectures Found</h3>
          <p className="text-[11px] text-slate-500 max-w-xs mt-1 mb-3.5">
            {searchQuery
              ? `No architectures match "${searchQuery}".`
              : 'You have not initialized any architectures yet.'}
          </p>
          <Button variant="primary" size="sm" icon={Plus} onClick={onOpenNewProject}>
            Create New Architecture
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg border border-dark-700 bg-dark-900 hover:border-dark-600 transition-colors flex flex-col justify-between overflow-hidden shadow-soft"
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-medium text-xs text-slate-200 group-hover:text-white transition-colors line-clamp-1">
                    {project.name}
                  </h3>
                  <Badge
                    variant={
                      project.status === 'healthy'
                        ? 'success'
                        : project.status === 'warning'
                        ? 'warning'
                        : 'critical'
                    }
                    size="xs"
                  >
                    {project.status}
                  </Badge>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                  {project.description}
                </p>

                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <span>{project.nodeCount} nodes</span>
                  <span>•</span>
                  <span>{project.edgeCount} links</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 py-2.5 border-t border-dark-800 bg-dark-950/60 flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                  <Clock className="h-3 w-3" />
                  <span>{project.updatedAt}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onDuplicateProject(project)}
                    title="Duplicate"
                    className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-dark-850 transition-colors"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => onDeleteProject(project.id)}
                    title="Delete"
                    className="p-1 rounded text-slate-400 hover:text-accent-rose hover:bg-dark-850 transition-colors"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                  <Button
                    size="xs"
                    variant="secondary"
                    icon={Compass}
                    onClick={() => onOpenProject(project)}
                  >
                    Open
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
