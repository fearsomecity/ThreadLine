import React, { useMemo } from 'react';

/**
 * SchematicPreview: Renders an authentic, vector-grade architectural blueprint
 * preview for a system topology. Uses real nodes/edges if available, or generates
 * an elegant template-specific circuit graph.
 */
export function SchematicPreview({ project, className = '' }) {
  const nodes = project?.diagram?.nodes || project?.nodes || [];
  const edges = project?.diagram?.edges || project?.edges || [];

  // Compute visual graph layout mapped to a 340 x 110 viewport
  const { previewNodes, previewEdges } = useMemo(() => {
    if (nodes.length > 0) {
      // Find bounding box
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      nodes.forEach((n) => {
        const x = n.position?.x ?? 0;
        const y = n.position?.y ?? 0;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      });

      const spanX = Math.max(maxX - minX, 100);
      const spanY = Math.max(maxY - minY, 60);

      const paddingX = 36;
      const paddingY = 24;
      const targetW = 340 - paddingX * 2;
      const targetH = 110 - paddingY * 2;

      const mappedNodes = nodes.slice(0, 10).map((n, idx) => {
        const rawX = n.position?.x ?? (idx * 60);
        const rawY = n.position?.y ?? 40;
        const nx = paddingX + ((rawX - minX) / spanX) * targetW;
        const ny = paddingY + ((rawY - minY) / spanY) * targetH;
        
        // Determine node type color & icon style
        const type = (n.data?.type || n.type || '').toLowerCase();
        let color = '#38bdf8'; // sky/compute
        if (type.includes('db') || type.includes('data') || type.includes('storage')) color = '#f43f5e';
        else if (type.includes('gateway') || type.includes('api') || type.includes('cdn')) color = '#10b981';
        else if (type.includes('queue') || type.includes('kafka') || type.includes('stream')) color = '#f59e0b';
        else if (type.includes('cache') || type.includes('redis')) color = '#fb923c';
        else if (type.includes('auth') || type.includes('sec')) color = '#a855f7';

        return {
          id: n.id || `node-${idx}`,
          x: Math.round(nx),
          y: Math.round(ny),
          label: n.data?.label || n.data?.technology || `N${idx + 1}`,
          color,
          isLeader: idx === 0,
        };
      });

      const nodeMap = new Map(mappedNodes.map((n) => [n.id, n]));

      // Map edges that have both source & target in our subset
      const mappedEdges = edges
        .map((e) => {
          const s = nodeMap.get(e.source);
          const t = nodeMap.get(e.target);
          if (s && t) return { id: e.id, x1: s.x, y1: s.y, x2: t.x, y2: t.y };
          return null;
        })
        .filter(Boolean);

      // If no explicit edges exist, connect nearest neighbors in sequence for a coherent schematic
      if (mappedEdges.length === 0 && mappedNodes.length > 1) {
        for (let i = 0; i < mappedNodes.length - 1; i++) {
          mappedEdges.push({
            id: `edge-${i}`,
            x1: mappedNodes[i].x,
            y1: mappedNodes[i].y,
            x2: mappedNodes[i + 1].x,
            y2: mappedNodes[i + 1].y,
          });
        }
      }

      return { previewNodes: mappedNodes, previewEdges: mappedEdges };
    }

    // Fallback template schematics for empty or new projects
    const tmpl = project?.template || 'blank';
    if (tmpl === '3-tier') {
      const pNodes = [
        { id: 'c1', x: 38, y: 55, label: 'Client', color: '#38bdf8' },
        { id: 'c2', x: 110, y: 55, label: 'Edge CDN', color: '#10b981' },
        { id: 'c3', x: 180, y: 55, label: 'API Gateway', color: '#10b981' },
        { id: 'c4', x: 250, y: 35, label: 'Cluster App', color: '#38bdf8' },
        { id: 'c5', x: 250, y: 75, label: 'Redis Cache', color: '#fb923c' },
        { id: 'c6', x: 310, y: 55, label: 'Postgres DB', color: '#f43f5e' },
      ];
      const pEdges = [
        { id: 'e1', x1: 38, y1: 55, x2: 110, y2: 55 },
        { id: 'e2', x1: 110, y1: 55, x2: 180, y2: 55 },
        { id: 'e3', x1: 180, y1: 55, x2: 250, y2: 35 },
        { id: 'e4', x1: 180, y1: 55, x2: 250, y2: 75 },
        { id: 'e5', x1: 250, y1: 35, x2: 310, y2: 55 },
      ];
      return { previewNodes: pNodes, previewEdges: pEdges };
    }

    if (tmpl === 'event-driven') {
      const pNodes = [
        { id: 'e1', x: 45, y: 55, label: 'Producers', color: '#38bdf8' },
        { id: 'e2', x: 150, y: 55, label: 'Kafka Cluster', color: '#f59e0b' },
        { id: 'e3', x: 260, y: 30, label: 'Worker Alpha', color: '#10b981' },
        { id: 'e4', x: 260, y: 80, label: 'Worker Beta', color: '#10b981' },
        { id: 'e5', x: 315, y: 55, label: 'Sink DB', color: '#f43f5e' },
      ];
      const pEdges = [
        { id: 'ed1', x1: 45, y1: 55, x2: 150, y2: 55 },
        { id: 'ed2', x1: 150, y1: 55, x2: 260, y2: 30 },
        { id: 'ed3', x1: 150, y1: 55, x2: 260, y2: 80 },
        { id: 'ed4', x1: 260, y1: 30, x2: 315, y2: 55 },
        { id: 'ed5', x1: 260, y1: 80, x2: 315, y2: 55 },
      ];
      return { previewNodes: pNodes, previewEdges: pEdges };
    }

    // Default minimalist schematic grid with central unmapped node
    return {
      previewNodes: [
        { id: 'b1', x: 170, y: 55, label: 'Init Canvas', color: '#94a3b8' },
      ],
      previewEdges: [],
    };
  }, [nodes, edges, project?.template]);

  return (
    <div
      className={`relative w-full h-28 rounded-xl overflow-hidden bg-[#0a0a0c] border border-white/[0.06] select-none group-hover:border-white/15 transition-colors ${className}`}
    >
      {/* Precision Blueprint Grid */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20 group-hover:opacity-30 transition-opacity"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid-pattern" width="16" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M 16 0 L 0 0 0 16"
              fill="none"
              stroke="rgba(255, 255, 255, 0.18)"
              strokeWidth="0.5"
            />
            <circle cx="0" cy="0" r="0.8" fill="rgba(255, 255, 255, 0.4)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>

      {/* Ambient glow accent behind topology */}
      <div className="absolute inset-0 bg-radial from-white/[0.03] via-transparent to-transparent pointer-events-none" />

      {/* Top right schematic coordinate watermark */}
      <div className="absolute top-2 right-2.5 flex items-center gap-1 text-[9px] font-mono tracking-widest text-neutral-600 uppercase pointer-events-none">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500/60 animate-pulse" />
        <span>TOPOLOGY.CAD</span>
      </div>

      {/* Vector Schematic Nodes & Bus Traces */}
      <svg
        viewBox="0 0 340 110"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full relative z-10"
      >
        <defs>
          <linearGradient id="edgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.35)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
          </linearGradient>
        </defs>

        {/* Bus Interconnect Edges */}
        {previewEdges.map((e) => {
          const dx = e.x2 - e.x1;
          const dy = e.y2 - e.y1;
          // Smooth bezier curve between nodes
          const cx1 = e.x1 + dx * 0.45;
          const cy1 = e.y1;
          const cx2 = e.x1 + dx * 0.55;
          const cy2 = e.y2;
          const pathD = `M ${e.x1} ${e.y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${e.x2} ${e.y2}`;

          return (
            <g key={e.id}>
              {/* Outer trace line */}
              <path
                d={pathD}
                fill="none"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Animated trace glow line */}
              <path
                d={pathD}
                fill="none"
                stroke="url(#edgeGradient)"
                strokeWidth="1"
                strokeDasharray="4, 6"
                className="opacity-70"
              />
            </g>
          );
        })}

        {/* Topology Node Glyphs */}
        {previewNodes.map((n) => (
          <g key={n.id} className="transition-transform duration-200">
            {/* Soft glow halo */}
            <circle
              cx={n.x}
              cy={n.y}
              r="9"
              fill={n.color}
              className="opacity-15 group-hover:opacity-30 transition-opacity"
            />
            {/* Outer precision ring */}
            <circle
              cx={n.x}
              cy={n.y}
              r="6.5"
              fill="#121316"
              stroke={n.color}
              strokeWidth="1.4"
            />
            {/* Inner core dielectric dot */}
            <circle
              cx={n.x}
              cy={n.y}
              r="2.5"
              fill={n.color}
            />
            {/* Micro label */}
            <text
              x={n.x}
              y={n.y > 60 ? n.y - 10 : n.y + 14}
              textAnchor="middle"
              className="text-[7.5px] font-mono fill-neutral-400 select-none tracking-tighter"
            >
              {n.label?.length > 10 ? `${n.label.slice(0, 9)}…` : n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
