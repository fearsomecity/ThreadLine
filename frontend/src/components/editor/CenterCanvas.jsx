import React, { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Panel,
  addEdge,
  BackgroundVariant,
  ConnectionMode,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CustomNode } from './CustomNode';
import { ContainerNode, CONTAINER_TYPES } from './ContainerNode';
import { RemovableEdge } from './RemovableEdge';
import { PlusCircle, Map, Minimize2 } from 'lucide-react';

const nodeTypes = {
  customNode: CustomNode,
  containerNode: ContainerNode,
};

const edgeTypes = {
  default: RemovableEdge,
  removable: RemovableEdge,
};

const getNodeColor = (node) => {
  const type = node.data?.type || node.data?.category;
  switch (type) {
    case 'database':
    case 'nosql':
    case 'storage':
    case 'timeseries':
      return '#6366f1'; // indigo
    case 'cache':
      return '#f97316'; // orange
    case 'queue':
    case 'streaming':
      return '#f59e0b'; // amber
    case 'gateway':
    case 'waf':
    case 'loadbalancer':
    case 'websocket':
      return '#a855f7'; // purple
    case 'client':
      return '#71717a'; // zinc
    case 'worker':
      return '#eab308'; // yellow
    case 'ai':
      return '#10b981'; // emerald
    case 'auth':
    case 'vault':
      return '#eab308'; // yellow/amber
    case 'observability':
      return '#84cc16'; // lime
    default:
      return '#ffffff';
  }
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
}) {
  const reactFlowWrapper = useRef(null);
  const [showMiniMap, setShowMiniMap] = useState(true);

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

      const isContainer = CONTAINER_TYPES.has(type);
      const isDatastore = ['database', 'nosql', 'storage', 'timeseries'].includes(type);
      const isStatelessLarge = type === 'client';
      const isServerless = type === 'serverless';

      // Check if dropped inside an existing container box
      const parentContainer = !isContainer
        ? nodes.find((n) => {
            if (n.type !== 'containerNode') return false;
            const w = n.measured?.width || n.style?.width || 420;
            const h = n.measured?.height || n.style?.height || 280;
            return (
              position.x >= n.position.x &&
              position.x <= n.position.x + w &&
              position.y >= n.position.y &&
              position.y <= n.position.y + h
            );
          })
        : null;

      const finalPosition = parentContainer
        ? {
            x: position.x - parentContainer.position.x,
            y: position.y - parentContainer.position.y,
          }
        : position;

      const newNode = {
        id: `node_${Date.now()}`,
        type: isContainer ? 'containerNode' : 'customNode',
        position: finalPosition,
        ...(isContainer
          ? { style: { width: 420, height: 280 }, zIndex: -1 }
          : { zIndex: 10 }),
        ...(parentContainer ? { parentId: parentContainer.id } : {}),
        data: {
          label: label || 'New Component',
          type,
          category: type,
          instances: isDatastore ? 1 : isStatelessLarge ? 5000 : isServerless ? 100 : 2,
          technology: defaultTech[type] || 'Standard',
          rateLimited: type === 'gateway' || type === 'waf',
        },
      };

      setNodes((nds) => nds.concat(newNode));
      onSelectNode(newNode);
    },
    [reactFlowInstance, nodes, setNodes, onSelectNode]
  );

  // Attach/detach child nodes when dragged into or out of container boxes
  const onNodeDragStop = useCallback(
    (_event, draggedNode) => {
      if (draggedNode.type === 'containerNode') return;

      const currentParent = draggedNode.parentId
        ? nodes.find((n) => n.id === draggedNode.parentId)
        : null;

      const absX = currentParent
        ? currentParent.position.x + draggedNode.position.x
        : draggedNode.position.x;
      const absY = currentParent
        ? currentParent.position.y + draggedNode.position.y
        : draggedNode.position.y;

      const centerX = absX + 88;
      const centerY = absY + 36;

      const targetContainer = nodes.find((n) => {
        if (n.type !== 'containerNode' || n.id === draggedNode.id) return false;
        const w = n.measured?.width || n.style?.width || 420;
        const h = n.measured?.height || n.style?.height || 280;
        return (
          centerX >= n.position.x &&
          centerX <= n.position.x + w &&
          centerY >= n.position.y &&
          centerY <= n.position.y + h
        );
      });

      if (targetContainer && targetContainer.id !== draggedNode.parentId) {
        setNodes((nds) =>
          nds.map((n) =>
            n.id === draggedNode.id
              ? {
                  ...n,
                  parentId: targetContainer.id,
                  position: {
                    x: absX - targetContainer.position.x,
                    y: absY - targetContainer.position.y,
                  },
                }
              : n
          )
        );
      } else if (!targetContainer && draggedNode.parentId) {
        setNodes((nds) =>
          nds.map((n) => {
            if (n.id !== draggedNode.id) return n;
            const { parentId, ...rest } = n;
            return {
              ...rest,
              position: { x: absX, y: absY },
            };
          })
        );
      }
    },
    [nodes, setNodes]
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
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodeDragStop={onNodeDragStop}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        connectionMode={ConnectionMode.Loose}
        className="touch-none"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.4}
          color="#2e2e2e"
        />
        <Controls showInteractive={false} />

        {/* Minimizable Architectural Navigator Map */}
        {showMiniMap ? (
          <>
            <MiniMap
              position="bottom-right"
              nodeColor={getNodeColor}
              maskColor="rgba(0, 0, 0, 0.75)"
              zoomable
              pannable
              ariaLabel="Architecture Navigator Map"
              className="!bg-[#161616] !border !border-white/10 !rounded-xl !shadow-2xl overflow-hidden !m-3.5"
            />
            <Panel position="bottom-right" className="!mb-[156px] !mr-3.5 pointer-events-auto">
              <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#1a1a1a] border border-white/10 shadow-lg select-none">
                <Map className="h-3 w-3 text-neutral-400" />
                <span className="text-[10px] font-medium text-neutral-300">Navigator</span>
                <button
                  type="button"
                  onClick={() => setShowMiniMap(false)}
                  title="Minimize Map"
                  className="ml-1 p-0.5 rounded hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <Minimize2 className="h-2.5 w-2.5" />
                </button>
              </div>
            </Panel>
          </>
        ) : (
          <Panel position="bottom-right" className="!m-3.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => setShowMiniMap(true)}
              title="Show Navigator Map"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#1a1a1a] hover:bg-[#242424] text-neutral-300 hover:text-white text-xs font-medium shadow-lg transition-all cursor-pointer select-none"
            >
              <Map className="h-3.5 w-3.5 text-neutral-400" />
              <span>Map</span>
            </button>
          </Panel>
        )}
      </ReactFlow>
    </div>
  );
}
