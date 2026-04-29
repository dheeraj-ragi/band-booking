export const API_ORIGIN = import.meta.env.VITE_API_ORIGIN ?? "http://127.0.0.1:8000";

export const API_BASE_URL = `${API_ORIGIN}/api`;

/**
 * Build a storage asset URL on the API host. Accepts a relative key (e.g. qrcodes/uuid.svg)
 * or a full URL from the backend/email and rewrites the origin to API_ORIGIN so links are not stuck on localhost.
 */
export function storageUrl(relativePath) {
  if (!relativePath) return "";
  const s = String(relativePath).trim();
  if (/^https?:\/\//i.test(s)) {
    try {
      const { pathname } = new URL(s);
      const path = pathname.replace(/^\/+/, "");
      const key = path.startsWith("storage/") ? path.slice("storage/".length) : path;
      return `${API_ORIGIN}/storage/${key}`;
    } catch {
      /* fall through */
    }
  }
  const clean = s.replace(/^\/+/, "");
  return `${API_ORIGIN}/storage/${clean}`;
}
