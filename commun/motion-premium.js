/* Technique Compo — micro-interactions premium, sans dépendance */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const revealSelectors = [
    'main section', '.etape-titre', '.puces-metiers > *', '.puces-produits > *',
    '.grille > *', '.designer', '.carte-produit', '.tuile', '.bloc-produit'
  ].join(',');

  // Révélation progressive au scroll : ne masque rien si l'API n'existe pas.
  if (!reduce && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('tc-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -36px 0px' });
    const watch = root => root.querySelectorAll(revealSelectors).forEach((el, i) => {
      if (el.classList.contains('tc-reveal') || el.classList.contains('tc-visible')) return;
      el.classList.add('tc-reveal');
      el.style.setProperty('--tc-delay', `${Math.min(i % 6, 5) * 55}ms`);
      observer.observe(el);
    });
    watch(document);
    new MutationObserver(records => records.forEach(r => r.addedNodes.forEach(n => {
      if (n.nodeType === 1) { if (n.matches?.(revealSelectors)) watch(n.parentElement || document); else watch(n); }
    }))).observe(document.documentElement, { childList: true, subtree: true });
  }

  // Barre de navigation plus compacte après le début du défilement.
  const header = document.querySelector('header.top, .top');
  if (header && !reduce) {
    const update = () => header.classList.toggle('tc-scrolled', window.scrollY > 24);
    update(); window.addEventListener('scroll', update, { passive: true });
  }

  // Feedback tactile / souris sur les commandes, sans intercepter leur action.
  document.addEventListener('pointerdown', e => {
    const target = e.target.closest('button, .btn, [role="button"], .puce-produit, .puces-metiers button');
    if (!target || reduce) return;
    target.classList.remove('tc-press');
    requestAnimationFrame(() => target.classList.add('tc-press'));
    window.setTimeout(() => target.classList.remove('tc-press'), 220);
  }, { passive: true });

  // Inclinaison très légère des grandes cartes uniquement sur pointeur précis.
  if (fine && !reduce) {
    document.addEventListener('pointermove', e => {
      const card = e.target.closest('.grille .tuile, .vitrine-ex, .carte-produit');
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty('--tc-rx', `${(-y * 1.8).toFixed(2)}deg`);
      card.style.setProperty('--tc-ry', `${(x * 1.8).toFixed(2)}deg`);
    }, { passive: true });
    document.addEventListener('pointerout', e => {
      const card = e.target.closest?.('.grille .tuile, .vitrine-ex, .carte-produit');
      if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty('--tc-rx'); card.style.removeProperty('--tc-ry'); }
    }, { passive: true });
  }

  // Transition douce des ancres internes, en conservant les ancres et le comportement natif.
  if (!reduce) document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-no-motion')) return;
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    const dest = id && document.getElementById(id);
    if (!dest) return;
    dest.classList.remove('tc-anchor-arrive');
    requestAnimationFrame(() => { dest.classList.add('tc-anchor-arrive'); window.setTimeout(() => dest.classList.remove('tc-anchor-arrive'), 900); });
  });
})();
