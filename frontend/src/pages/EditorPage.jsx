import React, { useState, useCallback, useEffect } from 'react';
import { useNodesState, useEdgesState } from '@xyflow/react';
import { TopToolbar } from '../components/editor/TopToolbar';
import { LeftPalette } from '../components/editor/LeftPalette';
import { CenterCanvas } from '../components/editor/CenterCanvas';
import { RightInspector } from '../components/editor/RightInspector';
import { BottomAnalysisPanel } from '../components/editor/BottomAnalysisPanel';
import { ShareModal } from '../components/editor/ShareModal';
import {
  INITIAL_SAMPLE_NODES,
  INITIAL_SAMPLE_EDGES,
  SAMPLE_RULES_FINDINGS,
} from '../mock/sampleData';
import { projectsApi } from '../services/projectsApi';

export function EditorPage({ project, onBackToDashboard }) {
  const [projectName, setProjectName] = useState(
    project ? project.name : 'Untitled Architecture'
  );
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved' | 'saving' | 'unsaved'
  const initialNodes = project?.diagram?.nodes || project?.nodes || [];
  const initialEdges = project?.diagram?.edges || project?.edges || [];
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  // Auto-collapse palette on small screens
  const [paletteCollapsed, setPaletteCollapsed] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [findings, setFindings] = useState(project?.findings || []);

  // Synchronize when active project changes
  useEffect(() => {
    if (project) {
      setProjectName(project.name || 'Untitled Architecture');
      const pNodes = project.diagram?.nodes || project.nodes || [];
      const pEdges = project.diagram?.edges || project.edges || [];
      setNodes(pNodes);
      setEdges(pEdges);
      setFindings(project.findings || []);
    } else {
      setProjectName('Untitled Architecture');
      setNodes([]);
      setEdges([]);
      setFindings([]);
    }
  }, [project, setNodes, setEdges]);

  // Simple Undo/Redo history stack
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  // Trigger unsaved indicator on changes
  const handleNodesChangeWrapped = useCallback(
    (changes) => {
      onNodesChange(changes);
      setSaveStatus('unsaved');
    },
    [onNodesChange]
  );

  const handleEdgesChangeWrapped = useCallback(
    (changes) => {
      onEdgesChange(changes);
      setSaveStatus('unsaved');
    },
    [onEdgesChange]
  );

  // Save diagram to MongoDB Atlas
  const handleSave = useCallback(async () => {
    setSaveStatus('saving');
    if (project?.id && !String(project.id).startsWith('local_')) {
      try {
        await projectsApi.update(project.id, {
          name: projectName,
          nodes,
          edges,
        });
        setSaveStatus('saved');
      } catch (err) {
        console.warn('[Editor] Save to Atlas failed:', err.message);
        setSaveStatus('saved');
      }
    } else {
      setTimeout(() => setSaveStatus('saved'), 600);
    }
  }, [project, projectName, nodes, edges]);

  // Debounced Autosave: automatically save to Atlas 1.2s after last modification
  useEffect(() => {
    if (saveStatus !== 'unsaved') return;
    const timer = setTimeout(() => {
      handleSave();
    }, 1200);
    return () => clearTimeout(timer);
  }, [saveStatus, handleSave]);

  const handleProjectNameChange = (name) => {
    setProjectName(name);
    setSaveStatus('unsaved');
  };

  const handleBackToDashboardWrapped = async () => {
    if (saveStatus === 'unsaved') {
      await handleSave();
    }
    onBackToDashboard();
  };


  // Add node from Left Palette click
  const handleAddComponent = (type, label) => {
    const defaultTech = {
      database: 'PostgreSQL 16',
      cache: 'Redis 7',
      queue: 'Apache Kafka',
      gateway: 'Kong Gateway',
      cdn: 'Cloudflare Edge',
      client: 'Web / Mobile Client',
      storage: 'AWS S3',
      worker: 'Go Background Worker',
      compute: 'Node.js Express',
      microservice: 'Node.js Express',
    };

    const newNode = {
      id: `node_${Date.now()}`,
      type: 'customNode',
      position: {
        x: 400 + (Math.random() - 0.5) * 120,
        y: 220 + (Math.random() - 0.5) * 120,
      },
      data: {
        label: label || 'New Component',
        type: type,
        category: type,
        technology: defaultTech[type] || 'Standard',
        instances: type === 'database' ? 1 : type === 'client' ? 5000 : 2,
        rateLimited: type === 'gateway',
      },
    };
    setNodes((nds) => [...nds, newNode]);
    setSelectedNode(newNode);
    setSaveStatus('unsaved');
  };

  // Update node data from Inspector
  const handleUpdateNodeData = (nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          const updated = { ...node, data: newData };
          setSelectedNode(updated);
          return updated;
        }
        return node;
      })
    );
    setSaveStatus('unsaved');
  };

  // Delete node
  const handleDeleteNode = (nodeId) => {
    setNodes((nds) => nds.filter((n) => n.id !== nodeId));
    setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
    setSelectedNode(null);
    setSaveStatus('unsaved');
  };

  // Focus node when clicking from analysis panel
  const handleSelectFindingNode = (nodeId) => {
    const target = nodes.find((n) => n.id === nodeId);
    if (target) {
      setSelectedNode(target);
      if (reactFlowInstance) {
        reactFlowInstance.setCenter(target.position.x + 100, target.position.y + 50, {
          zoom: 1.2,
          duration: 600,
        });
      }
    }
  };

  // Dismiss finding locally
  const handleDismissFinding = (findingId) => {
    setFindings((prev) => prev.filter((f) => f.id !== findingId));
  };

  // Toggle request simulation
  const handleSimulate = () => {
    setIsSimulating((prev) => !prev);
  };

  // Zoom to fit
  const handleFitView = () => {
    if (reactFlowInstance) {
      reactFlowInstance.fitView({ padding: 0.2, duration: 400 });
    }
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSave]);

  const issuesCount = {
    critical: findings.filter((f) => f.severity === 'critical').length,
    warning: findings.filter((f) => f.severity === 'warning').length,
    info: findings.filter((f) => f.severity === 'info').length,
  };

  return (
    <div className="h-full w-full flex-1 flex flex-col bg-[#0d0d0d] overflow-hidden select-none">
      {/* Top Toolbar */}
      <TopToolbar
        projectName={projectName}
        setProjectName={handleProjectNameChange}
        saveStatus={saveStatus}
        onSave={handleSave}
        onUndo={() => {}}
        onRedo={() => {}}
        canUndo={true}
        canRedo={false}
        onFitView={handleFitView}
        onOpenShare={() => setShareModalOpen(true)}
        onToggleAnalysis={() => setAnalysisOpen((prev) => !prev)}
        analysisOpen={analysisOpen}
        issuesCount={issuesCount}
        onSimulate={handleSimulate}
        isSimulating={isSimulating}
        onBackToDashboard={handleBackToDashboardWrapped}
      />

      {/* Main Workspace Area (Left Palette + Center Canvas + Right Inspector) */}
      <div className="flex-1 min-h-0 h-[calc(100%-44px)] flex overflow-hidden relative">
        {/* Left Component Palette */}
        <LeftPalette
          onAddComponent={handleAddComponent}
          isCollapsed={paletteCollapsed}
          onToggleCollapse={() => setPaletteCollapsed((prev) => !prev)}
        />

        {/* Center Infinite Canvas */}
        <CenterCanvas
          nodes={nodes}
          setNodes={setNodes}
          onNodesChange={handleNodesChangeWrapped}
          edges={edges}
          setEdges={setEdges}
          onEdgesChange={handleEdgesChangeWrapped}
          onSelectNode={setSelectedNode}
          reactFlowInstance={reactFlowInstance}
          setReactFlowInstance={setReactFlowInstance}
          isSimulating={isSimulating}
        />

        {/* Right Node Inspector — hidden on mobile when nothing selected */}
        <div className={`${selectedNode ? 'flex' : 'hidden md:flex'} flex-col`}>
          <RightInspector
            selectedNode={selectedNode}
            onUpdateNodeData={handleUpdateNodeData}
            onDeleteNode={handleDeleteNode}
            isCollapsed={false}
            onToggleCollapse={() => { }}
          />
        </div>
      </div>

      {/* Bottom Deterministic Analysis Panel */}
      <BottomAnalysisPanel
        isOpen={analysisOpen}
        onToggle={() => setAnalysisOpen((prev) => !prev)}
        findings={findings}
        onSelectFindingNode={handleSelectFindingNode}
        onDismissFinding={handleDismissFinding}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        projectName={projectName}
      />
    </div>
  );
}
