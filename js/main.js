// ============================================================
// CERVESERIA BARRIVELL — main.js
// ============================================================

(function () {
  'use strict';

  // ── 1. NAV SCROLL EFFECT ──────────────────────────────────
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 55) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ── 2. SCROLL REVEAL ──────────────────────────────────────
  // Start observing once DOM is parsed — no delay needed.
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show all immediately if no IntersectionObserver
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // ── 3. MOBILE MENU ────────────────────────────────────────
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  function openMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // ── 4. NIGHT MODE TRIGGER ─────────────────────────────────
  // Night mode activates when El Sotano enters the viewport
  // and deactivates when scrolled back above it.
  const sotanoSection = document.getElementById('el-sotano');
  let nightModeActive = false;

  if (sotanoSection && 'IntersectionObserver' in window) {
    const nightObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const rect = sotanoSection.getBoundingClientRect();
          if (entry.isIntersecting && !nightModeActive) {
            document.body.classList.add('night-mode');
            nightModeActive = true;
          } else if (!entry.isIntersecting && nightModeActive) {
            if (rect.top > 0) {
              document.body.classList.remove('night-mode');
              nightModeActive = false;
            }
          }
        });
      },
      { threshold: 0.2 }
    );
    nightObserver.observe(sotanoSection);
  }

  // ── 5. SMOOTH ANCHOR SCROLL ───────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH = navbar ? navbar.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ── 6. WHATSAPP FLOAT — delayed entry ─────────────────────
  const waFloat = document.getElementById('wa-float');
  if (waFloat) {
    setTimeout(() => waFloat.classList.add('visible'), 2200);
  }

  // ── 7. CARTA FILTER (for carta.html) ─────────────────────
  const filterBtns    = document.querySelectorAll('[data-filter]');
  const cartaSections = document.querySelectorAll('[data-section]');

  if (filterBtns.length && cartaSections.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (filter === 'tot') {
          cartaSections.forEach((s) => (s.style.display = ''));
        } else {
          cartaSections.forEach((s) => {
            s.style.display = s.getAttribute('data-section') === filter ? '' : 'none';
          });
        }
      });
    });
  }

})();
