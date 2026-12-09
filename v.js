// Counts a page visit and outbound link clicks in the site's own database (functions/api/e.js). No cookies. Skips bots and opted-out browsers.
// Visits are counted on structuralvacancy.com only. Outbound clicks are also sent from *.structuralvacancy.pages.dev so branch previews can be tested (previews write to a separate preview database).
// To stop counting your own visits on a device, open any page once with ?me=1 (undo with ?me=0).
(function () {
  try {
    var prod = /(^|\.)structuralvacancy\.com$/.test(location.hostname);
    if (!prod && !/(^|\.)structuralvacancy\.pages\.dev$/.test(location.hostname)) return;
    var ls = null;
    try { ls = window.localStorage; } catch (e) {}
    var me = /[?&]me=([01])/.exec(location.search);
    if (me && ls) { if (me[1] === "1") ls.setItem("sv-skip", "1"); else ls.removeItem("sv-skip"); }
    if (ls && ls.getItem("sv-skip")) return;
    if (navigator.webdriver || /bot|crawl|spider|headless|lighthouse|preview|monitor/i.test(navigator.userAgent)) return;
    // Outbound clicks: page path and destination host + path only. No query string, no ID. Never blocks navigation.
    var out = function (e) {
      try {
        var a = e.target && e.target.closest && e.target.closest("a[href]");
        if (!a || !/^https?:$/.test(a.protocol)) return;
        var d = a.hostname.toLowerCase().replace(/^www\./, "");
        if (d === location.hostname.replace(/^www\./, "") || /(^|\.)structuralvacancy\.(com|pages\.dev)$/.test(d)) return;
        var o = JSON.stringify({ t: "outbound", path: location.pathname, dest: a.hostname + a.pathname });
        if (navigator.sendBeacon) navigator.sendBeacon("/api/e", o);
        else fetch("/api/e", { method: "POST", body: o, keepalive: true });
      } catch (x) {}
    };
    document.addEventListener("click", out);
    document.addEventListener("auxclick", function (e) { if (e.button === 1) out(e); });
    if (!prod) return;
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
