// ============================================================
// CERVESERIA BARRIVELL — night.js
// Hero + Sotano parallax on scroll
// ============================================================

(function () {
  'use strict';

  const heroBg   = document.querySelector('#hero .hero-bg');
  const sotanoBg = document.querySelector('#el-sotano .sotano-bg');

  // Respect prefers-reduced-motion
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  function parallax(el, sectionEl, speed) {
    if (!el || !sectionEl) return;
    const rect = sectionEl.getBoundingClientRect();
    // Only apply when section is partially in view
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const offset = rect.top * speed;
    el.style.transform = 'translateY(' + offset + 'px)';
  }

  const heroSection   = document.getElementById('hero');
  const sotanoSection = document.getElementById('el-sotano');

  function onScroll() {
    parallax(heroBg,   heroSection,   0.3);
    parallax(sotanoBg, sotanoSection, 0.28);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load

})();
