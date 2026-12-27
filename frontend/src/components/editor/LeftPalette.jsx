import React, { useState } from 'react';
import {
  Search,
  GripVertical,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PALETTE_CATEGORIES } from '../../mock/sampleData';
import { ComponentLogo } from '../icons/ComponentLogos';

const PALETTE_ITEM_COLORS = {
  client: 'text-zinc-300 bg-zinc-500/10 border-zinc-500/20',
  dns: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  cdn: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
  waf: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  gateway: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  loadbalancer: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  websocket: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  compute: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  serverless: 'text-amber-300 bg-amber-500/10 border-amber-500/20',
  k8s: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  graphql: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  worker: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  ai: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20',
  database: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  nosql: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  cache: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  vectordb: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  storage: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  analytics: 'text-teal-300 bg-teal-500/10 border-teal-500/20',
  search: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
  timeseries: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
  queue: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  streaming: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  notification: 'text-red-400 bg-red-500/10 border-red-500/20',
  auth: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  observability: 'text-lime-400 bg-lime-500/10 border-lime-500/20',
  vault: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  github: 'text-white bg-zinc-500/15 border-zinc-400/30',
  cicd: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  registry: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  terraform: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  vpc: 'text-sky-300 bg-sky-500/10 border-sky-500/25',
  subnet: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  ec2: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
  az: 'text-violet-300 bg-violet-500/10 border-violet-500/25',
  region: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/25',
  docker: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
  namespace: 'text-purple-300 bg-purple-500/10 border-purple-500/25',
  onprem: 'text-zinc-300 bg-zinc-500/10 border-zinc-500/25',
  external: 'text-rose-300 bg-rose-500/10 border-rose-500/25',
  reverse_proxy: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  nat_gateway: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  internet_gateway: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
  vpn: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  service_mesh: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  ingress: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  circuit_breaker: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  scheduler: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  etl: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  asg: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  edge_worker: 'text-teal-300 bg-teal-500/10 border-teal-500/20',
  gpu: 'text-lime-400 bg-lime-500/10 border-lime-500/20',
  monolith: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  read_replica: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  graphdb: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  kv_store: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  block_storage: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  shared_fs: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  datalake: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
  cdc: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  pubsub: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  dlq: 'text-red-400 bg-red-500/10 border-red-500/20',
  webhook: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  media_server: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  sse: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  bastion: 'text-zinc-300 bg-zinc-500/10 border-zinc-500/20',
  cert_manager: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  ddos_shield: 'text-red-400 bg-red-500/10 border-red-500/20',
  audit_log: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  firewall: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  log_aggregator: 'text-lime-400 bg-lime-500/10 border-lime-500/20',
  metrics_store: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  tracing: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  alerting: 'text-red-400 bg-red-500/10 border-red-500/20',
  health_probe: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  embedding: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  feature_store: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  ai_guardrails: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  model_registry: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  payment_gateway: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  email_sms: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  maps_geo: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  cms: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  mobile_app: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  desktop_client: 'text-zinc-200 bg-zinc-500/15 border-zinc-400/30',
  external_client: 'text-rose-300 bg-rose-500/10 border-rose-500/25',
  web_server: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  application_server: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  backend_service: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  container: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  document_database: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  wide_column_database: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20',
  database_shard: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  redis_cache: 'text-red-400 bg-red-500/10 border-red-500/20',
  memcached: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  cdn_cache: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
  file_storage: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  elasticsearch_opensearch: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
  message_broker: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  kafka: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  rabbitmq: 'text-red-400 bg-red-500/10 border-red-500/20',
  event_bus: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  data_ingestion: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  chat_server: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  authorization_service: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  identity_provider: 'text-lime-400 bg-lime-500/10 border-lime-500/20',
  oauth_sso_provider: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  kms: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  vector_search: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  rag_pipeline: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20',
  ai_agent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  model_training_inference: 'text-lime-400 bg-lime-500/10 border-lime-500/20',
  build_server: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  deployment_manager: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
};

export function LeftPalette({ onAddComponent, isCollapsed, onToggleCollapse }) {
  const [searchQuery, setSearchQuery] = useState('');

  const onDragStart = (event, nodeType, label) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-label', label);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside
      className={`h-full border-r border-neutral-800 bg-[#141414] flex flex-col transition-all duration-200 select-none shrink-0 overflow-hidden ${
        isCollapsed
          ? 'w-11 sm:w-12 z-20'
          : 'absolute inset-y-0 left-0 z-40 w-64 shadow-2xl md:relative md:w-60 md:z-20 md:shadow-none'
      }`}
    >
      {/* Palette Header */}
      <div className={`h-10 border-b border-neutral-800 flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between pl-3 pr-2'}`}>
        {!isCollapsed && (
          <span className="text-xs font-semibold text-white">
            Primitives
          </span>
        )}
        <button
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand Palette' : 'Collapse Palette'}
          className="h-6 w-6 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors"
        >
          {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      </div>

      {!isCollapsed && (
        <>
          {/* Search Filter */}
          <div className="p-2 border-b border-neutral-800">
            <div className="relative">
              <Search className="h-3 w-3 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search primitives..."
                className="w-full !bg-[#1c1c1c] !text-white border border-neutral-800 rounded-lg pl-7 pr-2.5 py-1.5 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600 transition-colors"
              />
            </div>
          </div>

          {/* Component List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-3">
            {PALETTE_CATEGORIES.map((category) => {
              const filteredItems = category.items.filter((item) =>
                item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.desc.toLowerCase().includes(searchQuery.toLowerCase())
              );

              if (filteredItems.length === 0) return null;

              return (
                <div key={category.category}>
                  <h4 className="text-[11px] font-medium text-neutral-400 px-1 mb-1">
                    {category.category}
                  </h4>
                  <div className="space-y-1">
                    {filteredItems.map((item) => {
                      const colorStyle = PALETTE_ITEM_COLORS[item.type] || 'text-neutral-300 bg-neutral-800 border-neutral-700';

                      return (
                        <div
                          key={item.type}
                          draggable
                          onDragStart={(e) => onDragStart(e, item.type, item.label)}
                          onClick={() => onAddComponent(item.type, item.label)}
                          className="group flex items-start gap-2 p-1.5 rounded-lg border border-transparent hover:border-neutral-700 hover:bg-[#1a1a1a] cursor-grab active:cursor-grabbing transition-all"
                        >
                          <div className={`p-1.5 rounded-md border shrink-0 mt-0.5 transition-colors ${colorStyle}`}>
                            <ComponentLogo type={item.type} label={item.label} className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-neutral-200 group-hover:text-white truncate">
                                {item.label}
                              </span>
                              <GripVertical className="h-3 w-3 text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[10px] text-neutral-400 truncate mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-2 border-t border-neutral-800 bg-[#121212] text-[11px] text-neutral-500 text-center">
            Drag to canvas or click to add
          </div>
        </>
      )}
    </aside>
  );
}
