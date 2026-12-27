import dagre from '@dagrejs/dagre';

const DEFAULT_NODE_WIDTH = 176;
const DEFAULT_NODE_HEIGHT = 104;
const DEFAULT_CONTAINER_WIDTH = 420;
const DEFAULT_CONTAINER_HEIGHT = 280;

function getNodeSize(node) {
  const fallbackWidth = node.type === 'containerNode'
    ? DEFAULT_CONTAINER_WIDTH
    : DEFAULT_NODE_WIDTH;
  const fallbackHeight = node.type === 'containerNode'
    ? DEFAULT_CONTAINER_HEIGHT
    : DEFAULT_NODE_HEIGHT;
  const width = Number(node.measured?.width || node.width || node.style?.width || fallbackWidth);
  const height = Number(node.measured?.height || node.height || node.style?.height || fallbackHeight);

  return {
    width: Number.isFinite(width) && width > 0 ? width : fallbackWidth,
    height: Number.isFinite(height) && height > 0 ? height : fallbackHeight,
  };
}

export function autoLayoutGraph(nodes, edges) {
  if (nodes.length === 0) {
    return { nodes, edges };
  }

  const graph = new dagre.graphlib.Graph({ compound: true, multigraph: true })
    .setGraph({
      rankdir: 'LR',
      nodesep: 56,
      ranksep: 120,
      edgesep: 36,
      marginx: 48,
      marginy: 48,
    })
    .setDefaultEdgeLabel(() => ({}));
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const sizesById = new Map();

  nodes.forEach((node) => {
    const size = getNodeSize(node);
    sizesById.set(node.id, size);
    graph.setNode(node.id, size);
  });

  nodes.forEach((node) => {
    if (node.parentId && nodesById.has(node.parentId)) {
      graph.setParent(node.id, node.parentId);
    }
  });

  edges.forEach((edge, index) => {
    if (nodesById.has(edge.source) && nodesById.has(edge.target)) {
      graph.setEdge(edge.source, edge.target, {}, edge.id || `layout-edge-${index}`);
    }
  });

  dagre.layout(graph);

  const layoutNodes = nodes.map((node) => {
    const layout = graph.node(node.id);
    const size = sizesById.get(node.id);
    const parentId = node.parentId && nodesById.has(node.parentId) ? node.parentId : null;

    if (parentId) {
      const parentLayout = graph.node(parentId);
      const parentSize = sizesById.get(parentId);
      const parentWidth = Math.max(parentSize.width, parentLayout.width);
      const parentHeight = Math.max(parentSize.height, parentLayout.height);

      return {
        ...node,
        position: {
          x: parentWidth / 2 + layout.x - parentLayout.x - size.width / 2,
          y: parentHeight / 2 + layout.y - parentLayout.y - size.height / 2,
        },
      };
    }

    if (node.type === 'containerNode') {
      const width = Math.max(size.width, layout.width);
      const height = Math.max(size.height, layout.height);

      return {
        ...node,
        position: {
          x: layout.x - width / 2,
          y: layout.y - height / 2,
        },
        style: {
          ...node.style,
          width,
          height,
        },
      };
    }

    return {
      ...node,
      position: {
        x: layout.x - size.width / 2,
        y: layout.y - size.height / 2,
      },
    };
  });

  const layoutEdges = edges.map((edge) => ({
    ...edge,
    data: {
      ...edge.data,
      layout: 'orthogonal',
    },
  }));

  return { nodes: layoutNodes, edges: layoutEdges };
}
