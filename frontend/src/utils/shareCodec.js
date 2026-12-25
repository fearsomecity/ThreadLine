/**
 * URL-safe Base64 encoder/decoder for self-contained read-only share links.
 */

const MAX_SHARE_TOKEN_LENGTH = 200_000;
const MAX_SHARED_NODES = 500;
const MAX_SHARED_EDGES = 1_500;

export function encodeSharePayload(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `data_${base64}`;
}

export function decodeSharePayload(token) {
  if (typeof token !== 'string' || !token.startsWith('data_') || token.length > MAX_SHARE_TOKEN_LENGTH) {
    return null;
  }

  try {
    const base64 = token.slice(5).replace(/-/g, '+').replace(/_/g, '/');
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) return null;

    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json);

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) return null;
    if (parsed.nodes.length > MAX_SHARED_NODES || parsed.edges.length > MAX_SHARED_EDGES) return null;

    return {
      name: typeof parsed.name === 'string' ? parsed.name.slice(0, 120) : 'Shared Architecture',
      description: typeof parsed.description === 'string' ? parsed.description.slice(0, 2_000) : '',
      template: typeof parsed.template === 'string' ? parsed.template.slice(0, 64) : 'blank',
      nodes: parsed.nodes,
      edges: parsed.edges,
    };
  } catch {
    return null;
  }
}
