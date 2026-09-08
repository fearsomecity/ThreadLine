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
    <div className="flex-1 h-full w-full relative bg-chatgpt-main" ref={reactFlowWrapper}>
      {nodes.length === 0 && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-chatgpt-muted pointer-events-none select-none">
          <div className="p-4 rounded-2xl bg-chatgpt-card border border-chatgpt-border text-center max-w-sm shadow-chatgpt">
            <PlusCircle className="h-6 w-6 text-chatgpt-muted mx-auto mb-2" />
            <h3 className="text-xs font-medium text-chatgpt-text">Canvas Ready</h3>
            <p className="text-[11px] text-chatgpt-dimmed mt-1">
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
            stroke: isSimulating ? '#ffffff' : '#737373',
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
          gap={20}
          size={1.2}
          color="#333333"
        />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={() => '#383838'}
          maskColor="rgba(33, 33, 33, 0.85)"
          className="!bottom-4 !right-4"
        />
      </ReactFlow>
    </div>
  );
}
