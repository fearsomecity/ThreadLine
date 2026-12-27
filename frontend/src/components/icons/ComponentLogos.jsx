import React from 'react';
import {
  Archive,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  Box,
  BookOpen,
  CalendarClock,
  Clock,
  Copy,
  CreditCard,
  Cpu,
  DatabaseBackup,
  Disc,
  DoorOpen,
  Download,
  FileCheck,
  FileText,
  Fingerprint,
  Filter,
  Folder,
  FolderSync,
  Gauge,
  GitCommitHorizontal,
  Globe2,
  Hammer,
  HeartPulse,
  Inbox,
  Key,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  MapPin,
  Megaphone,
  MemoryStick,
  MessageCircle,
  Monitor,
  Network,
  PanelTop,
  Radio,
  RefreshCw,
  Rocket,
  Rows3,
  ScrollText,
  Send,
  Server,
  ServerCog,
  Share2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Smartphone,
  Sparkles,
  Table,
  Terminal,
  TrendingUp,
  Unplug,
  Video,
  Waves,
  Wifi,
  Workflow,
  Zap,
} from 'lucide-react';

/* ── Bespoke Brand & Architectural SVG Logos ──────────────────────────────── */

const PostgresLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M17.2 5.4c-1.5-1.1-3.6-1.3-5.2-.5-1.6-.8-3.7-.6-5.2.5-2.1 1.6-2.4 4.7-1.4 7.3.8 2 2.4 4 4.1 4.6.6.2 1.1.1 1.3-.3v2.5c0 1.1.9 2 2 2s2-.9 2-2v-1.7c.4-.1.9-.3 1.3-.5 1.8-.8 3.2-2.7 3.9-4.6.9-2.6.6-5.7-1.8-7.3Z"
      fill="#336791"
      stroke="#93C5FD"
      strokeWidth="1.2"
    />
    <circle cx="9.6" cy="10.2" r="1" fill="#F8FAFC" />
    <circle cx="14.4" cy="10.2" r="1" fill="#F8FAFC" />
    <path d="M12 11.5v5.8" stroke="#BFDBFE" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const MongoLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12 2.5C12 2.5 6.8 8.1 6.8 13.7c0 3.7 2.2 6.2 4.6 7.4v1.4h1.2v-1.4c2.4-1.2 4.6-3.7 4.6-7.4C17.2 8.1 12 2.5 12 2.5Z"
      fill="#10AA50"
    />
    <path d="M12 4.2v16.9" stroke="#A7F3D0" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const RedisLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M12 15.6 3.5 12.2 12 8.8l8.5 3.4L12 15.6Z" fill="#991B1B" stroke="#FCA5A5" strokeWidth="0.9" />
    <path d="M12 12.6 3.5 9.2 12 5.8l8.5 3.4L12 12.6Z" fill="#DC2626" stroke="#FECACA" strokeWidth="0.9" />
    <path d="M12 9.6 3.5 6.2 12 2.8l8.5 3.4L12 9.6Z" fill="#EF4444" stroke="#FEE2E2" strokeWidth="0.9" />
    <path d="M3.5 15.2 12 18.6l8.5-3.4" stroke="#F87171" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const KafkaLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M9 7.5v9M9 12l5.8-4M9 12l5.8 4" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="9" cy="5.5" r="2.2" fill="#0F172A" stroke="#7DD3FC" strokeWidth="1.6" />
    <circle cx="9" cy="12" r="2.4" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.6" />
    <circle cx="9" cy="18.5" r="2.2" fill="#0F172A" stroke="#7DD3FC" strokeWidth="1.6" />
    <circle cx="16.5" cy="7.2" r="2.1" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
    <circle cx="16.5" cy="16.8" r="2.1" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
  </svg>
);

const RabbitLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="4" y="9" width="16" height="11" rx="2.5" fill="#EA580C" />
    <rect x="7.5" y="3.5" width="3" height="6.5" rx="1.4" fill="#FB923C" />
    <rect x="13.5" y="3.5" width="3" height="6.5" rx="1.4" fill="#FB923C" />
    <rect x="12.5" y="12.5" width="4" height="4" rx="1" fill="#FFF7ED" />
  </svg>
);

const KubernetesLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon
      points="12,2.2 20,6.2 21.8,14.8 16.4,21.5 7.6,21.5 2.2,14.8 4,6.2"
      fill="#2563EB"
      fillOpacity="0.25"
      stroke="#60A5FA"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="12" r="4.2" stroke="#93C5FD" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="1.4" fill="#EFF6FF" />
    <path
      d="M12 4.5v3.3M12 16.2v3.3M5.6 8.3l2.9 1.7M15.5 14l2.9 1.7M18.4 8.3l-2.9 1.7M8.5 14l-2.9 1.7"
      stroke="#BFDBFE"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const DockerLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="5" y="9" width="3" height="2.6" rx="0.4" fill="#38BDF8" />
    <rect x="8.6" y="9" width="3" height="2.6" rx="0.4" fill="#38BDF8" />
    <rect x="12.2" y="9" width="3" height="2.6" rx="0.4" fill="#38BDF8" />
    <rect x="8.6" y="5.8" width="3" height="2.6" rx="0.4" fill="#7DD3FC" />
    <rect x="12.2" y="5.8" width="3" height="2.6" rx="0.4" fill="#7DD3FC" />
    <path
      d="M3 13h15.2c1.2 0 2.3-.7 2.8-1.6.4.9.3 2.5-.9 4.2-1.4 2-3.8 3.2-7.3 3.2C7.4 18.8 3.4 16.6 3 13Z"
      fill="#0284C7"
      stroke="#BAE6FD"
      strokeWidth="1.1"
    />
    <circle cx="8" cy="15.3" r="0.8" fill="#F0F9FF" />
  </svg>
);

const GraphQLLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon
      points="12,3.2 19.6,7.6 19.6,16.4 12,20.8 4.4,16.4 4.4,7.6"
      stroke="#EC4899"
      strokeWidth="1.5"
    />
    <polygon points="12,3.2 19.6,16.4 4.4,16.4" stroke="#F472B6" strokeWidth="1.3" />
    <circle cx="12" cy="3.2" r="1.6" fill="#F472B6" />
    <circle cx="19.6" cy="7.6" r="1.6" fill="#F472B6" />
    <circle cx="19.6" cy="16.4" r="1.6" fill="#F472B6" />
    <circle cx="12" cy="20.8" r="1.6" fill="#F472B6" />
    <circle cx="4.4" cy="16.4" r="1.6" fill="#F472B6" />
    <circle cx="4.4" cy="7.6" r="1.6" fill="#F472B6" />
  </svg>
);

const CloudflareLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M7.2 17.8h10.2a3.3 3.3 0 0 0 .5-6.5 4.8 4.8 0 0 0-9.2-1.2 3.8 3.8 0 0 0-1.5 7.7Z"
      fill="#F97316"
      fillOpacity="0.88"
      stroke="#FED7AA"
      strokeWidth="1.1"
    />
    <path d="M13.2 7.5 11.4 12h2.4l-1.3 3.8" stroke="#FFFBEB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DnsLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.2" fill="#0E7490" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="3.8" ry="8.2" stroke="#67E8F9" strokeWidth="1.2" />
    <path d="M4.2 12h15.6" stroke="#67E8F9" strokeWidth="1.2" />
    <circle cx="12" cy="12" r="1.7" fill="#ECFEFF" />
  </svg>
);

const ReverseProxyLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="4" y="4.5" width="16" height="15" rx="3.5" fill="#15803D" fillOpacity="0.3" stroke="#4ADE80" strokeWidth="1.4" />
    <path d="M7.5 9.5h8.5m0 0-2.3-2.2m2.3 2.2-2.3 2.2" stroke="#DCFCE7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16.5 14.5H8m0 0 2.3-2.2M8 14.5l2.3 2.2" stroke="#86EFAC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GatewayPrismLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon
      points="12,2.8 20,7.4 20,16.6 12,21.2 4,16.6 4,7.4"
      fill="#7E22CE"
      fillOpacity="0.32"
      stroke="#C084FC"
      strokeWidth="1.5"
    />
    <path d="M8 12h8M13.5 9.2 16.5 12l-3 2.8" stroke="#F3E8FF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LoadBalancerLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M4.5 12h5.2M9.7 12l6-5.5M9.7 12h6.8M9.7 12l6 5.5" stroke="#60A5FA" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="4.5" cy="12" r="2.2" fill="#3B82F6" stroke="#DBEAFE" strokeWidth="1.1" />
    <circle cx="17.8" cy="6.2" r="2.1" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="1.3" />
    <circle cx="18.6" cy="12" r="2.1" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="1.3" />
    <circle cx="17.8" cy="17.8" r="2.1" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="1.3" />
  </svg>
);

const TerraformLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon points="4,4.5 9.5,7.6 9.5,13.6 4,10.5" fill="#A855F7" />
    <polygon points="10.5,8.2 16,11.3 16,17.3 10.5,14.2" fill="#7E22CE" />
    <polygon points="10.5,15.1 16,18.2 16,22 10.5,18.9" fill="#9333EA" />
    <polygon points="17,11.3 21.5,8.8 21.5,14.8 17,17.3" fill="#C084FC" />
  </svg>
);

const GithubLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const CicdPipelineLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M6.5 12h11" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="5.5" cy="12" r="2.3" fill="#0369A1" stroke="#7DD3FC" strokeWidth="1.3" />
    <circle cx="12" cy="12" r="2.5" fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.4" />
    <circle cx="18.5" cy="12" r="2.3" fill="#059669" stroke="#6EE7B7" strokeWidth="1.3" />
    <path d="m11.2 10.7 2.2 1.3-2.2 1.3v-2.6Z" fill="#F8FAFC" />
  </svg>
);

const ReactClientLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
    <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.3" />
    <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.3" />
    <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.3" />
  </svg>
);

const NodeLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon
      points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
      fill="#166534"
      fillOpacity="0.6"
      stroke="#4ADE80"
      strokeWidth="1.4"
    />
    <path d="M9.5 14.8V9.2l5 5.6V9.2" stroke="#DCFCE7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PythonLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path d="M12 3.5c-3 0-3.5 1.3-3.5 2.7v2h3.8v.8H6.8C5 9 4 10.3 4 12.2s1 3.2 2.8 3.2h1.6v-2.2c0-1.6 1.3-2.9 3-2.9h4.1c1.3 0 2.3-1 2.3-2.3V6.2c0-1.4-.9-2.7-5.8-2.7Z" fill="#3B82F6" />
    <path d="M12 20.5c3 0 3.5-1.3 3.5-2.7v-2h-3.8V15h5.5c1.8 0 2.8-1.3 2.8-3.2s-1-3.2-2.8-3.2h-1.6v2.2c0 1.6-1.3 2.9-3 2.9H8.5c-1.3 0-2.3 1-2.3 2.3v1.8c0 1.4.9 2.7 5.8 2.7Z" fill="#FACC15" />
    <circle cx="10" cy="6.2" r="0.8" fill="#FFF" />
    <circle cx="14" cy="17.8" r="0.8" fill="#1E293B" />
  </svg>
);

const ServerlessLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" fill="#F59E0B" fillOpacity="0.2" stroke="#FBBF24" strokeWidth="1.4" />
    <path d="M8.5 7.5h2.2l4.8 9h-2.1l-1.9-3.7L9.2 16.5H7.1l3.3-5.6-1.9-3.4Z" fill="#FDE68A" />
  </svg>
);

const AiNeuralLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3L12 2.5Z"
      fill="#A855F7"
      fillOpacity="0.45"
      stroke="#E9D5FF"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="2" fill="#FAF5FF" />
  </svg>
);

const GpuChipLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="#BE123C" fillOpacity="0.35" stroke="#FDA4AF" strokeWidth="1.4" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#FB7185" />
    <path d="M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3" stroke="#FECDD3" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const WorkerGearLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="7" fill="#A16207" fillOpacity="0.25" stroke="#FACC15" strokeWidth="1.4" strokeDasharray="3.2 2.2" />
    <circle cx="12" cy="12" r="3" fill="#FEF08A" />
  </svg>
);

const VectorPrismLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon points="12,3 20,8 20,16 12,21 4,16 4,8" fill="#6366F1" fillOpacity="0.25" stroke="#A5B4FC" strokeWidth="1.4" />
    <path d="M12 3v9m0 0 8 4m-8-4-8 4" stroke="#C7D2FE" strokeWidth="1.2" />
    <circle cx="12" cy="12" r="1.8" fill="#E0E7FF" />
  </svg>
);

const StorageBucketLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <ellipse cx="12" cy="6.5" rx="7" ry="2.6" fill="#0D9488" fillOpacity="0.45" stroke="#5EEAD4" strokeWidth="1.3" />
    <path d="M5 6.5 6.6 18.2c.2 1.3 2.6 2.3 5.4 2.3s5.2-1 5.4-2.3L19 6.5" fill="#115E59" fillOpacity="0.45" stroke="#5EEAD4" strokeWidth="1.3" />
    <path d="M7.5 12.2c2.5 1 6.5 1 9 0" stroke="#99F6E4" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const SearchPrismLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="10.8" cy="10.8" r="6.3" fill="#0891B2" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="1.6" />
    <path d="M8 9.2h5.6M8 12h3.8" stroke="#A5F3FC" strokeWidth="1.4" strokeLinecap="round" />
    <path d="m15.6 15.6 4.4 4.4" stroke="#67E8F9" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const AuthShieldKeyLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12 2.8 19.5 6v5.7c0 4.5-3.2 8.4-7.5 9.6-4.3-1.2-7.5-5.1-7.5-9.6V6L12 2.8Z"
      fill="#B45309"
      fillOpacity="0.35"
      stroke="#FBBF24"
      strokeWidth="1.4"
    />
    <circle cx="12" cy="10.3" r="1.8" fill="#FEF3C7" />
    <path d="M12 12.1v3.4" stroke="#FEF3C7" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

const WafShieldLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M12 2.8 19.5 6v5.7c0 4.5-3.2 8.4-7.5 9.6-4.3-1.2-7.5-5.1-7.5-9.6V6L12 2.8Z"
      fill="#047857"
      fillOpacity="0.38"
      stroke="#34D399"
      strokeWidth="1.4"
    />
    <path d="M8 10h8M8 13.5h8M12 10v3.5" stroke="#A7F3D0" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const ObservabilityLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" fill="#EA580C" fillOpacity="0.2" stroke="#FB923C" strokeWidth="1.4" />
    <path d="M5.8 12.5h2.8l1.9-4.5 2.7 7.5 1.8-3.5h3.2" stroke="#FED7AA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MicroserviceCubeLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="#E11D48" fillOpacity="0.24" stroke="#FB7185" strokeWidth="1.4" />
    <path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="#FDA4AF" strokeWidth="1.3" />
  </svg>
);

const ClientBrowserLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <rect x="3" y="4.5" width="18" height="14" rx="2.5" fill="#3F3F46" fillOpacity="0.45" stroke="#D4D4D8" strokeWidth="1.4" />
    <path d="M3 8.5h18" stroke="#A1A1AA" strokeWidth="1.2" />
    <circle cx="5.8" cy="6.5" r="0.7" fill="#FB7185" />
    <circle cx="8" cy="6.5" r="0.7" fill="#FACC15" />
    <circle cx="10.2" cy="6.5" r="0.7" fill="#4ADE80" />
    <path d="M8.5 19.8h7" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const TYPE_LOGOS = {
  client: ClientBrowserLogo,
  mobile_app: Smartphone,
  desktop_client: Monitor,
  external_client: Globe2,
  dns: DnsLogo,
  cdn: CloudflareLogo,
  waf: WafShieldLogo,
  gateway: GatewayPrismLogo,
  loadbalancer: LoadBalancerLogo,
  reverse_proxy: ReverseProxyLogo,
  nat_gateway: ArrowUpRight,
  internet_gateway: LogIn,
  vpn: Shield,
  service_mesh: Share2,
  ingress: DoorOpen,
  circuit_breaker: Unplug,
  websocket: Wifi,
  web_server: PanelTop,
  application_server: ServerCog,
  backend_service: Server,
  compute: MicroserviceCubeLogo,
  microservice: MicroserviceCubeLogo,
  container: Box,
  serverless: ServerlessLogo,
  k8s: KubernetesLogo,
  graphql: GraphQLLogo,
  worker: WorkerGearLogo,
  scheduler: CalendarClock,
  etl: Filter,
  asg: TrendingUp,
  edge_worker: Zap,
  gpu: GpuChipLogo,
  monolith: Server,
  ai: AiNeuralLogo,
  database: PostgresLogo,
  read_replica: Copy,
  nosql: MongoLogo,
  document_database: FileText,
  wide_column_database: Rows3,
  database_shard: DatabaseBackup,
  graphdb: Share2,
  kv_store: Key,
  cache: RedisLogo,
  redis_cache: RedisLogo,
  memcached: MemoryStick,
  cdn_cache: Zap,
  vectordb: VectorPrismLogo,
  storage: StorageBucketLogo,
  file_storage: Folder,
  block_storage: Disc,
  shared_fs: FolderSync,
  datalake: Waves,
  analytics: BarChart3,
  search: SearchPrismLogo,
  elasticsearch_opensearch: SearchPrismLogo,
  timeseries: Clock,
  cdc: RefreshCw,
  queue: RabbitLogo,
  message_broker: Network,
  kafka: KafkaLogo,
  rabbitmq: RabbitLogo,
  event_bus: Share2,
  pubsub: Megaphone,
  dlq: Inbox,
  streaming: KafkaLogo,
  data_ingestion: Download,
  webhook: Send,
  media_server: Video,
  sse: Radio,
  notification: Bell,
  chat_server: MessageCircle,
  auth: AuthShieldKeyLogo,
  authorization_service: ShieldCheck,
  identity_provider: Fingerprint,
  oauth_sso_provider: KeyRound,
  observability: ObservabilityLogo,
  vault: Lock,
  kms: Key,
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
  vector_search: SearchPrismLogo,
  rag_pipeline: Workflow,
  ai_agent: Bot,
  model_training_inference: Cpu,
  feature_store: Table,
  ai_guardrails: ShieldCheck,
  model_registry: Archive,
  payment_gateway: CreditCard,
  email_sms: Mail,
  maps_geo: MapPin,
  cms: BookOpen,
  github: GithubLogo,
  cicd: CicdPipelineLogo,
  build_server: Hammer,
  registry: DockerLogo,
  deployment_manager: Rocket,
  terraform: TerraformLogo,
};

const TECH_OVERRIDE_TYPES = new Set([
  'client',
  'compute',
  'microservice',
  'monolith',
  'database',
  'read_replica',
  'nosql',
  'cache',
  'vectordb',
  'storage',
  'search',
  'queue',
  'streaming',
  'observability',
  'auth',
  'ai',
]);

const TECH_MATCHERS = [
  [/postgres|pg\b|postgresql/i, PostgresLogo],
  [/mongo/i, MongoLogo],
  [/redis|memcached/i, RedisLogo],
  [/kafka|redpanda/i, KafkaLogo],
  [/rabbit/i, RabbitLogo],
  [/k8s|kubernetes|eks|gke|aks/i, KubernetesLogo],
  [/docker|container/i, DockerLogo],
  [/graphql|apollo/i, GraphQLLogo],
  [/cloudflare/i, CloudflareLogo],
  [/nginx/i, ReverseProxyLogo],
  [/terraform|opentofu/i, TerraformLogo],
  [/github/i, GithubLogo],
  [/react|next\.?js/i, ReactClientLogo],
  [/node\.?js|express|nest/i, NodeLogo],
  [/python|fastapi|django|flask/i, PythonLogo],
  [/envoy|kong/i, GatewayPrismLogo],
  [/lambda|serverless/i, ServerlessLogo],
  [/elastic|opensearch|algolia/i, SearchPrismLogo],
  [/prometheus|grafana|datadog/i, ObservabilityLogo],
  [/s3|r2|gcs|minio|blob/i, StorageBucketLogo],
  [/pinecone|qdrant|weaviate|milvus|pgvector/i, VectorPrismLogo],
  [/openai|anthropic|gemini|llm|gpt|claude/i, AiNeuralLogo],
  [/auth0|keycloak|cognito|oauth|jwt|okta/i, AuthShieldKeyLogo],
];

export function resolveComponentLogo(type, technology = '', label = '') {
  if (TECH_OVERRIDE_TYPES.has(type)) {
    const haystack = `${technology} ${label}`.trim();
    for (const [pattern, Logo] of TECH_MATCHERS) {
      if (pattern.test(haystack)) {
        return Logo;
      }
    }
  }
  return TYPE_LOGOS[type] || MicroserviceCubeLogo;
}

export function ComponentLogo({ type, technology = '', label = '', className = 'h-6 w-6' }) {
  const Logo = resolveComponentLogo(type, technology, label);
  return <Logo className={className} />;
}
