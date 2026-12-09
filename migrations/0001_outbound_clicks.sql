-- Outbound link clicks. Additive only: a new table, no change to events, views or emails. Safe to run more than once.
-- functions/api/_db.js runs the same statements (CREATE TABLE IF NOT EXISTS) on the first failed write, so running this by hand is optional.
CREATE TABLE IF NOT EXISTS outbound_clicks (
  ts INTEGER NOT NULL,        -- epoch milliseconds, UTC
  path TEXT NOT NULL,         -- page the click happened on, e.g. /play
  dest_host TEXT NOT NULL,    -- destination host, e.g. x.com
  dest TEXT NOT NULL,         -- destination host + path (no query string or fragment)
  country TEXT                -- two-letter country from Cloudflare, or NULL
);
CREATE INDEX IF NOT EXISTS outbound_clicks_ts ON outbound_clicks (ts);
