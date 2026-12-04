// scripts/seed-content.mjs
// Usage (from repo root):
//   export GOOGLE_APPLICATION_CREDENTIALS=./scripts/service-account.json
//   node scripts/seed-content.mjs
// The service account is generated in Firebase Console → Project Settings → Service Accounts.

import { initializeApp, applicationDefault } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";

const db = getFirestore(initializeApp({ credential: applicationDefault() }));
const now = Timestamp.now();
const days = n => Timestamp.fromMillis(Date.now() + n * 86_400_000);

const homepage = {
  hero: {
    eyebrow:      "Admissions Now Open — 2025/2026",
    headline:     "Raising Stars,",
    headline2:    "Shaping Global Leaders.",
    subheadline:  "A premium, character-driven education for the next generation — from Creche through Junior Secondary at Prescious Prime Stars Academy, Abeokuta.",
    ctaPrimary:   { label: "Apply for Admission", href: "/admissions/apply.html" },
    ctaSecondary: { label: "Discover PREPSA",     href: "/about.html" },
  },
  admissionStrip: { text: "Admissions for 2025/2026 are now open. Limited spaces available." },
  about: {
    headline:   "A community where every child is a star in the making.",
    paragraph1: "Prescious Prime Stars Academy (PREPSA) is a co-educational school in Abeokuta, Ogun State, providing premium early-childhood and lower-secondary education.",
    paragraph2: "Our experienced educators combine the Nigerian national curriculum with a culture of excellence, innovation, and faith — preparing students not just for exams, but for life.",
  },
  vision:     { text: "To raise globally competitive leaders through quality education, character development, leadership training, and innovation." },
  mission:    { text: "To nurture and develop children academically, morally, spiritually, socially, emotionally, and technologically." },
  leadership: {
    headline: "A word from our leadership",
    message:  "“At PREPSA, every child is seen, heard, and challenged to become the best version of themselves. We combine academic rigour with warmth — so learning feels like discovery.”",
    name:     "The Proprietor",
    role:     "Prescious Prime Stars Academy",
  },
  // A7: how to report per level — consumed by Stage 8 (results module)
  reportingModes: {
    creche: "observation", pre_nursery: "observation", nursery: "observation",
    basic: "numeric", jss: "numeric",
  },
  updatedAt: now, isSeed: true,
};

const seedNews = [
  { title: "PREPSA Opens Admissions for 2025/2026 Session", slug: "admissions-2025-2026",
    excerpt: "Applications are now open for Creche through JSS 1. Limited spaces available.",
    body: "Families are invited to apply for the 2025/2026 academic session. Our admissions team is available Monday through Friday for campus tours and enquiries.",
    coverUrl: "", published: true, publishedAt: now, isSeed: true, createdAt: now },
  { title: "PREPSA Knowledge Champions Programme Launches", slug: "knowledge-champions-launch",
    excerpt: "A new daily-learning programme begins this term, with weekly quizzes and monthly competitions.",
    body: "Knowledge Champions is PREPSA's signature enrichment programme, designed to build a daily habit of learning and celebrate curious minds.",
    coverUrl: "", published: true, publishedAt: now, isSeed: true, createdAt: now },
  { title: "Inter-House Sports Held on Saturday", slug: "inter-house-sports",
    excerpt: "Four houses, one day of joy. Recap of the term's most colourful event.",
    body: "Our annual Inter-House Sports brought families together for a day of friendly competition, colour, and celebration.",
    coverUrl: "", published: true, publishedAt: now, isSeed: true, createdAt: now },
];

const seedEvents = [
  { title: "Open Day & Campus Tour", slug: "open-day-2025",
    summary: "Visit PREPSA, meet our teachers, and experience the campus.",
    location: "PREPSA Main Campus", startAt: days(14).toDate().toISOString(),
    published: true, isSeed: true, createdAt: now },
  { title: "Speech & Prize-Giving Day", slug: "speech-and-prize-2025",
    summary: "Celebrating the academic, character, and creative achievements of our students.",
    location: "Assembly Hall", startAt: days(45).toDate().toISOString(),
    published: true, isSeed: true, createdAt: now },
  { title: "PTA General Meeting — First Term", slug: "pta-term1-2025",
    summary: "Parents and teachers review the term together.",
    location: "Assembly Hall", startAt: days(60).toDate().toISOString(),
    published: true, isSeed: true, createdAt: now },
];

const seedTestimonials = [
  { parentName: "Mrs. Adebayo O.", childClass: "Basic 4 Parent",
    quote: "PREPSA has completely changed how our daughter sees school. She's curious, confident, and kind — and we see it every single day.", published: true, isSeed: true },
  { parentName: "Mr. Chinedu A.", childClass: "JSS 2 Parent",
    quote: "The parent portal alone is worth it. I can see attendance, results, and fees without chasing anyone. The teachers are just as responsive.", published: true, isSeed: true },
  { parentName: "Mrs. Funmi O.", childClass: "Nursery 2 Parent",
    quote: "The teachers know my son by name before I finish introducing him. That kind of care is hard to find.", published: true, isSeed: true },
];

const seedGallery = [
  { caption: "Classroom learning",  imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400", published: true, isSeed: true },
  { caption: "Sports day",          imageUrl: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=400", published: true, isSeed: true },
  { caption: "Creative arts",       imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400", published: true, isSeed: true },
  { caption: "Reading time",        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400", published: true, isSeed: true },
  { caption: "STEM & innovation",   imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400", published: true, isSeed: true },
  { caption: "Assembly",            imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1509062522247-3755977927d7?w=400", published: true, isSeed: true },
  { caption: "Music & performance", imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400", published: true, isSeed: true },
  { caption: "Outdoor play",        imageUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800", thumbnailUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400", published: true, isSeed: true },
];

async function main() {
  console.log("Seeding siteContent/homepage…");
  await db.doc("siteContent/homepage").set(homepage, { merge: true });

  for (const n of seedNews)         await db.collection("news").doc(n.slug).set(n, { merge: true });
  for (const e of seedEvents)       await db.collection("events").doc(e.slug).set(e, { merge: true });
  for (const t of seedTestimonials) await db.collection("testimonials").doc().set(t);
  for (const g of seedGallery)      await db.collection("gallery").doc().set(g);

  console.log("✔ Seeded. All docs carry `isSeed: true`.");
  console.log("  When real content is ready, delete with:");
  console.log("  for (const c of ['news','events','testimonials','gallery']) {");
  console.log("    const q = await db.collection(c).where('isSeed','==',true).get();");
  console.log("    q.docs.forEach(d => d.ref.delete()); }");
}

main().catch(e => { console.error(e); process.exit(1); });
