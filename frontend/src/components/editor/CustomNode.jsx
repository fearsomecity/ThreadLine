import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { ComponentLogo } from '../icons/ComponentLogos';
import {
  Database,
  Cpu,
  Layers,
  Globe,
  HardDrive,
  MessageSquare,
  Shield,
  Zap,
  Flame,
  AlertCircle,
  Network,
  Cog,
  Radio,
  ShieldCheck,
  GitFork,
  Sparkles,
  Boxes,
  Workflow,
  Brain,
  BarChart3,
  Search,
  Waves,
  Bell,
  KeyRound,
  Activity,
  Lock,
  Wifi,
  Bot,
  Clock,
  Cloud,
  Server,
  Box,
  GitBranch,
  Package,
  Terminal,
  Shuffle,
  ArrowUpRight,
  LogIn,
  Share2,
  DoorOpen,
  Unplug,
  CalendarClock,
  Filter,
  TrendingUp,
  Copy,
  Key,
  Disc,
  FolderSync,
  RefreshCw,
  Megaphone,
  Inbox,
  Send,
  Video,
  FileCheck,
  ShieldAlert,
  FileText,
  ScrollText,
  Gauge,
  GitCommitHorizontal,
  Siren,
  HeartPulse,
  Table,
  Archive,
  CreditCard,
  Mail,
  MapPin,
  BookOpen,
} from 'lucide-react';

const GithubLogo = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export const NODE_ICONS = {
  // Edge & Ingress
  client: Globe,
  dns: Radio,
  cdn: Zap,
  waf: ShieldCheck,
  gateway: Network,
  loadbalancer: GitFork,
  websocket: Wifi,

  // Compute & Orchestration
  compute: Cpu,
  microservice: Cpu,
  serverless: Sparkles,
  k8s: Boxes,
  graphql: Workflow,
  worker: Cog,
  ai: Bot,

  // Data & State
  database: Database,
  nosql: Layers,
  cache: Flame,
  vectordb: Brain,
  storage: HardDrive,
  analytics: BarChart3,
  search: Search,
  timeseries: Clock,

  // Messaging & Streaming
  queue: MessageSquare,
  streaming: Waves,
  notification: Bell,

  // Security & Observability
  auth: Lock,
  observability: Activity,
  vault: KeyRound,

  // DevOps & CI/CD
  github: GithubLogo,
  cicd: GitBranch,
  registry: Package,
  terraform: Terminal,

  // Environments & Containers
  vpc: Cloud,
  subnet: Shield,
  ec2: Server,
  az: Layers,
  region: Globe,
  docker: Box,
  namespace: Layers,
  onprem: Server,
  external: Globe,

  // Additional Networking, Compute, Data, Messaging, Security, Observability, AI, External
  reverse_proxy: Shuffle,
  nat_gateway: ArrowUpRight,
  internet_gateway: LogIn,
  vpn: Shield,
  service_mesh: Share2,
  ingress: DoorOpen,
  circuit_breaker: Unplug,
  scheduler: CalendarClock,
  etl: Filter,
  asg: TrendingUp,
  edge_worker: Zap,
  gpu: Cpu,
  monolith: Server,
  read_replica: Copy,
  graphdb: Share2,
  kv_store: Key,
  block_storage: Disc,
  shared_fs: FolderSync,
  datalake: Waves,
  cdc: RefreshCw,
  pubsub: Megaphone,
  dlq: Inbox,
  webhook: Send,
  media_server: Video,
  sse: Radio,
  bastion: Terminal,
  cert_manager: FileCheck,
  ddos_shield: ShieldAlert,
  audit_log: FileText,
  firewall: Shield,
  log_aggregator: ScrollText,
  metrics_store: Gauge,
  tracing: GitCommitHorizontal,
  alerting: Siren,
  health_probe: HeartPulse,
  embedding: Sparkles,
  feature_store: Table,
  ai_guardrails: ShieldCheck,
  model_registry: Archive,
  payment_gateway: CreditCard,
  email_sms: Mail,
  maps_geo: MapPin,
  cms: BookOpen,
};

export const COMPONENT_THEMES = {
  // Edge & Ingress
  client: {
    name: 'Client',
    bg: 'bg-[#1c1c20]',
    border: 'border-zinc-500/30',
    selectedBorder: 'border-zinc-300 ring-1 ring-zinc-300/50',
    accentText: 'text-zinc-300',
    iconColor: 'text-zinc-300',
    subtleBorder: 'border-zinc-500/20',
    dot: 'bg-zinc-400',
    handle: '!bg-[#27272e] !border-zinc-400/60',
  },
  dns: {
    name: 'DNS',
    bg: 'bg-[#121c22]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#14232c] !border-cyan-400/60',
  },
  cdn: {
    name: 'Edge CDN',
    bg: 'bg-[#141f1f]',
    border: 'border-teal-500/30',
    selectedBorder: 'border-teal-400 ring-1 ring-teal-400/50',
    accentText: 'text-teal-300',
    iconColor: 'text-teal-400',
    subtleBorder: 'border-teal-500/20',
    dot: 'bg-teal-400',
    handle: '!bg-[#192b2a] !border-teal-400/60',
  },
  waf: {
    name: 'WAF',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  gateway: {
    name: 'API Gateway',
    bg: 'bg-[#1e1726]',
    border: 'border-purple-500/30',
    selectedBorder: 'border-purple-400 ring-1 ring-purple-400/50',
    accentText: 'text-purple-300',
    iconColor: 'text-purple-400',
    subtleBorder: 'border-purple-500/20',
    dot: 'bg-purple-400',
    handle: '!bg-[#261c33] !border-purple-400/60',
  },
  loadbalancer: {
    name: 'Load Balancer',
    bg: 'bg-[#131b26]',
    border: 'border-blue-500/30',
    selectedBorder: 'border-blue-400 ring-1 ring-blue-400/50',
    accentText: 'text-blue-300',
    iconColor: 'text-blue-400',
    subtleBorder: 'border-blue-500/20',
    dot: 'bg-blue-400',
    handle: '!bg-[#172538] !border-blue-400/60',
  },
  websocket: {
    name: 'WebSocket',
    bg: 'bg-[#141b24]',
    border: 'border-sky-500/30',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#182332] !border-sky-400/60',
  },

  // Compute & Orchestration
  compute: {
    name: 'Microservice',
    bg: 'bg-[#221519]',
    border: 'border-rose-500/30',
    selectedBorder: 'border-rose-400 ring-1 ring-rose-400/50',
    accentText: 'text-rose-300',
    iconColor: 'text-rose-400',
    subtleBorder: 'border-rose-500/20',
    dot: 'bg-rose-400',
    handle: '!bg-[#2b181d] !border-rose-400/60',
  },
  microservice: {
    name: 'Microservice',
    bg: 'bg-[#221519]',
    border: 'border-rose-500/30',
    selectedBorder: 'border-rose-400 ring-1 ring-rose-400/50',
    accentText: 'text-rose-300',
    iconColor: 'text-rose-400',
    subtleBorder: 'border-rose-500/20',
    dot: 'bg-rose-400',
    handle: '!bg-[#2b181d] !border-rose-400/60',
  },
  serverless: {
    name: 'Serverless',
    bg: 'bg-[#221c12]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2d2315] !border-amber-400/60',
  },
  k8s: {
    name: 'Kubernetes',
    bg: 'bg-[#171926]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1f2238] !border-indigo-400/60',
  },
  graphql: {
    name: 'GraphQL / BFF',
    bg: 'bg-[#23151f]',
    border: 'border-pink-500/30',
    selectedBorder: 'border-pink-400 ring-1 ring-pink-400/50',
    accentText: 'text-pink-300',
    iconColor: 'text-pink-400',
    subtleBorder: 'border-pink-500/20',
    dot: 'bg-pink-400',
    handle: '!bg-[#301a2a] !border-pink-400/60',
  },
  worker: {
    name: 'Worker',
    bg: 'bg-[#1f1d17]',
    border: 'border-yellow-600/30',
    selectedBorder: 'border-yellow-400 ring-1 ring-yellow-400/50',
    accentText: 'text-yellow-300',
    iconColor: 'text-yellow-400',
    subtleBorder: 'border-yellow-500/20',
    dot: 'bg-yellow-400',
    handle: '!bg-[#2a261d] !border-yellow-400/60',
  },
  ai: {
    name: 'AI / LLM',
    bg: 'bg-[#13221c]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#172e25] !border-emerald-400/60',
  },

  // Data & State
  database: {
    name: 'Database',
    bg: 'bg-[#181824]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1a1a2e] !border-indigo-400/60',
  },
  nosql: {
    name: 'NoSQL DB',
    bg: 'bg-[#132119]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#172b20] !border-emerald-400/60',
  },
  cache: {
    name: 'Cache',
    bg: 'bg-[#221a16]',
    border: 'border-orange-500/30',
    selectedBorder: 'border-orange-400 ring-1 ring-orange-400/50',
    accentText: 'text-orange-300',
    iconColor: 'text-orange-400',
    subtleBorder: 'border-orange-500/20',
    dot: 'bg-orange-400',
    handle: '!bg-[#2b1f1a] !border-orange-400/60',
  },
  vectordb: {
    name: 'Vector DB',
    bg: 'bg-[#1c1626]',
    border: 'border-violet-500/30',
    selectedBorder: 'border-violet-400 ring-1 ring-violet-400/50',
    accentText: 'text-violet-300',
    iconColor: 'text-violet-400',
    subtleBorder: 'border-violet-500/20',
    dot: 'bg-violet-400',
    handle: '!bg-[#261d36] !border-violet-400/60',
  },
  storage: {
    name: 'Storage',
    bg: 'bg-[#151a22]',
    border: 'border-sky-500/30',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#1b222c] !border-sky-400/60',
  },
  analytics: {
    name: 'Analytics / OLAP',
    bg: 'bg-[#131f21]',
    border: 'border-teal-500/30',
    selectedBorder: 'border-teal-400 ring-1 ring-teal-400/50',
    accentText: 'text-teal-300',
    iconColor: 'text-teal-400',
    subtleBorder: 'border-teal-500/20',
    dot: 'bg-teal-400',
    handle: '!bg-[#18292c] !border-teal-400/60',
  },
  search: {
    name: 'Search Engine',
    bg: 'bg-[#221524]',
    border: 'border-fuchsia-500/30',
    selectedBorder: 'border-fuchsia-400 ring-1 ring-fuchsia-400/50',
    accentText: 'text-fuchsia-300',
    iconColor: 'text-fuchsia-400',
    subtleBorder: 'border-fuchsia-500/20',
    dot: 'bg-fuchsia-400',
    handle: '!bg-[#2e1a31] !border-fuchsia-400/60',
  },
  timeseries: {
    name: 'Time-Series DB',
    bg: 'bg-[#121f24]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#162b32] !border-cyan-400/60',
  },

  // Messaging & Streaming
  queue: {
    name: 'Queue',
    bg: 'bg-[#221e14]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2b2518] !border-amber-400/60',
  },
  streaming: {
    name: 'Event Stream',
    bg: 'bg-[#111f24]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#162a32] !border-cyan-400/60',
  },
  notification: {
    name: 'Notifications',
    bg: 'bg-[#241517]',
    border: 'border-red-500/30',
    selectedBorder: 'border-red-400 ring-1 ring-red-400/50',
    accentText: 'text-red-300',
    iconColor: 'text-red-400',
    subtleBorder: 'border-red-500/20',
    dot: 'bg-red-400',
    handle: '!bg-[#331a1d] !border-red-400/60',
  },

  // Security & Observability
  auth: {
    name: 'Auth / IAM',
    bg: 'bg-[#221f13]',
    border: 'border-yellow-500/30',
    selectedBorder: 'border-yellow-400 ring-1 ring-yellow-400/50',
    accentText: 'text-yellow-300',
    iconColor: 'text-yellow-400',
    subtleBorder: 'border-yellow-500/20',
    dot: 'bg-yellow-400',
    handle: '!bg-[#2d2816] !border-yellow-400/60',
  },
  observability: {
    name: 'APM / Observability',
    bg: 'bg-[#192212]',
    border: 'border-lime-500/30',
    selectedBorder: 'border-lime-400 ring-1 ring-lime-400/50',
    accentText: 'text-lime-300',
    iconColor: 'text-lime-400',
    subtleBorder: 'border-lime-500/20',
    dot: 'bg-lime-400',
    handle: '!bg-[#222e17] !border-lime-400/60',
  },
  vault: {
    name: 'Secrets / Vault',
    bg: 'bg-[#221a12]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2d2115] !border-amber-400/60',
  },

  // DevOps & CI/CD
  github: {
    name: 'GitHub',
    bg: 'bg-[#18181b]',
    border: 'border-zinc-500/40',
    selectedBorder: 'border-white ring-1 ring-white/50',
    accentText: 'text-zinc-200',
    iconColor: 'text-white',
    subtleBorder: 'border-zinc-500/20',
    dot: 'bg-white',
    handle: '!bg-[#27272a] !border-zinc-300/70',
  },
  cicd: {
    name: 'CI/CD',
    bg: 'bg-[#131d26]',
    border: 'border-sky-500/30',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#172635] !border-sky-400/60',
  },
  registry: {
    name: 'Registry',
    bg: 'bg-[#161a26]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1d2235] !border-indigo-400/60',
  },
  terraform: {
    name: 'IaC / Terraform',
    bg: 'bg-[#1b1626]',
    border: 'border-purple-500/30',
    selectedBorder: 'border-purple-400 ring-1 ring-purple-400/50',
    accentText: 'text-purple-300',
    iconColor: 'text-purple-400',
    subtleBorder: 'border-purple-500/20',
    dot: 'bg-purple-400',
    handle: '!bg-[#251c36] !border-purple-400/60',
  },

  // Environments & Containers
  vpc: {
    name: 'VPC',
    bg: 'bg-[#111b24]',
    border: 'border-sky-500/40',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#152432] !border-sky-400/60',
  },
  subnet: {
    name: 'Subnet',
    bg: 'bg-[#11201a]',
    border: 'border-emerald-500/40',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#152a22] !border-emerald-400/60',
  },
  ec2: {
    name: 'EC2 / VM',
    bg: 'bg-[#221a12]',
    border: 'border-amber-500/40',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2d2215] !border-amber-400/60',
  },
  az: {
    name: 'Avail. Zone',
    bg: 'bg-[#1a1626]',
    border: 'border-violet-500/40',
    selectedBorder: 'border-violet-400 ring-1 ring-violet-400/50',
    accentText: 'text-violet-300',
    iconColor: 'text-violet-400',
    subtleBorder: 'border-violet-500/20',
    dot: 'bg-violet-400',
    handle: '!bg-[#241d35] !border-violet-400/60',
  },
  region: {
    name: 'Cloud Region',
    bg: 'bg-[#151826]',
    border: 'border-indigo-500/40',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1d2136] !border-indigo-400/60',
  },
  docker: {
    name: 'Docker Host',
    bg: 'bg-[#121e24]',
    border: 'border-cyan-500/40',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#162932] !border-cyan-400/60',
  },
  namespace: {
    name: 'Namespace',
    bg: 'bg-[#1b1526]',
    border: 'border-purple-500/40',
    selectedBorder: 'border-purple-400 ring-1 ring-purple-400/50',
    accentText: 'text-purple-300',
    iconColor: 'text-purple-400',
    subtleBorder: 'border-purple-500/20',
    dot: 'bg-purple-400',
    handle: '!bg-[#241b36] !border-purple-400/60',
  },
  onprem: {
    name: 'On-Premise',
    bg: 'bg-[#1c1c20]',
    border: 'border-zinc-500/40',
    selectedBorder: 'border-zinc-300 ring-1 ring-zinc-300/50',
    accentText: 'text-zinc-300',
    iconColor: 'text-zinc-300',
    subtleBorder: 'border-zinc-500/20',
    dot: 'bg-zinc-400',
    handle: '!bg-[#27272e] !border-zinc-400/60',
  },
  external: {
    name: 'External Zone',
    bg: 'bg-[#221519]',
    border: 'border-rose-500/40',
    selectedBorder: 'border-rose-400 ring-1 ring-rose-400/50',
    accentText: 'text-rose-300',
    iconColor: 'text-rose-400',
    subtleBorder: 'border-rose-500/20',
    dot: 'bg-rose-400',
    handle: '!bg-[#2b181d] !border-rose-400/60',
  },
  reverse_proxy: {
    name: 'Reverse Proxy',
    bg: 'bg-[#1e1726]',
    border: 'border-purple-500/30',
    selectedBorder: 'border-purple-400 ring-1 ring-purple-400/50',
    accentText: 'text-purple-300',
    iconColor: 'text-purple-400',
    subtleBorder: 'border-purple-500/20',
    dot: 'bg-purple-400',
    handle: '!bg-[#261c33] !border-purple-400/60',
  },
  nat_gateway: {
    name: 'NAT Gateway',
    bg: 'bg-[#121c22]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#14232c] !border-cyan-400/60',
  },
  internet_gateway: {
    name: 'Internet GW',
    bg: 'bg-[#141f1f]',
    border: 'border-teal-500/30',
    selectedBorder: 'border-teal-400 ring-1 ring-teal-400/50',
    accentText: 'text-teal-300',
    iconColor: 'text-teal-400',
    subtleBorder: 'border-teal-500/20',
    dot: 'bg-teal-400',
    handle: '!bg-[#192b2a] !border-teal-400/60',
  },
  vpn: {
    name: 'VPN Tunnel',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  service_mesh: {
    name: 'Service Mesh',
    bg: 'bg-[#171926]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1f2238] !border-indigo-400/60',
  },
  ingress: {
    name: 'Ingress',
    bg: 'bg-[#131b26]',
    border: 'border-blue-500/30',
    selectedBorder: 'border-blue-400 ring-1 ring-blue-400/50',
    accentText: 'text-blue-300',
    iconColor: 'text-blue-400',
    subtleBorder: 'border-blue-500/20',
    dot: 'bg-blue-400',
    handle: '!bg-[#172538] !border-blue-400/60',
  },
  circuit_breaker: {
    name: 'Circuit Breaker',
    bg: 'bg-[#221a12]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2d2115] !border-amber-400/60',
  },
  scheduler: {
    name: 'Scheduler',
    bg: 'bg-[#221f13]',
    border: 'border-yellow-500/30',
    selectedBorder: 'border-yellow-400 ring-1 ring-yellow-400/50',
    accentText: 'text-yellow-300',
    iconColor: 'text-yellow-400',
    subtleBorder: 'border-yellow-500/20',
    dot: 'bg-yellow-400',
    handle: '!bg-[#2d2816] !border-yellow-400/60',
  },
  etl: {
    name: 'Batch / ETL',
    bg: 'bg-[#221a16]',
    border: 'border-orange-500/30',
    selectedBorder: 'border-orange-400 ring-1 ring-orange-400/50',
    accentText: 'text-orange-300',
    iconColor: 'text-orange-400',
    subtleBorder: 'border-orange-500/20',
    dot: 'bg-orange-400',
    handle: '!bg-[#2b1f1a] !border-orange-400/60',
  },
  asg: {
    name: 'Auto Scaling',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  edge_worker: {
    name: 'Edge Worker',
    bg: 'bg-[#141f1f]',
    border: 'border-teal-500/30',
    selectedBorder: 'border-teal-400 ring-1 ring-teal-400/50',
    accentText: 'text-teal-300',
    iconColor: 'text-teal-400',
    subtleBorder: 'border-teal-500/20',
    dot: 'bg-teal-400',
    handle: '!bg-[#192b2a] !border-teal-400/60',
  },
  gpu: {
    name: 'GPU Node',
    bg: 'bg-[#192212]',
    border: 'border-lime-500/30',
    selectedBorder: 'border-lime-400 ring-1 ring-lime-400/50',
    accentText: 'text-lime-300',
    iconColor: 'text-lime-400',
    subtleBorder: 'border-lime-500/20',
    dot: 'bg-lime-400',
    handle: '!bg-[#222e17] !border-lime-400/60',
  },
  monolith: {
    name: 'Monolith',
    bg: 'bg-[#221519]',
    border: 'border-rose-500/30',
    selectedBorder: 'border-rose-400 ring-1 ring-rose-400/50',
    accentText: 'text-rose-300',
    iconColor: 'text-rose-400',
    subtleBorder: 'border-rose-500/20',
    dot: 'bg-rose-400',
    handle: '!bg-[#2b181d] !border-rose-400/60',
  },
  read_replica: {
    name: 'Read Replica',
    bg: 'bg-[#181824]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1a1a2e] !border-indigo-400/60',
  },
  graphdb: {
    name: 'Graph DB',
    bg: 'bg-[#1c1626]',
    border: 'border-violet-500/30',
    selectedBorder: 'border-violet-400 ring-1 ring-violet-400/50',
    accentText: 'text-violet-300',
    iconColor: 'text-violet-400',
    subtleBorder: 'border-violet-500/20',
    dot: 'bg-violet-400',
    handle: '!bg-[#261d36] !border-violet-400/60',
  },
  kv_store: {
    name: 'Key-Value',
    bg: 'bg-[#221a16]',
    border: 'border-orange-500/30',
    selectedBorder: 'border-orange-400 ring-1 ring-orange-400/50',
    accentText: 'text-orange-300',
    iconColor: 'text-orange-400',
    subtleBorder: 'border-orange-500/20',
    dot: 'bg-orange-400',
    handle: '!bg-[#2b1f1a] !border-orange-400/60',
  },
  block_storage: {
    name: 'Block Storage',
    bg: 'bg-[#151a22]',
    border: 'border-sky-500/30',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#1b222c] !border-sky-400/60',
  },
  shared_fs: {
    name: 'Shared FS',
    bg: 'bg-[#121f24]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#162b32] !border-cyan-400/60',
  },
  datalake: {
    name: 'Data Lake',
    bg: 'bg-[#131f21]',
    border: 'border-teal-500/30',
    selectedBorder: 'border-teal-400 ring-1 ring-teal-400/50',
    accentText: 'text-teal-300',
    iconColor: 'text-teal-400',
    subtleBorder: 'border-teal-500/20',
    dot: 'bg-teal-400',
    handle: '!bg-[#18292c] !border-teal-400/60',
  },
  cdc: {
    name: 'CDC Stream',
    bg: 'bg-[#221e14]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2b2518] !border-amber-400/60',
  },
  pubsub: {
    name: 'Pub/Sub',
    bg: 'bg-[#221e14]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2b2518] !border-amber-400/60',
  },
  dlq: {
    name: 'DLQ',
    bg: 'bg-[#241517]',
    border: 'border-red-500/30',
    selectedBorder: 'border-red-400 ring-1 ring-red-400/50',
    accentText: 'text-red-300',
    iconColor: 'text-red-400',
    subtleBorder: 'border-red-500/20',
    dot: 'bg-red-400',
    handle: '!bg-[#331a1d] !border-red-400/60',
  },
  webhook: {
    name: 'Webhook',
    bg: 'bg-[#141b24]',
    border: 'border-sky-500/30',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#182332] !border-sky-400/60',
  },
  media_server: {
    name: 'Media / WebRTC',
    bg: 'bg-[#23151f]',
    border: 'border-pink-500/30',
    selectedBorder: 'border-pink-400 ring-1 ring-pink-400/50',
    accentText: 'text-pink-300',
    iconColor: 'text-pink-400',
    subtleBorder: 'border-pink-500/20',
    dot: 'bg-pink-400',
    handle: '!bg-[#301a2a] !border-pink-400/60',
  },
  sse: {
    name: 'SSE Stream',
    bg: 'bg-[#111f24]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#162a32] !border-cyan-400/60',
  },
  bastion: {
    name: 'Bastion Host',
    bg: 'bg-[#1c1c20]',
    border: 'border-zinc-500/30',
    selectedBorder: 'border-zinc-300 ring-1 ring-zinc-300/50',
    accentText: 'text-zinc-300',
    iconColor: 'text-zinc-300',
    subtleBorder: 'border-zinc-500/20',
    dot: 'bg-zinc-400',
    handle: '!bg-[#27272e] !border-zinc-400/60',
  },
  cert_manager: {
    name: 'Cert Manager',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  ddos_shield: {
    name: 'DDoS Shield',
    bg: 'bg-[#241517]',
    border: 'border-red-500/30',
    selectedBorder: 'border-red-400 ring-1 ring-red-400/50',
    accentText: 'text-red-300',
    iconColor: 'text-red-400',
    subtleBorder: 'border-red-500/20',
    dot: 'bg-red-400',
    handle: '!bg-[#331a1d] !border-red-400/60',
  },
  audit_log: {
    name: 'Audit / SIEM',
    bg: 'bg-[#221a12]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2d2115] !border-amber-400/60',
  },
  firewall: {
    name: 'Firewall / ACL',
    bg: 'bg-[#221519]',
    border: 'border-rose-500/30',
    selectedBorder: 'border-rose-400 ring-1 ring-rose-400/50',
    accentText: 'text-rose-300',
    iconColor: 'text-rose-400',
    subtleBorder: 'border-rose-500/20',
    dot: 'bg-rose-400',
    handle: '!bg-[#2b181d] !border-rose-400/60',
  },
  log_aggregator: {
    name: 'Logs',
    bg: 'bg-[#192212]',
    border: 'border-lime-500/30',
    selectedBorder: 'border-lime-400 ring-1 ring-lime-400/50',
    accentText: 'text-lime-300',
    iconColor: 'text-lime-400',
    subtleBorder: 'border-lime-500/20',
    dot: 'bg-lime-400',
    handle: '!bg-[#222e17] !border-lime-400/60',
  },
  metrics_store: {
    name: 'Metrics',
    bg: 'bg-[#121f24]',
    border: 'border-cyan-500/30',
    selectedBorder: 'border-cyan-400 ring-1 ring-cyan-400/50',
    accentText: 'text-cyan-300',
    iconColor: 'text-cyan-400',
    subtleBorder: 'border-cyan-500/20',
    dot: 'bg-cyan-400',
    handle: '!bg-[#162b32] !border-cyan-400/60',
  },
  tracing: {
    name: 'Tracing',
    bg: 'bg-[#1c1626]',
    border: 'border-violet-500/30',
    selectedBorder: 'border-violet-400 ring-1 ring-violet-400/50',
    accentText: 'text-violet-300',
    iconColor: 'text-violet-400',
    subtleBorder: 'border-violet-500/20',
    dot: 'bg-violet-400',
    handle: '!bg-[#261d36] !border-violet-400/60',
  },
  alerting: {
    name: 'Alerting',
    bg: 'bg-[#241517]',
    border: 'border-red-500/30',
    selectedBorder: 'border-red-400 ring-1 ring-red-400/50',
    accentText: 'text-red-300',
    iconColor: 'text-red-400',
    subtleBorder: 'border-red-500/20',
    dot: 'bg-red-400',
    handle: '!bg-[#331a1d] !border-red-400/60',
  },
  health_probe: {
    name: 'Health Probe',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  embedding: {
    name: 'Embeddings',
    bg: 'bg-[#1c1626]',
    border: 'border-violet-500/30',
    selectedBorder: 'border-violet-400 ring-1 ring-violet-400/50',
    accentText: 'text-violet-300',
    iconColor: 'text-violet-400',
    subtleBorder: 'border-violet-500/20',
    dot: 'bg-violet-400',
    handle: '!bg-[#261d36] !border-violet-400/60',
  },
  feature_store: {
    name: 'Feature Store',
    bg: 'bg-[#171926]',
    border: 'border-indigo-500/30',
    selectedBorder: 'border-indigo-400 ring-1 ring-indigo-400/50',
    accentText: 'text-indigo-300',
    iconColor: 'text-indigo-400',
    subtleBorder: 'border-indigo-500/20',
    dot: 'bg-indigo-400',
    handle: '!bg-[#1f2238] !border-indigo-400/60',
  },
  ai_guardrails: {
    name: 'AI Guardrails',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  model_registry: {
    name: 'Model Registry',
    bg: 'bg-[#1e1726]',
    border: 'border-purple-500/30',
    selectedBorder: 'border-purple-400 ring-1 ring-purple-400/50',
    accentText: 'text-purple-300',
    iconColor: 'text-purple-400',
    subtleBorder: 'border-purple-500/20',
    dot: 'bg-purple-400',
    handle: '!bg-[#261c33] !border-purple-400/60',
  },
  payment_gateway: {
    name: 'Payment GW',
    bg: 'bg-[#12201a]',
    border: 'border-emerald-500/30',
    selectedBorder: 'border-emerald-400 ring-1 ring-emerald-400/50',
    accentText: 'text-emerald-300',
    iconColor: 'text-emerald-400',
    subtleBorder: 'border-emerald-500/20',
    dot: 'bg-emerald-400',
    handle: '!bg-[#162920] !border-emerald-400/60',
  },
  email_sms: {
    name: 'Email / SMS',
    bg: 'bg-[#141b24]',
    border: 'border-sky-500/30',
    selectedBorder: 'border-sky-400 ring-1 ring-sky-400/50',
    accentText: 'text-sky-300',
    iconColor: 'text-sky-400',
    subtleBorder: 'border-sky-500/20',
    dot: 'bg-sky-400',
    handle: '!bg-[#182332] !border-sky-400/60',
  },
  maps_geo: {
    name: 'Maps / Geo',
    bg: 'bg-[#221a12]',
    border: 'border-amber-500/30',
    selectedBorder: 'border-amber-400 ring-1 ring-amber-400/50',
    accentText: 'text-amber-300',
    iconColor: 'text-amber-400',
    subtleBorder: 'border-amber-500/20',
    dot: 'bg-amber-400',
    handle: '!bg-[#2d2115] !border-amber-400/60',
  },
  cms: {
    name: 'Headless CMS',
    bg: 'bg-[#23151f]',
    border: 'border-pink-500/30',
    selectedBorder: 'border-pink-400 ring-1 ring-pink-400/50',
    accentText: 'text-pink-300',
    iconColor: 'text-pink-400',
    subtleBorder: 'border-pink-500/20',
    dot: 'bg-pink-400',
    handle: '!bg-[#301a2a] !border-pink-400/60',
  },
};

const ADDITIONAL_COMPONENT_THEMES = {
  mobile_app: ['Mobile App', 'cms'],
  desktop_client: ['Desktop Client', 'github'],
  external_client: ['External Client', 'external'],
  web_server: ['Web Server', 'dns'],
  application_server: ['Application Server', 'gateway'],
  backend_service: ['Backend Service', 'asg'],
  container: ['Container', 'k8s'],
  document_database: ['Document Database', 'nosql'],
  wide_column_database: ['Wide-Column Database', 'timeseries'],
  database_shard: ['Database Shard', 'database'],
  redis_cache: ['Redis Cache', 'notification'],
  memcached: ['Memcached', 'cache'],
  cdn_cache: ['CDN Cache', 'cdn'],
  file_storage: ['File Storage', 'storage'],
  elasticsearch_opensearch: ['Elasticsearch / OpenSearch', 'search'],
  message_broker: ['Message Broker', 'queue'],
  kafka: ['Kafka', 'streaming'],
  rabbitmq: ['RabbitMQ', 'dlq'],
  event_bus: ['Event Bus', 'service_mesh'],
  data_ingestion: ['Data Ingestion Service', 'etl'],
  chat_server: ['Chat Server', 'media_server'],
  authorization_service: ['Authorization Service', 'auth'],
  identity_provider: ['Identity Provider (IdP)', 'observability'],
  oauth_sso_provider: ['OAuth / SSO Provider', 'gateway'],
  kms: ['Key Management Service (KMS)', 'vault'],
  vector_search: ['Vector Search', 'vectordb'],
  rag_pipeline: ['RAG Pipeline', 'ai'],
  ai_agent: ['AI Agent', 'feature_store'],
  model_training_inference: ['Model Training / Inference Service', 'gpu'],
  build_server: ['Build Server', 'cicd'],
  deployment_manager: ['Deployment Manager', 'registry'],
};

Object.entries(ADDITIONAL_COMPONENT_THEMES).forEach(([type, [name, baseType]]) => {
  COMPONENT_THEMES[type] = { ...COMPONENT_THEMES[baseType], name };
});

// Modern Ghost Handles: Clean & invisible by default, gracefully revealed on hover or selection
const NodeHandles = memo(({ selected }) => (
  <>
    <Handle
      type="target"
      position={Position.Left}
      id="left"
      className={`!w-2.5 !h-2.5 !rounded-full !bg-[#1c1c22] !border !border-neutral-400/80 hover:!border-white hover:!bg-white opacity-0 group-hover:opacity-100 ${
        selected ? '!opacity-100' : ''
      } transition-all duration-150 !-left-1.5 hover:!scale-125 cursor-crosshair after:content-[''] after:absolute after:-inset-2.5 after:rounded-full`}
    />
    <Handle
      type="source"
      position={Position.Right}
      id="right"
      className={`!w-2.5 !h-2.5 !rounded-full !bg-[#1c1c22] !border !border-neutral-400/80 hover:!border-white hover:!bg-white opacity-0 group-hover:opacity-100 ${
        selected ? '!opacity-100' : ''
      } transition-all duration-150 !-right-1.5 hover:!scale-125 cursor-crosshair after:content-[''] after:absolute after:-inset-2.5 after:rounded-full`}
    />
    <Handle
      type="target"
      position={Position.Top}
      id="top"
      className={`!w-2.5 !h-2.5 !rounded-full !bg-[#1c1c22] !border !border-neutral-400/80 hover:!border-white hover:!bg-white opacity-0 group-hover:opacity-100 ${
        selected ? '!opacity-100' : ''
      } transition-all duration-150 !-top-1.5 hover:!scale-125 cursor-crosshair after:content-[''] after:absolute after:-inset-2.5 after:rounded-full`}
    />
    <Handle
      type="source"
      position={Position.Bottom}
      id="bottom"
      className={`!w-2.5 !h-2.5 !rounded-full !bg-[#1c1c22] !border !border-neutral-400/80 hover:!border-white hover:!bg-white opacity-0 group-hover:opacity-100 ${
        selected ? '!opacity-100' : ''
      } transition-all duration-150 !-bottom-1.5 hover:!scale-125 cursor-crosshair after:content-[''] after:absolute after:-inset-2.5 after:rounded-full`}
    />
  </>
));
NodeHandles.displayName = 'NodeHandles';

export const CustomNode = memo(({ data, selected }) => {
  const type = data.type || data.category || 'microservice';
  const label = data.label || 'Component';
  const instances = data.instances || 1;
  const hasWarning = data.hasWarning;
  const isVertical = data.orientation === 'vertical';
  const theme = COMPONENT_THEMES[type] || COMPONENT_THEMES.microservice;

  // 1. DATABASE CYLINDER DESIGN
  if (type === 'database') {
    return (
      <div
        className={`group relative ${isVertical ? 'w-32' : 'w-44'} select-none transition-all duration-150 ${
          selected ? 'scale-[1.01]' : ''
        }`}
      >
        <NodeHandles selected={selected} />

        {/* Cylinder Top Cap */}
        <div
          className={`h-4 w-full rounded-[50%] border ${
            selected
              ? 'border-indigo-400 bg-[#242436]'
              : hasWarning
              ? 'border-red-500/80 bg-[#221a22]'
              : `${theme.border} bg-[#202030]`
          } flex items-center justify-center relative z-10`}
        >
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-semibold uppercase tracking-wider ${theme.accentText}`}>
              Database
            </span>
            {hasWarning && <AlertCircle className="h-3 w-3 text-red-400" />}
          </div>
        </div>

        {/* Cylinder Body */}
        <div
          className={`-mt-2 pt-3 pb-2.5 px-3 rounded-b-xl border border-t-0 ${theme.bg} ${
            selected
              ? theme.selectedBorder
              : hasWarning
              ? 'border-red-500/60 ring-1 ring-red-500/40'
              : theme.border
          }`}
        >
          <div className="flex flex-col items-center text-center gap-1.5 pt-1">
            <div className={`h-10 w-10 rounded-xl bg-black/45 border ${theme.subtleBorder} flex items-center justify-center shadow-inner`}>
              <ComponentLogo
                type={type}
                technology={data.technology}
                label={label}
                className={`h-6 w-6 ${theme.iconColor}`}
              />
            </div>
            <div className="tl-selectable-text nodrag !select-text font-semibold text-xs text-white truncate w-full" title={label}>
              {label}
            </div>
          </div>

          <div className={`flex ${isVertical ? 'flex-col items-center gap-0.5' : 'items-center justify-between'} text-[10px] text-neutral-400 mt-2 pt-1.5 border-t ${theme.subtleBorder}`}>
            <span className="tl-selectable-text nodrag !select-text truncate">{data.technology || 'PostgreSQL'}</span>
            <span className="text-neutral-300 font-medium">
              {instances} {instances > 1 ? 'nodes' : 'node'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 2. QUEUE & EVENT STREAMING FIFO SLOTS DESIGN
  if (type === 'queue' || type === 'streaming') {
    return (
      <div
        className={`group relative ${isVertical ? 'w-32' : 'w-44'} select-none transition-all duration-150 ${
          selected ? 'scale-[1.01]' : ''
        }`}
      >
        <NodeHandles selected={selected} />

        <div
          className={`rounded-xl border ${theme.bg} ${isVertical ? 'p-2.5' : 'p-3'} ${
            selected
              ? theme.selectedBorder
              : hasWarning
              ? 'border-red-500/60 ring-1 ring-red-500/40'
              : theme.border
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className={`text-[10px] font-semibold uppercase tracking-wider ${theme.accentText}`}>
              {theme.name}
            </span>
            {hasWarning ? (
              <AlertCircle className="h-3 w-3 text-red-400" />
            ) : (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-neutral-300 font-mono">
                {instances}p
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 mb-2">
            <div className={`h-9 w-9 shrink-0 rounded-xl bg-black/45 border ${theme.subtleBorder} flex items-center justify-center shadow-inner`}>
              <ComponentLogo
                type={type}
                technology={data.technology}
                label={label}
                className={`h-5 w-5 ${theme.iconColor}`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="tl-selectable-text nodrag !select-text font-semibold text-xs text-white truncate" title={label}>
                {label}
              </div>
              <div className="tl-selectable-text nodrag !select-text text-[10px] text-neutral-400 truncate">
                {data.technology || (type === 'streaming' ? 'Kafka' : 'RabbitMQ')}
              </div>
            </div>
          </div>

          {/* FIFO/Stream slots indicator */}
          <div className="flex items-center gap-1 py-1 px-2 rounded-md bg-black/40 border border-white/5">
            <div className={`h-1.5 w-2 rounded-sm ${theme.dot}`} />
            <div className={`h-1.5 w-2 rounded-sm ${theme.dot} opacity-60`} />
            <div className={`h-1.5 w-2 rounded-sm ${theme.dot} opacity-30`} />
            <div className={`flex-1 text-[10px] text-right font-mono ${theme.accentText}`}>
              {type === 'streaming' ? 'STREAM' : 'FIFO'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. LOGO-CENTERED ARCHITECTURAL COMPONENT DESIGN (Edge, Compute, Storage, AI, Security, DevOps)
  return (
    <div
      className={`group relative ${isVertical ? 'w-32' : 'w-44'} select-none transition-all duration-150 ${
        selected ? 'scale-[1.01]' : ''
      }`}
    >
      <NodeHandles selected={selected} />

      <div
        className={`rounded-xl border ${theme.bg} ${isVertical ? 'p-2.5' : 'p-3'} ${
          selected
            ? theme.selectedBorder
            : hasWarning
            ? 'border-red-500/60 ring-1 ring-red-500/40'
            : theme.border
        }`}
      >
        {/* Top Row: Category Pill + Status / Instance Count */}
        <div className="flex items-center justify-between gap-1 mb-2">
          <span className={`text-[10px] font-semibold uppercase tracking-wider truncate ${theme.accentText}`}>
            {theme.name}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            {hasWarning && <AlertCircle className="h-3 w-3 text-red-400" title="Reliability Warning" />}
            {data.rateLimited && (
              <Shield className="h-3 w-3 text-purple-300" title="Rate Limited" />
            )}
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-neutral-300 font-mono">
              {type === 'client' ? `${instances}` : `${instances}x`}
            </span>
          </div>
        </div>

        {/* Prominent Logo Emblem + Component Title */}
        <div className="flex flex-col items-center text-center gap-1.5 py-0.5">
          <div
            className={`${
              isVertical ? 'h-10 w-10' : 'h-11 w-11'
            } rounded-xl bg-black/45 border ${theme.subtleBorder} flex items-center justify-center shadow-inner transition-transform duration-150 group-hover:scale-105`}
          >
            <ComponentLogo
              type={type}
              technology={data.technology}
              label={label}
              className={`${isVertical ? 'h-6 w-6' : 'h-7 w-7'} ${theme.iconColor}`}
            />
          </div>

          <div className="tl-selectable-text nodrag !select-text font-semibold text-xs text-white truncate w-full pt-0.5" title={label}>
            {label}
          </div>
        </div>

        {/* Technology Footer */}
        <div className={`mt-2 pt-1.5 border-t ${theme.subtleBorder} text-center`}>
          <span className="tl-selectable-text nodrag !select-text block text-[10px] text-neutral-400 truncate">
            {data.technology || 'Standard'}
          </span>
        </div>
      </div>
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
