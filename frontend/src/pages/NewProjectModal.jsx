import React, { useState } from 'react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { PROJECT_TEMPLATES, getTemplateData } from '../mock/sampleData';
import { Plus, Layers, Server, Cpu, Database } from 'lucide-react';

const ICON_MAP = {
  Layers,
  Server,
  Cpu,
  Database,
};

// Clean minimal card styling
const CARD_ACTIVE_STYLE = 'bg-white/[0.08] border-white/30 text-white ring-1 ring-white/20 shadow-lg shadow-black/40';
const CARD_IDLE_STYLE = 'bg-[#17171c] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.04] text-neutral-300';

export function NewProjectModal({ isOpen, onClose, onCreateProject }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('3-tier');

  const handleSubmit = (e) => {
    e.preventDefault();
    const templateData = getTemplateData(selectedTemplate);
    onCreateProject({
      id: `proj_${Date.now()}`,
      name: name || 'Untitled Architecture',
      description: description || 'Custom distributed system architecture diagram',
      template: selectedTemplate,
      updatedAt: 'Just now',
      nodeCount: templateData.nodes.length,
      edgeCount: templateData.edges.length,
      nodes: JSON.parse(JSON.stringify(templateData.nodes)),
      edges: JSON.parse(JSON.stringify(templateData.edges)),
      status: 'healthy',
      issuesCount: { critical: 0, warning: 0, info: 0 },
    });
    setName('');
    setDescription('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Architecture Project"
      maxWidth="max-w-2xl sm:max-w-3xl"
      bodyClassName="p-6 sm:p-7"
    >
      <form onSubmit={handleSubmit} className="space-y-5 select-none font-sans">
        {/* Architecture Title */}
        <div>
          <div className="flex items-center justify-between mb-1.5 font-sans">
            <label className="text-xs font-semibold text-neutral-300 font-sans">
              Architecture Title
            </label>
            <span className="text-[11px] text-neutral-500 font-normal font-sans">Required</span>
          </div>
          <input
            type="text"
            required
            placeholder="e.g. Distributed Video Transcoding Cluster"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full !bg-[#1c1c22] border border-white/10 rounded-xl px-4 py-2.5 !text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 font-medium text-sm transition-all shadow-[0_2px_8px_rgba(0,0,0,0.25)] font-sans"
          />
        </div>

        {/* System Description */}
        <div>
          <div className="flex items-center justify-between mb-1.5 font-sans">
            <label className="text-xs font-semibold text-neutral-300 font-sans">
              System Description
            </label>
            <span className="text-[11px] text-neutral-500 font-normal font-sans">Optional</span>
          </div>
          <textarea
            rows="2"
            placeholder="Brief purpose, high-availability targets, expected traffic or performance requirements..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full !bg-[#1c1c22] border border-white/10 rounded-xl px-4 py-2.5 !text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 text-xs sm:text-sm font-sans leading-relaxed transition-all shadow-[0_2px_8px_rgba(0,0,0,0.25)] resize-none"
          />
        </div>

        {/* Template Selector */}
        <div>
          <div className="flex items-center justify-between mb-2.5 font-sans">
            <label className="text-xs font-semibold text-neutral-300 font-sans">
              Select Starting Template
            </label>
            <span className="text-[11px] text-neutral-400 font-sans">
              Choose a topology pattern or start blank
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
            {PROJECT_TEMPLATES.map((tmpl) => {
              const IconComp = ICON_MAP[tmpl.icon] || Layers;
              const isSelected = selectedTemplate === tmpl.id;

              return (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl.id)}
                  className={`group p-4 rounded-xl border cursor-pointer transition-all duration-150 relative overflow-hidden font-sans ${
                    isSelected ? CARD_ACTIVE_STYLE : CARD_IDLE_STYLE
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2 font-sans">
                    <div
                      className={`h-8 w-8 rounded-lg flex items-center justify-center border transition-colors shrink-0 ${
                        isSelected
                          ? 'bg-white/15 border-white/30 text-white shadow-sm'
                          : 'bg-white/[0.04] border-white/[0.08] text-neutral-400 group-hover:text-white group-hover:border-white/20'
                      }`}
                    >
                      <IconComp className="h-4 w-4 stroke-[1.75]" />
                    </div>
                    <div className="flex-1 min-w-0 font-sans">
                      <div className="flex items-center justify-between gap-2 font-sans">
                        <span className="font-semibold text-xs sm:text-sm text-white truncate font-sans">
                          {tmpl.name}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-mono px-1.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] shrink-0">
                          {tmpl.nodeCount > 0 ? `${tmpl.nodeCount} nodes` : 'Clean'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400 group-hover:text-neutral-300 line-clamp-2 transition-colors pl-0.5 leading-relaxed font-sans">
                    {tmpl.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end gap-3 font-sans">
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-neutral-400 hover:text-white px-4 py-2 text-xs font-sans"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            icon={Plus}
            className="!bg-white !text-neutral-950 hover:!bg-neutral-200 font-semibold px-5 py-2.5 text-xs font-sans shadow-md"
          >
            Initialize Architecture
          </Button>
        </div>
      </form>
    </Modal>
  );
}
