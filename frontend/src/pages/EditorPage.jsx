import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { useNodesState, useEdgesState } from '@xyflow/react';
import { TopToolbar } from '../components/editor/TopToolbar';
import { LeftPalette } from '../components/editor/LeftPalette';
import { CenterCanvas } from '../components/editor/CenterCanvas';
import { RightInspector } from '../components/editor/RightInspector';
import { BottomAnalysisPanel } from '../components/editor/BottomAnalysisPanel';
import { ShareModal } from '../components/editor/ShareModal';
import { AiTeacherPanel } from '../components/editor/AiTeacherPanel';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { CONTAINER_TYPES } from '../components/editor/ContainerNode';
import { analyzeArchitecture } from '../services/rulesEngine';
import { AlertTriangle, Trash2 } from 'lucide-react';
import {
  INITIAL_SAMPLE_NODES,
  INITIAL_SAMPLE_EDGES,
} from '../mock/sampleData';
import { projectsApi } from '../services/projectsApi';
import { autoLayoutGraph } from '../utils/autoLayout';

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

  // DevOps & CI/CD
  github: 'GitHub / Actions',
  cicd: 'GitHub Actions / Jenkins',
  registry: 'AWS ECR / GHCR',
  terraform: 'Terraform / Pulumi',

  // Environments & Containers
  vpc: '10.0.0.0/16',
  subnet: '10.0.1.0/24 (Private)',
  ec2: 't3.large (Ubuntu 24.04)',
  az: 'us-east-1a',
  region: 'us-east-1 (N. Virginia)',
  docker: 'Docker Engine 26',
};

function serializeGraph(nodes, edges) {
  return JSON.stringify({
    n: nodes.map((n) => ({
      id: n.id,
      type: n.type,
      position: n.position,
      parentId: n.parentId || null,
      style: n.style || null,
      data: n.data
        ? {
            label: n.data.label,
            type: n.data.type,
            category: n.data.category,
            technology: n.data.technology,
            instances: n.data.instances,
            rateLimited: n.data.rateLimited,
          }
        : null,
    })),
    e: edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      sourceHandle: e.sourceHandle || null,
      targetHandle: e.targetHandle || null,
      label: e.label || null,
      layout: e.data?.layout || null,
    })),
  });
}

export function EditorPage({ project, onBackToDashboard, onProjectSaved }) {
  const [projectName, setProjectName] = useState(
    project ? project.name : 'Untitled Architecture'
  );
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved' | 'saving' | 'unsaved'
  const initialNodes = project?.diagram?.nodes || project?.nodes || [];
  const initialEdges = project?.diagram?.edges || project?.edges || [];
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [inspectorCollapsed, setInspectorCollapsed] = useState(false);
  // Auto-collapse palette on small screens
  const [paletteCollapsed, setPaletteCollapsed] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [aiTeacherOpen, setAiTeacherOpen] = useState(false);
  const [pendingAiPrompt, setPendingAiPrompt] = useState('');
  const [aiUndoSnapshot, setAiUndoSnapshot] = useState(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [clearCanvasConfirmOpen, setClearCanvasConfirmOpen] = useState(false);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [dismissedFindingIds, setDismissedFindingIds] = useState(new Set());
  const loadedProjectIdRef = useRef(project?.id || project?._id || null);
  const loadedUpdatedAtRef = useRef(project?.updatedAt ? new Date(project.updatedAt).getTime() : 0);

  // Real-time deterministic reliability rules engine evaluation
  const findings = useMemo(() => {
    const raw = analyzeArchitecture(nodes, edges);
    return raw.filter((f) => !dismissedFindingIds.has(f.id));
  }, [nodes, edges, dismissedFindingIds]);

  // Synchronize when switching projects OR when a newer remote version arrives while clean
  useEffect(() => {
    const incomingId = project?.id || project?._id || null;
    const incomingUpdatedAt = project?.updatedAt ? new Date(project.updatedAt).getTime() : 0;
    const isSameProject = incomingId === loadedProjectIdRef.current;

    if (isSameProject && (saveStatus !== 'saved' || incomingUpdatedAt <= loadedUpdatedAtRef.current)) {
      return;
    }

    loadedProjectIdRef.current = incomingId;
    loadedUpdatedAtRef.current = incomingUpdatedAt;

    if (project) {
      setProjectName(project.name || 'Untitled Architecture');
      const pNodes = project.diagram?.nodes || project.nodes || [];
      const pEdges = project.diagram?.edges || project.edges || [];
      isRestoringRef.current = true;
      committedSnapshotRef.current = { nodes: pNodes, edges: pEdges };
      setNodes(pNodes);
      setEdges(pEdges);
      if (!isSameProject) {
        setDismissedFindingIds(new Set());
      }
      setSaveStatus('saved');
    } else {
      setProjectName('Untitled Architecture');
      isRestoringRef.current = true;
      committedSnapshotRef.current = { nodes: [], edges: [] };
      setNodes([]);
      setEdges([]);
      setDismissedFindingIds(new Set());
      setSaveStatus('saved');
    }
  }, [project, saveStatus, setNodes, setEdges]);

  // Undo/Redo history stack
  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);
  const committedSnapshotRef = useRef({ nodes: initialNodes, edges: initialEdges });
  const isRestoringRef = useRef(false);
  const isDraggingRef = useRef(false);

  // Reset history when switching projects
  useEffect(() => {
    const pNodes = project?.diagram?.nodes || project?.nodes || [];
    const pEdges = project?.diagram?.edges || project?.edges || [];
    committedSnapshotRef.current = { nodes: pNodes, edges: pEdges };
    setHistory([]);
    setFuture([]);
  }, [project?.id, project?._id]);

  // Record structural changes into Undo history (skipping drags, selections, and restores)
  useEffect(() => {
    if (isRestoringRef.current) {
      isRestoringRef.current = false;
      return;
    }
    if (isDraggingRef.current) return;

    const prev = committedSnapshotRef.current;
    if (serializeGraph(nodes, edges) === serializeGraph(prev.nodes, prev.edges)) {
      return;
    }

    setHistory((h) => [...h.slice(-49), prev]);
    setFuture([]);
    committedSnapshotRef.current = { nodes, edges };
    setSaveStatus('unsaved');

    if (project) {
      try {
        sessionStorage.setItem(
          'threadline_active_project',
          JSON.stringify({
            ...project,
            name: projectName,
            nodes,
            edges,
            nodeCount: nodes.length,
            edgeCount: edges.length,
            pendingSync: true,
            updatedAt: new Date().toISOString(),
          })
        );
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [nodes, edges, project, projectName]);

  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    isRestoringRef.current = true;
    committedSnapshotRef.current = previous;
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [...f, { nodes, edges }]);
    setNodes(previous.nodes);
    setEdges(previous.edges);
    setSelectedNode(null);
    setSaveStatus('unsaved');
  }, [history, nodes, edges, setNodes, setEdges]);

  const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[future.length - 1];
    isRestoringRef.current = true;
    committedSnapshotRef.current = next;
    setFuture((f) => f.slice(0, -1));
    setHistory((h) => [...h.slice(-49), { nodes, edges }]);
    setNodes(next.nodes);
    setEdges(next.edges);
    setSelectedNode(null);
    setSaveStatus('unsaved');
  }, [future, nodes, edges, setNodes, setEdges]);

  const handleClearCanvas = useCallback(() => {
    if (nodes.length === 0 && edges.length === 0) return;
    setClearCanvasConfirmOpen(true);
  }, [nodes.length, edges.length]);

  const handleConfirmClearCanvas = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNode(null);
    setClearCanvasConfirmOpen(false);
  }, [setNodes, setEdges]);

  const handleCancelClearCanvas = useCallback(() => {
    setClearCanvasConfirmOpen(false);
  }, []);

  // Trigger unsaved indicator on changes and track active drags
  const handleNodesChangeWrapped = useCallback(
    (changes) => {
      if (changes.some((c) => c.type === 'position' && c.dragging === true)) {
        isDraggingRef.current = true;
      } else if (changes.some((c) => c.type === 'position' && c.dragging === false)) {
        isDraggingRef.current = false;
      }
      onNodesChange(changes);
      if (changes.some((c) => c.type !== 'select' && c.type !== 'dimensions')) {
        setSaveStatus('unsaved');
      }
    },
    [onNodesChange]
  );

  const handleEdgesChangeWrapped = useCallback(
    (changes) => {
      onEdgesChange(changes);
      if (changes.some((c) => c.type !== 'select')) {
        setSaveStatus('unsaved');
      }
    },
    [onEdgesChange]
  );

  // Save diagram to MongoDB Atlas (and sync App state / local backup)
  const handleSave = useCallback(async () => {
    setSaveStatus('saving');
    const projectId = project?.id || project?._id;
    const hasToken = Boolean(localStorage.getItem('threadline_token'));

    if (projectId && !String(projectId).startsWith('local_') && hasToken) {
      try {
        const updated = await projectsApi.update(projectId, {
          name: projectName,
          nodes,
          edges,
        });
        loadedUpdatedAtRef.current = updated.updatedAt ? new Date(updated.updatedAt).getTime() : Date.now();
        onProjectSaved?.({ ...updated, pendingSync: false }, projectId);
        setSaveStatus('saved');
        return updated;
      } catch (err) {
        console.warn('[Editor] Save to Atlas failed:', err.message);
      }
    } else if (hasToken) {
      // Promote local or unsaved project to MongoDB Atlas
      try {
        const created = await projectsApi.create({
          name: projectName,
          description: project?.description || '',
          nodes,
          edges,
          template: project?.template || 'blank',
        });
        loadedProjectIdRef.current = created.id;
        loadedUpdatedAtRef.current = created.updatedAt ? new Date(created.updatedAt).getTime() : Date.now();
        onProjectSaved?.({ ...created, pendingSync: false }, projectId);
        setSaveStatus('saved');
        return created;
      } catch (err) {
        console.warn('[Editor] Could not promote local project to Atlas:', err.message);
      }
    }

    // Local fallback persistence so edits are preserved in localStorage & sessionStorage
    const nowIso = new Date().toISOString();
    loadedUpdatedAtRef.current = new Date(nowIso).getTime();
    const localUpdated = {
      ...(project || {}),
      id: projectId || `local_${Date.now()}`,
      name: projectName,
      nodes,
      edges,
      nodeCount: nodes.length,
      edgeCount: edges.length,
      pendingSync: true,
      updatedAt: nowIso,
    };
    onProjectSaved?.(localUpdated, projectId);
    setSaveStatus(hasToken ? 'error' : 'saved');
  }, [project, projectName, nodes, edges, onProjectSaved]);

  // Debounced Autosave: automatically save to Atlas 600ms after last modification
  useEffect(() => {
    if (saveStatus !== 'unsaved') return;
    const timer = setTimeout(() => {
      handleSave();
    }, 600);
    return () => clearTimeout(timer);
  }, [saveStatus, handleSave]);

  // Flush unsaved changes on page refresh / tab close using keepalive fetch
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (saveStatus !== 'unsaved') return;
      const projectId = project?.id || project?._id;
      const token = localStorage.getItem('threadline_token');
      if (!projectId || String(projectId).startsWith('local_') || !token) return;

      const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
      try {
        fetch(`${apiBase}/projects/${projectId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ name: projectName, nodes, edges }),
          keepalive: true,
        });
      } catch {
        // Ignore unload fetch errors
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [saveStatus, project, projectName, nodes, edges]);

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
    const isContainer = CONTAINER_TYPES.has(type);
    const isDatastore = ['database', 'nosql', 'storage', 'timeseries'].includes(type);
    const isStatelessLarge = type === 'client';
    const isServerless = type === 'serverless';

    const newNode = {
      id: `node_${Date.now()}`,
      type: isContainer ? 'containerNode' : 'customNode',
      position: {
        x: (isContainer ? 260 : 400) + (Math.random() - 0.5) * 120,
        y: (isContainer ? 140 : 220) + (Math.random() - 0.5) * 120,
      },
      ...(isContainer
        ? { style: { width: 420, height: 280 }, zIndex: -1 }
        : { zIndex: 10 }),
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

  // Delete node (and detach children if deleting a container)
  const handleDeleteNode = (nodeId) => {
    setNodes((nds) => {
      const parent = nds.find((n) => n.id === nodeId);
      return nds
        .filter((n) => n.id !== nodeId)
        .map((n) => {
          if (n.parentId !== nodeId) return n;
          const { parentId, ...rest } = n;
          return {
            ...rest,
            position: {
              x: (parent?.position?.x || 0) + n.position.x,
              y: (parent?.position?.y || 0) + n.position.y,
            },
          };
        });
    });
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

  // One-click apply recommended fix directly on the canvas
  const handleApplyFix = useCallback(
    (finding) => {
      if (!finding.relatedNodeIds || finding.relatedNodeIds.length === 0) return;
      const targetNodeId = finding.relatedNodeIds[0];
      const uid = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

      const updateNodeAndSelection = (updater) => {
        setNodes((nds) => nds.map(updater));
        setSelectedNode((prev) => (prev ? updater(prev) : prev));
        setSaveStatus('unsaved');
      };

      if (finding.ruleId === 'SPOF_DATABASE' || finding.ruleId === 'SINGLE_INSTANCE_COMPUTE') {
        updateNodeAndSelection((n) =>
          n.id === targetNodeId
            ? { ...n, data: { ...n.data, instances: Math.max(2, Number(n.data?.instances || 1)) } }
            : n
        );
      } else if (finding.ruleId === 'UNSHIELDED_INGRESS_RATE_LIMIT') {
        updateNodeAndSelection((n) =>
          n.id === targetNodeId ? { ...n, data: { ...n.data, rateLimited: true } } : n
        );
      } else if (finding.ruleId === 'UNSHIELDED_PUBLIC_DATASTORE' && finding.relatedNodeIds.length >= 2) {
        const [clientId, dbId] = finding.relatedNodeIds;
        const clientNode = nodes.find((n) => n.id === clientId);
        const dbNode = nodes.find((n) => n.id === dbId);
        if (!clientNode || !dbNode) return;

        const gatewayId = `node_gw_${uid}`;
        const gatewayNode = {
          id: gatewayId,
          type: 'customNode',
          position: {
            x: Math.round((clientNode.position.x + dbNode.position.x) / 2),
            y: Math.round((clientNode.position.y + dbNode.position.y) / 2),
          },
          data: {
            label: 'API Gateway',
            type: 'gateway',
            category: 'gateway',
            technology: DEFAULT_TECH.gateway,
            instances: 2,
            rateLimited: true,
          },
        };

        setNodes((nds) => [...nds, gatewayNode]);
        setEdges((eds) => [
          ...eds.filter((e) => !(e.source === clientId && e.target === dbId)),
          {
            id: `edge_${clientId}_${gatewayId}`,
            source: clientId,
            target: gatewayId,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
          {
            id: `edge_${gatewayId}_${dbId}`,
            source: gatewayId,
            target: dbId,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
        ]);
        setSelectedNode(gatewayNode);
        setSaveStatus('unsaved');
      } else if (finding.ruleId === 'UNPROTECTED_READ_PATH' && finding.relatedNodeIds.length >= 2) {
        const [serviceId, dbId] = finding.relatedNodeIds;
        const serviceNode = nodes.find((n) => n.id === serviceId);
        const dbNode = nodes.find((n) => n.id === dbId);
        if (!serviceNode || !dbNode) return;

        const cacheId = `node_cache_${uid}`;
        const cacheNode = {
          id: cacheId,
          type: 'customNode',
          position: {
            x: Math.round((serviceNode.position.x + dbNode.position.x) / 2),
            y: Math.round(dbNode.position.y - 140),
          },
          data: {
            label: 'Redis Cache',
            type: 'cache',
            category: 'cache',
            technology: DEFAULT_TECH.cache,
            instances: 2,
            rateLimited: false,
          },
        };

        setNodes((nds) => [...nds, cacheNode]);
        setEdges((eds) => [
          ...eds,
          {
            id: `edge_${serviceId}_${cacheId}`,
            source: serviceId,
            target: cacheId,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
        ]);
        setSelectedNode(cacheNode);
        setSaveStatus('unsaved');
      } else if (finding.ruleId === 'SYNCHRONOUS_CHAIN_LATENCY' && finding.relatedNodeIds.length >= 2) {
        const chain = finding.relatedNodeIds;
        const prevId = chain[chain.length - 2];
        const nextId = chain[chain.length - 1];
        const prevNode = nodes.find((n) => n.id === prevId);
        const nextNode = nodes.find((n) => n.id === nextId);
        if (!prevNode || !nextNode) return;

        const queueId = `node_queue_${uid}`;
        const queueNode = {
          id: queueId,
          type: 'customNode',
          position: {
            x: Math.round((prevNode.position.x + nextNode.position.x) / 2),
            y: Math.round((prevNode.position.y + nextNode.position.y) / 2),
          },
          data: {
            label: 'Message Queue',
            type: 'queue',
            category: 'queue',
            technology: DEFAULT_TECH.queue,
            instances: 2,
            rateLimited: false,
          },
        };

        setNodes((nds) => [...nds, queueNode]);
        setEdges((eds) => [
          ...eds.filter((e) => !(e.source === prevId && e.target === nextId)),
          {
            id: `edge_${prevId}_${queueId}`,
            source: prevId,
            target: queueId,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
          {
            id: `edge_${queueId}_${nextId}`,
            source: queueId,
            target: nextId,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
        ]);
        setSelectedNode(queueNode);
        setSaveStatus('unsaved');
      } else if (finding.ruleId === 'ORPHANED_COMPONENT') {
        const orphan = nodes.find((n) => n.id === targetNodeId);
        const others = nodes.filter((n) => n.id !== targetNodeId);
        if (!orphan || others.length === 0) return;

        const orphanType = orphan.data?.type || orphan.data?.category;
        const isIngress = ['client', 'cdn', 'dns', 'waf'].includes(orphanType);
        const preferred = others.find((n) =>
          ['microservice', 'compute', 'gateway', 'loadbalancer'].includes(n.data?.type || n.data?.category)
        ) || others[0];

        const source = isIngress ? orphan.id : preferred.id;
        const target = isIngress ? preferred.id : orphan.id;

        setEdges((eds) => [
          ...eds,
          {
            id: `edge_${source}_${target}_${uid}`,
            source,
            target,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
        ]);
        setSaveStatus('unsaved');
      } else {
        handleDismissFinding(finding.id);
      }
    },
    [nodes, setNodes, setEdges]
  );

  // Zoom to fit
  const handleFitView = () => {
    if (reactFlowInstance) {
      reactFlowInstance.fitView({ padding: 0.2, duration: 400 });
    }
  };

  const handleAutoLayout = () => {
    if (nodes.length === 0) return;

    const layout = autoLayoutGraph(nodes, edges);
    isRestoringRef.current = true;
    committedSnapshotRef.current = { nodes: layout.nodes, edges: layout.edges };
    setHistory((current) => [...current.slice(-49), { nodes, edges }]);
    setFuture([]);
    setNodes(layout.nodes);
    setEdges(layout.edges);
    setSelectedNode(null);
    setSaveStatus('unsaved');
    window.setTimeout(() => {
      reactFlowInstance?.fitView({ padding: 0.15, duration: 700 });
    }, 60);
  };

  // Keyboard shortcut listener (Ctrl+S, Ctrl+Z, Ctrl+Y / Ctrl+Shift+Z)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;

      const key = e.key.toLowerCase();
      if (key === 's') {
        e.preventDefault();
        handleSave();
        return;
      }

      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) {
        return;
      }

      if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if (key === 'y' || (key === 'z' && e.shiftKey)) {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSave, handleUndo, handleRedo]);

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
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={history.length > 0}
        canRedo={future.length > 0}
        onFitView={handleFitView}
        onAutoLayout={handleAutoLayout}
        canAutoLayout={nodes.length > 0}
        onClearCanvas={handleClearCanvas}
        canClearCanvas={nodes.length > 0 || edges.length > 0}
        onOpenShare={() => setShareModalOpen(true)}
        onToggleAnalysis={() => setAnalysisOpen((prev) => !prev)}
        analysisOpen={analysisOpen}
        onToggleAiTeacher={() => setAiTeacherOpen((prev) => !prev)}
        aiTeacherOpen={aiTeacherOpen}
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

        {/* Right Node Inspector — hidden on mobile when nothing selected or AI Teacher open */}
        <div className={`${selectedNode && !aiTeacherOpen ? 'absolute inset-y-0 right-0 z-40 flex shadow-2xl md:relative md:z-auto md:shadow-none' : !aiTeacherOpen ? 'hidden md:relative md:flex' : 'hidden'} ${inspectorCollapsed ? 'w-0 overflow-visible' : ''} flex-col shrink-0`}>
          <RightInspector
            selectedNode={selectedNode}
            onUpdateNodeData={handleUpdateNodeData}
            onDeleteNode={handleDeleteNode}
            isCollapsed={inspectorCollapsed}
            onToggleCollapse={() => setInspectorCollapsed((prev) => !prev)}
            findings={findings}
            onDismissFinding={handleDismissFinding}
            onApplyFix={handleApplyFix}
            onClose={() => setSelectedNode(null)}
          />
        </div>

        {/* AI Teacher Panel */}
        <AiTeacherPanel
          isOpen={aiTeacherOpen}
          onClose={() => setAiTeacherOpen(false)}
          projectName={projectName}
          nodes={nodes}
          edges={edges}
          findings={findings}
          selectedNode={selectedNode}
          pendingPrompt={pendingAiPrompt}
          onClearPendingPrompt={() => setPendingAiPrompt('')}
          onFocusNode={handleSelectFindingNode}
          canUndoAi={Boolean(aiUndoSnapshot)}
          onUndoAiApply={() => {
            if (!aiUndoSnapshot) return;
            setNodes(aiUndoSnapshot.nodes);
            setEdges(aiUndoSnapshot.edges);
            setAiUndoSnapshot(null);
            setSelectedNode(null);
            setSaveStatus('unsaved');
            setTimeout(() => {
              reactFlowInstance?.fitView({ padding: 0.2, duration: 400 });
            }, 60);
          }}
          onApplyArchitecture={(newNodes, newEdges) => {
            setAiUndoSnapshot({ nodes, edges });
            setNodes(newNodes);
            setEdges(newEdges);
            setSelectedNode(null);
            setSaveStatus('unsaved');
            setTimeout(() => {
              reactFlowInstance?.fitView({ padding: 0.2, duration: 500 });
            }, 80);
          }}
        />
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
        onAskAi={(finding) => {
          setPendingAiPrompt(`Explain this warning in simple terms and how to fix it: "${finding.title}" (${finding.evidence})`);
          setAiTeacherOpen(true);
        }}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        project={project}
        projectName={projectName}
        nodes={nodes}
        edges={edges}
        onProjectShared={(updated) => onProjectSaved?.(updated, updated?.id)}
      />

      <Modal
        isOpen={clearCanvasConfirmOpen}
        onClose={handleCancelClearCanvas}
        title="Clear the entire canvas?"
        maxWidth="max-w-sm"
        bodyClassName="p-5"
      >
        <div className="space-y-4 text-xs font-sans">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-400/20 bg-rose-500/10 text-rose-300">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div className="pt-0.5">
              <p className="font-medium text-neutral-100">Remove everything from this canvas?</p>
              <p className="mt-1 leading-relaxed text-neutral-400">
                {nodes.length} component{nodes.length === 1 ? '' : 's'} and {edges.length} connection{edges.length === 1 ? '' : 's'} will be cleared.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-neutral-400">
            You can undo this action from the toolbar.
          </div>

          <div className="flex justify-end gap-2 border-t border-white/[0.08] pt-3">
            <Button variant="ghost" onClick={handleCancelClearCanvas}>
              Cancel
            </Button>
            <Button variant="danger" icon={Trash2} onClick={handleConfirmClearCanvas}>
              Clear canvas
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
