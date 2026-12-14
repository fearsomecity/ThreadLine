import { apiRequest } from './apiClient';

export const aiApi = {
  async teach({ question, projectName, nodes, edges, findings, selectedNode, history }) {
    const data = await apiRequest('/ai/teach', {
      method: 'POST',
      authenticated: true,
      timeoutMs: 45_000,
      body: JSON.stringify({
        question,
        projectName,
        nodes,
        edges,
        findings,
        selectedNode,
        history,
      }),
    });

    return {
      reply: data.reply,
      actionType: data.actionType || 'none',
      nodes: data.nodes || [],
      edges: data.edges || [],
      flawsFound: data.flawsFound || [],
    };
  },
};
