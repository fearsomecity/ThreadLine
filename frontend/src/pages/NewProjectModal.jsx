import React, { useState } from 'react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { PROJECT_TEMPLATES } from '../mock/sampleData';
import { Layers, Server, Cpu, Database, Plus } from 'lucide-react';

const ICON_MAP = {
  Layers,
  Server,
  Cpu,
  Database,
};

export function NewProjectModal({ isOpen, onClose, onCreateProject }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('blank');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateProject({
      id: `proj_${Date.now()}`,
      name: name || 'Untitled Architecture',
      description: description || 'Custom distributed system architecture diagram',
      template: selectedTemplate,
      updatedAt: 'Just now',
      nodeCount: selectedTemplate === 'blank' ? 0 : 5,
      edgeCount: selectedTemplate === 'blank' ? 0 : 4,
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
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
            Architecture Title
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Distributed Video Transcoding Cluster"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-dark-950 border border-dark-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 font-medium"
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
            System Description (Optional)
          </label>
          <textarea
            rows="2"
            placeholder="Brief purpose, high-availability targets, expected QPS..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-dark-950 border border-dark-700 rounded-lg p-2.5 text-slate-300 focus:outline-none focus:border-brand-500 text-[11px]"
          />
        </div>

        {/* Template Selector */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
            Select Starting Template
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROJECT_TEMPLATES.map((tmpl) => {
              const IconComp = ICON_MAP[tmpl.icon] || Layers;
              const isSelected = selectedTemplate === tmpl.id;

              return (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-brand-600/10 border-brand-500 ring-1 ring-brand-500'
                      : 'bg-dark-950/60 border-dark-800 hover:border-dark-700 hover:bg-dark-950'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <IconComp className={`h-4 w-4 ${isSelected ? 'text-brand-400' : 'text-slate-400'}`} />
                    <span className="font-semibold text-white truncate">{tmpl.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {tmpl.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-dark-800 flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="accent" type="submit" icon={Plus}>
            Initialize Architecture
          </Button>
        </div>
      </form>
    </Modal>
  );
}
