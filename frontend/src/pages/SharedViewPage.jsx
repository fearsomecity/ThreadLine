import React, { useEffect, useState, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Lock, ArrowLeft, Eye } from 'lucide-react';
import { ThreadlineLoader } from '../components/ui/ThreadlineLoader';
import { projectsApi } from '../services/projectsApi';
import { decodeSharePayload } from '../utils/shareCodec';
import { analyzeArchitecture } from '../services/rulesEngine';
import { CustomNode } from '../components/editor/CustomNode';
import { ContainerNode } from '../components/editor/ContainerNode';
import { BottomAnalysisPanel } from '../components/editor/BottomAnalysisPanel';

const nodeTypes = {
  customNode: CustomNode,
  containerNode: ContainerNode,
};

export function SharedViewPage({ token, onGoHome }) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  useEffect(() => {
    let active = true;
    const loadShared = async () => {
      setLoading(true);
      setError('');
      try {
        if (token && token.startsWith('data_')) {
          const decoded = decodeSharePayload(token);
          if (!decoded) throw new Error('Invalid share link.');
          if (active) setProject(decoded);
          return;
        }
        const data = await projectsApi.getShared(token);
        if (active) setProject(data);
      } catch (err) {
        if (active) setError(err.message || 'Shared diagram not found or set to private.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadShared();
    return () => {
      active = false;
    };
  }, [token]);

  const nodes = project?.nodes || [];
  const edges = useMemo(
    () =>
      (project?.edges || []).map((edge) => ({
        ...edge,
        type: edge.data?.layout === 'bezier' ? 'default' : 'smoothstep',
      })),
    [project?.edges]
  );

  const findings = useMemo(() => analyzeArchitecture(nodes, edges), [nodes, edges]);

  const annotatedNodes = useMemo(() => {
    const warningIds = new Set(
      findings
        .filter((f) => f.severity === 'critical' || f.severity === 'warning')
        .flatMap((f) => f.relatedNodeIds || [])
    );
    return nodes.map((n) => ({
      ...n,
      data: { ...n.data, hasWarning: warningIds.has(n.id) },
    }));
  }, [nodes, findings]);

  const handleFocusNode = (nodeId) => {
    const target = nodes.find((n) => n.id === nodeId);
    if (target && reactFlowInstance) {
      reactFlowInstance.setCenter(target.position.x + 100, target.position.y + 50, {
        zoom: 1.2,
        duration: 600,
      });
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen bg-[#0d0d0d] text-neutral-200 flex items-center justify-center">
        <ThreadlineLoader label="Loading shared architecture…" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="h-screen w-screen bg-[#0d0d0d] text-neutral-200 flex flex-col items-center justify-center p-6 text-center">
        <div className="h-12 w-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-4">
          <Lock className="h-5 w-5 text-neutral-400" />
        </div>
        <h2 className="text-base font-semibold text-white">Architecture Unavailable</h2>
        <p className="text-xs text-neutral-400 mt-1.5 max-w-sm">
          {error || 'This share link is invalid or has been set to private by its owner.'}
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-neutral-950 text-xs font-semibold hover:bg-neutral-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Go to Threadline</span>
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-[#0d0d0d] text-neutral-100 flex flex-col overflow-hidden">
      {/* Top Header */}
      <header className="h-11 border-b border-neutral-800 bg-[#121212] px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="h-7 w-7 rounded-md bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer"
            title="Open Threadline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <img src="/logo-icon.png" alt="Threadline" className="h-6 w-6 object-contain" />
          <span className="text-xs font-semibold text-white truncate max-w-[240px] sm:max-w-md">
            {project.name}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[10px] font-medium">
            <Eye className="h-3 w-3" />
            Read-Only Shared View
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-neutral-400">
          <span>{nodes.length} nodes</span>
          <span>{edges.length} edges</span>
        </div>
      </header>

      {/* Read-only Interactive Canvas */}
      <div className="flex-1 min-h-0 relative bg-[#121212]">
        <ReactFlow
          style={{ width: '100%', height: '100%' }}
          nodes={annotatedNodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onInit={setReactFlowInstance}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={true}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} gap={24} size={1.4} color="#2e2e2e" />
          <Controls showInteractive={false} />
          <MiniMap
            position="bottom-right"
            maskColor="rgba(0, 0, 0, 0.75)"
            zoomable
            pannable
            className="!bg-[#161616] !border !border-white/10 !rounded-xl"
          />
        </ReactFlow>
      </div>

      {/* Read-only Reliability Findings Drawer */}
      <BottomAnalysisPanel
        isOpen={analysisOpen}
        onToggle={() => setAnalysisOpen((prev) => !prev)}
        findings={findings}
        onSelectFindingNode={handleFocusNode}
      />
    </div>
  );
}
