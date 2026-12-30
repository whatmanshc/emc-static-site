// Shared navigation and progressive enhancement
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
function onScroll() {
  const y = window.scrollY;
  if (nav) nav.classList.toggle('scrolled', y > 20);
  if (progress) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
function setMenu(open) {
  if (!burger || !navLinks) return;
  navLinks.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
  burger.setAttribute('aria-controls', 'navLinks');
}
if (burger && navLinks) {
  burger.setAttribute('aria-controls', 'navLinks');
  burger.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenu(false);
      burger.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (navLinks.classList.contains('open') && !event.target.closest('#nav')) setMenu(false);
  });
}

const revealEls = document.querySelectorAll('.reveal');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReduced || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('in'));
} else {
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
}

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
if (tc && !prefersReduced) {
  let secs = 12 * 60 + 48;
  setInterval(() => {
    secs += 1;
    tc.textContent = `00:${String(Math.floor(secs / 60) % 60).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  }, 1000);
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Remove known campaign parameters without changing application data.
try {
  const url = new URL(location.href);
  let changed = false;
  Array.from(url.searchParams.keys()).forEach((key) => {
    if (/^utm_/i.test(key) || ['fbclid', 'gclid', 'mc_eid'].includes(key)) {
      url.searchParams.delete(key);
      changed = true;
    }
  });
  if (changed) history.replaceState(null, '', url.pathname + url.search + url.hash);
} catch (_) { /* Unsupported URL APIs leave the address unchanged. */ }
