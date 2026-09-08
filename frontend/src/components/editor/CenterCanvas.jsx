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
  isSimulating,
}) {
  const reactFlowWrapper = useRef(null);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: '#10a37f', strokeWidth: 1.5 },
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

      const newNode = {
        id: `node_${Date.now()}`,
        type: 'customNode',
        position,
        data: {
          label: label || 'Component',
          category: type,
          technology: 'Standard',
          instances: 1,
        },
      };

      setNodes((nds) => nds.concat(newNode));
      onSelectNode(newNode);
    },
    [reactFlowInstance, setNodes, onSelectNode]
  );

  const onNodeClick = useCallback(
    (_, node) => {
      onSelectNode(node);
    },
    [onSelectNode]
  );

  const onPaneClick = useCallback(() => {
    onSelectNode(null);
  }, [onSelectNode]);

  return (
    <div className="flex-1 h-full w-full relative bg-chatgpt-main border-x border-white/[0.08]" ref={reactFlowWrapper}>
      {nodes.length === 0 && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-chatgpt-muted pointer-events-none select-none">
          <div className="p-5 rounded-2xl bg-chatgpt-card/90 backdrop-blur-sm border border-chatgpt-green/30 text-center max-w-sm shadow-chatgpt">
            <div className="h-10 w-10 rounded-xl bg-chatgpt-green/10 border border-chatgpt-green/25 flex items-center justify-center text-chatgpt-green mx-auto mb-3">
              <PlusCircle className="h-5 w-5" />
            </div>
            <h3 className="text-xs font-medium text-white">Canvas Ready</h3>
            <p className="text-[11px] text-chatgpt-dimmed mt-1 leading-relaxed">
              Drag primitives from the Left Palette onto the canvas, or click any component to add it.
            </p>
          </div>
        </div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges.map((edge) => ({
          ...edge,
          animated: isSimulating ? true : edge.animated,
          style: {
            stroke: isSimulating ? '#10a37f' : '#737373',
            strokeWidth: isSimulating ? 2.5 : 1.5,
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
          color="#383838"
        />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={() => '#10a37f'}
          maskColor="rgba(23, 23, 23, 0.85)"
          className="!bottom-4 !right-4 !bg-chatgpt-sidebar !border !border-white/10"
        />
      </ReactFlow>
    </div>
  );
}
