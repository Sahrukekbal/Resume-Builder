const API_BASE = import.meta.env.VITE_API_URL || '/api';

const TOKEN_KEY = 'craftcv_token';
const USER_KEY = 'craftcv_user';
const LOCAL_DOCS_KEY = 'user_documents';

export function getStoredAuth() {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const rawUser = localStorage.getItem(USER_KEY);
    const user = rawUser ? JSON.parse(rawUser) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

export function saveAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isMongoId(id) {
  return typeof id === 'string' && /^[a-f\d]{24}$/i.test(id);
}

async function apiRequest(path, options = {}) {
  const { token } = getStoredAuth();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Cannot reach backend server. Make sure server is running on port 5000.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
}

export const authApi = {
  register: (payload) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  me: () => apiRequest('/auth/me'),
};

export const docsApi = {
  listAll: async () => {
    const [resumes, cvs] = await Promise.all([
      apiRequest('/resumes'),
      apiRequest('/cvs'),
    ]);
    return [...resumes, ...cvs];
  },

  saveDocument: ({ id, type, title, templateId, data }) => {
    const endpoint = type === 'cv' ? '/cvs' : '/resumes';
    const payload = JSON.stringify({ title, templateId, data });

    if (isMongoId(id)) {
      return apiRequest(`${endpoint}/${id}`, {
        method: 'PUT',
        body: payload,
      });
    }

    return apiRequest(endpoint, {
      method: 'POST',
      body: payload,
    });
  },

  duplicateDocument: (doc) => {
    const endpoint = doc.type === 'cv' ? '/cvs' : '/resumes';
    return apiRequest(`${endpoint}/${doc.id}/duplicate`, {
      method: 'POST',
    });
  },

  deleteDocument: (doc) => {
    const endpoint = doc.type === 'cv' ? '/cvs' : '/resumes';
    return apiRequest(`${endpoint}/${doc.id}`, {
      method: 'DELETE',
    });
  },
};

function sanitizeDocumentData(data) {
  if (!data) return {};
  return {
    ...data,
    education: (data.education || []).map((edu) => ({
      ...edu,
      subPoints: (edu.subPoints || []).map((p) => p.trim()).filter(Boolean),
    })),
    projects: (data.projects || []).map((proj) => ({
      ...proj,
      subPoints: (proj.subPoints || []).map((p) => p.trim()).filter(Boolean),
    })),
  };
}

/**
 * Shared save helper for ResumeBuilder and CvBuilder.
 * Saves to MongoDB Atlas when signed in, or falls back to localStorage in guest mode.
 */
export async function saveDocumentWithFallback({ id, type, title, templateId, data }) {
  const { token } = getStoredAuth();
  const cleanData = sanitizeDocumentData(data);

  if (token) {
    const saved = await docsApi.saveDocument({ id, type, title, templateId, data: cleanData });
    return { doc: saved, storage: 'cloud' };
  }

  const existingDocs = JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
  const docId = id || Date.now().toString();
  const savedDoc = {
    id: docId,
    type,
    title,
    templateId,
    data: cleanData,
    updatedAt: new Date().toLocaleDateString(),
  };

  const exists = existingDocs.some((d) => d.id === docId);
  const updatedDocs = exists
    ? existingDocs.map((d) => (d.id === docId ? savedDoc : d))
    : [savedDoc, ...existingDocs];

  localStorage.setItem(LOCAL_DOCS_KEY, JSON.stringify(updatedDocs));
  return { doc: savedDoc, storage: 'local' };
}
