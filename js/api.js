// NeoOS frontend API client. Start backend from the backend folder before login.
const NEOOS_API_BASE = 'http://127.0.0.1:5001/api';
const NeoOSAPI = {
  token() { return sessionStorage.getItem('neoosToken') || localStorage.getItem('neoosToken'); },
  async request(path, options = {}) {
    const headers = { ...(options.headers || {}) };
    const token = this.token(); if (token) headers.Authorization = `Bearer ${token}`;
    if (options.body && !(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
    let response;
    try { response = await fetch(NEOOS_API_BASE + path, { ...options, headers }); }
    catch (_) { throw new Error('Cannot reach NeoOS API. Start backend with npm run dev and confirm MongoDB is running.'); }
    let data = {}; try { data = await response.json(); } catch (_) {}
    if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
    return data;
  },
  get(path) { return this.request(path); },
  post(path, body) { return this.request(path, { method: 'POST', body: JSON.stringify(body) }); },
  put(path, body) { return this.request(path, { method: 'PUT', body: JSON.stringify(body) }); },
  patch(path, body) { return this.request(path, { method: 'PATCH', body: JSON.stringify(body) }); },
  delete(path) { return this.request(path, { method: 'DELETE' }); },
  logout() { sessionStorage.removeItem('neoosToken'); sessionStorage.removeItem('neoosUser'); localStorage.removeItem('neoosToken'); localStorage.removeItem('neoosUser'); }
};
