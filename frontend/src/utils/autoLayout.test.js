import assert from 'node:assert/strict';
import test from 'node:test';
import { autoLayoutGraph } from './autoLayout.js';

test('lays out connected nodes from left to right and marks edges orthogonal', () => {
  const nodes = [
    { id: 'client', position: { x: 400, y: 300 } },
    { id: 'service', position: { x: 100, y: 100 } },
    { id: 'database', position: { x: -100, y: 200 } },
  ];
  const edges = [
    { id: 'request', source: 'client', target: 'service' },
    { id: 'query', source: 'service', target: 'database' },
  ];

  const result = autoLayoutGraph(nodes, edges);
  const positions = new Map(result.nodes.map((node) => [node.id, node.position]));

  assert.ok(positions.get('client').x < positions.get('service').x);
  assert.ok(positions.get('service').x < positions.get('database').x);
  assert.ok(result.edges.every((edge) => edge.data.layout === 'orthogonal'));
});

test('keeps child nodes inside their laid-out container', () => {
  const nodes = [
    {
      id: 'container',
      type: 'containerNode',
      position: { x: 0, y: 0 },
      style: { width: 420, height: 280 },
    },
    {
      id: 'child',
      parentId: 'container',
      position: { x: 900, y: 900 },
    },
    { id: 'outside', position: { x: 1200, y: 200 } },
  ];

  const result = autoLayoutGraph(nodes, [{ id: 'flow', source: 'child', target: 'outside' }]);
  const container = result.nodes.find((node) => node.id === 'container');
  const child = result.nodes.find((node) => node.id === 'child');

  assert.ok(child.position.x >= 0);
  assert.ok(child.position.y >= 0);
  assert.ok(child.position.x + 176 <= container.style.width);
  assert.ok(child.position.y + 104 <= container.style.height);
});

test('handles cycles and empty graphs', () => {
  const nodes = [
    { id: 'first', position: { x: 0, y: 0 } },
    { id: 'second', position: { x: 0, y: 0 } },
  ];
  const edges = [
    { id: 'forward', source: 'first', target: 'second' },
    { id: 'back', source: 'second', target: 'first' },
  ];

  assert.equal(autoLayoutGraph([], []).nodes.length, 0);
  assert.equal(autoLayoutGraph(nodes, edges).nodes.length, 2);
});
