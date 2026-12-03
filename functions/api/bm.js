// POST /api/bm  records a Find the Broker Math event: first tap on a page, a finish, or a copied result.
// GET /api/bm   reports whether storage is connected. Kept separate from /api/e so Price the Deal's backend stays untouched.
import { json } from "./_db.js";

const NAMES = new Set(["start", "end", "copy"]);
const ORIGIN = /^https:\/\/([a-z0-9-]+\.)?(structuralvacancy\.com|structuralvacancy\.pages\.dev)$/;
const int = (v, lo, hi) => (Number.isInteger(v) && v >= lo && v <= hi ? v : null);

async function setup(db) {
  await db.batch([
    db.prepare(
      "CREATE TABLE IF NOT EXISTS bm_events (ts INTEGER NOT NULL, name TEXT NOT NULL, page INTEGER, day INTEGER, mode TEXT, taps INTEGER, won INTEGER, vid TEXT)"
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS bm_events_ts ON bm_events (ts)"),
  ]);
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ ok: false });
  try {
    await setup(env.DB);
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false });
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ ok: false }, 503);
  const origin = request.headers.get("origin") || "";
  if (origin && !ORIGIN.test(origin)) return json({ ok: false }, 403);

  let b;
  try {
    const text = await request.text();
    if (text.length > 2000) return json({ ok: false }, 413);
    b = JSON.parse(text);
  } catch (e) {
    return json({ ok: false }, 400);
  }
  if (!b || typeof b !== "object" || !NAMES.has(b.name)) return json({ ok: false }, 400);

  const vid = typeof b.vid === "string" && /^[a-z0-9]{8,32}$/.test(b.vid) ? b.vid : null;
  const won = b.won === true ? 1 : b.won === false ? 0 : null;
  const row = [Date.now(), b.name, int(b.page, 0, 99), int(b.day, 0, 100000), b.mode === "daily" ? "daily" : "practice", int(b.taps, 0, 9), won, vid];
  const insert = () =>
    env.DB.prepare("INSERT INTO bm_events (ts, name, page, day, mode, taps, won, vid) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(...row)
      .run();
  try {
    await insert();
  } catch (e) {
    try {
      await setup(env.DB);
      await insert();
    } catch (e2) {
      return json({ ok: false }, 500);
    }
  }
  return json({ ok: true });
}
