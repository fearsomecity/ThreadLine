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
    <div className="max-w-5xl w-full mx-auto px-6 py-6 flex-1 flex flex-col select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-chatgpt-border">
        <div>
          <h1 className="text-xl font-medium text-white tracking-tight">
            Architectures
          </h1>
          <p className="text-xs text-chatgpt-dimmed mt-0.5 font-mono">
            System topologies and deterministic reliability profiles.
          </p>
        </div>

        <Button
          variant="gpt"
          size="sm"
          icon={Plus}
          onClick={onOpenNewProject}
        >
          New Architecture
        </Button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
        <div className="p-3.5 rounded-2xl border border-chatgpt-border bg-chatgpt-card shadow-chatgpt">
          <div className="flex items-center justify-between text-[11px] text-chatgpt-dimmed font-mono mb-1">
            <span>TOTAL DESIGNS</span>
            <Layers className="h-3.5 w-3.5 text-chatgpt-muted" />
          </div>
          <div className="text-xl font-semibold text-white">{projects.length}</div>
          <div className="text-[11px] text-chatgpt-dimmed font-mono mt-0.5">
            {totalNodes} components placed
          </div>
        </div>

        <div className="p-3.5 rounded-2xl border border-chatgpt-border bg-chatgpt-card shadow-chatgpt">
          <div className="flex items-center justify-between text-[11px] text-chatgpt-dimmed font-mono mb-1">
            <span>VALIDATED HEALTHY</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-chatgpt-green" />
          </div>
          <div className="text-xl font-semibold text-chatgpt-green">
            {projects.filter((p) => p.status === 'healthy').length}
          </div>
          <div className="text-[11px] text-chatgpt-dimmed font-mono mt-0.5">
            Zero single-point-of-failure risks
          </div>
        </div>

        <div className="p-3.5 rounded-2xl border border-chatgpt-border bg-chatgpt-card shadow-chatgpt">
          <div className="flex items-center justify-between text-[11px] text-chatgpt-dimmed font-mono mb-1">
            <span>CRITICAL SPOF DETECTED</span>
            <AlertCircle className="h-3.5 w-3.5 text-red-400" />
          </div>
          <div className="text-xl font-semibold text-red-400">
            {criticalIssuesCount}
          </div>
          <div className="text-[11px] text-chatgpt-dimmed font-mono mt-0.5">
            Single instance without standby
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
        <div className="relative w-full sm:w-64">
          <Search className="h-3 w-3 text-chatgpt-dimmed absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full !bg-[#222222] !text-white border border-white/10 rounded-full pl-8 pr-3 py-1.5 text-xs placeholder:text-chatgpt-dimmed focus:outline-none focus:border-chatgpt-green transition-colors font-mono"
          />
        </div>

        <div className="flex items-center gap-1 bg-chatgpt-card border border-chatgpt-border rounded-full p-0.5 text-xs font-mono">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1 rounded-full transition-colors ${
              statusFilter === 'all'
                ? 'bg-chatgpt-green text-white font-medium shadow-sm'
                : 'text-chatgpt-muted hover:text-white'
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('healthy')}
            className={`px-3 py-1 rounded-full transition-colors ${
              statusFilter === 'healthy'
                ? 'bg-chatgpt-green text-white font-medium shadow-sm'
                : 'text-chatgpt-muted hover:text-white'
            }`}
          >
            Healthy
          </button>
          <button
            onClick={() => setStatusFilter('warning')}
            className={`px-3 py-1 rounded-full transition-colors ${
              statusFilter === 'warning'
                ? 'bg-amber-400/20 text-amber-300 font-medium'
                : 'text-chatgpt-muted hover:text-white'
            }`}
          >
            Warnings
          </button>
          <button
            onClick={() => setStatusFilter('critical')}
            className={`px-3 py-1 rounded-full transition-colors ${
              statusFilter === 'critical'
                ? 'bg-red-400/20 text-red-300 font-medium'
                : 'text-chatgpt-muted hover:text-white'
            }`}
          >
            Critical
          </button>
        </div>
      </div>

      {/* Projects List or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="flex-1 min-h-[220px] flex flex-col items-center justify-center p-8 rounded-2xl border border-dashed border-chatgpt-border bg-chatgpt-card/40 text-center">
          <Layers className="h-8 w-8 text-chatgpt-dimmed mb-2" />
          <h3 className="text-xs font-medium text-white">No Architectures Found</h3>
          <p className="text-[11px] text-chatgpt-dimmed max-w-xs mt-1 mb-3">
            {searchQuery
              ? `No architectures match "${searchQuery}".`
              : 'You have not initialized any architectures yet.'}
          </p>
          <Button variant="primary" size="sm" icon={Plus} onClick={onOpenNewProject}>
            Create New Architecture
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl border border-chatgpt-border bg-chatgpt-card hover:border-white/20 transition-colors flex flex-col justify-between overflow-hidden shadow-chatgpt"
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className="font-medium text-xs text-white group-hover:text-white transition-colors line-clamp-1">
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

                <p className="text-[11px] text-chatgpt-muted line-clamp-2 leading-relaxed mb-3">
                  {project.description}
                </p>

                <div className="flex items-center gap-2 text-[10px] font-mono text-chatgpt-dimmed">
                  <span>{project.nodeCount} nodes</span>
                  <span>•</span>
                  <span>{project.edgeCount} links</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 py-2 border-t border-white/[0.06] bg-chatgpt-sidebar flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] font-mono text-chatgpt-dimmed">
                  <Clock className="h-3 w-3" />
                  <span>{project.updatedAt}</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onDuplicateProject(project)}
                    title="Duplicate"
                    className="h-6 w-6 rounded-full text-chatgpt-dimmed hover:text-white hover:bg-chatgpt-hover flex items-center justify-center transition-colors"
                  >
                    <Copy className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => onDeleteProject(project.id)}
                    title="Delete"
                    className="h-6 w-6 rounded-full text-chatgpt-dimmed hover:text-red-400 hover:bg-chatgpt-hover flex items-center justify-center transition-colors"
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
