const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');

function token() {
  return localStorage.getItem('threadline_token');
}

/** A single API boundary with consistent JSON, timeout, and auth handling. */
export async function apiRequest(path, { authenticated = false, timeoutMs = 15_000, ...options } = {}) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  const headers = new Headers(options.headers || {});

  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  if (authenticated && token()) headers.set('Authorization', `Bearer ${token()}`);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.success === false) {
      if (authenticated && response.status === 401) {
        localStorage.removeItem('threadline_token');
        localStorage.removeItem('threadline_user');
        window.dispatchEvent(new CustomEvent('threadline:session-expired'));
      }
      const error = new Error(data.message || `Request failed (${response.status}).`);
      error.status = response.status;
      error.code = data.error;
      throw error;
    }
    return data;
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The request timed out. Please try again.');
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

export { API_BASE };
