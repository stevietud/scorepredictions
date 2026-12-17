import { json } from "./_shared.js";

// Everyone's names and guesses, for the public leaderboard.
export async function onRequestGet({ env }) {
  const P = await env.DB.prepare("SELECT id, name FROM players ORDER BY created_at").all();
  const G = await env.DB.prepare("SELECT player_id, fixture, h, a FROM guesses").all();
  const idx = new Map(P.results.map((p, i) => [p.id, i]));
  return json({
    players: P.results.map(p => p.name),
    guesses: G.results.filter(g => idx.has(g.player_id)).map(g => [idx.get(g.player_id), g.fixture, g.h, g.a])
  }, 200, { "cache-control": "public, max-age=15" });
}
