import React, { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CustomNode } from './CustomNode';
import { PlusCircle } from 'lucide-react';

const nodeTypes = {
  customNode: CustomNode,
};

const MINIMAP_COLORS = {
  database: '#818cf8',
  cache: '#fb923c',
  queue: '#fcd34d',
  gateway: '#c084fc',
  cdn: '#5eead4',
  client: '#d4d4d8',
  storage: '#38bdf8',
  compute: '#f43f5e',
  microservice: '#f43f5e',
  worker: '#fde047',
};

export function CenterCanvas({
  nodes,
  setNodes,
  onNodesChange,
  edges,
  setEdges,
  onEdgesChange,
  onSelectNode,
  reactFlowInstance,
  setReactFlowInstance,
  isSimulating = false,
}) {
  const reactFlowWrapper = useRef(null);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: '#737373', strokeWidth: 1.5 },
          },
          eds
        )
      ),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      if (!reactFlowWrapper.current || !reactFlowInstance) return;

      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('application/reactflow-label');

      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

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
        position,
        data: {
          label: label || 'New Component',
          type,
          category: type,
          instances: type === 'database' ? 1 : type === 'client' ? 5000 : 2,
          technology: defaultTech[type] || 'Standard',
          rateLimited: type === 'gateway',
        },
      };

      setNodes((nds) => nds.concat(newNode));
      onSelectNode(newNode);
    },
    [reactFlowInstance, setNodes, onSelectNode]
  );

  const onNodeClick = useCallback(
    (event, node) => {
      onSelectNode(node);
    },
    [onSelectNode]
  );

  const onPaneClick = useCallback(() => {
    onSelectNode(null);
  }, [onSelectNode]);

  return (
    <div className="flex-1 min-h-0 h-full w-full relative bg-[#121212] border-x border-neutral-800 overflow-hidden" ref={reactFlowWrapper}>
      {nodes.length === 0 && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-neutral-400 pointer-events-none select-none">
          <div className="p-6 rounded-lg bg-[#181818]/90 backdrop-blur-sm border border-neutral-800 text-center max-w-sm">
            <div className="h-10 w-10 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 mx-auto mb-3">
              <PlusCircle className="h-5 w-5" />
            </div>
            <h3 className="text-xs font-medium text-white">Canvas Ready</h3>
            <p className="text-[11px] text-neutral-400 mt-1 leading-relaxed">
              Drag primitives from the Left Palette onto the canvas, or click any component to add it.
            </p>
          </div>
        </div>
      )}

      <ReactFlow
        style={{ width: '100%', height: '100%' }}
        nodes={nodes}
        edges={edges.map((edge) => ({
          ...edge,
          animated: isSimulating ? true : edge.animated,
          style: {
            stroke: isSimulating ? '#fbbf24' : '#616161',
            strokeWidth: isSimulating ? 2 : 1.5,
          },
        }))}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        className="touch-none"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.4}
          color="#2e2e2e"
        />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(node) => {
            const type = node.data?.type || node.data?.category || 'microservice';
            return MINIMAP_COLORS[type] || '#71717a';
          }}
          maskColor="rgba(18, 18, 18, 0.85)"
          className="!bottom-4 !right-4 !bg-[#141414] !border !border-neutral-800"
        />
      </ReactFlow>
    </div>
  );
}
