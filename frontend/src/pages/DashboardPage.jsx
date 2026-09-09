import React, { useState } from 'react';
import {
  Plus,
  Search,
  Layers,
  AlertCircle,
  CheckCircle2,
  Clock,
  Compass,
  Trash2,
  Copy,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';

export function DashboardPage({
  projects = [],
  onOpenProject,
  onOpenNewProject,
  onDeleteProject,
  onDuplicateProject,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectToDelete, setProjectToDelete] = useState(null);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalNodes = projects.reduce((acc, curr) => acc + (curr.nodeCount || 0), 0);
  const criticalIssuesCount = projects.reduce((acc, curr) => {
    return acc + (curr.status === 'critical' ? 1 : 0);
  }, 0);

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-16 pb-8 flex-1 flex flex-col overflow-y-auto select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">
            Architectures
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            System topologies and deterministic reliability profiles.
          </p>
        </div>

        <button
          onClick={onOpenNewProject}
          className="px-4 py-2 rounded-lg bg-white hover:bg-neutral-200 text-neutral-900 font-medium text-xs flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>New Architecture</span>
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
        <div className="p-4 rounded-lg border border-neutral-800 bg-[#161616]">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
            <span>Total Designs</span>
            <Layers className="h-4 w-4 text-neutral-500" />
          </div>
          <div className="text-2xl font-semibold text-white">{projects.length}</div>
          <div className="text-xs text-neutral-500 mt-1">
            {totalNodes} components placed
          </div>
        </div>

        <div className="p-4 rounded-lg border border-neutral-800 bg-[#161616]">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
            <span>Validated Systems</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400/90" />
          </div>
          <div className="text-2xl font-semibold text-white">
            {projects.filter((p) => p.status === 'healthy').length}
          </div>
          <div className="text-xs text-neutral-500 mt-1">
            Zero single-point-of-failure risks
          </div>
        </div>

        <div className="p-4 rounded-lg border border-neutral-800 bg-[#161616]">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
            <span>Critical SPOF Risks</span>
            <AlertCircle className="h-4 w-4 text-red-400" />
          </div>
          <div className="text-2xl font-semibold text-red-400">
            {criticalIssuesCount}
          </div>
          <div className="text-xs text-neutral-500 mt-1">
            Single instance without standby
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-72">
          <Search className="h-3.5 w-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search architectures..."
            className="w-full !bg-[#1a1a1a] !text-white border border-neutral-800 rounded-lg pl-9 pr-3 py-2 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#161616] border border-neutral-800 rounded-lg p-1 text-xs w-full sm:w-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-md transition-colors font-medium ${
              statusFilter === 'all'
                ? 'bg-neutral-800 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('healthy')}
            className={`px-3 py-1.5 rounded-md transition-colors font-medium ${
              statusFilter === 'healthy'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Validated
          </button>
          <button
            onClick={() => setStatusFilter('warning')}
            className={`px-3 py-1.5 rounded-md transition-colors font-medium ${
              statusFilter === 'warning'
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Warnings
          </button>
          <button
            onClick={() => setStatusFilter('critical')}
            className={`px-3 py-1.5 rounded-md transition-colors font-medium ${
              statusFilter === 'critical'
                ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Critical
          </button>
        </div>
      </div>

      {/* Projects List or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="flex-1 min-h-[220px] flex flex-col items-center justify-center p-8 rounded-lg border border-dashed border-neutral-800 bg-[#161616]/40 text-center">
          <Layers className="h-8 w-8 text-neutral-600 mb-3" />
          <h3 className="text-sm font-medium text-white">No Architectures Found</h3>
          <p className="text-xs text-neutral-400 max-w-xs mt-1 mb-4">
            {searchQuery
              ? `No architectures match "${searchQuery}".`
              : 'You have not initialized any architectures yet.'}
          </p>
          <button
            onClick={onOpenNewProject}
            className="px-4 py-2 rounded-lg bg-white hover:bg-neutral-200 text-neutral-900 font-medium text-xs flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Architecture</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-lg border border-neutral-800 bg-[#161616] hover:border-neutral-700 transition-colors flex flex-col justify-between overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-medium text-sm text-white line-clamp-1">
                    {project.name}
                  </h3>
                  <span className="text-[11px] font-mono text-neutral-400 tracking-tight shrink-0 select-none">
                    {project.status === 'healthy'
                      ? '0 issues'
                      : project.status === 'warning'
                      ? '1 warning'
                      : 'SPOF risk'}
                  </span>
                </div>

                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-3">
                  {project.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span>{project.nodeCount} nodes</span>
                  <span>•</span>
                  <span>{project.edgeCount} links</span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 py-2.5 border-t border-neutral-800/80 bg-[#141414] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{project.updatedAt}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onDuplicateProject(project)}
                    title="Duplicate"
                    className="h-7 w-7 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setProjectToDelete(project)}
                    title="Delete Architecture"
                    className="h-7 w-7 rounded-md text-neutral-400 hover:text-red-400 hover:bg-neutral-800 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenProject(project)}
                    className="px-2.5 py-1 rounded-md bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-medium flex items-center gap-1 transition-colors"
                  >
                    <Compass className="h-3.5 w-3.5" />
                    <span>Open</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(projectToDelete)}
        onClose={() => setProjectToDelete(null)}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs select-none">
          <div className="flex items-start gap-3 p-3.5 bg-red-500/10 border border-red-500/25 rounded-xl text-neutral-300">
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400 shrink-0">
              <Trash2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                Are you sure you want to delete this project?
              </p>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                You are about to delete{' '}
                <span className="text-white font-medium">
                  "{projectToDelete?.name}"
                </span>
                .
              </p>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-neutral-800">
            <Button
              variant="ghost"
              onClick={() => setProjectToDelete(null)}
              className="text-neutral-400 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (projectToDelete) {
                  onDeleteProject(projectToDelete.id);
                  setProjectToDelete(null);
                }
              }}
              className="!bg-red-600 hover:!bg-red-500 !text-white font-medium"
              icon={Trash2}
            >
              Yes, Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
