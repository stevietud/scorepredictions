// Shared helpers for the "Just For Fun!" leaderboard API (Cloudflare Pages Functions + D1 binding DB).
export const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });

export const KEY = /^[a-z-]{3,20}\|\d{4}-\d{2}-\d{2}\|[^|<>]{2,40}\|[^|<>]{2,40}$/;

export async function playerId(request) {
  const m = (request.headers.get("authorization") || "").match(/^Bearer ([A-Za-z0-9-]{32,80})$/);
  if (!m) return null;
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(m[1]));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

export function cleanName(s) {
  const n = String(s || "").normalize("NFC").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim();
  return n.length >= 1 && n.length <= 30 ? n : null;
}

// Fixture keys carry the match date; guesses for matches before today (UTC) can't be changed.
export const today = () => new Date().toISOString().slice(0, 10);
export const dateOf = k => k.split("|")[1];
