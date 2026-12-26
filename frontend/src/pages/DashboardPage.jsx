import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Layers,
  Trash2,
  Copy,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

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
  if (!Array.isArray(nodes) || nodes.length === 0) {
    if (project.template === '3-tier') return ['Cloudflare', 'Envoy', 'Node.js Express'];
    if (project.template === 'event-driven') return ['Kafka', 'Worker', 'Redis'];
    return [];
  }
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

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        project.name?.toLowerCase().includes(q) ||
        project.description?.toLowerCase().includes(q) ||
        project.template?.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, searchQuery, statusFilter]);

  const totalNodes = projects.reduce((acc, curr) => acc + (curr.nodeCount || 0), 0);
  const healthyCount = projects.filter((p) => p.status === 'healthy').length;
  const criticalCount = projects.reduce(
    (acc, curr) => acc + (curr.status === 'critical' ? 1 : 0),
    0
  );

  return (
    <div className="relative w-full min-h-full bg-[#0c0c0e] text-neutral-200 flex-1 flex flex-col overflow-y-auto selection:bg-neutral-800 selection:text-white font-sans">
      
      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-b from-white/[0.03] to-transparent blur-3xl" />

      {/* Main Container */}
      <div className="relative max-w-5xl w-full mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20 flex-1 flex flex-col z-10 font-sans">
        
        {/* =========================================================================
            HEADER: Clean, Minimal, Typographic (Main Font)
            ========================================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-7 border-b border-white/[0.07]">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans">
                Architectures
              </h1>
              <span className="text-[11px] font-sans font-medium px-2 py-0.5 rounded-full bg-white/[0.06] text-neutral-400 border border-white/[0.08]">
                {projects.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-lg leading-relaxed font-sans">
              Design, validate, and verify distributed system topologies.
            </p>
          </div>

          <button
            onClick={onOpenNewProject}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-neutral-950 font-semibold text-xs tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.3),0_1px_2px_rgba(255,255,255,0.2)] hover:bg-neutral-100 hover:shadow-[0_4px_16px_rgba(255,255,255,0.15)] active:scale-[0.98] transition-all cursor-pointer shrink-0 self-start sm:self-auto font-sans"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>New Architecture</span>
          </button>
        </div>

        {/* =========================================================================
            MINIMAL STATS STRIP: Quiet & Informative
            ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] py-4 sm:py-5 border-b border-white/[0.07] my-1 font-sans">
          <div className="py-3 sm:py-0 px-1 sm:px-4">
            <div className="text-[11px] text-neutral-400 font-medium">Active Designs</div>
            <div className="text-xl sm:text-2xl font-semibold text-white mt-1">
              {projects.length}
            </div>
            <div className="text-[11px] text-neutral-400 mt-0.5">
              {totalNodes} components configured
            </div>
          </div>

          <div className="py-3 sm:py-0 px-1 sm:px-6">
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border ${
                  healthyCount > 0
                    ? 'border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-400'
                    : 'border-white/[0.08] bg-white/[0.03] text-neutral-400'
                }`}
              >
                <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </div>
              <div>
                <div className="text-[11px] text-neutral-400 font-medium">Reliability</div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-xl sm:text-2xl font-semibold text-white">
                    {healthyCount}
                  </span>
                  {healthyCount > 0 && (
                    <span className="text-xs font-medium text-emerald-400">Clear</span>
                  )}
                </div>
              </div>
            </div>
            <div className="text-[11px] text-neutral-400 mt-1 pl-[3.25rem]">
              {healthyCount === 1 ? 'architecture' : 'architectures'} without flagged issues
            </div>
          </div>

          <div className="py-3 sm:py-0 px-1 sm:px-6">
            <div className="text-[11px] text-neutral-400 font-medium">Resilience Alerts</div>
            <div className={`text-xl sm:text-2xl font-semibold mt-1 ${criticalCount > 0 ? 'text-amber-400' : 'text-white'}`}>
              {criticalCount}
            </div>
            <div className="text-[11px] text-neutral-400 mt-0.5">
              {criticalCount > 0 ? 'Action required' : 'All architectures resilient'}
            </div>
          </div>
        </div>

        {/* =========================================================================
            SEARCH & FILTER BAR
            ========================================================================= */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 my-6 font-sans">
          {/* Glass Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="h-3.5 w-3.5 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label="Search architectures"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search architectures..."
              className="w-full bg-[#131317]/80 backdrop-blur-xl text-white border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs placeholder:text-neutral-400 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-white/15 transition-all shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.06)] font-sans"
            />
          </div>

          {/* Glass Filter Dock */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#131317]/80 backdrop-blur-xl border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.06)] text-xs w-full sm:w-auto overflow-x-auto justify-between sm:justify-start">
            <button
              onClick={() => setStatusFilter('all')}
              aria-pressed={statusFilter === 'all'}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-150 cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-white/15 text-white backdrop-blur-md border border-white/20 shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.18)]'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('healthy')}
              aria-pressed={statusFilter === 'healthy'}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-150 cursor-pointer ${
                statusFilter === 'healthy'
                  ? 'bg-white/15 text-white backdrop-blur-md border border-white/20 shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.18)]'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              Healthy
            </button>
            <button
              onClick={() => setStatusFilter('warning')}
              aria-pressed={statusFilter === 'warning'}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-150 cursor-pointer ${
                statusFilter === 'warning'
                  ? 'bg-white/15 text-white backdrop-blur-md border border-white/20 shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.18)]'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              Warnings
            </button>
            <button
              onClick={() => setStatusFilter('critical')}
              aria-pressed={statusFilter === 'critical'}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-150 cursor-pointer ${
                statusFilter === 'critical'
                  ? 'bg-white/15 text-white backdrop-blur-md border border-white/20 shadow-[0_2px_8px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.18)]'
                  : 'text-neutral-400 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              Critical
            </button>
          </div>
        </div>

        {/* =========================================================================
            ARCHITECTURE CARDS (Matched Font & Deep Elevation Shadows)
            ========================================================================= */}
        {filteredProjects.length === 0 ? (
          <div className="flex-1 min-h-[280px] flex flex-col items-center justify-center p-8 rounded-2xl border border-dashed border-white/[0.08] bg-[#121215]/50 text-center font-sans">
            <div className="h-10 w-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-neutral-400 mb-3">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-medium text-white">No Architectures Found</h3>
            <p className="text-xs text-neutral-400 max-w-sm mt-1 mb-4 leading-relaxed">
              {searchQuery
                ? `No architectures match "${searchQuery}".`
                : 'Start by creating your first distributed architecture.'}
            </p>
            <button
              onClick={onOpenNewProject}
              className="px-4 py-2 rounded-xl bg-white text-neutral-950 font-medium text-xs flex items-center gap-2 shadow-sm hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>New Architecture</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => {
              const techTags = getProjectTechTags(project);

              return (
                <div
                  key={project.id}
                  className="group relative rounded-2xl border border-white/[0.08] bg-[#141418] hover:bg-[#17171d] hover:border-white/[0.18] transition-all duration-200 flex flex-col justify-between shadow-[0_12px_32px_-6px_rgba(0,0,0,0.65),0_4px_12px_-2px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_44px_-8px_rgba(0,0,0,0.75),0_0_24px_rgba(255,255,255,0.03)] hover:-translate-y-0.5 overflow-hidden font-sans"
                >
                  {/* Top Specular Rim Line */}
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.15] to-transparent pointer-events-none" />

                  <div className="p-5 flex-1 flex flex-col">
                    
                    {/* Template Meta */}
                    <div className="flex items-center justify-between gap-2 mb-3 font-sans">
                      <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider font-sans">
                        {project.template || 'Architecture'}
                      </span>

                      {/* Status label: only show warning or risk if present */}
                      {project.status === 'warning' ? (
                        <span className="text-xs font-medium text-amber-400 font-sans">
                          Warning
                        </span>
                      ) : project.status === 'critical' ? (
                        <span className="text-xs font-medium text-rose-400 font-sans">
                          Risk
                        </span>
                      ) : null}
                    </div>

                    {/* Title & Description */}
                    <div className="mb-4 font-sans">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="block max-w-full rounded font-sans text-base font-semibold tracking-tight text-left text-white truncate transition-colors group-hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                      >
                        {project.name}
                      </button>
                      <p className="text-xs text-neutral-400 line-clamp-2 mt-1 leading-relaxed font-sans">
                        {project.description || 'Custom distributed system architecture diagram.'}
                      </p>
                    </div>

                    {/* Minimal Metrics & Tech Chips */}
                    <div className="mt-auto pt-3 border-t border-white/[0.06] space-y-2.5 font-sans">
                      <div className="flex items-center justify-between text-xs text-neutral-400 font-sans">
                        <span>{project.nodeCount || 0} components</span>
                        <span>{project.edgeCount || 0} connections</span>
                      </div>

                      {techTags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 font-sans">
                          {techTags.map((tech, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-300 bg-[#1c1c22] border border-white/[0.08] shadow-[0_2px_4px_rgba(0,0,0,0.35)] font-sans"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Timestamp & Tactile Shadow Actions */}
                  <div className="px-5 py-3.5 border-t border-white/[0.06] bg-[#111115]/90 rounded-b-2xl flex items-center justify-between font-sans">
                    <span className="text-xs text-neutral-400 font-sans">
                      {formatRelativeTime(project.updatedAt)}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onDuplicateProject(project)}
                        title="Duplicate"
                        aria-label={`Duplicate ${project.name}`}
                        className="h-8 w-8 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.08] flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setProjectToDelete(project)}
                        title="Delete"
                        aria-label={`Delete ${project.name}`}
                        className="h-8 w-8 rounded-lg text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="ml-1 px-3.5 py-1.5 rounded-lg bg-[#222228] hover:bg-white text-neutral-200 hover:text-neutral-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-white/[0.1] hover:border-white shadow-[0_2px_6px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:shadow-[0_4px_16px_rgba(255,255,255,0.15)] transition-all active:scale-[0.98] font-sans"
                      >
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
          title="Delete Architecture"
          maxWidth="max-w-md"
        >
          <div className="space-y-4 text-xs select-none font-sans">
            <p className="text-neutral-300 leading-relaxed font-sans">
              Are you sure you want to delete{' '}
              <span className="text-white font-medium">"{projectToDelete?.name}"</span>? This action cannot be undone.
            </p>

            <div className="pt-3 flex items-center justify-end gap-2 border-t border-white/[0.08] font-sans">
              <Button
                variant="ghost"
                onClick={() => setProjectToDelete(null)}
                className="text-neutral-400 hover:text-white font-sans"
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  if (projectToDelete) {
                    onDeleteProject(projectToDelete.id);
                    setProjectToDelete(null);
                  }
                }}
                className="rounded-xl font-sans"
              >
                Delete
              </Button>
            </div>
          </div>
        </Modal>

      </div>
    </div>
  );
}
