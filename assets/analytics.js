// Google Analytics 4 measurement ID, for example "G-ABC123XYZ". Empty = no analytics code, no banner.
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

// Nothing loads from Google until the visitor allows it.
if (GA_ID) {
  const KEY = "analytics";
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const store = v => { try { localStorage.setItem(KEY, v); } catch {} };

  const ask = document.createElement("div");
  ask.className = "ask";
  ask.setAttribute("role", "dialog");
  ask.setAttribute("aria-label", "Analytics");
  ask.innerHTML = `<b>May this site count your visit?</b>
    <p>Google Analytics would set cookies to show me which projects and posts people open. It stays off unless you allow it.</p>
    <div class="btns"><button type="button" class="btn" data-v="yes">Allow</button><button type="button" class="btn" data-v="no">No thanks</button></div>`;
  ask.hidden = !!read();
  document.body.append(ask);
  ask.addEventListener("click", e => {
    const v = e.target.dataset.v;
    if (!v) return;
    store(v);
    ask.hidden = true;
    if (v === "yes") return loadAnalytics();
    clearAnalyticsCookies();
    if (window.gtag) location.reload();
  });

  const note = document.getElementById("priv");
  note.textContent = "Google Analytics runs only if you allow it. ";
  const again = document.createElement("button");
  again.type = "button";
  again.textContent = "Change analytics choice";
  again.addEventListener("click", () => { ask.hidden = false; ask.querySelector("button").focus(); });
  note.append(again, " ");

  document.addEventListener("click", onLinkClick);
  document.addEventListener("auxclick", onLinkClick);
  if (read() === "yes") loadAnalytics();
}
