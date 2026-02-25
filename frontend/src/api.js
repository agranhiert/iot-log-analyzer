// frontend/src/api.js
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:8000";

const TOKEN_KEY = "token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { token, method = "GET", body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 || res.status === 403) {
    clearToken();
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `HTTP ${res.status}`);
  }

  // 204/empty
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export const api = {
  login: (email, password) =>
    request("/auth/login", { method: "POST", body: { email, password } }),

  register: (email, password) =>
    request("/auth/register", { method: "POST", body: { email, password } }),

  me: (token) => request("/auth/me", { token }),

  listDevices: (token) => request("/devices", { token }),

  createDevice: (token, data) =>
    request("/devices", { token, method: "POST", body: data }),

  listEvents: (token, filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== "" && v !== null && v !== undefined) params.set(k, String(v));
    });
    const qs = params.toString();
    return request(`/events${qs ? `?${qs}` : ""}`, { token });
  },

  createEvent: (token, data) =>
    request("/events", { token, method: "POST", body: data }),
};