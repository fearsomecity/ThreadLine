import React, { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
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

      const isDatastore = ['database', 'nosql', 'storage', 'timeseries'].includes(type);
      const isStatelessLarge = type === 'client';
      const isServerless = type === 'serverless';

      const newNode = {
        id: `node_${Date.now()}`,
        type: 'customNode',
        position,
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
        edges={edges}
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
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.4}
          color="#2e2e2e"
        />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
