const DEFAULT_API_BASE =
  import.meta.env.VITE_AALY_API_BASE_URL ||
  'https://api.aaly.io/arunachalam_organization/arunachalam_portfolio';

const SESSION_KEY = 'aaly_portfolio_session_v1';

export function getApiBaseUrl() {
  return DEFAULT_API_BASE;
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

async function parseResponse(res) {
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }
  if (!res.ok) {
    const msg =
      data?.message ||
      data?.error?.message ||
      data?.error ||
      `Request failed (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

// ---------- Public Endpoints (No Login Required) ----------

export async function fetchPublicPortfolio() {
  const res = await fetch(`${getApiBaseUrl()}/site_profiles/public`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  return parseResponse(res);
}

export async function fetchPublicResume() {
  const res = await fetch(`${getApiBaseUrl()}/site_profiles/resume`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  return parseResponse(res);
}

export async function submitContactMessage(payload) {
  const res = await fetch(`${getApiBaseUrl()}/contact_messages/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

// ---------- Auth Endpoints ----------

export async function signIn(email, password) {
  const res = await fetch(`${getApiBaseUrl()}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await parseResponse(res);
  const session = {
    jwt: data.accessToken || data.jwt || data.token,
    refreshToken: data.refreshToken,
    user: data.user,
    tenantId: data.tenantId,
  };
  saveSession(session);
  return session;
}

export async function refreshSession() {
  const current = getStoredSession();
  if (!current?.refreshToken) return null;
  const res = await fetch(`${getApiBaseUrl()}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ refreshToken: current.refreshToken }),
  });
  if (!res.ok) {
    saveSession(null);
    return null;
  }
  const data = await res.json();
  const next = {
    ...current,
    jwt: data.accessToken || data.jwt || data.token,
    refreshToken: data.refreshToken || current.refreshToken,
  };
  saveSession(next);
  return next;
}

export async function signOut() {
  const current = getStoredSession();
  if (current?.refreshToken) {
    try {
      await fetch(`${getApiBaseUrl()}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(current.jwt ? { Authorization: `Bearer ${current.jwt}` } : {}),
        },
        body: JSON.stringify({ refreshToken: current.refreshToken }),
      });
    } catch {
      // Ignore network errors on logout
    }
  }
  saveSession(null);
}

export async function forgotPassword(email) {
  const res = await fetch(`${getApiBaseUrl()}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email }),
  });
  return parseResponse(res);
}

export async function resetPassword(email, code, newPassword) {
  const res = await fetch(`${getApiBaseUrl()}/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, code, newPassword }),
  });
  return parseResponse(res);
}

// ---------- Authenticated Admin CRUD ----------

export async function authFetch(path, options = {}) {
  let session = getStoredSession();
  if (!session?.jwt) {
    const err = new Error('Please sign in to access the Admin Panel.');
    err.status = 401;
    throw err;
  }

  const doFetch = (jwt) =>
    fetch(`${getApiBaseUrl()}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body && !(options.body instanceof FormData)
          ? { 'Content-Type': 'application/json' }
          : {}),
        ...(options.headers || {}),
        Authorization: `Bearer ${jwt}`,
      },
    });

  let res = await doFetch(session.jwt);
  if (res.status === 401) {
    const refreshed = await refreshSession();
    if (refreshed?.jwt) {
      res = await doFetch(refreshed.jwt);
    } else {
      saveSession(null);
    }
  }
  return parseResponse(res);
}

export function listEntity(entity, query = '') {
  const qs = query ? (query.startsWith('?') ? query : `?${query}`) : '';
  return authFetch(`/${entity}${qs}`, { method: 'GET' });
}

export function getRecord(entity, id) {
  return authFetch(`/${entity}/${id}`, { method: 'GET' });
}

export function createRecord(entity, payload) {
  return authFetch(`/${entity}`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateRecord(entity, id, payload) {
  return authFetch(`/${entity}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export function deleteRecord(entity, id) {
  return authFetch(`/${entity}/${id}`, { method: 'DELETE' });
}

export function createApiKey(name = 'portfolio-public-service') {
  return authFetch('/auth/keys', {
    method: 'POST',
    body: JSON.stringify({ name }),
  });
}

// ---------- 3-Step Presigned S3 File Upload ----------

export async function uploadFileToAaly(file) {
  const mimeType = file.type || 'application/pdf';
  const presignRes = await authFetch('/files/presigned-url', {
    method: 'POST',
    body: JSON.stringify([
      {
        filename: file.name,
        mimeType,
        size: file.size,
      },
    ]),
  });

  const entry = presignRes?.files?.[0];
  if (!entry?.uploadUrl || !entry?.uploadFields || !entry?.s3Key) {
    throw new Error('Could not prepare file upload.');
  }

  const form = new FormData();
  Object.entries(entry.uploadFields).forEach(([k, v]) => form.append(k, v));
  form.append('file', file);

  const s3Res = await fetch(entry.uploadUrl, {
    method: 'POST',
    body: form,
  });

  if (!s3Res.ok) {
    throw new Error(`File upload failed (${s3Res.status}).`);
  }

  return authFetch('/files', {
    method: 'POST',
    body: JSON.stringify({
      filename: file.name,
      mimeType,
      size: file.size,
      s3Key: entry.s3Key,
    }),
  });
}
