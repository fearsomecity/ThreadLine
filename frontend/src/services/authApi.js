const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export const authApi = {
  async register(name, email, password) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Registration failed');
    }
    if (data.token) {
      localStorage.setItem('threadline_token', data.token);
      localStorage.setItem('threadline_user', JSON.stringify(data.user));
    }
    return data.user;
  },

  async login(email, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Login failed');
    }
    if (data.token) {
      localStorage.setItem('threadline_token', data.token);
      localStorage.setItem('threadline_user', JSON.stringify(data.user));
    }
    return data.user;
  },


  async getMe() {
    const token = localStorage.getItem('threadline_token');
    if (!token) return null;
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      return data.success ? data.user : null;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem('threadline_token');
    localStorage.removeItem('threadline_user');
  },
};
