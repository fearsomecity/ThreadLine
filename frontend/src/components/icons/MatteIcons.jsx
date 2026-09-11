import React from 'react';

/**
 * Threadline Matte Colorful Icon System
 * Aesthetic: Flat, tactile, dual-tone geometric surfaces with rich matte pigmentation.
 * Zero neon glow, zero bloom shadows, crisp high-contrast silhouettes.
 */

// 1. Active Topologies: Layered isometric architectural blocks
export function MatteTopologiesIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Lower block */}
      <path d="M12 15.5L4 11.2L12 7L20 11.2L12 15.5Z" fill="#3B82F6" />
      <path d="M4 11.2L12 15.5V21L4 16.7V11.2Z" fill="#1D4ED8" />
      <path d="M20 11.2L12 15.5V21L20 16.7V11.2Z" fill="#2563EB" />
      {/* Top floating accent cube */}
      <path d="M12 2.5L7 5.2L12 8L17 5.2L12 2.5Z" fill="#93C5FD" />
      <path d="M7 5.2L12 8V12.5L7 9.7V5.2Z" fill="#60A5FA" />
      <path d="M17 5.2L12 8V12.5L17 9.7V5.2Z" fill="#3B82F6" />
    </svg>
  );
}

// 2. Reliability Verification: 3-Node Fault-Tolerant Quorum Cluster (High-Availability & Zero-SPOF)
export function MatteReliabilityIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Bus interconnect links (Triad mesh) */}
      <path
        d="M12 5L19 17.5H5L12 5Z"
        stroke="#065F46"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 5L19 17.5H5L12 5Z"
        stroke="#34D399"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Central consensus nexus */}
      <circle cx="12" cy="13.2" r="2.2" fill="#047857" />
      <circle cx="12" cy="13.2" r="1.1" fill="#A7F3D0" />

      {/* Primary Leader Node (Top) */}
      <circle cx="12" cy="5" r="3.2" fill="#059669" />
      <circle cx="12" cy="5" r="1.5" fill="#ECFDF5" />

      {/* Standby Replica 1 (Bottom Left) */}
      <circle cx="5" cy="17.5" r="2.8" fill="#10B981" />
      <circle cx="5" cy="17.5" r="1.3" fill="#ECFDF5" />

      {/* Standby Replica 2 (Bottom Right) */}
      <circle cx="19" cy="17.5" r="2.8" fill="#10B981" />
      <circle cx="19" cy="17.5" r="1.3" fill="#ECFDF5" />
    </svg>
  );
}

// 3. Resilience Alerts: Matte marigold warning octagon with solid exclamation
export function MatteAlertsIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Solid matte amber badge */}
      <polygon
        points="7.86,2 16.14,2 22,7.86 22,16.14 16.14,22 7.86,22 2,16.14 2,7.86"
        fill="#D97706"
      />
      {/* Inner faceted plate */}
      <polygon
        points="8.4,4 15.6,4 20,8.4 20,15.6 15.6,20 8.4,20 4,15.6 4,8.4"
        fill="#F59E0B"
      />
      {/* Exclamation point stem */}
      <rect x="10.75" y="7.5" width="2.5" height="6.5" rx="1.2" fill="#78350F" />
      {/* Exclamation dot */}
      <circle cx="12" cy="16.5" r="1.4" fill="#78350F" />
    </svg>
  );
}

// 4. Components / Compute: Matte azure microservice die
export function MatteComputeIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Outer pins */}
      <rect x="7" y="1" width="2" height="3" rx="0.5" fill="#64748B" />
      <rect x="11" y="1" width="2" height="3" rx="0.5" fill="#64748B" />
      <rect x="15" y="1" width="2" height="3" rx="0.5" fill="#64748B" />
      <rect x="7" y="20" width="2" height="3" rx="0.5" fill="#64748B" />
      <rect x="11" y="20" width="2" height="3" rx="0.5" fill="#64748B" />
      <rect x="15" y="20" width="2" height="3" rx="0.5" fill="#64748B" />
      <rect x="1" y="7" width="3" height="2" rx="0.5" fill="#64748B" />
      <rect x="1" y="11" width="3" height="2" rx="0.5" fill="#64748B" />
      <rect x="1" y="15" width="3" height="2" rx="0.5" fill="#64748B" />
      <rect x="20" y="7" width="3" height="2" rx="0.5" fill="#64748B" />
      <rect x="20" y="11" width="3" height="2" rx="0.5" fill="#64748B" />
      <rect x="20" y="15" width="3" height="2" rx="0.5" fill="#64748B" />
      {/* Chip base */}
      <rect x="4" y="4" width="16" height="16" rx="3" fill="#1E293B" />
      {/* Silicon die */}
      <rect x="7" y="7" width="10" height="10" rx="2" fill="#0EA5E9" />
      {/* Core accent */}
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#E0F2FE" />
    </svg>
  );
}

// 5. Links / Topology Edges: Matte violet topology node junction
export function MatteLinksIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M7 7L17 7M7 7L17 17M7 7V17" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="6" cy="6" r="3.5" fill="#8B5CF6" />
      <circle cx="6" cy="6" r="1.5" fill="#EDE9FE" />
      <circle cx="18" cy="6" r="3.5" fill="#A78BFA" />
      <circle cx="18" cy="6" r="1.5" fill="#EDE9FE" />
      <circle cx="18" cy="18" r="3.5" fill="#6D28D9" />
      <circle cx="18" cy="18" r="1.5" fill="#EDE9FE" />
    </svg>
  );
}

// 6. Database / Storage: Matte coral stacked cylindrical disks
export function MatteDatabaseIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Bottom disk */}
      <path d="M4 16C4 18.2 7.6 20 12 20C16.4 20 20 18.2 20 16V18C20 20.2 16.4 22 12 22C7.6 22 4 20.2 4 18V16Z" fill="#BE123C" />
      <ellipse cx="12" cy="16" rx="8" ry="2.8" fill="#E11D48" />
      {/* Middle disk */}
      <path d="M4 10C4 12.2 7.6 14 12 14C16.4 14 20 12.2 20 10V12C20 14.2 16.4 16 12 16C7.6 16 4 14.2 4 12V10Z" fill="#BE123C" />
      <ellipse cx="12" cy="10" rx="8" ry="2.8" fill="#F43F5E" />
      {/* Top disk */}
      <path d="M4 4C4 6.2 7.6 8 12 8C16.4 8 20 6.2 20 4V6C20 8.2 16.4 10 12 10C7.6 10 4 8.2 4 6V4Z" fill="#BE123C" />
      <ellipse cx="12" cy="4.5" rx="8" ry="2.8" fill="#FB7185" />
      <ellipse cx="12" cy="4.5" rx="4" ry="1.4" fill="#FFE4E6" />
    </svg>
  );
}

// 7. Queue / Messaging: Matte warm amber pipeline block
export function MatteQueueIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="2" y="6" width="5.5" height="12" rx="2" fill="#D97706" />
      <rect x="9.25" y="6" width="5.5" height="12" rx="2" fill="#F59E0B" />
      <rect x="16.5" y="6" width="5.5" height="12" rx="2" fill="#FBBF24" />
      <circle cx="4.75" cy="12" r="1" fill="#FFFBEB" />
      <circle cx="12" cy="12" r="1" fill="#78350F" />
      <circle cx="19.25" cy="12" r="1" fill="#78350F" />
    </svg>
  );
}

// 8. Cache / Fast Memory: Matte sunset orange flame/bolt
export function MatteCacheIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
        fill="#EA580C"
      />
      <path
        d="M12.5 4.5L5.5 13H11.5L11 18.5L17.5 11H12.5L12.5 4.5Z"
        fill="#FB923C"
      />
    </svg>
  );
}

// 9. Streaming / Kafka: Matte cyan dual wave
export function MatteStreamingIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M2 8C5 5 9 5 12 8C15 11 19 11 22 8"
        stroke="#06B6D4"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M2 16C5 13 9 13 12 16C15 19 19 19 22 16"
        stroke="#22D3EE"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// 10. Security / Auth: Matte indigo/purple lock
export function MatteSecurityIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M6 10V7C6 3.7 8.7 1 12 1C15.3 1 18 3.7 18 7V10"
        stroke="#94A3B8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="4" y="9" width="16" height="13" rx="3.5" fill="#7C3AED" />
      <rect x="6" y="11" width="12" height="9" rx="2" fill="#8B5CF6" />
      <circle cx="12" cy="15" r="1.75" fill="#EDE9FE" />
      <rect x="11.25" y="15" width="1.5" height="3" fill="#EDE9FE" />
    </svg>
  );
}

// 11. Gateway / Network: Matte emerald route junction
export function MatteGatewayIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="3" y="3" width="7" height="7" rx="2" fill="#059669" />
      <rect x="14" y="3" width="7" height="7" rx="2" fill="#10B981" />
      <rect x="8.5" y="14" width="7" height="7" rx="2" fill="#34D399" />
      <path d="M6.5 10V12H17.5V10M12 12V14" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// 12. Serverless / Cloud Functions: Matte gold spark
export function MatteServerlessIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        fill="#F59E0B"
      />
      <path
        d="M12 5.5L13.4 10.6L18.5 12L13.4 13.4L12 18.5L10.6 13.4L5.5 12L10.6 10.6L12 5.5Z"
        fill="#FDE68A"
      />
    </svg>
  );
}
