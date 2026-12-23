/* Technic Compo — plusieurs numéros de téléphone (23 déc. 2026)
   ------------------------------------------------------------------
   Le client peut mettre 1, 2 ou 3 numéros. Ils sont gardés ensemble dans le
   champ « tel », séparés par « / » : tout le reste du studio (mémoire, panier,
   mail, partage, PDF d'impression) fonctionne donc sans changement.
   - champ()   : la saisie, avec « + Ajouter un numéro » ;
   - dessiner(): si la ligne devient trop serrée sur le modèle, les numéros
                 passent sur deux ou trois lignes à une taille lisible. */
window.TCTel = (() => {
  'use strict';
  const MAX = 3, SEP = ' / ';
  const L = (fr, ar) => document.documentElement.lang === 'ar' ? ar : fr;
  const decouper = (v) => String(v || '').split(/\s+\/\s*|\s*\/\s+/).map(s => s.trim()).filter(Boolean).slice(0, MAX);
  const joindre = (a) => a.map(s => String(s || '').trim()).filter(Boolean).slice(0, MAX).join(SEP);

  /* ---------- Saisie ---------- */
  function champ(valeur, change, attrs = {}) {
    const boite = document.createElement('div'); boite.className = 'tel-multi';
    const liste = document.createElement('div'); liste.className = 'tel-liste';
    const plus = document.createElement('button'); plus.type = 'button'; plus.className = 'tel-plus';
    plus.textContent = L('+ Ajouter un numéro', '+ أضف رقماً');
    let ph = attrs.placeholder || '';
    const saisies = () => [...liste.querySelectorAll('input')];
    const lire = () => joindre(saisies().map(z => z.value));
    const dire = () => change?.(lire());
    const maj = () => { const n = liste.children.length; plus.hidden = n >= MAX;
      saisies().forEach((z, i) => { z.placeholder = i ? L('Autre numéro', 'رقم آخر') : ph; z.setAttribute('aria-label', L('Téléphone ', 'الهاتف ') + (i + 1)); }); };
    const ligne = (v) => {
      const rang = document.createElement('div'); rang.className = 'tel-ligne';
      const z = document.createElement('input'); z.type = 'tel'; z.inputMode = 'tel'; z.dir = 'ltr'; z.maxLength = 40; z.value = v || '';
      for (const [k, x] of Object.entries(attrs)) if (k.startsWith('data-') || k === 'autocomplete') z.setAttribute(k, x);
      if (attrs.onfocus) z.addEventListener('focus', attrs.onfocus); if (attrs.onblur) z.addEventListener('blur', attrs.onblur);
      z.addEventListener('input', dire); rang.append(z);
      if (liste.children.length) {
        const x = document.createElement('button'); x.type = 'button'; x.className = 'tel-moins'; x.textContent = '×';
        x.setAttribute('aria-label', L('Retirer ce numéro', 'حذف هذا الرقم'));
        x.addEventListener('click', () => { rang.remove(); maj(); dire(); saisies().at(-1)?.focus(); }); rang.append(x);
      }
      liste.append(rang); return z;
    };
    const poser = (v) => { liste.replaceChildren(); const a = decouper(v); ligne(a[0]); a.slice(1).forEach(ligne); maj(); };
    plus.addEventListener('click', () => { const z = ligne(''); maj(); z.focus(); });
    boite.append(liste, plus); poser(valeur);
    Object.defineProperties(boite, {
      value:{get:lire, set:(v) => { if (joindre(decouper(v)) !== lire()) poser(v); }},
      placeholder:{get:() => ph, set:(v) => { ph = v || ''; maj(); }}});
    boite.focus = (o) => saisies()[0].focus(o); boite.select = () => saisies()[0].select();
    return boite;
  }
  /* Numéros tunisiens à 8 chiffres, un à trois, séparés par « / », une virgule ou « ou » */
  const valide = (v, un) => { const a = String(v || '').split(/\s*(?:\/|,|;|\bou\b|\bet\b)\s*/i).filter(s => s.trim()); return a.length > 0 && a.length <= MAX && a.every(un); };

  /* ---------- Dessin ---------- */
  const att = (s, k) => { const m = s.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const poserAtt = (s, k, v) => new RegExp('\\s' + k + '="').test(s) ? s.replace(new RegExp('(\\s' + k + '=")[^"]*"'), '$1' + v + '"') : s + ' ' + k + '="' + v + '"';
  const r3 = (v) => +v.toFixed(3), num = (s, k) => parseFloat(att(s, k));
  const brut = (t) => t.replace(/&#x202[A-E];|[\u202a-\u202e]/g, '').replace(/&amp;/g, '&').replace(/&#39;|&quot;/g, "'");
  /* Lecture du dessin : textes et rectangles, en mm de la page, quels que soient les groupes déplacés ou mis à l'échelle */
  function lire(svg) {
    const T = [], B = [], pile = [{x:0, y:0, k:1, ok:true}];
    for (const m of svg.matchAll(/<(\/?)(g|svg|defs|clipPath|pattern|symbol|text|rect)\b([^>]*?)(\/?)>/g)) {
      const [tout, fin, nom, at, seul] = m, h = pile[pile.length - 1];
      if (fin) { if (nom !== 'text' && nom !== 'rect' && pile.length > 1) pile.pop(); continue; }
      let c = h; const tr = att(at, 'transform');
      if (tr) { c = {...h}; for (const t of tr.matchAll(/(\w+)\(([^)]*)\)/g)) { const v = t[2].split(/[\s,]+/).map(Number);
        if (t[1] === 'translate') { c.x += c.k * v[0]; c.y += c.k * (v[1] || 0); } else if (t[1] === 'scale' && (v[1] === undefined || Math.abs(v[1] - v[0]) < 1e-6)) c.k *= v[0]; else c.ok = false; } }
      if (nom === 'text') {
        const f = svg.indexOf('</text>', m.index), corps = svg.slice(m.index + tout.length, f);
        const n = {deb:m.index, fin:f + 7, attrs:at, corps, t:brut(corps).trim(), c, x:c.x + c.k * num(at, 'x'), y:c.y + c.k * num(at, 'y'), s:c.k * num(at, 'font-size'), anc:att(at, 'text-anchor') || 'start',
          tl:c.k * (num(at, 'textLength') || 0), ff:att(at, 'font-family') || 'Arial', w:num(at, 'font-weight') || 400, it:/italic/.test(at), ls:c.k * (num(at, 'letter-spacing') || 0)};
        if (c.ok && n.s > 0 && isFinite(n.x) && isFinite(n.y) && !corps.includes('<')) T.push(n);
      } else if (nom === 'rect') { const w = num(at, 'width'), ht = num(at, 'height'), x = num(at, 'x') || 0, y = num(at, 'y') || 0;
        if (c.ok && w > 0 && ht > 0 && !/%/.test((att(at, 'width') || '') + (att(at, 'height') || ''))) B.push([c.x + c.k * x, c.y + c.k * y, c.x + c.k * (x + w), c.y + c.k * (y + ht)]);
      } else if (!seul) pile.push(nom === 'g' ? c : {...c, ok:false});
    }
    return {T, B};
  }
  let toile = null;
  const nature = (n, t, s) => { toile ||= document.createElement('canvas').getContext('2d'); toile.font = (n.it ? 'italic ' : '') + n.w + ' 100px ' + n.ff; return toile.measureText(t).width / 100 * s * 1.01 + t.length * Math.min(n.ls, s * .05); };
  /* Répartition équilibrée des numéros (et de l'e-mail, de l'adresse… sur la même ligne) en k lignes */
  function lignes(n, t, k) {
    const p = t.split(/(\s+\/\s+|\s*[·•|]\s*|\s+[—–]\s+)/), nbm = (p.length + 1) / 2; if (nbm < k) return null;
    let best = null;
    const essai = (deb, reste, acc) => {
      if (reste === 1) { const l = [...acc, p.slice(deb * 2).join('').trim()], m = Math.max(...l.map(x => nature(n, x, 1))); if (!best || m < best.m - 1e-6) best = {m, l}; return; }
      for (let i = deb + 1; i <= nbm - reste + 1; i++) essai(i, reste - 1, [...acc, p.slice(deb * 2, i * 2 - 1).join('').trim()]);
    };
    essai(0, k, []); return best;
  }
  const bornes = (n, l) => n.anc === 'middle' ? [n.x - l / 2, n.x + l / 2] : n.anc === 'end' ? [n.x - l, n.x] : [n.x, n.x + l];
  function ajuster(d, un, numeros) {
    const N = lire(d.svg), R = lire(un.svg), tout = numeros.join(SEP);
    const A = N.T.filter(n => n.t.includes(tout)), P = R.T.filter(n => n.t.includes(numeros[0]));
    if (!A.length || A.length !== P.length) return d;
    let out = '', pos = 0;
    A.forEach((n, i) => {
      const s0 = P[i].s, marge = Math.min(4, d.W * .045), pleine = nature(n, n.t, n.s);
      const boites = N.B.filter(([x0, y0, x1, y1]) => n.x >= x0 - .2 && n.x <= x1 + .2 && n.y - n.s * .3 > y0 && n.y - n.s * .3 < y1 && y1 - y0 > n.s * 1.1);
      const place = n.anc === 'middle' ? 2 * Math.min(n.x, d.W - n.x) - 2 * marge : n.anc === 'end' ? n.x - marge : d.W - n.x - marge;
      const dispo = n.tl || Math.min(pleine, Math.max(place, 1));
      const etat = Math.min(1, dispo / pleine) * n.s / s0;   // 1 = pleine taille ; 0,5 = moitié
      if (etat >= .88) return;
      let mieux = {v:etat * s0 * 1.12};
      const autres = N.T.filter(v => v !== n && v.t);
      for (let k = 2; k <= Math.min(4, numeros.length + 1); k++) {
        const g = lignes(n, n.t, k); if (!g) continue;
        let s = Math.min(s0, dispo / g.m);
        const [a, b] = bornes(n, g.m * s), gene = autres.filter(v => { const [c, e] = bornes(v, v.tl || nature(v, v.t, v.s)); return c < b && e > a; });
        const haut = Math.max(marge, ...boites.map(q => q[1] + .12 * s), ...gene.filter(v => v.y < n.y - .2 * v.s).map(v => v.y + .25 * v.s));
        const bas = Math.min(d.H - marge, ...boites.map(q => q[3] - .12 * s), ...gene.filter(v => v.y > n.y + .2 * v.s).map(v => v.y - .8 * v.s));
        const H = (k - 1) * 1.14 + .78; if (H * s > bas - haut) s = (bas - haut) / H;
        if (!(s > mieux.v)) continue;
        const pas = 1.14 * s, y0 = Math.max(haut + .74 * s, Math.min(n.y - .36 * s0 + .36 * s - (k - 1) * pas / 2, bas - .04 * s - (k - 1) * pas));
        mieux = {v:s, l:g.l, s, y0, pas};
      }
      if (!mieux.l) return;
      let base = n.attrs.replace(/\s(textLength|lengthAdjust)="[^"]*"/g, '');
      if (n.ls) base = poserAtt(base, 'letter-spacing', r3(Math.min(n.ls, mieux.s * .05) / n.c.k));
      base = poserAtt(poserAtt(base, 'font-size', r3(mieux.s / n.c.k)), 'data-tc28', 'tel');
      out += d.svg.slice(pos, n.deb) + mieux.l.map((t, j) => '<text' + poserAtt(base, 'y', r3((mieux.y0 + j * mieux.pas - n.c.y) / n.c.k)) + '>' + (/[\u0600-\u06ff]/.test(t) ? '&#x202B;' + ESC(t) + '&#x202C;' : ESC(t)) + '</text>').join('');
      pos = n.fin;
    });
    return {...d, svg: out + d.svg.slice(pos)};
  }
  /* f(e) = dessin normal ; un(e) = même dessin avec le premier numéro seul */
  let seul = false;
  function dessiner(tel, f) {
    const a = decouper(tel); if (a.length < 2) return f();
    const d = f(); let un; seul = true; try { un = f(); } finally { seul = false; }
    try { return ajuster(d, un, a); } catch (err) { console.error(err); return d; }
  }
  return {MAX, SEP, decouper, joindre, champ, valide, dessiner, premier:(t) => seul ? (decouper(t)[0] || t) : t};
})();
