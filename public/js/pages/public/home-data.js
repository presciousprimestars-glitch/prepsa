// public/js/pages/public/home-data.js
import {
  collection, query, where, orderBy, limit, getDocs,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db } from "../../core/firebase-init.js";

const toArray = s => s.docs.map(d => ({ id: d.id, ...d.data() }));

export async function loadHomepageContent() {
  const snap = await getDocs(collection(db, "siteContent"));
  return snap.docs.find(d => d.id === "homepage")?.data() || {};
}

export async function loadLatestNews(n = 3) {
  const q = query(collection(db, "news"), where("published", "==", true),
                  orderBy("publishedAt", "desc"), limit(n));
  return toArray(await getDocs(q));
}

export async function loadUpcomingEvents(n = 3) {
  const q = query(collection(db, "events"), where("published", "==", true),
                  where("startAt", ">=", new Date().toISOString()),
                  orderBy("startAt", "asc"), limit(n));
  return toArray(await getDocs(q));
}

export async function loadTestimonials(n = 6) {
  const q = query(collection(db, "testimonials"), where("published", "==", true), limit(n));
  return toArray(await getDocs(q));
}

export async function loadGallery(n = 8) {
  const q = query(collection(db, "gallery"), where("published", "==", true), limit(n));
  return toArray(await getDocs(q));
}
