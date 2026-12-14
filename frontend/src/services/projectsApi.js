import { apiRequest } from './apiClient';

export const projectsApi = {
  async getAll() {
    const data = await apiRequest('/projects', { authenticated: true });
    return data.projects;
  },

  async create({ name, description, nodes, edges, template }) {
    const data = await apiRequest('/projects', {
      method: 'POST',
      authenticated: true,
      body: JSON.stringify({ name, description, nodes, edges, template }),
    });
    return data.project;
  },

  async update(id, { name, description, nodes, edges }) {
    const data = await apiRequest(`/projects/${id}`, {
      method: 'PUT',
      authenticated: true,
      body: JSON.stringify({ name, description, nodes, edges }),
    });
    return data.project;
  },

  async remove(id) {
    await apiRequest(`/projects/${id}`, {
      method: 'DELETE',
      authenticated: true,
    });
    return true;
  },

  async share(id, isPublic = true, regenerate = false) {
    return apiRequest(`/projects/${id}/share`, {
      method: 'POST',
      authenticated: true,
      body: JSON.stringify({ isPublic, regenerate }),
    });
  },

  async getShared(token) {
    const data = await apiRequest(`/projects/shared/${encodeURIComponent(token)}`);
    return data.project;
  },
};
