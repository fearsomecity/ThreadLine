import { normalizeArchitectureGraph, normalizeProjectPayload } from '../src/utils/validation.js';

const validNode = {
  id: 'api-gateway',
  type: 'customNode',
  position: { x: 100, y: 160 },
  data: {
    label: 'API Gateway',
    type: 'gateway',
    technology: 'Envoy',
    instances: 2,
    rateLimited: true,
  },
};

describe('architecture payload validation', () => {
  it('accepts an intentionally empty graph so users can clear a canvas', () => {
    const result = normalizeProjectPayload({ nodes: [], edges: [] });
    expect(result.errors).toBeUndefined();
    expect(result.value).toEqual({ nodes: [], edges: [] });
  });

  it('rejects a dangling connection before it reaches MongoDB', () => {
    const result = normalizeArchitectureGraph([validNode], [{ id: 'bad-edge', source: 'api-gateway', target: 'missing' }]);
    expect(result.errors?.[0]).toMatch(/invalid component/i);
  });

  it('preserves supported node properties while bounding replica counts', () => {
    const result = normalizeArchitectureGraph(
      [{ ...validNode, data: { ...validNode.data, orientation: 'vertical' }, style: { width: 260 } }],
      []
    );
    expect(result.value.nodes[0]).toMatchObject({
      id: 'api-gateway',
      data: { instances: 2, orientation: 'vertical', rateLimited: true },
      style: { width: 260 },
    });
  });

  it('requires nodes and edges together on partial graph updates', () => {
    const result = normalizeProjectPayload({ nodes: [validNode] });
    expect(result.errors?.[0]).toMatch(/together/i);
  });

  it('preserves valid edge layout metadata while dropping unknown data fields', () => {
    const targetNode = { ...validNode, id: 'service-a' };
    const result = normalizeArchitectureGraph(
      [validNode, targetNode],
      [{ id: 'e1', source: 'api-gateway', target: 'service-a', data: { layout: 'orthogonal', extra: 'drop' } }]
    );
    expect(result.errors).toBeUndefined();
    expect(result.value.edges[0].data).toEqual({ layout: 'orthogonal' });
  });
});
