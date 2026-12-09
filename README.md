# Structural Vacancy

Static site on Cloudflare Pages (project `structuralvacancy`, deploys from `main`). See `CONTEXT.md` for the full picture.

## Outbound link clicks

`/v.js` (loaded on every page) sends one `navigator.sendBeacon` to `/api/e` when a visitor clicks or middle-clicks an `http(s)` link that leaves the site. It never delays navigation. No cookies, no browser ID, no IP and no user agent are stored, so no consent banner is needed.

Each click is one row in the D1 table `outbound_clicks` (`functions/api/_db.js`, also in `migrations/0001_outbound_clicks.sql`):

| column | meaning |
| --- | --- |
| `ts` | epoch milliseconds, UTC |
| `path` | page the click happened on, for example `/play` |
| `dest_host` | destination host, for example `x.com` |
| `dest` | destination host plus path, no query string or fragment |
| `country` | two-letter country from Cloudflare, or NULL |

Bots (user agents containing bot, crawl, spider, headless, lighthouse and similar) and posts without a same-site `Origin` header are dropped quietly. The existing opt-out still works: open any page once with `?me=1` and that browser stops sending anything.

Visits are counted on `structuralvacancy.com` only. Outbound clicks are also sent from `*.structuralvacancy.pages.dev` so branch previews can be tested; the Pages preview environment is bound to a separate database (`price-the-deal-preview`), so test clicks never reach the production table.

### Reading the click data

Query the production database `price-the-deal` from the Cloudflare dashboard (Storage and databases, D1, Console), the Cloudflare connector, or `npx wrangler d1 execute price-the-deal --remote --command "<SQL>"`.

Clicks by destination, last 30 days:

```sql
SELECT dest, COUNT(*) AS clicks, MAX(datetime(ts / 1000, 'unixepoch')) AS last_click_utc
FROM outbound_clicks
WHERE ts > (strftime('%s', 'now') - 30 * 86400) * 1000
GROUP BY dest
ORDER BY clicks DESC;
```

Which pages send people away: `SELECT path, dest_host, COUNT(*) FROM outbound_clicks GROUP BY path, dest_host ORDER BY 3 DESC;`

### Going live

The change is additive. It adds one table and touches no existing table. The table is created automatically on the first click after the merge (a failed write runs `init()`), or ahead of time with `npx wrangler d1 execute price-the-deal --remote --file migrations/0001_outbound_clicks.sql`. No new binding or setting is needed in production: `DB` is already bound.
