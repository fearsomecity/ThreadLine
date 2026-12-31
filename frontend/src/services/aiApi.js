import { apiRequest } from './apiClient';

export const aiApi = {
  async teach({
    question,
    projectName,
    nodes,
    edges,
    findings,
    selectedNode,
    history,
    attachments = [],
    mode = 'architect',
    scaleTarget = '100k',
  }) {
    const data = await apiRequest('/ai/teach', {
      method: 'POST',
      authenticated: true,
      timeoutMs: 60_000,
      body: JSON.stringify({
        question,
        projectName,
        nodes,
        edges,
        findings,
        selectedNode,
        history,
        attachments: attachments.map(({ name, mimeType, data: base64 }) => ({
          name,
          mimeType,
          data: base64,
        })),
        mode,
        scaleTarget,
      }),
    });

    return {
      mode: data.mode || mode,
      scaleTarget: data.scaleTarget || scaleTarget,
      reply: data.reply,
      actionType: data.actionType || 'none',
      nodes: data.nodes || [],
      edges: data.edges || [],
      diff: data.diff || null,
      score: data.score || null,
      capacityEstimate: data.capacityEstimate || null,
      flawsFound: data.flawsFound || [],
      tradeoffs: data.tradeoffs || [],
      followUps: data.followUps || [],
    };
  },
};
