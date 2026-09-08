import React, { useState } from 'react';
import {
  Layers,
  Search,
  Plus,
  Compass,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Copy,
  Clock,
  Share2,
  SlidersHorizontal,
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
    <div className="max-w-6xl w-full mx-auto px-6 py-8 flex-1 flex flex-col select-none">
      {/* Dashboard Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-dark-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Architecture Projects
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Manage, simulate, and inspect your distributed system topologies.
          </p>
        </div>

        <Button
          variant="accent"
          size="md"
          icon={Plus}
          onClick={onOpenNewProject}
        >
          New Architecture
        </Button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
        <div className="p-4 rounded-xl border border-dark-800 bg-dark-900">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
            <span>TOTAL DESIGNS</span>
            <Layers className="h-4 w-4 text-brand-500" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">{projects.length}</div>
          <div className="text-[11px] text-slate-500 font-mono mt-1">
            {totalNodes} total distributed primitives placed
          </div>
        </div>

        <div className="p-4 rounded-xl border border-dark-800 bg-dark-900">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
            <span>VALIDATED HEALTHY</span>
            <CheckCircle2 className="h-4 w-4 text-accent-emerald" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">
            {projects.filter((p) => p.status === 'healthy').length}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-1">
            Zero single-point-of-failure risks
          </div>
        </div>

        <div className="p-4 rounded-xl border border-dark-800 bg-dark-900">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-1">
            <span>CRITICAL SPOF DETECTED</span>
            <AlertTriangle className="h-4 w-4 text-accent-rose" />
          </div>
          <div className="text-2xl font-bold text-accent-rose tracking-tight">
            {criticalIssuesCount}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-1">
            Requires redundancy or replica failover
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-80">
          <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search architecture by name..."
            className="w-full bg-dark-900 border border-dark-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-brand-500 transition-colors font-mono"
          />
        </div>

        <div className="flex items-center gap-1.5 self-end sm:self-auto bg-dark-900 border border-dark-800 rounded-lg p-1 text-xs font-mono">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-2.5 py-1 rounded transition-colors ${
              statusFilter === 'all'
                ? 'bg-dark-800 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('healthy')}
            className={`px-2.5 py-1 rounded transition-colors ${
              statusFilter === 'healthy'
                ? 'bg-accent-emerald/15 text-accent-emerald font-semibold'
                : 'text-slate-400 hover:text-accent-emerald'
            }`}
          >
            Healthy
          </button>
          <button
            onClick={() => setStatusFilter('warning')}
            className={`px-2.5 py-1 rounded transition-colors ${
              statusFilter === 'warning'
                ? 'bg-accent-amber/15 text-accent-amber font-semibold'
                : 'text-slate-400 hover:text-accent-amber'
            }`}
          >
            Warnings
          </button>
          <button
            onClick={() => setStatusFilter('critical')}
            className={`px-2.5 py-1 rounded transition-colors ${
              statusFilter === 'critical'
                ? 'bg-accent-rose/15 text-accent-rose font-semibold'
                : 'text-slate-400 hover:text-accent-rose'
            }`}
          >
            Critical
          </button>
        </div>
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="flex-1 min-h-[250px] flex flex-col items-center justify-center p-8 rounded-xl border border-dashed border-dark-800 bg-dark-900/40 text-center">
          <Layers className="h-10 w-10 text-slate-600 mb-3" />
          <h3 className="text-sm font-semibold text-slate-300">No Architectures Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
            {searchQuery
              ? `No design projects match "${searchQuery}". Try adjusting your search query.`
              : 'You have not initialized any system design architectures yet.'}
          </p>
          <Button variant="accent" size="sm" icon={Plus} onClick={onOpenNewProject}>
            Create New Architecture
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-xl border border-dark-800 bg-dark-900/90 hover:border-dark-700 hover:shadow-xl transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm text-white group-hover:text-brand-400 transition-colors line-clamp-1">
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

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 mb-2">
                  <span>{project.nodeCount} components</span>
                  <span>•</span>
                  <span>{project.edgeCount} connections</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 py-3 border-t border-dark-800/80 bg-dark-950/60 flex items-center justify-between">
                <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
                  <Clock className="h-3 w-3" />
                  <span>{project.updatedAt}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onDuplicateProject(project)}
                    title="Duplicate Architecture"
                    className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteProject(project.id)}
                    title="Delete Architecture"
                    className="p-1.5 rounded text-slate-400 hover:text-accent-rose hover:bg-dark-800 transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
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
