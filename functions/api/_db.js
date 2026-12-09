// Shared helpers for the site backend (Price the Deal events, email signups, page visits). Storage is a D1 database bound as DB.
export const json = (o, s = 200) =>
  new Response(JSON.stringify(o), {
    status: s,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export async function init(db) {
  await db.batch([
    db.prepare(
      "CREATE TABLE IF NOT EXISTS events (ts INTEGER NOT NULL, name TEXT NOT NULL, day INTEGER, deal INTEGER, mode TEXT, won INTEGER, bids INTEGER, first INTEGER, vid TEXT)"
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS events_name_day ON events (name, day)"),
    db.prepare("CREATE TABLE IF NOT EXISTS emails (email TEXT PRIMARY KEY, ts INTEGER NOT NULL, vid TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS views (ts INTEGER NOT NULL, path TEXT NOT NULL, ref TEXT, vid TEXT)"),
    db.prepare("CREATE INDEX IF NOT EXISTS views_ts ON views (ts)"),
    db.prepare(
      "CREATE TABLE IF NOT EXISTS outbound_clicks (ts INTEGER NOT NULL, path TEXT NOT NULL, dest_host TEXT NOT NULL, dest TEXT NOT NULL, country TEXT)"
    ),
    db.prepare("CREATE INDEX IF NOT EXISTS outbound_clicks_ts ON outbound_clicks (ts)"),
  ]);
}
