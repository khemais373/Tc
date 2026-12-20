/* ===================== Technic Compo — traduction des textes générés en direct =====================
   Les pages /ar/ sont déjà traduites à la construction. Ce script traduit ce que les scripts des pages
   ajoutent ensuite (studio, calculateurs, messages), avec le même dictionnaire : window.TC_AR (exact)
   et window.TC_AR_M (modèles où # remplace un nombre). Les dessins (svg) ne sont jamais touchés. */
(function () {
  'use strict';
  const D = window.TC_AR || {}, M = window.TC_AR_M || {};
  const EN_LIGNE = new Set(['A', 'B', 'STRONG', 'EM', 'I', 'SPAN', 'SMALL', 'BR', 'U', 'SUP', 'SUB', 'MARK', 'ABBR', 'S', 'DEL', 'INS', 'TIME', 'BDI', 'Q', 'CITE']);
  const OPAQUES = new Set(['SCRIPT', 'STYLE', 'SVG', 'svg', 'CODE', 'PRE', 'NOSCRIPT', 'TEMPLATE', 'TEXTAREA', 'CANVAS', 'IFRAME', 'INPUT']);
  const ATTRS = ['title', 'placeholder', 'alt', 'aria-label', 'data-aide', 'data-label'];
  const LETTRE = /[A-Za-zÀ-ÿ]{2}/, NUM = /\d+(?:[  .,]\d+)*/g;
  const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
  const manquants = window.TC_I18N_MANQUANTS = new Set();

  function modele(k) {
    if (!/\d/.test(k)) return null;
    const nums = [];
    const t = k.split(/(\[\/?\d+\]|\[br\])/).map((p, j) => j % 2 ? p : p.replace(NUM, (m) => { nums.push(m); return '#'; })).join('');
    const v = M[t]; if (v == null) return null;
    const ins = nums.map(n => n.replace(/ /g, '\u00A0'));   // « 1 000 » reste d'un bloc en arabe (espace insécable)
    let i = 0; return v.split(/(\[\/?\d+\]|\[br\])/).map((p, j) => j % 2 ? p : p.replace(/#/g, () => ins[i++] ?? '')).join('');
  }
  let muet = 0;
  function trad(k) {
    if (!k || !LETTRE.test(k) || /[\u0600-\u06FF]/.test(k)) return null;   // déjà en arabe
    let v = D[k] ?? modele(k);
    if (v == null && k.includes(' · ') && !/\[\/?\d+\]/.test(k)) {
      const p = k.split(' · ').map(x => LETTRE.test(x) ? (D[x] ?? modele(x)) : x);
      if (p.every(x => x != null)) v = p.join(' · ');
    }
    if (v == null && !muet) manquants.add(k);
    return v;
  }
  function exclu(n) {
    for (let e = n; e && e.nodeType === 1; e = e.parentNode) {
      if (OPAQUES.has(e.tagName) || e.namespaceURI === 'http://www.w3.org/2000/svg') return true;
      if (e.getAttribute('translate') === 'no' || e.classList.contains('notranslate') || e.hasAttribute('data-no-i18n')) return true;
    }
    return false;
  }
  function estUnite(el) {
    if (OPAQUES.has(el.tagName) || el.namespaceURI === 'http://www.w3.org/2000/svg') return false;
    let texte = false;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n = w.nextNode();
    while (n) {
      if (n.nodeType === 3) { if (n.data.trim()) texte = true; }
      else { if (!EN_LIGNE.has(n.tagName)) return false; if (n.tagName === 'I' && !n.textContent.trim()) return false; }
      n = w.nextNode();
    }
    return texte;
  }
  function gabarit(el) {
    const balises = [];
    const rec = (n) => { let out = '';
      for (const c of n.childNodes) {
        if (c.nodeType === 3) out += c.data;
        else if (c.nodeType === 1) { if (c.tagName === 'BR') { out += '[br]'; continue; } balises.push(c); const i = balises.length; out += `[${i}]` + rec(c) + `[/${i}]`; }
      }
      return out; };
    return [norm(rec(el)), balises];
  }
  /* Reconstruit le contenu à partir du modèle traduit en réutilisant les éléments existants (écouteurs conservés). */
  function remplir(el, modeleAr, balises) {
    const jetons = modeleAr.split(/(\[\/?\d+\]|\[br\])/).filter(x => x !== '');
    const pile = [document.createDocumentFragment()];
    for (const j of jetons) {
      let m;
      if ((m = j.match(/^\[(\d+)\]$/))) { const b = balises[+m[1] - 1]; if (!b) continue; while (b.firstChild) b.removeChild(b.firstChild); pile[pile.length - 1].append(b); pile.push(b); }
      else if (/^\[\/\d+\]$/.test(j)) { if (pile.length > 1) pile.pop(); }
      else if (j === '[br]') pile[pile.length - 1].append(document.createElement('br'));
      else pile[pile.length - 1].append(document.createTextNode(j));
    }
    while (el.firstChild) el.removeChild(el.firstChild);
    el.append(pile[0]);
  }
  function attributs(el) {
    for (const a of ATTRS) { const v = el.getAttribute(a); if (v && LETTRE.test(v)) { const t = trad(norm(v)); if (t != null && t !== v) el.setAttribute(a, t); } }
    if (el.tagName === 'INPUT' && /^(submit|button)$/.test(el.type) && LETTRE.test(el.value)) { const t = trad(norm(el.value)); if (t != null && t !== el.value) el.value = t; }
  }
  function texte(n) {
    const k = norm(n.data); if (!k) return;
    const t = trad(k); if (t == null || t === k) return;
    const av = n.data.match(/^\s*/)[0], ap = n.data.match(/\s*$/)[0];
    n.data = av + t + ap;
  }
  function traduire(racine) {
    if (racine.nodeType === 3) { if (!exclu(racine.parentNode)) texte(racine); return; }
    if (racine.nodeType !== 1 || exclu(racine)) return;
    const pile = [racine];
    while (pile.length) {
      const el = pile.pop();
      if (OPAQUES.has(el.tagName) || el.namespaceURI === 'http://www.w3.org/2000/svg' || el.hasAttribute('data-no-i18n') || el.classList.contains('notranslate')) continue;
      attributs(el);
      if (el !== document.body && estUnite(el)) {
        const [k, balises] = gabarit(el);
        const t = trad(k);
        if (t != null) { if (t !== k) remplir(el, t, balises); balises.forEach(attributs); continue; }
        muet++; try { traduireEnfants(el); } finally { muet--; } continue;   // phrase absente : on tente les morceaux sans les noter
      }
      for (const c of el.childNodes) { if (c.nodeType === 3) texte(c); else if (c.nodeType === 1) pile.push(c); }
    }
  }
  function traduireEnfants(el) {
    for (const c of el.childNodes) { if (c.nodeType === 3) texte(c); else if (c.nodeType === 1) { attributs(c); traduireEnfants(c); } }
  }
  let file = new Set(), prevu = false, passes = 0;
  setInterval(() => { passes = 0; }, 1000);
  /* Le plus grand ancêtre qui forme encore une phrase entière (pour traduire la phrase, pas ses morceaux) */
  function racineUnite(n) {
    let u = null;
    for (let e = n.nodeType === 1 ? n : n.parentElement; e && e !== document.body; e = e.parentElement) { if (estUnite(e)) u = e; else break; }
    return u || n;
  }
  const vider = () => { prevu = false; const l = file; file = new Set(); const vus = new Set();
    l.forEach(n => { if (!n.isConnected) return; const r = racineUnite(n); if (vus.has(r)) return; vus.add(r); traduire(r); }); };
  const obs = new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'childList') m.addedNodes.forEach(n => file.add(n));
      else if (m.type === 'characterData') file.add(m.target);
      else if (m.type === 'attributes') file.add(m.target);
    }
    if (!prevu && file.size) { prevu = true; if (++passes > 50) { passes = 0; setTimeout(vider, 50); } else queueMicrotask(vider); }
  });
  function demarrer() {
    traduire(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    document.title = trad(norm(document.title)) ?? document.title;
  }
  /* alert() et confirm() des pages : traduits aussi */
  const _alert = window.alert.bind(window), _confirm = window.confirm.bind(window);
  window.alert = (m) => _alert(trad(norm(m)) ?? m);
  window.confirm = (m) => _confirm(trad(norm(m)) ?? m);
  window.TC_I18N = { traduire, trad, manquants };
  if (document.body) demarrer(); else document.addEventListener('DOMContentLoaded', demarrer);
})();
