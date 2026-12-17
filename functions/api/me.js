import { json, KEY, playerId, cleanName, today, dateOf } from "./_shared.js";

// Save my name and guesses. Body: { name, guesses: { fixtureKey: [home, away] } }.
// Guesses for matches from today on are replaced by what's sent; earlier ones are kept as they were.
export async function onRequestPut({ request, env }) {
  const id = await playerId(request);
  if (!id) return json({ error: "Missing player key" }, 401);
  let body;
  try { body = await request.json() } catch { return json({ error: "Bad JSON" }, 400) }
  const name = cleanName(body.name);
  if (!name) return json({ error: "Name must be 1 to 30 characters" }, 400);
  const g = body.guesses && typeof body.guesses === "object" ? body.guesses : {};
  const keys = Object.keys(g);
  if (keys.length > 400) return json({ error: "Too many guesses" }, 400);
  const t = today(), ok = n => Number.isInteger(n) && n >= 0 && n <= 20;
  const send = keys.filter(k => KEY.test(k) && dateOf(k) >= t && Array.isArray(g[k]) && ok(g[k][0]) && ok(g[k][1]));
  const now = new Date().toISOString(), db = env.DB;
  const old = await db.prepare("SELECT fixture FROM guesses WHERE player_id = ?").bind(id).all();
  const drop = old.results.map(r => r.fixture).filter(k => dateOf(k) >= t && !send.includes(k));
  await db.batch([
    db.prepare("INSERT INTO players (id, name, created_at, updated_at) VALUES (?1, ?2, ?3, ?3) ON CONFLICT(id) DO UPDATE SET name = ?2, updated_at = ?3").bind(id, name, now),
    ...drop.map(k => db.prepare("DELETE FROM guesses WHERE player_id = ? AND fixture = ?").bind(id, k)),
    ...send.map(k => db.prepare("INSERT INTO guesses (player_id, fixture, h, a) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(player_id, fixture) DO UPDATE SET h = ?3, a = ?4").bind(id, k, g[k][0], g[k][1]))
  ]);
  return json({ ok: true, saved: send.length });
}

// Remove me and all my guesses from the leaderboard.
export async function onRequestDelete({ request, env }) {
  const id = await playerId(request);
  if (!id) return json({ error: "Missing player key" }, 401);
  await env.DB.batch([
    env.DB.prepare("DELETE FROM guesses WHERE player_id = ?").bind(id),
    env.DB.prepare("DELETE FROM players WHERE id = ?").bind(id)
  ]);
  return json({ ok: true });
}
