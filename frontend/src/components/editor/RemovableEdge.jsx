import React, { useState } from 'react';
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  getSmoothStepPath,
  useReactFlow,
} from '@xyflow/react';
import { X } from 'lucide-react';

export function RemovableEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  selected,
  data,
}) {
  const { setEdges } = useReactFlow();
  const [isHovered, setIsHovered] = useState(false);

  const getPath = data?.layout === 'orthogonal' ? getSmoothStepPath : getBezierPath;
  const [edgePath, labelX, labelY] = getPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const onEdgeDelete = (evt) => {
    evt.stopPropagation();
    setEdges((edges) => edges.filter((edge) => edge.id !== id));
  };

  const showButton = selected || isHovered;

  return (
    <g
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="react-flow__edge group"
    >
      <BaseEdge
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          stroke: selected ? '#ef4444' : isHovered ? '#d4d4d4' : (style.stroke || '#737373'),
          strokeWidth: selected ? 2.5 : isHovered ? 2 : 1.5,
          transition: 'stroke 0.15s ease, stroke-width 0.15s ease',
        }}
        interactionWidth={24}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            pointerEvents: 'all',
          }}
          className="nodrag nopan select-none z-30"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {showButton && (
            <button
              type="button"
              onClick={onEdgeDelete}
              className="h-5 w-5 rounded-full bg-[#181818] border border-neutral-600 hover:border-red-500 bg-neutral-900 hover:bg-red-950/80 text-neutral-400 hover:text-red-300 flex items-center justify-center shadow-xl transition-all duration-150 transform hover:scale-125 cursor-pointer"
              title="Remove Connection (or press Delete/Backspace)"
            >
              <X className="h-3 w-3 stroke-[2.5]" />
            </button>
          )}
        </div>
      </EdgeLabelRenderer>
    </g>
  );
}
