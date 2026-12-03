// public/js/core/ui.js
export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
export function skeletonGrid(host, count = 3, sizeClass = "h-64") {
  if (!host) return;
  host.innerHTML = Array.from({ length: count }, () => `<div class="skeleton ${sizeClass}"></div>`).join("");
}
export function emptyState(host, { title = "Nothing here yet", message = "", icon = "📭", cols = 1 } = {}) {
  if (!host) return;
  host.innerHTML = `
    <div class="col-span-${cols} card text-center py-12">
      <div class="text-4xl mb-3" aria-hidden="true">${icon}</div>
      <h3 class="font-display text-lg font-semibold text-royal">${esc(title)}</h3>
      ${message ? `<p class="mt-1 text-sm text-ink-soft">${esc(message)}</p>` : ""}
    </div>`;
}
export function toast(message, { type = "info", duration = 4500 } = {}) {
  const palette = { info:"bg-royal text-white", success:"bg-success text-white", error:"bg-danger text-white", warning:"bg-warning text-royal" };
  let root = document.getElementById("toast-root");
  if (!root) {
    root = document.createElement("div");
    root.id = "toast-root";
    root.className = "fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 pointer-events-none px-4";
    document.body.appendChild(root);
  }
  const node = document.createElement("div");
  node.className = `${palette[type]} rounded-xl shadow-lift px-4 py-3 text-sm font-medium max-w-md w-full pointer-events-auto`;
  node.setAttribute("role", "status");
  node.textContent = message;
  root.appendChild(node);
  setTimeout(() => node.remove(), duration);
}
export function setBusy(btn, busy, label = "Please wait…") {
  if (!btn) return;
  if (busy) { btn.dataset._label = btn.textContent; btn.disabled = true; btn.textContent = label; }
  else      { btn.disabled = false; btn.textContent = btn.dataset._label || btn.textContent; }
}
