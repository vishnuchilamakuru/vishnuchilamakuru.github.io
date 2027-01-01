// Google Analytics 4 measurement ID, for example "G-ABC123XYZ". Empty = no analytics code.
const GA_ID = "G-4PP7RJL9TN";

// Every click event carries link_name (what) and link_place (where on the site).
const PLATFORMS = {
  "x.com": "X", "www.threads.com": "Threads", "www.linkedin.com": "LinkedIn", "github.com": "GitHub",
  "medium.com": "Medium", "dev.to": "DEV", "vishnuc.hashnode.dev": "Hashnode",
};

function describeClick(a) {
  const link_place = location.pathname.startsWith("/about") ? "about"
    : a.closest("header") ? "header" : a.closest("section")?.id || "hero";
  const name = a.textContent.trim();
  if (a.host === "buymeacoffee.com") return ["coffee_click", { link_name: "Buy me a coffee", link_place }];
  if (a.closest("#live .card")) return ["project_click", { link_name: name, link_place }];
  if (a.closest("#writing .card") || a.host === "blogs.halodoc.io") return ["blog_click", { link_name: name.slice(0, 100), link_place }];
  if (PLATFORMS[a.host]) return ["social_click", { link_name: PLATFORMS[a.host], link_place }];
  return ["other_click", { link_name: a.host, link_place }];
}

function onLinkClick(e) {
  const a = e.target.closest?.("a[href]");
  // auxclick also fires for the right button; only the middle one opens a link.
  if (!a || !window.gtag || a.host === location.host || (e.type === "auxclick" && e.button !== 1)) return;
  gtag("event", ...describeClick(a));
}

function loadAnalytics() {
  if (window.gtag) return;
  window.dataLayer = [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
  document.head.append(s);
}

function clearAnalyticsCookies() {
  for (const c of document.cookie.split(";")) {
    const n = c.split("=")[0].trim();
    if (n.startsWith("_ga")) for (const d of ["", ";domain=" + location.hostname]) document.cookie = `${n}=;max-age=0;path=/${d}`;
  }
}

// On for every visitor, with no banner. The footer says so and has an off switch; a saved "no" is respected.
if (GA_ID) {
  const KEY = "analytics";
  const off = () => { try { return localStorage.getItem(KEY) === "no"; } catch { return false; } };
  const store = v => { try { localStorage.setItem(KEY, v); } catch {} };

  const note = document.getElementById("priv");
  const sw = document.createElement("button");
  sw.type = "button";
  const label = () => {
    note.textContent = off() ? "Google Analytics is off for you. " : "This site uses Google Analytics cookies to count visits and clicks. ";
    sw.textContent = off() ? "Turn on" : "Turn off";
    note.append(sw, " ");
  };
  sw.addEventListener("click", () => {
    if (off()) { store("yes"); loadAnalytics(); return label(); }
    store("no");
    clearAnalyticsCookies();
    location.reload(); // the only way to unload Google's script
  });
  label();

  document.addEventListener("click", onLinkClick);
  document.addEventListener("auxclick", onLinkClick);
  if (!off()) loadAnalytics();
}
