/* Hassan vendeur (27 déc. 2026) — conseils dans le panier et relances dans le studio.
   Tout est calculé avec les prix du studio (PRODUITS, PACKS, totalPanier) : aucun prix n'est écrit ici, aucune IA, aucun chiffre inventé.
   Règles : 3 propositions au plus, « Non merci » respecté pour toute la visite, 2 relances au plus par visite. */
(function () {
  'use strict';
  if (typeof Panier === 'undefined' || typeof PRODUITS === 'undefined') return;
  const S = { lire: (k) => { try { return sessionStorage.getItem('hsn.v.' + k); } catch (_) { return null; } }, ecrire: (k, v) => { try { sessionStorage.setItem('hsn.v.' + k, v); } catch (_) {} } };
  /* « 70 DT » et non « 70,000 DT », qui se lirait soixante-dix mille. */
  const court = (n, d) => { const v = Math.round(n * 1000) / 1000, s = v.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(v) ? 0 : d, maximumFractionDigits: 3 }).replace(/[\u202f\u00a0]/g, ' '); return s + L2(' DT', ' د.ت'); };
  const D = (n) => court(n, 2);
  /* Ce qui va avec chaque produit, dans l'ordre de l'utile. Seuls les produits assortis (même design, mêmes textes) s'ajoutent en un appui. */
  const AVEC = {
    ordonnances: ['certificats', 'cartes', 'fiches', 'entetes', 'enveloppes'], certificats: ['ordonnances', 'cartes', 'entetes', 'enveloppes'], fiches: ['ordonnances', 'certificats', 'cartes'],
    cartes: ['ordonnances', 'entetes', 'enveloppes', 'blocs', 'certificats'], entetes: ['enveloppes', 'cartes', 'chemises', 'blocs'], enveloppes: ['entetes', 'cartes', 'blocs'], chemises: ['cartes', 'entetes', 'enveloppes'], blocs: ['cartes', 'entetes', 'enveloppes'],
    carnets: ['cartes', 'entetes', 'enveloppes'], pochettes: ['entetes', 'cartes', 'enveloppes'], menus: ['cartes', 'sets', 'chevalets', 'flyers'], sets: ['menus', 'chevalets', 'cartes'], chevalets: ['menus', 'sets', 'cartes'], flyers: ['cartes', 'depliants', 'affiches'], depliants: ['cartes', 'flyers'], affiches: ['flyers', 'cartes'],
    boncadeaux: ['cartes', 'flyers', 'etiquettes'], etiquettes: ['cartes', 'autocollants', 'boncadeaux'], autocollants: ['cartes', 'etiquettes'], etiqcles: ['cartes', 'carnets'], colis: ['cartes', 'carnets'], garanties: ['cartes', 'carnets'], tombola: ['affiches', 'flyers'], bandes: ['portecartes', 'accroches'], portecartes: ['accroches', 'bandes', 'cartes'], accroches: ['portecartes', 'bandes'], attestations: ['cartes', 'entetes'], sousmain: ['calpoche', 'cartes'], calpoche: ['sousmain', 'cartes']
  };
  const NOMS = { cartes: ['cartes de visite', 'بطاقة زيارة'], entetes: ['en-têtes de lettre', 'ورقة رأس رسالة'], enveloppes: ['enveloppes', 'ظرف'], chemises: ['chemises à rabat', 'ملف'], blocs: ['blocs-notes', 'دفتر ملاحظات'], ordonnances: ['ordonnances', 'وصفة طبية'], certificats: ['certificats', 'شهادة طبية'], fiches: ['fiches patients', 'ملف مريض'] };
  const nomDe = (k) => NOMS[k] ? L2(NOMS[k][0], NOMS[k][1]) : trA(PRODUITS[k].nom);
  /* Le même modèle décliné sur un autre produit, tel que le studio le fait déjà. */
  function article(source, k, q, opts) {
    const base = ctxArticle(source); if (!base.design || !TRIO.includes(k) || !assorti(k, base.design)) return null;
    const c = ctxExtra({ ...base, quantite: q }, k, { q, opts: opts || {} });
    if (!PRODUITS[k].quantites(c).includes(q)) return null;
    return { prod: k, design: c.design.id, couleur: c.couleur, metier: source.metier, quantite: q, reglages: Panier.reglagesDe(c) };
  }
  const total = (a) => totalPanier(a).net;
  const arrondi = (n) => Math.round(n * 1000) / 1000;
  function propositions(a) {
    const der = a[a.length - 1], met = der.metier && der.metier !== 'tous' ? der.metier : null, dans = new Set(a.map((x) => x.prod)), avant = total(a), P = [];
    const utiles = met ? produitsUtiles(met) : null, source = a.slice().reverse().find((x) => TRIO.includes(x.prod));
    /* 1. Un pack à compléter : annoncé seulement s'il coûte vraiment moins cher. */
    if (source && !totalPanier(a).pack) {
      const packs = PACKS.map((p) => {
        const ks = Object.keys(p.q), la = ks.filter((k) => a.some((x) => x.prod === k && x.quantite === p.q[k])), manque = ks.filter((k) => !dans.has(k));
        if (!la.length || la.length + manque.length !== ks.length || (met === 'medical' && la.length < 2)) return null;
        const plus = manque.map((k) => article(source, k, p.q[k], k === 'enveloppes' && p.fenetre ? { fenetre: 'oui' } : {})); if (plus.some((x) => !x)) return null;
        const seul = plus.reduce((t, x) => t + (prixArticle(x) || 0), 0), apres = arrondi(total(a.concat(plus)) - avant);
        return totalPanier(a.concat(plus)).pack && apres < seul - 1 ? { p, plus, seul: arrondi(seul), apres } : null;
      }).filter(Boolean).sort((x, y) => x.apres - y.apres);
      if (packs[0]) { const k = packs[0]; P.push({ type: 'pack', ajoute: k.plus, prix: k.apres, barre: k.seul, titre: L2(k.p.nom, k.p.nomAr), texte: L2('Ajoutez ', 'أضف ') + k.plus.map((x) => nb(x.quantite) + ' ' + nomDe(x.prod)).join(L2(' et ', ' و')) }); }
    }
    /* 2. Les produits qui vont avec, au même design. */
    const pris = new Set(P.flatMap((x) => x.ajoute.map((y) => y.prod)));
    for (const k of AVEC[der.prod] || []) {
      if (P.length >= 2 || dans.has(k) || pris.has(k) || !PRODUITS[k] || (utiles && !utiles.includes(k)) || (MEDICAL.includes(k) && met !== 'medical')) continue;
      const x = source && [{ fiches: 500, blocs: 50 }[k] || 1000, 1000, 500].map((q) => article(source, k, q)).find(Boolean);
      if (x) { const p = prixArticle(x); if (p && p <= Math.max(250, avant * 1.2)) P.push({ type: 'plus', ajoute: [x], prix: arrondi(total(a.concat(x)) - avant), titre: nb(x.quantite) + ' ' + nomDe(k), texte: L2('Même modèle, avec vos textes déjà en place', 'نفس النموذج، ونصوصك جاهزة') }); }
      else P.push({ type: 'voir', produit: k, metier: met, titre: trA(PRODUITS[k].nom), texte: L2('Voir les modèles de votre métier', 'شاهد نماذج مهنتك') });
    }
    /* 3. La quantité au-dessus, quand le prix à l'unité baisse nettement. */
    try {
      const c = ctxArticle(der), qs = PRODUITS[der.prod].quantites(c), q = qs[qs.indexOf(der.quantite) + 1], p0 = prixArticle(der);
      if (q && p0 && q <= der.quantite * 2.5) {
        const y = { ...der, quantite: q }, p1 = prixArticle(y), b = a.map((x) => x === der ? y : x), ecart = arrondi(total(b) - avant);
        if (p1 && p1 / q < (p0 / der.quantite) * .95 && !totalPanier(a).pack && ecart > 0 && ecart <= Math.max(150, avant * .9) && S.lire('qte-ok') !== '1') P.push({ type: 'quantite', remplace: y, prix: ecart, titre: L2('Passer à ', 'ارفع الكمية إلى ') + nb(q) + ' ' + (NOMS[der.prod] ? nomDe(der.prod) : ''), texte: u(p1 / q) + L2(' l’unité au lieu de ', ' للوحدة بدل ') + u(p0 / der.quantite) });
      }
    } catch (_) {}
    return P.slice(0, 3);
  }
  const u = (n) => court(n, 3);
  const visage = () => el('img', { class: 'hsv-tete', src: '/commun/hassan/img/hassan-09-bulle.webp', alt: '', width: 48, height: 48 });
  let dernierAjout = '';
  /* Bloc affiché dans le panier, entre les articles et le total. */
  function bloc(a, T, rafraichir) {
    const refus = S.lire('non') === '1' || Number(S.lire('oui') || 0) >= 3, P = refus ? [] : propositions(a), manque = arrondi(FRANCO - T.net);
    const mot = dernierAjout ? L2('C’est ajouté. ', 'تمت الإضافة. ') : ''; dernierAjout = '';
    const lignes = P.map((x) => {
      const action = x.type === 'voir' ? L2('Voir', 'شاهد') : x.type === 'quantite' ? L2('Changer', 'غيّر') : L2('Ajouter', 'أضف');
      const b = el('button', { type: 'button', class: 'hsv-offre' + (x.type === 'pack' ? ' pack' : ''), 'data-offre': x.type, onclick: () => {
        if (x.type === 'voir') { location.href = (document.documentElement.lang === 'ar' ? '/ar' : '') + '/conception/?produit=' + x.produit + (x.metier ? '&metier=' + x.metier : ''); return; }
        S.ecrire('oui', String(Number(S.lire('oui') || 0) + 1)); if (x.type === 'quantite') S.ecrire('qte-ok', '1');
        if (x.type === 'quantite') Panier.mettre(x.remplace, x.remplace.id); else x.ajoute.forEach((y) => Panier.mettre(y));
        dernierAjout = '1'; rafraichir();
      } }, el('span', { class: 'hsv-t' }, el('b', {}, x.titre), el('small', {}, x.texte)),
        el('span', { class: 'hsv-p' }, x.prix != null && x.type !== 'voir' ? el('b', { dir: 'ltr' }, '+ ' + D(x.prix)) : null, x.barre ? el('s', { dir: 'ltr' }, D(x.barre)) : null, el('i', {}, action)));
      return b;
    });
    const livraison = !T.devis && manque > 0 && manque <= 160 ? L2('Plus que ' + D(manque) + ' HT et la livraison dans le Grand Tunis est offerte (20 DT).', 'بقي ' + D(manque) + ' فقط ليصبح التوصيل إلى تونس الكبرى مجانياً (20 د.ت).')
      : !T.devis && manque <= 0 ? L2('Livraison offerte dans le Grand Tunis pour cette commande.', 'التوصيل إلى تونس الكبرى مجاني لهذا الطلب.') : '';
    const fin = L2('C’est tout bon ? Touchez « Passer commande » : vous recevez le bon à tirer, et rien ne s’imprime sans votre accord.', 'كل شيء جاهز؟ المس « إتمام الطلب »: نرسل لك نسخة إثبات، ولا نطبع شيئاً دون موافقتك.');
    return el('section', { class: 'hsv', 'aria-label': L2('Les conseils de Hassan', 'نصائح حسان') },
      el('div', { class: 'hsv-dit' }, visage(), el('p', {}, el('b', {}, L2('Hassan', 'حسان')), ' ', mot + (lignes.length ? L2('Pendant qu’on y est, voici ce qui va avec votre commande :', 'وبما أننا هنا، هذا ما يناسب طلبك:') : fin))),
      lignes.length ? el('div', { class: 'hsv-liste' }, ...lignes) : null,
      livraison ? el('p', { class: 'hsv-liv' }, livraison) : null,
      lignes.length ? el('div', { class: 'hsv-fin' }, el('small', {}, fin), el('button', { type: 'button', class: 'extra-btn', onclick: () => { S.ecrire('non', '1'); rafraichir(); } }, L2('Non merci', 'لا شكراً'))) : null);
  }
  /* ---------- Relances : seulement si le client ne touche plus à rien, et 2 fois au plus par visite. ---------- */
  let bouge = Date.now(), ouvertA = 0;
  for (const t of ['pointerdown', 'keydown', 'input', 'scroll', 'touchmove']) document.addEventListener(t, () => { bouge = Date.now(); }, { capture: true, passive: true });
  const dire = (cle, texte, bouton, action) => {
    if (!window.HassanDit || S.lire(cle) === '1' || Number(S.lire('n') || 0) >= 2) return;
    if (window.HassanDit(texte, bouton, action)) { S.ecrire(cle, '1'); S.ecrire('n', String(Number(S.lire('n') || 0) + 1)); }
  };
  setInterval(() => {
    if (document.hidden || document.querySelector('dialog[open]')) { bouge = Date.now(); return; }
    const calme = Date.now() - bouge, st = document.getElementById('studio').classList.contains('ouvert'), C = window.TCStudioCourant;
    if (!st) ouvertA = 0; else if (!ouvertA) ouvertA = Date.now();
    if (st && C && Date.now() - ouvertA > 30000 && calme > 15000 && !Panier.contient(C.prod, C.e.design)) {
      if (C.e.quantite) dire('panier', L2('Votre modèle vous plaît ? Je le mets au panier. Vous pourrez encore tout modifier.', 'هل أعجبك النموذج؟ أضعه في السلة، ويمكنك تعديله لاحقاً.'), L2('Ajouter au panier', 'أضف إلى السلة'), () => C.ajouter());
      else dire('qte', L2('Combien vous en faut-il ? Choisissez la quantité, le prix s’affiche tout de suite.', 'كم تحتاج؟ اختر الكمية ويظهر السعر مباشرة.'), L2('Choisir la quantité', 'اختر الكمية'), () => C.quantite());
      return;
    }
    const n = Panier.lire().length;
    if (n && calme > 25000 && (!st || (C && Panier.contient(C.prod, C.e.design)))) {
      const T = totalPanier(Panier.lire());
      dire('finir', L2('Votre panier est prêt : ' + n + (n > 1 ? ' produits, ' : ' produit, ') + D(T.net) + ' HT. On termine ?', 'سلتك جاهزة: ' + n + ' منتج، ' + D(T.net) + ' دون الأداءات. ننهي الطلب؟'), L2('Voir ma commande', 'عرض طلبي'), () => ouvrirPanier());
    }
  }, 3000);
  window.TCVente = { bloc, propositions };
  /* Arrivée depuis une autre page avec « Voir mon panier » */
  if (new URLSearchParams(location.search).get('panier') === '1' && Panier.lire().length) setTimeout(() => ouvrirPanier(), 350);
})();
