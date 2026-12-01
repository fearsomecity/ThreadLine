import React from 'react';
import {
  Boxes,
  ShieldCheck,
  AlertCircle,
  Cpu,
  GitFork,
  Database,
  MessageSquare,
  Flame,
  Waves,
  Lock,
  Network,
  Sparkles,
} from 'lucide-react';

/**
 * Minimalist Architectural Icon System
 * Aesthetic: Clean, single-stroke geometric vectors with monochrome/subtle accents.
 */

export function MatteTopologiesIcon({ className = 'h-4 w-4' }) {
  return <Boxes className={className} strokeWidth={1.75} />;
}

export function MatteReliabilityIcon({ className = 'h-4 w-4' }) {
  return <ShieldCheck className={className} strokeWidth={1.75} />;
}

export function MatteAlertsIcon({ className = 'h-4 w-4' }) {
  return <AlertCircle className={className} strokeWidth={1.75} />;
}

export function MatteComputeIcon({ className = 'h-4 w-4' }) {
  return <Cpu className={className} strokeWidth={1.75} />;
}

export function MatteLinksIcon({ className = 'h-4 w-4' }) {
  return <GitFork className={className} strokeWidth={1.75} />;
}

export function MatteDatabaseIcon({ className = 'h-4 w-4' }) {
  return <Database className={className} strokeWidth={1.75} />;
}

export function MatteQueueIcon({ className = 'h-4 w-4' }) {
  return <MessageSquare className={className} strokeWidth={1.75} />;
}

export function MatteCacheIcon({ className = 'h-4 w-4' }) {
  return <Flame className={className} strokeWidth={1.75} />;
}

export function MatteStreamingIcon({ className = 'h-4 w-4' }) {
  return <Waves className={className} strokeWidth={1.75} />;
}

export function MatteSecurityIcon({ className = 'h-4 w-4' }) {
  return <Lock className={className} strokeWidth={1.75} />;
}

export function MatteGatewayIcon({ className = 'h-4 w-4' }) {
  return <Network className={className} strokeWidth={1.75} />;
}

export function MatteServerlessIcon({ className = 'h-4 w-4' }) {
  return <Sparkles className={className} strokeWidth={1.75} />;
}
