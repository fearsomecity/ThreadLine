import React, { useState } from 'react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { PROJECT_TEMPLATES, getTemplateData } from '../mock/sampleData';
import { Layers, Server, Cpu, Database, Plus } from 'lucide-react';

const ICON_MAP = {
  Layers,
  Server,
  Cpu,
  Database,
};

const TEMPLATE_CARD_STYLES = {
  blank: {
    selected: 'bg-neutral-800/80 border-neutral-400 text-white ring-1 ring-neutral-400/40',
    iconSelected: 'text-neutral-200',
  },
  '3-tier': {
    selected: 'bg-indigo-500/10 border-indigo-400 text-white ring-1 ring-indigo-400/40',
    iconSelected: 'text-indigo-400',
  },
  'event-driven': {
    selected: 'bg-amber-500/10 border-amber-400 text-white ring-1 ring-amber-400/40',
    iconSelected: 'text-amber-400',
  },
  cqrs: {
    selected: 'bg-teal-500/10 border-teal-400 text-white ring-1 ring-teal-400/40',
    iconSelected: 'text-teal-400',
  },
};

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
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs select-none">
        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-1.5">
            Architecture Title
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Distributed Video Transcoding Cluster"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full !bg-[#1c1c1c] border border-neutral-800 rounded-lg px-3 py-2 !text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 font-medium text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-1.5">
            System Description (Optional)
          </label>
          <textarea
            rows="2"
            placeholder="Brief purpose, high-availability targets, expected QPS..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full !bg-[#1c1c1c] border border-neutral-800 rounded-lg p-2.5 !text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-500 text-xs font-sans"
          />
        </div>

        {/* Template Selector */}
        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-2">
            Select Starting Template
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PROJECT_TEMPLATES.map((tmpl) => {
              const IconComp = ICON_MAP[tmpl.icon] || Layers;
              const isSelected = selectedTemplate === tmpl.id;
              const style = TEMPLATE_CARD_STYLES[tmpl.id] || TEMPLATE_CARD_STYLES['3-tier'];

              return (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? style.selected
                      : 'bg-neutral-900 border-neutral-800 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <IconComp className={`h-3.5 w-3.5 ${isSelected ? style.iconSelected : 'text-neutral-500'}`} />
                    <span className="font-medium text-xs text-white truncate">{tmpl.name}</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 line-clamp-2">
                    {tmpl.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-neutral-800 flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" icon={Plus}>
            Initialize Architecture
          </Button>
        </div>
      </form>
    </Modal>
  );
}
