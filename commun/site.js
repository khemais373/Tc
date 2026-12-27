/* ===================== Technic Compo — composants communs =====================
   1. Recherche de métier (FR / عربي / darija, tolérante aux fautes)
   2. Bulles d'aide (survol sur ordinateur) + visite guidée à la première visite
   3. Barre d'actions en bas de l'écran (téléphone uniquement)
   4. Sélecteur de langue FR / ع
   5. Menu sur téléphone (burger) pour les pages sans menu mobile
   Dépend de commun/metiers.js (window.TC_METIERS) et commun/pictos.js (window.TC_PICTO). */
(function () {
  'use strict';
  const doc = document, html = doc.documentElement;
  const AR = () => (html.lang || '').startsWith('ar');
  const T = (fr, ar) => AR() ? ar : fr;
  const prefixe = () => AR() ? '/ar' : '';
  const el = (tag, attrs, ...enfants) => {
    const n = doc.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v === true ? '' : v);
    }
    for (const e of enfants.flat()) if (e != null && e !== false) n.append(e.nodeType ? e : doc.createTextNode(e));
    return n;
  };
  const memoire = { lire(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, ecrire(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- 1. Recherche de métier ---------- */
  const normaliser = (s) => String(s || '').toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')            // accents latins
    .replace(/[ً-ْـ]/g, '')                        // voyelles et tatweel arabes
    .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[’'`\-_.,;:!?()/]/g, ' ').replace(/\s+/g, ' ').trim();
  const distance = (a, b) => {           // Levenshtein, borné
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  };
  let INDEX = null;
  function index() {
    if (INDEX) return INDEX;
    const M = window.TC_METIERS; if (!M) return [];
    INDEX = [];
    for (const f of M.familles) INDEX.push({ type: 'famille', cle: f.cle, slug: f.slug, fr: f.fr, ar: f.ar, famille: f, mots: normaliser([f.fr, f.ar, f.mots].join(' ')).split(' ') });
    for (const s of M.specialites) { const f = M.familles.find(x => x.cle === s.famille);
      INDEX.push({ type: 'specialite', cle: s.famille, slug: s.slug === f.slug ? f.slug : s.slug, fr: s.fr, ar: s.ar, famille: f, picto: s.picto, mots: normaliser([s.fr, s.ar, s.mots].join(' ')).split(' ') }); }
    INDEX.forEach(x => x.nom = normaliser(x.fr + ' ' + x.ar));
    return INDEX;
  }
  function chercher(q) {
    const mots = normaliser(q).split(' ').filter(Boolean); if (!mots.length) return [];
    const res = [];
    for (const x of index()) {
      let total = 0, ok = true;
      for (const m of mots) {
        let best = 0;
        for (const t of x.mots) {
          if (!t) continue;
          if (t === m) best = Math.max(best, 100);
          else if (t.startsWith(m)) best = Math.max(best, 80 - Math.min(20, t.length - m.length));
          else if (m.length >= 3 && t.includes(m)) best = Math.max(best, 45);
          else if (m.length >= 4 && t.length >= 4) { const dd = distance(m, t.slice(0, m.length + 1)), d2 = distance(m, t); const d = Math.min(dd, d2);
            if (d <= (m.length >= 7 ? 2 : 1)) best = Math.max(best, 40 - d * 8); }
        }
        if (!best) { ok = false; break; } total += best;
      }
      if (ok) { if (x.nom.startsWith(mots[0])) total += 15; if (x.type === 'famille') total -= 4; res.push([total, x]); }
    }
    res.sort((a, b) => b[0] - a[0]);
    const vus = new Set();
    return res.map(r => r[1]).filter(x => { const k = x.slug; if (vus.has(k)) return false; vus.add(k); return true; }).slice(0, 8);
  }
  const POPULAIRES = ['medecin-generaliste', 'dentiste', 'pharmacie', 'avocat', 'restaurant', 'garage-mecanique', 'coiffure', 'expert-comptable'];
  const lienMetier = (x) => `${prefixe()}/metier/${x.slug}/`;
  const pictoDe = (x, coul) => window.TC_PICTO ? window.TC_PICTO(x.cle, x.picto ?? x.famille.picto ?? 0, coul || 'currentColor', 5.5) : '';

  function monterRecherche(hote, opts = {}) {
    if (!window.TC_METIERS || hote.dataset.monte) return; hote.dataset.monte = '1';
    const id = 'rm-' + Math.random().toString(36).slice(2, 7);
    const input = el('input', { type: 'search', id: id + '-q', class: 'rm-q', autocomplete: 'off', spellcheck: 'false', role: 'combobox', 'aria-expanded': 'false', 'aria-controls': id + '-l', 'aria-autocomplete': 'list',
      placeholder: T('Votre métier : dentiste, avocat, garage…', 'مهنتك: طبيب أسنان، محامي، ميكانيك…'), 'aria-label': T('Rechercher votre métier', 'ابحث عن مهنتك') });
    const liste = el('ul', { class: 'rm-liste', id: id + '-l', role: 'listbox', hidden: true });
    const effacer = el('button', { type: 'button', class: 'rm-x', 'aria-label': T('Effacer', 'مسح'), hidden: true, onclick: () => { input.value = ''; maj(); input.focus(); } }, '×');
    const loupe = el('span', { class: 'rm-loupe', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' });
    const champ = el('label', { class: 'rm-champ', for: input.id }, loupe, input, effacer);
    hote.append(champ, liste);
    let items = [], actif = -1;
    const ouvrir = (v) => { liste.hidden = !v; input.setAttribute('aria-expanded', String(v)); hote.classList.toggle('rm-ouvert', v); };
    const aller = (x) => { if (opts.surChoix) opts.surChoix(x); location.href = lienMetier(x); };
    function rendre(titre, xs, vide) {
      items = xs; actif = -1; liste.replaceChildren();
      if (titre) liste.append(el('li', { class: 'rm-titre', role: 'presentation' }, titre));
      xs.forEach((x, i) => liste.append(el('li', { role: 'option', id: `${id}-o${i}`, class: 'rm-item', 'aria-selected': 'false', onmousedown: (e) => e.preventDefault(), onclick: () => aller(x) },
        el('span', { class: 'rm-ic', html: pictoDe(x) }),
        el('span', { class: 'rm-tx' }, el('b', {}, AR() ? x.ar : x.fr), el('small', {}, x.type === 'famille' ? T('Tous les imprimés', 'كل المطبوعات') : (AR() ? x.famille.ar : x.famille.fr))),
        el('span', { class: 'rm-go', 'aria-hidden': 'true' }, AR() ? '←' : '→'))));
      if (vide) liste.append(el('li', { class: 'rm-vide', role: 'presentation' }, vide));
      ouvrir(true);
    }
    function maj() {
      const q = input.value.trim(); effacer.hidden = !q;
      if (!q) { const M = index(); rendre(T('Les plus demandés', 'الأكثر طلباً'), POPULAIRES.map(s => M.find(x => x.slug === s || (x.type === 'specialite' && x.slug === s))).filter(Boolean)); return; }
      const r = chercher(q);
      if (r.length) rendre(null, r);
      else rendre(null, [], el('span', {}, T('Pas encore ce métier dans la liste. ', 'هذه المهنة غير موجودة بعد. '),
        el('a', { href: `${prefixe()}/metier/` }, T('Voir tous les métiers', 'كل المهن')), T(' ou ', ' أو '),
        el('a', { href: '/conception/?metier=tous#designer' }, T('parler à notre designer', 'تحدث مع المصمم'))));
    }
    const surligner = (i) => { [...liste.querySelectorAll('.rm-item')].forEach((n, k) => n.setAttribute('aria-selected', String(k === i))); actif = i;
      input.setAttribute('aria-activedescendant', i >= 0 ? `${id}-o${i}` : ''); liste.querySelector(`#${id}-o${i}`)?.scrollIntoView({ block: 'nearest' }); };
    input.addEventListener('input', maj);
    input.addEventListener('focus', () => {
      if (!opts.fermer && matchMedia('(max-width: 640px)').matches) { input.blur(); ouvrirCalque(); return; }   // téléphone : recherche plein écran
      maj();
    });
    input.addEventListener('blur', () => setTimeout(() => ouvrir(false), 120));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (liste.hidden) maj(); surligner(Math.min(items.length - 1, actif + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); surligner(Math.max(0, actif - 1)); }
      else if (e.key === 'Enter') { e.preventDefault(); const x = items[actif >= 0 ? actif : 0]; if (x) aller(x); }
      else if (e.key === 'Escape') { ouvrir(false); if (opts.fermer) opts.fermer(); }
    });
    if (opts.focus) setTimeout(() => input.focus(), 30);
    return input;
  }

  /* Recherche en surimpression (bouton loupe du menu, touche « / ») */
  let calque = null;
  function ouvrirCalque() {
    if (!window.TC_METIERS) { location.href = `${prefixe()}/metier/`; return; }
    if (!calque) {
      const boite = el('div', { class: 'rm-calque-boite', role: 'dialog', 'aria-modal': 'true', 'aria-label': T('Rechercher votre métier', 'ابحث عن مهنتك') });
      calque = el('div', { class: 'rm-calque', onclick: (e) => { if (e.target === calque) fermerCalque(); } }, boite);
      boite.append(el('div', { class: 'rm-calque-tete' }, el('b', {}, T('Quel est votre métier ?', 'ما هي مهنتك؟')), el('button', { type: 'button', class: 'rm-calque-x', 'aria-label': T('Fermer', 'إغلاق'), onclick: fermerCalque }, '×')));
      const h = el('div', { class: 'rm rm-grand' }); boite.append(h, el('a', { class: 'rm-tous', href: `${prefixe()}/metier/` }, T('Voir tous les métiers', 'كل المهن')));
      doc.body.append(calque); monterRecherche(h, { fermer: fermerCalque });
    }
    calque.classList.add('ouvert'); doc.body.classList.add('rm-bloque');
    setTimeout(() => calque.querySelector('.rm-q').focus(), 60);
  }
  function fermerCalque() { if (!calque) return; calque.classList.remove('ouvert'); doc.body.classList.remove('rm-bloque'); }
  doc.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(doc.activeElement?.tagName) && !doc.activeElement?.isContentEditable) { e.preventDefault(); ouvrirCalque(); }
    if (e.key === 'Escape') fermerCalque();
  });

  /* ---------- 2. Bulles d'aide ---------- */
  const bulle = el('div', { class: 'aide-bulle', role: 'tooltip', id: 'aide-bulle', hidden: true });
  let cible = null, minuterie = 0;
  function placer(b, c, preferBas) {
    const r = c.getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight, m = 10, vw = innerWidth, vh = innerHeight;
    let haut = !preferBas && r.top > bh + 18; if (!haut && r.bottom + bh + 18 > vh && r.top > bh + 18) haut = true;
    const y = haut ? r.top - bh - 12 : r.bottom + 12;
    let x = r.left + r.width / 2 - bw / 2; x = Math.max(m, Math.min(vw - bw - m, x));
    b.style.left = x + 'px'; b.style.top = Math.max(m, y) + 'px';
    b.style.setProperty('--fleche', Math.max(14, Math.min(bw - 14, r.left + r.width / 2 - x)) + 'px');
    b.dataset.cote = haut ? 'haut' : 'bas';
  }
  function montrer(c) {
    const t = c.getAttribute('data-aide'); if (!t) return;
    cible = c; bulle.textContent = t; bulle.hidden = false; bulle.classList.remove('vu');
    placer(bulle, c); c.setAttribute('aria-describedby', 'aide-bulle');
    requestAnimationFrame(() => bulle.classList.add('vu'));
  }
  function cacher() { clearTimeout(minuterie); if (cible) cible.removeAttribute('aria-describedby'); cible = null; bulle.classList.remove('vu'); bulle.hidden = true; }
  const survolFin = matchMedia('(hover: hover) and (pointer: fine)');
  doc.addEventListener('pointerover', (e) => {
    if (!survolFin.matches || doc.body.classList.contains('visite-en-cours')) return;
    const c = e.target.closest?.('[data-aide]'); if (c === cible) return;
    clearTimeout(minuterie); if (!c) { cacher(); return; }
    minuterie = setTimeout(() => montrer(c), cible ? 60 : 380);
  });
  doc.addEventListener('focusin', (e) => { const c = e.target.closest?.('[data-aide]'); if (c && c.matches(':focus-visible') && !doc.body.classList.contains('visite-en-cours')) montrer(c); });
  doc.addEventListener('focusout', cacher);
  doc.addEventListener('pointerdown', cacher, true);   // un clic ferme la bulle (elle ne reste pas sur la page suivante)
  addEventListener('scroll', () => cible && !doc.body.classList.contains('visite-en-cours') && cacher(), { passive: true });

  /* Visite guidée : éléments [data-aide-etape] visibles, dans l'ordre */
  function lancerVisite(cle, force) {
    const groupe = (n) => n.closest('[data-aide-groupe]')?.dataset.aideGroupe || doc.body.dataset.visite || '';
    const etapes = [...doc.querySelectorAll('[data-aide-etape]')].filter(n => groupe(n) === cle && n.getClientRects().length && getComputedStyle(n).visibility !== 'hidden')
      .sort((a, b) => (+a.dataset.aideEtape) - (+b.dataset.aideEtape));
    if (!etapes.length) return;
    if (!force && memoire.lire('tc-visite:' + cle)) return;
    memoire.ecrire('tc-visite:' + cle, '1');
    let i = 0;
    const voile = el('div', { class: 'visite-voile' }), trou = el('div', { class: 'visite-trou' });
    const carte = el('div', { class: 'visite-carte', role: 'dialog', 'aria-live': 'polite' });
    doc.body.append(voile, trou, carte); doc.body.classList.add('visite-en-cours');
    const fin = () => { voile.remove(); trou.remove(); carte.remove(); doc.body.classList.remove('visite-en-cours'); removeEventListener('resize', aff); doc.removeEventListener('keydown', clav); };
    const clav = (e) => { if (e.key === 'Escape') fin(); if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); suite(1); } if (e.key === 'ArrowLeft') suite(-1); };
    const suite = (d) => { i += d; if (i >= etapes.length) fin(); else if (i >= 0) aff(); else i = 0; };
    function aff() {
      const c = etapes[i];
      c.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => {
        const r = c.getBoundingClientRect(), p = 8;
        Object.assign(trou.style, { left: r.left - p + 'px', top: r.top - p + 'px', width: r.width + p * 2 + 'px', height: r.height + p * 2 + 'px' });
        carte.replaceChildren(
          el('p', {}, c.getAttribute('data-aide')),
          el('div', { class: 'visite-pied' },
            el('span', { class: 'visite-n' }, `${i + 1} / ${etapes.length}`),
            el('button', { type: 'button', class: 'visite-passer', onclick: fin }, T('Passer', 'تخطي')),
            el('button', { type: 'button', class: 'visite-suivant', onclick: () => suite(1) }, i === etapes.length - 1 ? T('C’est compris', 'فهمت') : T('Suivant', 'التالي'))));
        placer(carte, trou, r.top < innerHeight / 2);
        carte.querySelector('.visite-suivant').focus({ preventScroll: true });
      }, 320);
    }
    voile.addEventListener('click', fin);   // un clic à côté de la bulle ferme la visite
    addEventListener('resize', aff); doc.addEventListener('keydown', clav); aff();
  }

  /* ---------- 3. Barre d'actions mobile ---------- */
  function barreMobile() {
    const type = doc.body.dataset.barre; if (!type || type === 'aucune' || doc.querySelector('.barre-mob')) return;
    const ic = {
      metier: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      studio: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 7l3 3" stroke="currentColor" stroke-width="2"/></svg>',
      devis: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12h7M9 16h7M14 3v5h5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
      tel: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
    };
    const b = (cls, href, icone, lib, aide, onclick) => el(href ? 'a' : 'button', { class: 'bm ' + cls, href, type: href ? null : 'button', onclick, 'data-aide': aide },
      el('span', { class: 'bm-ic', html: icone }), el('span', {}, lib));
    const studioLien = doc.body.dataset.studio || '/conception/';
    const devis = doc.body.dataset.devis || '/#envoyer-demande';
    const barre = el('div', { class: 'barre-mob', role: 'navigation', 'aria-label': T('Actions rapides', 'إجراءات سريعة') },
      b('bm-metier', null, ic.metier, T('Mon métier', 'مهنتي'), T('Trouvez les imprimés de votre métier', 'اعثر على مطبوعات مهنتك'), ouvrirCalque),
      b('bm-studio bm-fort', studioLien, ic.studio, T('Créer mon design', 'صمّم مطبوعاتي'), T('Ouvre le studio : vous créez vos imprimés en ligne', 'يفتح الاستوديو: صمّم مطبوعاتك على الخط')),
      b('bm-devis', devis, ic.devis, T('Devis', 'عرض سعر'), T('Demandez un prix, réponse sous 2 h', 'اطلب سعراً، الرد خلال ساعتين')));
    doc.body.append(barre); doc.body.classList.add('a-barre-mob');
    /* v21 : la barre s'efface tant que le grand bandeau d'accueil est à l'écran (il a déjà ses propres boutons) */
    const heros = doc.querySelector('.hero');
    if (heros && 'IntersectionObserver' in window) new IntersectionObserver((e) => barre.classList.toggle('cachee', e[0].isIntersecting), { rootMargin: '0px 0px -55% 0px' }).observe(heros);
  }

  /* ---------- 4. Langue ---------- */
  function lienLangue() {
    const p = location.pathname, versAr = !AR();
    const cible = versAr ? '/ar' + (p === '/' ? '/' : p) : (p.replace(/^\/ar(\/|$)/, '/') || '/');
    return cible + location.search + location.hash;
  }
  function boutonsLangue() {
    doc.querySelectorAll('[data-langue]').forEach(a => { a.href = lienLangue(); a.addEventListener('click', () => memoire.ecrire('tc-langue', AR() ? 'fr' : 'ar')); });
  }
  /* ---------- 5. Menu sur téléphone (burger) — toutes les pages qui n'en avaient pas (audit du 6 déc. 2026) ---------- */
  function menuMobile() {
    const zone = doc.querySelector('.tete .page, header.top .wrap');
    if (!zone || doc.getElementById('burger') || zone.querySelector('.tc-burger')) return;
    const liens = [...zone.querySelectorAll('.menu a, .liens a')];
    if (!liens.length) return;
    const tete = zone.closest('.tete, header') || zone;
    const panneau = el('nav', { id: 'tc-mmenu', class: 'tc-mmenu', 'aria-label': T('Menu', 'القائمة'), hidden: true });
    liens.forEach(a => { const c = a.cloneNode(true); c.removeAttribute('data-aide'); panneau.append(c); });
    const devis = zone.querySelector('a[href*="envoyer-demande"]');
    panneau.append(
      el('div', { class: 'tc-mmenu-cta' },
        el('a', { class: 'tc-mm-btn tc-mm-plein', href: prefixe() + '/conception/' }, T('Créer mon imprimé', 'صمّم مطبوعك')),
        el('a', { class: 'tc-mm-btn', href: devis ? devis.getAttribute('href') : prefixe() + '/#envoyer-demande' }, T('Demander un devis', 'اطلب عرض سعر'))),
      el('div', { class: 'tc-mmenu-contact' },
        el('a', { href: 'tel:+21624678721' }, T('Appeler le 24\u202f678\u202f721', 'اتصل: 24\u202f678\u202f721')),
        el('a', { href: 'https://wa.me/21624678721', target: '_blank', rel: 'noopener' }, 'WhatsApp')));
    const bouton = el('button', { type: 'button', class: 'tc-burger', 'aria-label': T('Menu', 'القائمة'), 'aria-expanded': 'false', 'aria-controls': 'tc-mmenu' }, el('span', {}));
    const ouvrir = (oui) => {
      bouton.setAttribute('aria-expanded', String(oui)); panneau.hidden = !oui;
      if (oui) panneau.style.top = Math.max(0, tete.getBoundingClientRect().bottom) + 'px';
    };
    bouton.addEventListener('click', () => ouvrir(panneau.hidden));
    panneau.addEventListener('click', (e) => { if (e.target.closest('a')) ouvrir(false); });
    doc.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panneau.hidden) { ouvrir(false); bouton.focus(); } });
    doc.addEventListener('click', (e) => { if (!panneau.hidden && !panneau.contains(e.target) && !bouton.contains(e.target)) ouvrir(false); });
    window.addEventListener('resize', () => { if (innerWidth > 900) ouvrir(false); });
    zone.append(bouton);
    doc.body.append(panneau);
  }
  function boutonsRecherche() { doc.querySelectorAll('[data-ouvrir-recherche]').forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); ouvrirCalque(); })); }

  /* ---------- 6. Hassan, l'assistant automatique (27 déc. 2026) ----------
     Pour le retirer partout : mettre HASSAN à ''. Pour une seule page : <body data-hassan="non">. */
  const HASSAN = 'https://assistant-technic-compo.scandar-test.workers.dev';
  function inviterHassan() {
    if (!HASSAN || doc.body.dataset.hassan === 'non' || window.HASSAN_API !== undefined) return;
    const poser = () => {
      window.HASSAN_API = HASSAN;
      const s = doc.createElement('script'); s.src = '/commun/hassan/hassan.js?v=35'; s.async = true; doc.head.append(s);
    };
    const attendre = () => ('requestIdleCallback' in window ? requestIdleCallback(poser, { timeout: 2500 }) : setTimeout(poser, 600));
    if (doc.readyState === 'complete') attendre(); else addEventListener('load', attendre, { once: true });
  }

  function demarrer() {
    doc.body.append(bulle);
    doc.querySelectorAll('[data-recherche-metier]').forEach(h => monterRecherche(h));
    boutonsLangue(); boutonsRecherche(); barreMobile(); menuMobile(); inviterHassan();
    doc.querySelectorAll('[data-lancer-visite]').forEach(b => b.addEventListener('click', () => lancerVisite(doc.body.dataset.visite || location.pathname, true)));
  }
  window.TC = { monterRecherche, chercher, ouvrirRecherche: ouvrirCalque, lancerVisite, normaliser, AR };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
