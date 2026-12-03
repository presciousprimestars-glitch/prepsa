// public/js/core/format.js
const NG = "en-NG";

export function naira(kobo) {
  const n = Number(kobo || 0) / 100;
  return new Intl.NumberFormat(NG, { style: "currency", currency: "NGN", maximumFractionDigits: 2 }).format(n);
}
export function dateLong(v) {
  const d = toDate(v); return d ? new Intl.DateTimeFormat(NG, { day: "numeric", month: "long", year: "numeric" }).format(d) : "—";
}
export function dateShort(v) {
  const d = toDate(v); return d ? new Intl.DateTimeFormat(NG, { day: "2-digit", month: "short", year: "numeric" }).format(d) : "—";
}
export function monthDay(v) {
  const d = toDate(v); return d ? new Intl.DateTimeFormat(NG, { day: "2-digit", month: "short" }).format(d) : "—";
}
export function timeShort(v) {
  const d = toDate(v); return d ? new Intl.DateTimeFormat(NG, { hour: "2-digit", minute: "2-digit" }).format(d) : "—";
}
export function toDate(v) {
  if (!v) return null;
  if (v instanceof Date) return v;
  if (typeof v?.toDate === "function") return v.toDate();
  const d = new Date(v); return isNaN(d) ? null : d;
}
export function titleCase(s = "") { return s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()); }
export function initials(name = "") {
  return (name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("") || "?").toUpperCase();
}
