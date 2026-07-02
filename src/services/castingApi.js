const API_BASE_URL = (process.env.VUE_APP_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Request failed");
  return body;
}

function advisorHeaders(accessToken) {
  return accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
}

export function startCastingSession(leadUuid, accessToken) {
  return request(`/api/meeting/leads/${leadUuid}/casting-sessions`, { method: "POST", headers: advisorHeaders(accessToken) });
}

export function endCastingSession(sessionUuid, accessToken) {
  return request(`/api/meeting/casting-sessions/${sessionUuid}/end`, { method: "POST", headers: advisorHeaders(accessToken) });
}

export function getViewerAccess(viewerCode) {
  return request("/api/meeting/casting-sessions/viewer-access", { method: "POST", body: JSON.stringify({ viewer_code: viewerCode }) });
}
