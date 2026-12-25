import { apiRequest } from './apiClient';

function persistSession(data) {
  if (!data?.token || !data?.user) return;
  localStorage.setItem('threadline_token', data.token);
  localStorage.setItem('threadline_user', JSON.stringify(data.user));
}

export const authApi = {
  async register(name, email, password) {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    persistSession(data);
    return data.user;
  },

  async login(email, password) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    persistSession(data);
    return data.user;
  },

  beginGoogleSignIn() {
    window.location.assign(`${(import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')}/auth/google`);
  },

  async exchangeGoogleCode(code) {
    const data = await apiRequest('/auth/oauth/exchange', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
    persistSession(data);
    return data.user;
  },

  async getMe() {
    const token = localStorage.getItem('threadline_token');
    if (!token) return null;
    try {
      const data = await apiRequest('/auth/me', { authenticated: true });
      return data.success ? data.user : null;
    } catch {
      return null;
    }
  },

  logout() {
    const authToken = localStorage.getItem('threadline_token');
    if (authToken) {
      apiRequest('/auth/logout', {
        method: 'POST',
        authenticated: true,
        keepalive: true,
      }).catch(() => {});
    }
    localStorage.removeItem('threadline_token');
    localStorage.removeItem('threadline_user');
  },
};
