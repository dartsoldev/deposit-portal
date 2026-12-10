// The only place the site talks to the server. Every call goes through here, so the token handling lives in one spot.
// The portal token (given after the phone code) is kept in sessionStorage: it is gone when the tab closes.

const KEY = "deposit.token";

export function getToken() {
  try { return sessionStorage.getItem(KEY) || ""; } catch { return ""; }
}
export function setToken(t: string) {
  try { sessionStorage.setItem(KEY, t); } catch { /* private mode: the visit just ends when the page reloads */ }
}
export function clearToken() {
  try { sessionStorage.removeItem(KEY); } catch { /* nothing to clear */ }
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) { super(message); this.status = status; }
}

export async function api<T>(path: string, body?: unknown, method = body === undefined ? "GET" : "POST"): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = "Bearer " + token;
  const r = await fetch(path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const d = data?.detail;
    const msg = typeof d === "string" ? d : Array.isArray(d) ? "Please check the form and try again." : "Something went wrong. Please try again.";
    throw new ApiError(r.status, msg);
  }
  return data as T;
}
