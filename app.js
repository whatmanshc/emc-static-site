// ===== Nav & scroll progress =====
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 20);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
navLinks.addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll('.reveal');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = Math.min(i * 60, 240) + 'ms';
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// ===== Live meter + timecode =====
const m1 = document.getElementById('m1');
const m2 = document.getElementById('m2');
if (m1 && m2 && !prefersReduced) {
  let t = 0;
  setInterval(() => {
    t += 0.16;
    m1.style.width = (34 + Math.abs(Math.sin(t * 1.7)) * 52).toFixed(1) + '%';
    m2.style.width = (30 + Math.abs(Math.sin(t * 1.3 + 1.1)) * 56).toFixed(1) + '%';
  }, 180);
}

const tc = document.getElementById('timecode');
if (tc) {
  let secs = 12 * 60 + 48;
  setInterval(() => {
    secs += 1;
    const mm = String(Math.floor(secs / 60) % 60).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    tc.textContent = `00:${mm}:${ss}`;
  }, 1000);
}

// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== ลบพารามิเตอร์ติดตาม (utm_*, fbclid, gclid) ออกจากแถบที่อยู่ =====
(function () {
  try {
    const u = new URL(location.href);
    let changed = false;
    Array.from(u.searchParams.keys()).forEach((k) => {
      if (/^utm_/i.test(k) || k === 'fbclid' || k === 'gclid' || k === 'mc_eid') {
        u.searchParams.delete(k);
        changed = true;
      }
    });
    if (changed) history.replaceState(null, '', u.pathname + u.search + u.hash);
  } catch (e) { /* noop */ }
})();