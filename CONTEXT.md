# StructuralVac — Working Context

Shared brief for any AI tool (Claude, Duet, Grok) working on @StructuralVac or structuralvacancy.com.
Lives at CONTEXT.md in the site repo. The live site doesn't serve it, but the repo is public on GitHub, so keep secrets and anything private out of it. Read this first. Update the Changelog and Open Items at the end of every work session.

Last updated: 2026-12-09

## What it is
- **@StructuralVac** on X: CRE "water cooler" desk account on U.S. industrial real estate, especially small-bay and shallow-bay.
- **structuralvacancy.com**: companion site with short desk notes and the Price the Deal game.
- **Goal:** more real followers and engagement while keeping the brand authentic.

## Hard rules
- **Anonymity (changed 2026-12-09):** the X account, the site and the TikTok stay anonymous. Never name the owner, his employer or his other businesses or sites anywhere: not on the site, not in posts, not in this file or commit messages. The About page describes the site, not the person.
- **Composite deals only.** No real or traceable deals, tenants or comps, and never use his firm's data.
- **No investment advice.** No stock calls and no REIT buy/sell opinions.
- **Nothing goes live without approval.** Every site push and X post needs an explicit go-ahead.
- **Never post, like, reply or sign in on X** unless the owner explicitly approves that specific action.

## Voice
- Operator's seat, dry and data-first. Short desk notes, not "thought leadership."
- No hype, no emoji, no hashtag spam. "Insights" and "thought leader" are banned words.
- Drafts are a starting point. The owner rewrites them in his own voice before posting.

## Content
- **Cadence:** 2 posts a day and at least 5 replies a day.
- **Mix:** Texas plus national, not Texas only.
- **Fintwit:** treat it as an audience to reach. Use industrial-to-economy "bridge" posts (tenant behavior as a Main Street signal, rates, tariffs and reshoring tested against deal data). It is not a second topic.
- **AI:** AI posts are fair game where AI meets knowledge work and real estate.
- **Posting:** standalone posts beat replies and retweets for reach. Links don't hurt reach. Replies and shares are the strongest signals. The first 2 hours matter most.

## Site
- **Hosting:** Cloudflare Pages project `structuralvacancy`. It deploys from this GitHub repo, branch `main`, with no build step; every file in the repo is served as is. A redeploy takes about 75 seconds after a push.
- **Pages:** `index.html` (homepage; keep Notes to one row of the four newest), `notes.html`, one HTML file per note, `about.html` (/about), `404.html`, `play.html` (/play), `math.html` (/math), `sitemap.xml`, `robots.txt`, `og.jpg`.
- **Page format (since 2026-12-09):** notes, `notes.html`, `about.html` and `404.html` are plain HTML that render without JavaScript (about 10 KB each). They share `/assets/fonts.css` and the font files in `/assets/fonts/`. Only `index.html` is still a bundled file, because its market picker needs the bundle's script; its fonts and hero photo now load from `/assets/` instead of being packed inside it. Never put fonts or images inside a page again: add them under `/assets/` named by a hash of their contents (`_headers` lets browsers cache `/assets/*` for a year, so a changed file needs a new name).
- **New notes:** copy the newest note file, change the head tags (title, description, og and twitter tags, canonical, the ld+json block) and the article text, then add it to `notes.html`, the homepage row and `sitemap.xml`.
- **404s:** `404.html` makes unknown addresses return a real 404. Before it existed, Cloudflare served the homepage for any unknown path (that is why /about showed the homepage).
- **One address:** the bare domain `https://structuralvacancy.com` is the only address used in canonical tags, share tags, ld+json, `sitemap.xml` and `robots.txt`. `functions/_middleware.js` sends any `www.` request there with a 301. If that middleware is ever removed, set the same redirect as a Cloudflare redirect rule instead.
- **Backend:** Cloudflare Pages Functions in `functions/api/` (`e.js` game events, page visits and email signups, `crowd.js` bid sheet, `stats.js` private stats). D1 database `price-the-deal` bound as `DB`, with tables `events`, `emails` and `views` (plus `outbound_clicks` once the outbound-click tracking is merged, see README.md).
- **Visit tracking:** every page loads `/v.js` in its `<head>`, which logs one row per page view to `views` (path, referring site, anonymous browser ID). Any new page needs the same `<script src="/v.js"></script>` line. Counting began 2026-11-29. Opening any page once with `?me=1` stops counting that browser.
- **Analytics:** Cloudflare Web Analytics is also on for the whole site, but it can only be read in the Cloudflare dashboard.
- **Reading the numbers:** Claude reads the D1 database directly through the Cloudflare connector, from any device. `/api/stats?key=...` shows the same numbers as a page once the `STATS_KEY` secret is set.
- **CONTEXT.md:** `_redirects` sends requests for it to the homepage, so it never shows up on the live site.
- **Page titles:** the `<title>` and `og:title` (in the head, and for the homepage also inside the bundled template) use a plain hyphen, never an em or en dash, e.g. `Price the Deal - Structural Vacancy`. Owner's call (2026-12-02): em dashes in tab titles read as AI.
- **Commits:** end with a `Co-Authored-By:` line for the AI that made the change.

## Price the Deal (/play)
- One composite industrial deal a day, with 30 deals across 27 markets. Players read the tear sheet and the generated site sketch, then bid the price per SF (within 3% wins).
- **Features:** regional color accents, Challenge a friend, real public comps shown after the award, a market picker, an email gate after 3 free plays, event tracking, and a bid sheet that stays hidden until 5 or more players finish a deal.
- **Locked (2026-12-01):** the owner considers the game finished as it stands. Do not change its rules, scoring or look. Bug fixes and new deals are fine. The locked version is `play.html` and `functions/api/` as of commit `11809cd` (2026-11-29). New games get their own pages; they do not replace or alter this one.
- **Known trade-off:** five bids makes the daily deal easy (through 2026-11-29 nobody had lost one). The owner has chosen to keep it that way.
- **Where it stands (2026-11-29):** nearly all players came on launch day and few returned. The email box converts well but few people reach it. Reach and repeat play are the bottleneck. Current numbers live in the database, not in this file.
- **Rejected:** "Find the Empty Bay" was built but rejected as too childish. Keep interactive content serious in tone.
- **New games plan (2026-12-02), goal is new X followers:** phased, small builds first. (1) Find the Broker Math: an offering-memo page with one stretched number, three taps. (2) A cap-rate move slider. (3) Higher or Lower, reusing the 30 deals. (4) Head-to-head between two X accounts on a Price the Deal deal. (5) A monthly small-bay market ranking from cited public reports, starting January. (6) A lease-up simulator, held back as the email-capture milestone until the audience is larger. Follower polls can run any time. Dropped: a single-bid version, a handle leaderboard, an X-only reveal, market cards and guest-written deals.
- **Each game gets its own look.** Shared across all of them: the top bar and footer, the voice, and the shape of the result text. Find the Broker Math uses an "industrial label" look (white or black ground, heavy caps, safety orange, broker claims in quotation marks) with a light/dark switch.
- **Find the Broker Math (/math):** live since 2026-12-03, launch post planned for 2026-12-04. `math.html` is one plain HTML file with ten made-up pages; numbering starts at No. 001 on 2026-12-04 (Nashville) and rotates daily. Three taps, then a result pop-out with the reasoning and a result to copy. Plays are logged by `functions/api/bm.js` to the `bm_events` table (first tap, finish, copied result), kept separate from Price the Deal's backend. Link card image is `og-math.jpg`. Every number is invented, and facts are written about the building, not as statistics about a real market. The Fort Worth page assumes reassessment at 75% of the price, per the owner.
- **Review before a game launches:** Claude reviews the answers for defensibility and checks conventions against outside sources; the owner approves. An optional second opinion from his Grok agents was dropped for this game.

## Open items
- [ ] Under 50k No. 4 is due in January: Dallas 50,000 SF or less vacancy against 5.4 percent, Seguin preleasing, and whether the Altus cap rate spread holds.
- [ ] Draft X posts for the two new notes still need the owner's rewrite and go-ahead.
- [ ] Start the daily loop: a morning post with today's deal, and a reply the next day with the price.
- [ ] Optional: set the `STATS_KEY` secret in Cloudflare to unlock the stats page.
- [ ] Register the site with Google Search Console and Bing Webmaster Tools and submit the sitemap. Register the bare domain `structuralvacancy.com`, not `www`.
- [ ] Anonymity: this repo is public and sits under the owner's personal GitHub account, with his name on the commits, so anyone who finds it can connect the site to him. Making it private keeps the site working (Cloudflare Pages deploys from private repos). Owner's call.

## Changelog
- **2026-12-09:** Site fixes from a review. Notes and `notes.html` turned into plain HTML (about 775 KB down to about 10 KB each, pixel-identical); the homepage bundle went from 1.39 MB to 157 KB by moving its fonts and hero photo to `/assets/`. Added an anonymous About page at /about and a real 404 page. Picked the bare domain over `www`: canonical, share tags, sitemap and robots now use it and `www` redirects with a 301. Switched the identity rule to anonymous.
- **2026-12-09:** Outbound link click tracking built on branch `outbound-clicks` (not merged): `v.js` sends clicks to external links, `/api/e` stores them in a new `outbound_clicks` table. Preview deploys write to the separate `price-the-deal-preview` database.
- **2026-12-03:** Find the Broker Math went live at /math with play tracking, a link card and a homepage band. Answers reviewed and six pages revised first.
- **2026-12-02:** Swapped em dashes in every page title and og:title for plain hyphens.
- **2026-12-02:** New games plan agreed and phased. Find the Broker Math preview built in its own label look. Visit tracking confirmed recording real visits.
- **2026-12-01:** Price the Deal locked as the final original version (commit `11809cd`). Single-bid plan dropped. Brainstorm started on new games and X formats aimed at follower growth.
- **2026-11-30:** Added two notes: `under-50k-dec-2026` (Under 50k No. 3, the small-bay cap rate spread) and `small-bay-tenant-survey` (first Main Street bridge note, NFIB data against the small-bay rent roll). Updated the homepage row, `notes.html` and the sitemap.
- **2026-11-29:** Created this file. Added site visit tracking (`v.js`, `views` table, visits on the stats page). Connected Cloudflare to Claude for reading stats. The owner is fine with the account being linked to him.
- **2026-11-20:** Price the Deal backend (D1, analytics, email gate, bid sheet) went live, Find the Empty Bay was rejected, and the launch post went out.
- **2026-11-10:** Homepage links to /play (a header link plus a band above Notes).
- **2026-11-09:** SEO plan: Search Console, Bing Webmaster Tools and a sitemap.
- **2026-08-29:** Original "operator's desk" landing page direction, built with Grok.
