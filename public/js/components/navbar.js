// public/js/components/navbar.js
const LINKS = [
  { href: "/",                 label: "Home" },
  { href: "/about.html",       label: "About" },
  { href: "/academics/",       label: "Academics" },
  { href: "/school-life.html", label: "School Life" },
  { href: "/admissions/",      label: "Admissions" },
  { href: "/news.html",        label: "News & Events" },
  { href: "/gallery.html",     label: "Gallery" },
  { href: "/contact.html",     label: "Contact" },
];

export function mountNavbar() {
  const host = document.getElementById("site-navbar");
  if (!host) return;
  const path = normalize(location.pathname);

  const desktopLinks = LINKS.map(({ href, label }) => {
    const active = isActive(path, href);
    return `<a href="${href}" ${active ? 'aria-current="page"' : ""}
      class="${active ? "text-gold" : "text-white/85 hover:text-white"} transition-colors font-medium">${label}</a>`;
  }).join("");

  const mobileLinks = LINKS.map(({ href, label }) => {
    const active = isActive(path, href);
    return `<a href="${href}" class="block rounded-lg px-4 py-3 text-base font-medium ${active ? "bg-gold text-royal" : "text-white/85 hover:bg-white/10"}">${label}</a>`;
  }).join("");

  host.innerHTML = `
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-royal focus:font-semibold">Skip to main content</a>

    <header id="site-header" class="sticky top-0 z-50 bg-royal/95 backdrop-blur supports-[backdrop-filter]:bg-royal/80 text-white">
      <div class="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 md:h-20 items-center justify-between gap-4">
          <a href="/" class="flex items-center gap-3 shrink-0 group" aria-label="PREPSA home">
            <span class="grid h-11 w-11 place-items-center rounded-xl bg-gold text-royal font-display font-bold text-lg shadow-lg ring-2 ring-gold-light/50 group-hover:scale-105 transition">P</span>
            <span class="hidden sm:block leading-tight">
              <span class="block font-display text-base font-semibold text-white">PREPSA</span>
              <span class="block text-[10px] uppercase tracking-[.2em] text-gold/90">Arise &amp; Shine</span>
            </span>
          </a>

          <nav class="hidden lg:flex items-center gap-7" aria-label="Primary">${desktopLinks}</nav>

          <div class="flex items-center gap-2">
            <a href="/portal/" class="hidden sm:inline-flex btn-ghost text-white border-white/20 hover:bg-white/10 px-3 py-2 text-sm">Portal</a>
            <a href="/admissions/apply.html" class="hidden sm:inline-flex btn-gold px-4 py-2 text-sm">Apply</a>
            <button id="mobile-menu-btn" type="button"
              class="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-white hover:bg-white/10"
              aria-controls="mobile-menu" aria-expanded="false" aria-label="Open menu">
              <svg id="icon-open"  class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
              <svg id="icon-close" class="h-6 w-6 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6l-12 12"/></svg>
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu" class="lg:hidden hidden border-t border-white/10 bg-royal">
        <nav class="max-w-content mx-auto px-4 py-4 space-y-1" aria-label="Mobile">
          ${mobileLinks}
          <div class="pt-3 mt-3 border-t border-white/10 flex flex-col gap-2">
            <a href="/portal/" class="btn-ghost text-white border-white/20 hover:bg-white/10">Portal Login</a>
            <a href="/admissions/apply.html" class="btn-gold">Apply for Admission</a>
          </div>
        </nav>
      </div>
    </header>`;

  // Mobile drawer
  const btn   = document.getElementById("mobile-menu-btn");
  const menu  = document.getElementById("mobile-menu");
  const open  = document.getElementById("icon-open");
  const close = document.getElementById("icon-close");
  const setOpen = (v) => {
    menu.classList.toggle("hidden", !v);
    open.classList.toggle("hidden", v);
    close.classList.toggle("hidden", !v);
    btn.setAttribute("aria-expanded", String(v));
    document.documentElement.style.overflow = v ? "hidden" : "";
  };
  btn.addEventListener("click", () => setOpen(menu.classList.contains("hidden")));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => e.key === "Escape" && !menu.classList.contains("hidden") && setOpen(false));

  // Shadow on scroll
  const header = document.getElementById("site-header");
  const onScroll = () => header.classList.toggle("shadow-lift", window.scrollY > 6);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
}

function normalize(p) { return p.replace(/\/$/, "") || "/"; }
function isActive(path, href) {
  const c = normalize(href.replace(/\.html$/, href.endsWith(".html") ? "" : undefined) || "/");
  const h = normalize(href);
  return h === "/" ? path === "/" : path === h || path.startsWith(h + "/");
}
