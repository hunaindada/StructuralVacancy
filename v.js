// Counts a page visit in the site's own database (functions/api/e.js). No cookies. Skips bots, previews and opted-out browsers.
// To stop counting your own visits on a device, open any page once with ?me=1 (undo with ?me=0).
(function () {
  try {
    if (!/(^|\.)structuralvacancy\.com$/.test(location.hostname)) return;
    var ls = null;
    try { ls = window.localStorage; } catch (e) {}
    var me = /[?&]me=([01])/.exec(location.search);
    if (me && ls) { if (me[1] === "1") ls.setItem("sv-skip", "1"); else ls.removeItem("sv-skip"); }
    if (ls && ls.getItem("sv-skip")) return;
    if (navigator.webdriver || /bot|crawl|spider|headless|lighthouse|preview|monitor/i.test(navigator.userAgent)) return;
    var v = null;
    if (ls) {
      v = ls.getItem("ptd-vid");
      if (!v) { v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36); ls.setItem("ptd-vid", v); }
    }
    var r = "";
    try {
      if (document.referrer) {
        var h = new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "");
        if (!/(^|\.)structuralvacancy\./.test(h)) r = h;
      }
    } catch (e) {}
    var body = JSON.stringify({ t: "view", path: location.pathname, ref: r, vid: v });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/e", body);
    else fetch("/api/e", { method: "POST", body: body, keepalive: true });
  } catch (e) {}
})();
