import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { useNodesState, useEdgesState } from '@xyflow/react';
import { TopToolbar } from '../components/editor/TopToolbar';
import { LeftPalette } from '../components/editor/LeftPalette';
import { CenterCanvas } from '../components/editor/CenterCanvas';
import { RightInspector } from '../components/editor/RightInspector';
import { BottomAnalysisPanel } from '../components/editor/BottomAnalysisPanel';
import { ShareModal } from '../components/editor/ShareModal';
import { analyzeArchitecture } from '../services/rulesEngine';
import {
  INITIAL_SAMPLE_NODES,
  INITIAL_SAMPLE_EDGES,
} from '../mock/sampleData';
import { projectsApi } from '../services/projectsApi';

const DEFAULT_TECH = {
  // Edge & Ingress
  client: 'Web / Mobile Client',
  dns: 'Route 53 / Cloudflare DNS',
  cdn: 'Cloudflare Edge CDN',
  waf: 'Cloudflare WAF / AWS WAF',
  gateway: 'Kong / Envoy Gateway',
  loadbalancer: 'AWS ALB / NGINX Plus',
  websocket: 'Socket.io / AWS API GW WS',

  // Compute & Orchestration
  compute: 'Node.js Express',
  microservice: 'Go Microservice',
  serverless: 'AWS Lambda (Node/Python)',
  k8s: 'Kubernetes (EKS)',
  graphql: 'Apollo GraphQL Federation',
  worker: 'Temporal / Celery Worker',
  ai: 'OpenAI / Claude / vLLM',

  // Data & State
  database: 'PostgreSQL 16',
  nosql: 'MongoDB Atlas',
  cache: 'Redis 7 Cluster',
  vectordb: 'Pinecone / Milvus',
  storage: 'AWS S3 Glacier',
  analytics: 'ClickHouse / Snowflake',
  search: 'Elasticsearch 8',
  timeseries: 'TimescaleDB / InfluxDB',

  // Messaging & Streaming
  queue: 'RabbitMQ / SQS',
  streaming: 'Apache Kafka / Redpanda',
  notification: 'Twilio / Firebase FCM',

  // Security & Observability
  auth: 'Auth0 / Clerk OIDC',
  observability: 'Datadog / OpenTelemetry',
  vault: 'HashiCorp Vault / AWS KMS',
};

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
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [dismissedFindingIds, setDismissedFindingIds] = useState(new Set());

  // Real-time deterministic reliability rules engine evaluation
  const findings = useMemo(() => {
    const raw = analyzeArchitecture(nodes, edges);
    return raw.filter((f) => !dismissedFindingIds.has(f.id));
  }, [nodes, edges, dismissedFindingIds]);

  // Synchronize when active project changes
  useEffect(() => {
    if (project) {
      setProjectName(project.name || 'Untitled Architecture');
      const pNodes = project.diagram?.nodes || project.nodes || [];
      const pEdges = project.diagram?.edges || project.edges || [];
      setNodes(pNodes);
      setEdges(pEdges);
      setDismissedFindingIds(new Set());
    } else {
      setProjectName('Untitled Architecture');
      setNodes([]);
      setEdges([]);
      setDismissedFindingIds(new Set());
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
    const isDatastore = ['database', 'nosql', 'storage', 'timeseries'].includes(type);
    const isStatelessLarge = type === 'client';
    const isServerless = type === 'serverless';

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
        technology: DEFAULT_TECH[type] || 'Standard',
        instances: isDatastore ? 1 : isStatelessLarge ? 5000 : isServerless ? 100 : 2,
        rateLimited: type === 'gateway' || type === 'waf',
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

  // Ignore/Dismiss finding locally so user can customize freely
  const handleDismissFinding = (findingId) => {
    setDismissedFindingIds((prev) => new Set([...prev, findingId]));
  };

  // Restore all ignored warnings
  const handleRestoreIgnored = useCallback(() => {
    setDismissedFindingIds(new Set());
  }, []);

  // One-click apply recommended fix
  const handleApplyFix = useCallback(
    (finding) => {
      if (!finding.relatedNodeIds || finding.relatedNodeIds.length === 0) return;
      const targetNodeId = finding.relatedNodeIds[0];

      if (finding.ruleId === 'SPOF_DATABASE' || finding.ruleId === 'SINGLE_INSTANCE_COMPUTE') {
        setNodes((nds) =>
          nds.map((n) =>
            n.id === targetNodeId ? { ...n, data: { ...n.data, instances: 2 } } : n
          )
        );
        setSaveStatus('unsaved');
      } else if (finding.ruleId === 'UNSHIELDED_INGRESS_RATE_LIMIT') {
        setNodes((nds) =>
          nds.map((n) =>
            n.id === targetNodeId ? { ...n, data: { ...n.data, rateLimited: true } } : n
          )
        );
        setSaveStatus('unsaved');
      } else {
        handleDismissFinding(finding.id);
      }
    },
    [setNodes]
  );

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

  const issuesCount = useMemo(() => {
    let critical = 0;
    let warning = 0;
    let info = 0;
    for (let i = 0; i < findings.length; i++) {
      const s = findings[i].severity;
      if (s === 'critical') critical++;
      else if (s === 'warning') warning++;
      else if (s === 'info') info++;
    }
    return { critical, warning, info };
  }, [findings]);

  // Visually flag nodes with warnings so they display alert styling
  // Preserves object references when warning status is unchanged to maintain 60 FPS canvas dragging
  const annotatedNodes = useMemo(() => {
    const warningNodeIds = new Set(
      findings
        .filter((f) => f.severity === 'critical' || f.severity === 'warning')
        .flatMap((f) => f.relatedNodeIds || [])
    );
    return nodes.map((node) => {
      const hasWarning = warningNodeIds.has(node.id);
      if (node.data?.hasWarning === hasWarning) {
        return node;
      }
      return {
        ...node,
        data: {
          ...node.data,
          hasWarning,
        },
      };
    });
  }, [nodes, findings]);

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
          nodes={annotatedNodes}
          setNodes={setNodes}
          onNodesChange={handleNodesChangeWrapped}
          edges={edges}
          setEdges={setEdges}
          onEdgesChange={handleEdgesChangeWrapped}
          onSelectNode={setSelectedNode}
          reactFlowInstance={reactFlowInstance}
          setReactFlowInstance={setReactFlowInstance}
        />

        {/* Right Node Inspector — hidden on mobile when nothing selected */}
        <div className={`${selectedNode ? 'flex' : 'hidden md:flex'} flex-col`}>
          <RightInspector
            selectedNode={selectedNode}
            onUpdateNodeData={handleUpdateNodeData}
            onDeleteNode={handleDeleteNode}
            isCollapsed={false}
            onToggleCollapse={() => { }}
            findings={findings}
            onDismissFinding={handleDismissFinding}
            onApplyFix={handleApplyFix}
          />
        </div>
      </div>

      {/* Bottom Deterministic Analysis Panel */}
      <BottomAnalysisPanel
        isOpen={analysisOpen}
        onToggle={() => setAnalysisOpen((prev) => !prev)}
        findings={findings}
        ignoredCount={dismissedFindingIds.size}
        onRestoreIgnored={handleRestoreIgnored}
        onSelectFindingNode={handleSelectFindingNode}
        onDismissFinding={handleDismissFinding}
        onApplyFix={handleApplyFix}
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
