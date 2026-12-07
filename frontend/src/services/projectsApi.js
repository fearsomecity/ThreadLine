const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

function getToken() {
  return localStorage.getItem('threadline_token');
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

export const projectsApi = {
  async getAll() {
    const res = await fetch(`${API_BASE}/projects`, { headers: authHeaders() });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Failed to load projects');
    return data.projects;
  },

  async create({ name, description, nodes, edges, template }) {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ name, description, nodes, edges, template }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Failed to create project');
    return data.project;
  },

  async update(id, { name, description, nodes, edges }) {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ name, description, nodes, edges }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Failed to update project');
    return data.project;
  },

  async remove(id) {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Failed to delete project');
    return true;
  },

  async share(id, isPublic = true, regenerate = false) {
    const res = await fetch(`${API_BASE}/projects/${id}/share`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ isPublic, regenerate }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Failed to update share settings');
    return data;
  },

  async getShared(token) {
    const res = await fetch(`${API_BASE}/projects/shared/${encodeURIComponent(token)}`);
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Shared diagram not found');
    return data.project;
  },
};
