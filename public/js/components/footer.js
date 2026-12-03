// public/js/components/footer.js
import { toast } from "../core/ui.js";

export function mountFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  const y = new Date().getFullYear();

  host.innerHTML = `
    <footer class="bg-royal text-white">
      <div class="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div class="grid gap-10 md:grid-cols-12">
          <div class="md:col-span-4">
            <div class="flex items-center gap-3">
              <span class="grid h-12 w-12 place-items-center rounded-xl bg-gold text-royal font-display font-bold text-xl">P</span>
              <div class="leading-tight">
                <div class="font-display font-semibold">PREPSA</div>
                <div class="text-[10px] uppercase tracking-[.2em] text-gold/90">Prescious Prime Stars Academy</div>
              </div>
            </div>
            <p class="mt-4 text-sm text-white/70 leading-relaxed">
              Raising stars and shaping globally competitive leaders through quality education,
              character development, and innovation.
            </p>
          </div>

          <div class="md:col-span-2">
            <h3 class="font-display text-sm font-semibold uppercase tracking-wider text-gold">Explore</h3>
            <ul class="mt-4 space-y-2 text-sm text-white/70">
              <li><a href="/about.html" class="hover:text-white">About</a></li>
              <li><a href="/academics/" class="hover:text-white">Academics</a></li>
              <li><a href="/school-life.html" class="hover:text-white">School Life</a></li>
              <li><a href="/admissions/" class="hover:text-white">Admissions</a></li>
              <li><a href="/news.html" class="hover:text-white">News</a></li>
            </ul>
          </div>

          <div class="md:col-span-3">
            <h3 class="font-display text-sm font-semibold uppercase tracking-wider text-gold">Programmes</h3>
            <ul class="mt-4 space-y-2 text-sm text-white/70">
              <li><a href="/academics/creche.html" class="hover:text-white">Creche</a></li>
              <li><a href="/academics/pre-nursery.html" class="hover:text-white">Pre-Nursery</a></li>
              <li><a href="/academics/nursery.html" class="hover:text-white">Nursery</a></li>
              <li><a href="/academics/basic.html" class="hover:text-white">Basic Classes</a></li>
              <li><a href="/academics/jss.html" class="hover:text-white">Junior Secondary</a></li>
            </ul>
          </div>

          <div class="md:col-span-3">
            <h3 class="font-display text-sm font-semibold uppercase tracking-wider text-gold">Connect</h3>
            <ul class="mt-4 space-y-2 text-sm text-white/70">
              <li class="flex gap-2"><span aria-hidden="true">📍</span><span>38 Road J, Asalu-Avenue, Apete, Obantoko, Abeokuta, Ogun State.</span></li>
              <li class="flex gap-2"><span aria-hidden="true">✉️</span><a href="mailto:presciousprimestars@gmail.com" class="hover:text-white break-all">presciousprimestars@gmail.com</a></li>
            </ul>

            <form id="newsletter-form" class="mt-5" novalidate>
              <label for="newsletter-email" class="block text-xs uppercase tracking-wide text-gold/90 mb-2">Get school updates</label>
              <div class="flex gap-2">
                <input id="newsletter-email" name="email" type="email" required placeholder="Your email"
                  class="w-full rounded-lg bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-gold/60" />
                <button type="submit" class="btn-gold px-4 py-2 shrink-0">Join</button>
              </div>
              <p id="newsletter-feedback" class="mt-2 text-xs hidden" aria-live="polite"></p>
            </form>
          </div>
        </div>

        <div class="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/50">
          <p>© ${y} Prescious Prime Stars Academy. All rights reserved.</p>
          <p class="flex flex-wrap gap-4">
            <a href="/privacy.html" class="hover:text-white">Privacy &amp; Child Safeguarding</a>
            <a href="/terms.html" class="hover:text-white">Terms</a>
            <a href="/portal/" class="hover:text-white">Staff &amp; Parent Portal</a>
          </p>
        </div>
      </div>
    </footer>`;

  // Newsletter — writes to newsletterSubscribers (rule in §2.11)
  const form = document.getElementById("newsletter-form");
  const fb   = document.getElementById("newsletter-feedback");
  const inp  = document.getElementById("newsletter-email");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = inp.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fb.textContent = "Please enter a valid email address.";
      fb.className = "mt-2 text-xs text-red-300";
      return;
    }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; btn.textContent = "…";
    try {
      const { addDoc, collection, serverTimestamp } =
        await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
      const { db } = await import("../core/firebase-init.js");
      await addDoc(collection(db, "newsletterSubscribers"), {
        email, source: "footer", createdAt: serverTimestamp(),
      });
      form.reset();
      fb.textContent = "Thanks! You’re subscribed.";
      fb.className = "mt-2 text-xs text-gold";
      toast("You’re subscribed to PREPSA updates.", { type: "success" });
    } catch (err) {
      console.error(err);
      fb.textContent = "Couldn’t subscribe — please try again.";
      fb.className = "mt-2 text-xs text-red-300";
    } finally {
      btn.disabled = false; btn.textContent = "Join";
    }
  });
}
