/**
 * Laravel API returns { success, message, data }.
 * Lists may be a plain array in `data`, or paginated `{ data: [...], current_page, ... }`.
 * Legacy responses may be a raw array at the root.
 */
export function extractListFromResponse(res) {
  const body = res?.data;
  if (!body) return [];
  if (Array.isArray(body)) return body;

  const inner = body.data;
  if (Array.isArray(inner)) return inner;
  if (inner && typeof inner === "object" && Array.isArray(inner.data)) {
    return inner.data;
  }
  return [];
}

/** Single resource or object from { success, message, data }. */
export function extractEnvelopeData(res) {
  const body = res?.data;
  if (!body || body.success === false) return null;
  return body.data ?? null;
}

/** Auth: token may live at data.token (envelope) or legacy root token. */
export function extractAuthToken(res) {
  const body = res?.data;
  if (body?.data?.token) return body.data.token;
  if (body?.token) return body.token;
  return null;
}

/** User from login/register envelope { data: { token, user } }. */
export function extractAuthUser(res) {
  const body = res?.data?.data;
  if (body?.user) return body.user;
  return res?.data?.user ?? null;
}

export function getApiErrorMessage(error, fallback = "Something went wrong.") {
  const d = error?.response?.data;
  if (!d) return fallback;
  if (typeof d.message === "string") return d.message;
  const bag = d.data ?? d.errors;
  if (bag && typeof bag === "object" && !Array.isArray(bag)) {
    const first = Object.values(bag).flat?.()[0];
    if (typeof first === "string") return first;
  }
  return fallback;
}
