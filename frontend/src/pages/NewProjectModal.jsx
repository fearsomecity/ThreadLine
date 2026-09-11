import React, { useState } from 'react';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { PROJECT_TEMPLATES, getTemplateData } from '../mock/sampleData';
import { Plus } from 'lucide-react';
import {
  MatteTopologiesIcon,
  MatteGatewayIcon,
  MatteComputeIcon,
  MatteDatabaseIcon,
} from '../components/icons/MatteIcons';

const ICON_MAP = {
  Layers: MatteTopologiesIcon,
  Server: MatteGatewayIcon,
  Cpu: MatteComputeIcon,
  Database: MatteDatabaseIcon,
};

// Clean matte monochrome card styling (white/neutral hover & selection across all templates)
const CARD_ACTIVE_STYLE = 'bg-neutral-800/80 border-neutral-300 text-white ring-1 ring-neutral-400/30';
const CARD_IDLE_STYLE = 'bg-neutral-900 border-neutral-800 hover:border-neutral-400 hover:bg-neutral-800/40';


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

              return (
                <div
                  key={tmpl.id}
                  onClick={() => setSelectedTemplate(tmpl.id)}
                  className={`group p-3 rounded-xl border cursor-pointer transition-all duration-150 ${
                    isSelected ? CARD_ACTIVE_STYLE : CARD_IDLE_STYLE
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <IconComp
                      className={`h-3.5 w-3.5 transition-colors ${
                        isSelected
                          ? 'text-white'
                          : 'text-neutral-500 group-hover:text-neutral-200'
                      }`}
                    />
                    <span className="font-medium text-xs text-white truncate">{tmpl.name}</span>
                  </div>
                  <p className="text-[10px] text-neutral-400 group-hover:text-neutral-300 line-clamp-2 transition-colors">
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
