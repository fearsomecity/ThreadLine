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
  ArrowRight,
  Cpu,
  GitFork,
  ShieldCheck,
  Boxes,
  Sparkles,
  Database,
  Waves,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import {
  MatteTopologiesIcon,
  MatteReliabilityIcon,
  MatteAlertsIcon,
  MatteComputeIcon,
  MatteLinksIcon,
} from '../components/icons/MatteIcons';

function formatRelativeTime(dateInput) {
  if (!dateInput) return 'Recently';
  try {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return 'Recently';
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  } catch {
    return 'Recently';
  }
}

function getProjectTechTags(project) {
  const nodes = project.diagram?.nodes || project.nodes || [];
  if (!Array.isArray(nodes) || nodes.length === 0) return [];
  const techs = new Set();
  for (const n of nodes) {
    if (n.data?.technology && n.data.technology !== 'Standard') {
      techs.add(n.data.technology.split('/')[0].trim());
    } else if (n.data?.label) {
      techs.add(n.data.label);
    }
  }
  return Array.from(techs).slice(0, 3);
}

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
  const healthyCount = projects.filter((p) => p.status === 'healthy').length;
  const criticalIssuesCount = projects.reduce((acc, curr) => {
    return acc + (curr.status === 'critical' ? 1 : 0);
  }, 0);

  return (
    <div className="relative max-w-6xl w-full mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 flex-1 flex flex-col overflow-y-auto select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            System Topologies
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1 max-w-xl leading-relaxed">
            Deterministic validation, high-availability verification, and distributed execution diagrams.
          </p>
        </div>

        <button
          onClick={onOpenNewProject}
          className="px-4 py-2.5 rounded-xl bg-white text-neutral-950 font-semibold text-xs flex items-center gap-2 shadow-lg cursor-pointer primary-pill-btn shrink-0"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>New Architecture</span>
        </button>
      </div>

      {/* Telemetry Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6">
        {/* Card 1: Active Topologies */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#181818] to-[#121212] p-4 sm:p-5 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2.5">
            <span className="font-medium">Active Topologies</span>
            <div className="h-7 w-7 rounded-lg bg-[#18181b] border border-white/10 flex items-center justify-center">
              <MatteTopologiesIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {projects.length}
          </div>
          <div className="text-xs text-neutral-400 mt-1.5">
            {totalNodes} components configured
          </div>
        </div>

        {/* Card 2: Validated Systems */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#181818] to-[#121212] p-4 sm:p-5 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2.5">
            <span className="font-medium">Reliability Verification</span>
            <div className="h-7 w-7 rounded-lg bg-[#18181b] border border-white/10 flex items-center justify-center">
              <MatteReliabilityIcon className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {healthyCount}
          </div>
          <div className="text-xs text-neutral-400 mt-1.5">
            Zero single-point-of-failure risks
          </div>
        </div>

        {/* Card 3: Critical SPOF Risks */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#181818] to-[#121212] p-4 sm:p-5 shadow-lg">
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-2.5">
            <span className="font-medium">Resilience Alerts</span>
            <div className="h-7 w-7 rounded-lg bg-[#18181b] border border-white/10 flex items-center justify-center">
              <MatteAlertsIcon className="h-4 w-4" />
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-bold tracking-tight ${criticalIssuesCount > 0 ? 'text-amber-400' : 'text-white'}`}>
            {criticalIssuesCount}
          </div>
          <div className="text-xs text-neutral-400 mt-1.5">
            {criticalIssuesCount > 0 ? 'Requires standby failover replica' : 'All active topologies resilient'}
          </div>
        </div>
      </div>

      {/* Search & Filter Dock */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search architectures, tech, or tags..."
            className="w-full bg-[#161616]/90 text-white border border-white/10 rounded-xl pl-10 pr-3 py-2 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-white/20 transition-all shadow-inner"
          />
        </div>

        <div className="flex items-center gap-[2px] p-1 rounded-xl bg-black/40 border border-white/[0.08] shadow-inner text-xs w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-all font-medium cursor-pointer tactile-btn ${
              statusFilter === 'all'
                ? 'bg-neutral-800 text-white shadow-sm border border-white/10'
                : 'text-neutral-400 hover:text-white border border-transparent'
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('healthy')}
            className={`px-3 py-1.5 rounded-lg transition-all font-medium cursor-pointer tactile-btn ${
              statusFilter === 'healthy'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'text-neutral-400 hover:text-white border border-transparent'
            }`}
          >
            Validated
          </button>
          <button
            onClick={() => setStatusFilter('warning')}
            className={`px-3 py-1.5 rounded-lg transition-all font-medium cursor-pointer tactile-btn ${
              statusFilter === 'warning'
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'text-neutral-400 hover:text-white border border-transparent'
            }`}
          >
            Warnings
          </button>
          <button
            onClick={() => setStatusFilter('critical')}
            className={`px-3 py-1.5 rounded-lg transition-all font-medium cursor-pointer tactile-btn ${
              statusFilter === 'critical'
                ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                : 'text-neutral-400 hover:text-white border border-transparent'
            }`}
          >
            Critical SPOF
          </button>
        </div>
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="flex-1 min-h-[300px] flex flex-col items-center justify-center p-8 sm:p-12 rounded-2xl border border-dashed border-white/10 bg-[#141414]/50 text-center">
          <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 mb-4 shadow-inner">
            <Layers className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-white">No Architectures Found</h3>
          <p className="text-xs text-neutral-400 max-w-sm mt-1.5 mb-5 leading-relaxed">
            {searchQuery
              ? `No architectures match your query "${searchQuery}".`
              : 'Create your first distributed architecture diagram with deterministic reliability checks.'}
          </p>
          <button
            onClick={onOpenNewProject}
            className="px-4 py-2 rounded-xl bg-white text-neutral-950 font-semibold text-xs flex items-center gap-2 shadow-sm cursor-pointer primary-pill-btn"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>Create New Architecture</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredProjects.map((project) => {
            const techTags = getProjectTechTags(project);

            return (
              <div
                key={project.id}
                className="group relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#181818] to-[#121212] hover:border-white/20 transition-all duration-200 hover:-translate-y-1 shadow-lg hover:shadow-2xl overflow-hidden flex flex-col justify-between"
              >
                {/* Top Specular Rim */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

                <div className="p-5 flex-1 flex flex-col">
                  {/* Card Header: Title & Status Badge */}
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-white group-hover:text-neutral-100 transition-colors truncate">
                        {project.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400">
                          {project.template || 'Distributed System'}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    {project.status === 'healthy' ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wide bg-white/5 text-neutral-300 border border-white/10 shrink-0">
                        HA Validated
                      </span>
                    ) : project.status === 'warning' ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wide bg-amber-500/10 text-amber-300 border border-amber-500/20 shrink-0">
                        Warning
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wide bg-rose-500/10 text-rose-300 border border-rose-500/20 shrink-0">
                        SPOF Risk
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed mb-4 flex-1">
                    {project.description || 'Custom distributed system architecture diagram with deterministic topology rules.'}
                  </p>

                  {/* Tech footprint pill cloud & Topology stats */}
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span className="flex items-center gap-1.5 text-neutral-300 font-medium">
                        <MatteComputeIcon className="h-3.5 w-3.5 shrink-0" />
                        {project.nodeCount || 0} Components
                      </span>
                      <span className="flex items-center gap-1.5 text-neutral-400">
                        <MatteLinksIcon className="h-3.5 w-3.5 shrink-0" />
                        {project.edgeCount || 0} Links
                      </span>
                    </div>

                    {/* Tech tag chips */}
                    <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-white/5">
                      {techTags.length > 0 ? (
                        techTags.map((tech, i) => (
                          <span key={i} className="px-1.5 py-0.5 rounded text-[10px] font-mono text-neutral-300 bg-white/5 border border-white/10">
                            {tech}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-neutral-500 font-mono">Microservices • Cache • DB</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-5 py-3 border-t border-white/[0.08] bg-[#141414]/90 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <Clock className="h-3.5 w-3.5 text-neutral-500" />
                    <span>{formatRelativeTime(project.updatedAt)}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onDuplicateProject(project)}
                      title="Duplicate Architecture"
                      className="h-7 w-7 rounded-lg text-neutral-400 hover:text-white flex items-center justify-center cursor-pointer toolbar-action-btn"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectToDelete(project)}
                      title="Delete Architecture"
                      className="h-7 w-7 rounded-lg text-neutral-400 hover:text-red-400 flex items-center justify-center cursor-pointer toolbar-action-btn"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="px-3 py-1.5 rounded-xl bg-white text-neutral-950 hover:bg-neutral-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer primary-pill-btn shadow-sm"
                    >
                      <Compass className="h-3.5 w-3.5" />
                      <span>Open</span>
                      <ArrowRight className="h-3 w-3 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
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
