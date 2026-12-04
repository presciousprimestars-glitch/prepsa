// public/js/pages/public/home.js
import { mountNavbar } from "../../components/navbar.js";
import { mountFooter } from "../../components/footer.js";
import { loadHomepageContent, loadLatestNews, loadUpcomingEvents, loadTestimonials, loadGallery }
  from "./home-data.js";
import { esc, skeletonGrid, emptyState } from "../../core/ui.js";
import { dateShort, monthDay } from "../../core/format.js";

// Bootstrap
mountNavbar();
mountFooter();
loadHomepageContent().then(hydrateContent).catch(e => console.warn("CMS content unavailable", e));
Promise.allSettled([events(), news(), testimonials(), gallery()]);

/** Applies [data-content], [data-content-href], [data-content-src] from a nested content object. */
function hydrateContent(content) {
  const read = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), content);
  document.querySelectorAll("[data-content]").forEach(el => {
    const v = read(el.dataset.content);
    if (v != null && v !== "") el.textContent = v;
  });
  document.querySelectorAll("[data-content-href]").forEach(el => {
    const v = read(el.dataset.contentHref); if (v) el.setAttribute("href", v);
  });
  document.querySelectorAll("[data-content-src]").forEach(el => {
    const v = read(el.dataset.contentSrc); if (v) el.setAttribute("src", v);
  });
}

async function events() {
  const host = document.getElementById("events-grid"); if (!host) return;
  skeletonGrid(host, 3, "h-64");
  try {
    const list = await loadUpcomingEvents(3);
    if (!list.length) return emptyState(host, { title: "No upcoming events", message: "Check back soon.", icon: "📅", cols: 3 });
    host.innerHTML = list.map(ev => {
      const [d, m] = monthDay(ev.startAt).split(" ");
      return `
      <article class="card flex flex-col">
        <div class="flex items-start gap-4">
          <div class="shrink-0 rounded-xl bg-royal text-white text-center px-3 py-2 min-w-[3.5rem]">
            <div class="text-[10px] uppercase tracking-wider text-gold">${esc(m || "")}</div>
            <div class="font-display text-xl font-bold leading-none mt-0.5">${esc(d || "")}</div>
          </div>
          <div class="min-w-0">
            <h3 class="font-display font-semibold text-royal text-base leading-snug line-clamp-2">${esc(ev.title || "Event")}</h3>
            <p class="mt-1 text-xs text-ink-faint">${esc(ev.location || "On campus")}</p>
          </div>
        </div>
        <p class="mt-3 text-sm text-ink-soft line-clamp-3">${esc(ev.summary || "")}</p>
      </article>`;
    }).join("");
  } catch (e) { console.error(e); emptyState(host, { title: "Couldn't load events", icon: "⚠️", cols: 3 }); }
}

async function news() {
  const host = document.getElementById("news-grid"); if (!host) return;
  skeletonGrid(host, 3, "h-72");
  try {
    const list = await loadLatestNews(3);
    if (!list.length) return emptyState(host, { title: "No news yet", icon: "📰", cols: 3 });
    host.innerHTML = list.map(n => `
      <article class="card overflow-hidden !p-0 group">
        <a href="/news.html#${esc(n.slug || n.id)}" class="block">
          <div class="aspect-[16/10] bg-surface-muted overflow-hidden">
            ${n.coverUrl
              ? `<img src="${esc(n.coverUrl)}" alt="${esc(n.title)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />`
              : `<div class="w-full h-full grid place-items-center text-royal/30 text-4xl">📰</div>`}
          </div>
          <div class="p-5">
            <p class="text-xs uppercase tracking-wider text-ink-faint">${esc(dateShort(n.publishedAt))}</p>
            <h3 class="mt-2 font-display font-semibold text-royal group-hover:text-cyan-dark transition line-clamp-2">${esc(n.title)}</h3>
            <p class="mt-2 text-sm text-ink-soft line-clamp-3">${esc(n.excerpt || "")}</p>
          </div>
        </a>
      </article>`).join("");
  } catch (e) { console.error(e); emptyState(host, { title: "Couldn't load news", icon: "⚠️", cols: 3 }); }
}

async function testimonials() {
  const host = document.getElementById("testimonials-grid"); if (!host) return;
  skeletonGrid(host, 3, "h-48");
  try {
    const list = await loadTestimonials(6);
    if (!list.length) return emptyState(host, { title: "Testimonials coming soon", icon: "💬", cols: 3 });
    host.innerHTML = list.map(t => `
      <figure class="card">
        <blockquote class="text-ink-soft text-sm leading-relaxed">“${esc(t.quote)}”</blockquote>
        <figcaption class="mt-4 flex items-center gap-3">
          <span class="grid h-10 w-10 place-items-center rounded-full bg-royal text-white font-semibold text-sm">${esc((t.parentName || "P").split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase())}</span>
          <div>
            <div class="text-sm font-semibold text-royal">${esc(t.parentName || "Parent")}</div>
            <div class="text-xs text-ink-faint">${esc(t.childClass || "")}</div>
          </div>
        </figcaption>
      </figure>`).join("");
  } catch (e) { console.error(e); emptyState(host, { title: "Couldn't load testimonials", icon: "⚠️", cols: 3 }); }
}

async function gallery() {
  const host = document.getElementById("gallery-grid"); if (!host) return;
  skeletonGrid(host, 8, "aspect-square");
  try {
    const list = await loadGallery(8);
    if (!list.length) return emptyState(host, { title: "Gallery coming soon", icon: "🖼️", cols: 4 });
    host.innerHTML = list.map(g => `
      <a href="${esc(g.imageUrl)}" target="_blank" rel="noopener" class="group relative block aspect-square overflow-hidden rounded-xl2 bg-surface-muted">
        <img src="${esc(g.thumbnailUrl || g.imageUrl)}" alt="${esc(g.caption || "PREPSA life")}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        ${g.caption ? `<div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-royal/80 to-transparent p-3 text-xs text-white opacity-0 group-hover:opacity-100 transition">${esc(g.caption)}</div>` : ""}
      </a>`).join("");
  } catch (e) { console.error(e); emptyState(host, { title: "Couldn't load gallery", icon: "⚠️", cols: 4 }); }
}
