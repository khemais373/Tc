/* ============================================================
   Technic Compo — fichiers prêts à imprimer (6 déc. 2026)
   Pour chaque face commandée dans le Design studio :
   - textes vectorisés (contours des lettres, mêmes polices que l'aperçu, arabe compris) ;
   - fond perdu réel de 5 mm (ce qui touche le bord du format est prolongé de 5 mm,
     et tout ce qui dépasse déjà du format est gardé) ;
   - traits de coupe hors du fond perdu, légende de la commande ;
   - PDF vectoriel avec TrimBox / BleedBox, + SVG équivalent pour retouche.
   Enveloppes déjà fabriquées : pas de fond perdu ni de traits de coupe (bleed = 0).
   Chargé seulement au moment de la commande.
   ============================================================ */
const BASE = new URL('./', import.meta.url).href;

const FICHIERS = ['Almarai-Bold.ttf','Almarai-ExtraBold.ttf','Almarai-Light.ttf','Almarai-Regular.ttf','Amiri-Bold.ttf','Amiri-BoldItalic.ttf','Amiri-Italic.ttf','Amiri-Regular.ttf','ArefRuqaa-Bold.ttf','ArefRuqaa-Regular.ttf','BodoniModa-Italic-VF.ttf','BodoniModa-VF.ttf','Cairo-VF.ttf','Changa-VF.ttf','Cinzel-VF.ttf','CormorantGaramond-Italic-VF.ttf','CormorantGaramond-VF.ttf','DMSerifDisplay-Italic.ttf','DMSerifDisplay-Regular.ttf','ElMessiri-VF.ttf','GildaDisplay-Regular.ttf','Harmattan-Bold.ttf','Harmattan-Medium.ttf','Harmattan-Regular.ttf','Harmattan-SemiBold.ttf','InstrumentSans-Italic-VF.ttf','InstrumentSans-VF.ttf','Italiana-Regular.ttf','JetBrainsMono-Italic-VF.ttf','JetBrainsMono-VF.ttf','JosefinSans-Italic-VF.ttf','JosefinSans-VF.ttf','Lalezar-Regular.ttf','LibreBaskerville-Italic-VF.ttf','LibreBaskerville-VF.ttf','Lora-Italic-VF.ttf','Lora-VF.ttf','Marcellus-Regular.ttf','Montserrat-Italic-VF.ttf','Montserrat-VF.ttf','NotoKufiArabic-VF.ttf','NotoNaskhArabic-VF.ttf','Oswald-VF.ttf','PinyonScript-Regular.ttf','PlayfairDisplay-Italic-VF.ttf','PlayfairDisplay-VF.ttf','PoiretOne-Regular.ttf','Poppins-Bold.ttf','Poppins-BoldItalic.ttf','Poppins-Italic.ttf','Poppins-Light.ttf','Poppins-LightItalic.ttf','Poppins-Medium.ttf','Poppins-MediumItalic.ttf','Poppins-Regular.ttf','Poppins-SemiBold.ttf','Poppins-SemiBoldItalic.ttf','Raleway-Italic-VF.ttf','Raleway-VF.ttf','ReemKufi-VF.ttf','Tajawal-Bold.ttf','Tajawal-ExtraBold.ttf','Tajawal-Light.ttf','Tajawal-Medium.ttf','Tajawal-Regular.ttf','TenorSans-Regular.ttf','Unbounded-VF.ttf'];
const POIDS = {Thin:100, ExtraLight:200, Light:300, Regular:400, Medium:500, SemiBold:600, Bold:700, ExtraBold:800, Black:900};
const TABLE = {};
for (const f of FICHIERS) {
  const m = f.match(/^([A-Za-z]+)-(.*)\.ttf$/), fam = m[1].toLowerCase(), r = m[2];
  const e = TABLE[fam] || (TABLE[fam] = {vf:{}, st:{normal:{}, italic:{}}});
  if (r === 'VF') e.vf.normal = f; else if (r === 'Italic-VF') e.vf.italic = f;
  else { const it = /Italic$/.test(r); const w = r.replace(/Italic$/, '') || 'Regular'; e.st[it ? 'italic' : 'normal'][POIDS[w] || 400] = f; }
}
const GENERIQUES = {'serif':'librebaskerville', 'sansserif':'instrumentsans', 'monospace':'jetbrainsmono', 'cursive':'pinyonscript', 'systemui':'instrumentsans',
  'arial':'instrumentsans', 'helvetica':'instrumentsans', 'georgia':'librebaskerville', 'timesnewroman':'librebaskerville', 'inherit':'instrumentsans'};
const ARABE = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
const SVGNS = 'http://www.w3.org/2000/svg';
const INVISIBLES = /[\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/;

/* ---------- chargements ---------- */
let hbP = null, libsP = null;
const hbjs = () => hbP || (hbP = import(BASE + 'hb/index.mjs'));
const script = (src) => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.append(s); });
const libs = () => libsP || (libsP = (async () => { if (!window.jspdf) await script(BASE + 'jspdf.umd.min.js'); if (!window.svg2pdf) await script(BASE + 'svg2pdf.umd.min.js'); })());
const FACES = {}, POLICES = {};
async function face(fichier) {
  if (!FACES[fichier]) FACES[fichier] = (async () => {
    const hb = await hbjs(), buf = await (await fetch(BASE + 'polices/' + fichier)).arrayBuffer();
    const fc = new hb.Face(new hb.Blob(buf)); return {hb, fc, upem: fc.upem, uni: new Set(fc.collectUnicodes()), axes: fc.getAxisInfos ? fc.getAxisInfos() : {}};
  })();
  return FACES[fichier];
}
async function police(fichier, wght) {
  const cle = fichier + '@' + (wght || '');
  if (!POLICES[cle]) POLICES[cle] = (async () => {
    const F = await face(fichier), font = new F.hb.Font(F.fc);
    if (wght && F.axes && F.axes.wght) { const a = F.axes.wght; font.setVariations([new F.hb.Variation('wght', Math.max(a.min, Math.min(a.max, wght)))]); }
    const ext = font.hExtents();
    return {...F, font, asc: ext.ascender, desc: ext.descender};
  })();
  return POLICES[cle];
}
const cleFamille = (s) => s.trim().replace(/^["']|["']$/g, '').toLowerCase().replace(/[^a-z]/g, '');
/* Choisit le fichier de police comme le navigateur : 1re famille disponible qui contient tous les caractères */
async function choisir(familles, poids, italique, texte) {
  const essais = familles.map(cleFamille).map(k => TABLE[k] ? k : GENERIQUES[k]).filter(Boolean);
  essais.push(ARABE.test(texte) ? 'notonaskharabic' : 'instrumentsans', 'notonaskharabic', 'instrumentsans');
  const chars = [...texte].filter(c => c.trim() && !INVISIBLES.test(c)).map(c => c.codePointAt(0));
  for (const k of essais) {
    const e = TABLE[k]; if (!e) continue;
    let fichier, wght = null, synthGras = false, synthItal = false;
    const vf = italique && e.vf.italic ? e.vf.italic : (!italique || !Object.keys(e.st.italic).length) ? e.vf.normal : null;
    if (vf) { fichier = vf; wght = poids; synthItal = italique && vf === e.vf.normal; }
    else {
      const jeu = italique && Object.keys(e.st.italic).length ? e.st.italic : e.st.normal; synthItal = italique && jeu === e.st.normal;
      const ws = Object.keys(jeu).map(Number); if (!ws.length) continue;
      const w = ws.reduce((a, b) => Math.abs(b - poids) < Math.abs(a - poids) ? b : a); fichier = jeu[w]; synthGras = poids >= 600 && w <= 500;
    }
    const P = await police(fichier, wght);
    if (wght && P.axes.wght && poids >= 600 && P.axes.wght.max < 600) synthGras = true;
    if (chars.every(c => P.uni.has(c))) return {P, synthGras, synthItal, nom: k};
  }
  return null;
}

/* ---------- vectorisation des textes ---------- */
const typeCar = (c) => ARABE.test(c) ? 'R' : /[\p{L}\p{N}]/u.test(c) ? 'L' : 'N';
function segments(str, base) {
  const t = [...str].map(typeCar), n = t.length;
  for (let i = 0; i < n; i++) if (t[i] === 'N') { let j = i; while (j < n && t[j] === 'N') j++;
    const g = i > 0 ? t[i-1] : base, d = j < n ? t[j] : base; const v = g === d ? g : base; for (let k = i; k < j; k++) t[k] = v; i = j - 1; }
  const out = []; let cu = 0, debut = 0; const cars = [...str];
  for (let i = 0; i <= n; i++) if (i === n || (i > 0 && t[i] !== t[i-1])) { if (i > debut) { const s = cars.slice(debut, i).join(''); out.push({s, dir: t[debut], u: cu}); cu += s.length; } debut = i; }
  return out;
}
const f3 = (v) => Math.round(v * 1000) / 1000;
function cheminGlyphe(d, M) {   // applique la matrice M = [a,b,c,d,e,f] aux points d'un chemin de glyphe
  return d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, c, args) => {
    const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : []; let o = c;
    for (let i = 0; i + 1 < n.length; i += 2) { const x = n[i], y = n[i+1]; o += (i ? ' ' : '') + f3(M[0]*x + M[2]*y + M[4]) + ' ' + f3(M[1]*x + M[3]*y + M[5]); }
    return o;
  });
}
const mult = (A, B) => [A[0]*B[0] + A[2]*B[1], A[1]*B[0] + A[3]*B[1], A[0]*B[2] + A[2]*B[3], A[1]*B[2] + A[3]*B[3], A[0]*B[4] + A[2]*B[5] + A[4], A[1]*B[4] + A[3]*B[5] + A[5]];
function noeudsTexte(t) {
  const out = []; const tw = document.createTreeWalker(t, NodeFilter.SHOW_TEXT); let n;
  while ((n = tw.nextNode())) out.push({noeud: n, el: n.parentElement, brut: n.data});
  return out;
}
function replier(liste, preserve) {   // espaces repliés comme le fait le navigateur
  if (preserve) { liste.forEach(x => x.s = x.brut.replace(/[\n\r\t]/g, ' ')); return; }
  let precEspace = true;
  for (const x of liste) { let s = ''; for (const c of x.brut.replace(/[\n\r\t]/g, ' ')) { if (c === ' ') { if (precEspace) continue; precEspace = true; } else precEspace = false; s += c; } x.s = s; }
  for (let i = liste.length - 1; i >= 0; i--) { if (/ $/.test(liste[i].s)) { liste[i].s = liste[i].s.replace(/ $/, ''); break; } if (liste[i].s.length) break; }
}

/* Petits textes gris (moins de 9 pt) : passés en noir pur, une trame fine se lit mal en offset */
const estGris = (c) => { const v = (String(c).match(/[\d.]+/g) || []).map(Number); return /^rgb/.test(c) && v.length >= 3 && Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2]) <= 22 && Math.max(v[0], v[1], v[2]) <= 142; };
async function vectoriserTextes(svg, alertes, encres) {
  const racine = svg.getScreenCTM && svg.getScreenCTM(), inv = racine && racine.inverse();
  const textes = [...svg.querySelectorAll('text')];
  for (const t of textes) {
    const cs0 = getComputedStyle(t);
    if (cs0.display === 'none' || cs0.visibility === 'hidden') { t.remove(); continue; }
    let n = 0; try { n = t.getNumberOfChars(); } catch (e) {}
    if (!n) { t.remove(); continue; }
    const liste = noeudsTexte(t); replier(liste, t.getAttribute('xml:space') === 'preserve' || /pre/.test(cs0.whiteSpace));
    if (liste.reduce((a, x) => a + x.s.length, 0) !== n) { replier(liste, true); }
    if (liste.reduce((a, x) => a + x.s.length, 0) !== n) { alertes.push('Texte non vectorisé (espaces) : « ' + t.textContent.trim().slice(0, 40) + ' »'); continue; }
    const morceaux = []; let idx = 0;
    for (const x of liste) {
      if (!x.s.length) continue;
      const cs = getComputedStyle(x.el), taille = parseFloat(cs.fontSize), ls = parseFloat(cs.letterSpacing) || 0;
      const surChemin = !!x.el.closest('textPath');
      const choix = await choisir(cs.fontFamily.split(','), parseInt(cs.fontWeight) || 400, /italic|oblique/.test(cs.fontStyle), x.s);
      if (!choix) { alertes.push('Police introuvable : ' + cs.fontFamily); idx += x.s.length; continue; }
      const {P, synthGras, synthItal} = choix, s = taille / P.upem, sk = synthItal ? Math.tan(12 * Math.PI / 180) : 0;
      let d = '';
      const base = cs.direction === 'rtl' ? 'R' : 'L';
      if (surChemin) {
        for (let i = 0; i < x.s.length; i++) { const c = x.s[i]; if (!c.trim()) continue;
          const p = t.getStartPositionOfChar(idx + i), r = t.getRotationOfChar(idx + i) * Math.PI / 180;
          const b = new P.hb.Buffer(); b.addText(c); b.guessSegmentProperties(); P.hb.shape(P.font, b);
          const g = b.getGlyphInfos(), q = b.getGlyphPositions(); let pen = 0;
          g.forEach((gl, k) => { const M = mult([Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), p.x, p.y], [s, 0, -s*sk, -s, (pen + q[k].xOffset) * s, -q[k].yOffset * s]);
            d += cheminGlyphe(P.font.glyphToPath(gl.codepoint), M); pen += q[k].xAdvance; });
        }
      } else {
        for (const sg of segments(x.s, base)) {
          if (!sg.s.replace(/[\u00AD\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '').trim()) continue;
          let gauche = Infinity, droite = -Infinity;
          for (let i = 0; i < sg.s.length; i++) { const e = t.getExtentOfChar(idx + sg.u + i); if (e.width > 0 || sg.s[i].trim()) { gauche = Math.min(gauche, e.x); droite = Math.max(droite, e.x + e.width); } }
          const ligne = t.getStartPositionOfChar(idx + sg.u).y;
          const b = new P.hb.Buffer(); b.addText(sg.s); b.guessSegmentProperties(); if (sg.dir === 'R') b.setDirection(P.hb.Direction ? P.hb.Direction.RTL : 5); P.hb.shape(P.font, b);
          const g = b.getGlyphInfos(), q = b.getGlyphPositions();
          const avances = g.map((gl, k) => q[k].xAdvance * s + ((k === g.length - 1 || g[k+1].cluster !== gl.cluster) && sg.dir !== 'R' ? ls : 0));
          const total = avances.reduce((a, v) => a + v, 0), largeur = droite - gauche;
          const force = !!x.el.closest('[textLength]'), ech = largeur > 0 && total > 0 && (force || Math.abs(largeur / total - 1) < 0.12) ? largeur / total : 1;
          if (largeur > 0 && !force && sg.s.length > 3 && Math.abs(largeur / total - 1) >= 0.4) alertes.push('Largeur différente de l’aperçu (' + Math.round(100 * largeur / total) + ' %) : « ' + sg.s.slice(0, 30) + ' »');
          let pen = 0;
          g.forEach((gl, k) => { const M = [s * ech, 0, -s * sk, -s, gauche + (pen + q[k].xOffset * s) * ech, ligne - q[k].yOffset * s];
            d += cheminGlyphe(P.font.glyphToPath(gl.codepoint), M); pen += avances[k]; });
        }
      }
      idx += x.s.length;
      if (!d) continue;
      const p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', d);
      const fill = cs.fill, stroke = cs.stroke;
      const mt = inv && t.getScreenCTM() ? inv.multiply(t.getScreenCTM()) : null, petit = !encres && mt && taille * Math.hypot(mt.a, mt.b) < 3.2 && estGris(fill);
      p.setAttribute('fill', fill === 'none' ? 'none' : petit ? '#000000' : fill.replace(/"/g, "'"));
      if (cs.fillOpacity !== '1' && !(petit && parseFloat(cs.fillOpacity) >= .5)) p.setAttribute('fill-opacity', cs.fillOpacity);
      if (stroke && stroke !== 'none') { p.setAttribute('stroke', stroke.replace(/"/g, "'")); p.setAttribute('stroke-width', parseFloat(cs.strokeWidth) || 0); p.setAttribute('stroke-linejoin', cs.strokeLinejoin); if (cs.strokeOpacity !== '1') p.setAttribute('stroke-opacity', cs.strokeOpacity); if (cs.paintOrder && cs.paintOrder !== 'normal') p.setAttribute('paint-order', cs.paintOrder); }
      else if (synthGras && fill !== 'none') { p.setAttribute('stroke', fill.replace(/"/g, "'")); p.setAttribute('stroke-width', f3(taille * 0.03)); p.setAttribute('stroke-linejoin', 'round'); }
      if (x.el !== t && cs.opacity !== '1') p.setAttribute('opacity', cs.opacity);
      morceaux.push(p);
    }
    if (!morceaux.length) { t.remove(); continue; }
    const g = document.createElementNS(SVGNS, 'g');
    for (const a of ['transform', 'clip-path', 'mask', 'filter', 'opacity', 'class', 'style']) if (t.hasAttribute(a)) g.setAttribute(a, t.getAttribute(a));
    g.removeAttribute('style'); if (cs0.opacity !== '1') g.setAttribute('opacity', cs0.opacity);
    g.append(...morceaux); t.replaceWith(g);
  }
}

/* Ce que svg2pdf rend mal : <svg> imbriqués (pictos, logos) et traits en dégradé sans épaisseur de boîte */
function simplifier(svg) {
  const imbriques = [...svg.querySelectorAll('svg')].reverse();
  for (const s of imbriques) {
    const n = (a, d = 0) => { const v = s.getAttribute(a); return v == null || v === '' ? d : parseFloat(v); };
    const x = n('x'), y = n('y'), vb = (s.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
    let w = s.getAttribute('width'), h = s.getAttribute('height');
    w = w == null || /%/.test(w) ? (vb.length === 4 ? vb[2] : 0) : parseFloat(w); h = h == null || /%/.test(h) ? (vb.length === 4 ? vb[3] : 0) : parseFloat(h);
    const g = document.createElementNS(SVGNS, 'g');
    for (const at of ['class', 'opacity', 'fill', 'stroke', 'style', 'clip-path', 'mask', 'filter']) if (s.hasAttribute(at)) g.setAttribute(at, s.getAttribute(at));
    let tr = `translate(${x} ${y})`;
    if (vb.length === 4 && vb[2] > 0 && vb[3] > 0 && w > 0 && h > 0) {
      const par = (s.getAttribute('preserveAspectRatio') || 'xMidYMid meet').trim();
      let sx = w / vb[2], sy = h / vb[3], tx = 0, ty = 0;
      if (!/^none/.test(par)) { const k = /slice/.test(par) ? Math.max(sx, sy) : Math.min(sx, sy); sx = sy = k;
        const al = par.split(/\s+/)[0]; const fx = /xMid/.test(al) ? .5 : /xMax/.test(al) ? 1 : 0, fy = /YMid/.test(al) ? .5 : /YMax/.test(al) ? 1 : 0;
        tx = (w - vb[2] * k) * fx; ty = (h - vb[3] * k) * fy; }
      tr += ` translate(${f3(tx)} ${f3(ty)}) scale(${f3(sx)} ${f3(sy)}) translate(${-vb[0]} ${-vb[1]})`;
    }
    const inner = document.createElementNS(SVGNS, 'g'); inner.setAttribute('transform', tr);
    while (s.firstChild) inner.append(s.firstChild);
    const ov = s.getAttribute('overflow') || getComputedStyle(s).overflow;
    if (!/visible|auto/.test(ov || '') && w > 0 && h > 0) {
      const id = 'tc-vp' + Math.random().toString(36).slice(2, 8), cp = document.createElementNS(SVGNS, 'clipPath'); cp.setAttribute('id', id); cp.setAttribute('clipPathUnits', 'userSpaceOnUse');
      const r = document.createElementNS(SVGNS, 'rect'); r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', h); cp.append(r);
      g.append(cp); const c = document.createElementNS(SVGNS, 'g'); c.setAttribute('clip-path', `url(#${id})`); c.append(inner); g.append(c);
    } else g.append(inner);
    s.replaceWith(g);
  }
  /* Contours en dégradé : svg2pdf ne sait pas les peindre → couleur moyenne du dégradé (les remplissages en dégradé restent des dégradés) */
  const cvx = document.createElement('canvas').getContext('2d');
  const rgb = (c) => { cvx.fillStyle = '#000'; cvx.fillStyle = c || '#000'; const m = cvx.fillStyle.match(/^#(..)(..)(..)$/); return m ? [1, 2, 3].map(i => parseInt(m[i], 16)) : [0, 0, 0]; };
  /* couleur du dégradé au centre de l'élément (dégradé linéaire en coordonnées utilisateur), sinon au milieu */
  const moyenne = (gid, el, vus = 0) => { const g = svg.querySelector('#' + CSS.escape(gid)); if (!g || vus > 3) return null;
    const stops = [...g.querySelectorAll('stop')]; const h = (g.getAttribute('href') || g.getAttribute('xlink:href') || '').replace('#', '');
    if (!stops.length) return h ? moyenne(h, el, vus + 1) : null;
    let tt = 0.5;
    if (g.tagName.toLowerCase() === 'lineargradient' && g.getAttribute('gradientUnits') === 'userSpaceOnUse' && el) {
      try { const bb = el.getBBox(), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2, n = (a) => parseFloat(g.getAttribute(a) || 0);
        const x1 = n('x1'), y1 = n('y1'), x2 = n('x2'), y2 = n('y2'), dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
        if (L2 > 0) tt = Math.max(0, Math.min(1, ((cx - x1) * dx + (cy - y1) * dy) / L2)); } catch (x) {} }
    const S = stops.map(s => [parseFloat(s.getAttribute('offset') || 0) * (/%/.test(s.getAttribute('offset') || '') ? 0.01 : 1), rgb(s.getAttribute('stop-color') || getComputedStyle(s).stopColor)]);
    let c = S[S.length - 1][1];
    if (tt <= S[0][0]) c = S[0][1]; else for (let q = 1; q < S.length; q++) if (tt <= S[q][0]) { const [o0, c0] = S[q - 1], [o1, c1] = S[q], u = o1 > o0 ? (tt - o0) / (o1 - o0) : 0; c = c0.map((v, k) => v + (c1[k] - v) * u); break; }
    return '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); };
  for (const e of [...svg.querySelectorAll('[stroke^="url("]')]) {
    if (e.tagName.toLowerCase() === 'line') continue;
    const id = (e.getAttribute('stroke').match(/url\(["']?#([^"')]+)/) || [])[1]; const c = id && moyenne(id, e); if (c) e.setAttribute('stroke', c);
  }
  for (const l of [...svg.querySelectorAll('line')]) {
    const st = l.getAttribute('stroke') || ''; if (!/url\(/.test(st)) continue;
    const v = (a) => parseFloat(l.getAttribute(a) || 0), x1 = v('x1'), y1 = v('y1'), x2 = v('x2'), y2 = v('y2'), e = parseFloat(l.getAttribute('stroke-width') || 1);
    if (y1 !== y2 && x1 !== x2) { const id = (st.match(/url\(["']?#([^"')]+)/) || [])[1]; const c = id && moyenne(id, l); if (c) l.setAttribute('stroke', c); continue; }
    const r = document.createElementNS(SVGNS, 'rect');
    if (y1 === y2) { r.setAttribute('x', Math.min(x1, x2)); r.setAttribute('y', y1 - e / 2); r.setAttribute('width', Math.abs(x2 - x1)); r.setAttribute('height', e); }
    else { r.setAttribute('x', x1 - e / 2); r.setAttribute('y', Math.min(y1, y2)); r.setAttribute('width', e); r.setAttribute('height', Math.abs(y2 - y1)); }
    r.setAttribute('fill', st); for (const at of ['opacity', 'transform', 'class']) if (l.hasAttribute(at)) r.setAttribute(at, l.getAttribute(at));
    if (l.hasAttribute('stroke-opacity')) r.setAttribute('fill-opacity', l.getAttribute('stroke-opacity'));
    l.replaceWith(r);
  }
}

/* Aplats rectangulaires qui touchent le bord : on les prolonge vraiment de b mm (le motif ou la couleur continue).
   Idem pour les zones de découpe (clipPath) qui font la taille du format. */
function prolongerAplats(svg, W, H, b) {
  const tol = 0.06, racine = svg.getScreenCTM && svg.getScreenCTM(); if (!racine) return;
  const inv = racine.inverse();
  for (const r of svg.querySelectorAll('rect')) {
    let m;
    if (r.closest('clipPath')) { if (r.closest('clipPath').querySelector('rect') !== r || (r.closest('clipPath').getAttribute('clipPathUnits') || 'userSpaceOnUse') !== 'userSpaceOnUse' || r.hasAttribute('transform')) continue;
      const cp = r.closest('clipPath'), user = svg.querySelector(`[clip-path="url(#${cp.id})"]`); if (!user) continue; const sc = user.getScreenCTM(); if (!sc) continue; m = inv.multiply(sc); }
    else if (r.closest('pattern, mask, symbol, marker')) continue;
    else { const sc = r.getScreenCTM(); if (!sc) continue; m = inv.multiply(sc); }
    if (Math.abs(m.b) > 1e-6 || Math.abs(m.c) > 1e-6 || m.a <= 0 || m.d <= 0) continue;
    const x = parseFloat(r.getAttribute('x') || 0), y = parseFloat(r.getAttribute('y') || 0), w = parseFloat(r.getAttribute('width') || 0), h = parseFloat(r.getAttribute('height') || 0);
    if (!(w > 0 && h > 0) || /%/.test((r.getAttribute('width') || '') + (r.getAttribute('height') || ''))) continue;
    let X0 = m.a * x + m.e, X1 = m.a * (x + w) + m.e, Y0 = m.d * y + m.f, Y1 = m.d * (y + h) + m.f;
    if (X1 < -tol || Y1 < -tol || X0 > W + tol || Y0 > H + tol) continue;
    const rx = parseFloat(r.getAttribute('rx') || r.getAttribute('ry') || 0); if (rx > 0.2) continue;
    let ch = false;
    if (X0 <= tol && X1 > tol) { X0 = Math.min(X0, -b); ch = true; } if (X1 >= W - tol && X0 < W - tol) { X1 = Math.max(X1, W + b); ch = true; }
    if (Y0 <= tol && Y1 > tol) { Y0 = Math.min(Y0, -b); ch = true; } if (Y1 >= H - tol && Y0 < H - tol) { Y1 = Math.max(Y1, H + b); ch = true; }
    if (!ch) continue;
    r.setAttribute('x', f3((X0 - m.e) / m.a)); r.setAttribute('y', f3((Y0 - m.f) / m.d)); r.setAttribute('width', f3((X1 - X0) / m.a)); r.setAttribute('height', f3((Y1 - Y0) / m.d));
  }
}
/* Photos, formes et découpes qui touchent le bord sans déborder : une copie est posée juste après chaque élément
   (donc à sa place dans l'empilement), en miroir pour les photos, étirée pour les formes. Avant le 23 déc. 2026 ces bandes
   étaient posées sous tout le dessin, et le fond blanc prolongé les recouvrait : liseré blanc possible à la coupe. */
function prolongerBords(svg, W, H, b) {
  const tol = 0.08, racine = svg.getScreenCTM && svg.getScreenCTM(); if (!racine) return;
  const inv = racine.inverse(), idDe = (e) => ((e.getAttribute('clip-path') || '').match(/url\(["']?#([^"')]+)/) || [])[1];
  const boite = (e, m) => { let r; try { r = e.getBBox(); } catch (x) { return null; } if (!(r.width > 0 || r.height > 0)) return null;
    const st = getComputedStyle(e), sw = st.stroke && st.stroke !== 'none' && e.tagName !== 'image' ? (parseFloat(st.strokeWidth) || 0) / 2 : 0;
    const P = [[r.x - sw, r.y - sw], [r.x + r.width + sw, r.y - sw], [r.x - sw, r.y + r.height + sw], [r.x + r.width + sw, r.y + r.height + sw]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
    return [Math.min(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[0])), Math.max(...P.map(p => p[1]))]; };
  const mat = (e) => { const c = e.getScreenCTM(); return c && inv.multiply(c); };
  const inter = (A, B) => [Math.max(A[0], B[0]), Math.max(A[1], B[1]), Math.min(A[2], B[2]), Math.min(A[3], B[3])];
  /* zone visible d'un élément, et l'ancêtre découpé par autre chose qu'un rectangle simple (à copier en bloc) */
  const analyser = (e) => { let bb = boite(e, mat(e)), bloc = e; if (!bb) return null;
    for (let n = e; n && n !== svg; n = n.parentElement) { const id = idDe(n), cp = id && svg.querySelector('#' + CSS.escape(id)); if (!cp) continue;
      const f = [...cp.children].find(x => x.getBBox); if (!f || (cp.getAttribute('clipPathUnits') || 'userSpaceOnUse') !== 'userSpaceOnUse') continue;
      const m = mat(n); let mf = m; if (f.transform?.baseVal?.numberOfItems) mf = m.multiply(f.transform.baseVal.consolidate().matrix);
      const st = f.getAttribute('stroke'); f.setAttribute('stroke', 'none'); const c = boite(f, mf); if (st) f.setAttribute('stroke', st); else f.removeAttribute('stroke');
      if (!c) continue; bb = inter(bb, c);
      if (cp.children.length > 1 || f.tagName !== 'rect' || parseFloat(f.getAttribute('rx') || 0) > .2 || Math.abs(mf.b) > 1e-6) bloc = n; }
    return {bb, bloc}; };
  const vus = new Map();
  for (const e of svg.querySelectorAll('image, path, polygon, polyline, circle, ellipse, rect, line, use')) {
    if (e.closest('defs, clipPath, mask, pattern, symbol, marker, .repere')) continue;
    const st = getComputedStyle(e); if (st.display === 'none' || (e.tagName !== 'image' && e.tagName !== 'use' && st.fill === 'none' && st.stroke === 'none')) continue;
    const a = analyser(e); if (!a || a.bb[2] <= a.bb[0] || a.bb[3] <= a.bb[1]) continue;
    const v = vus.get(a.bloc); if (v) { v.bb = [Math.min(v.bb[0], a.bb[0]), Math.min(v.bb[1], a.bb[1]), Math.max(v.bb[2], a.bb[2]), Math.max(v.bb[3], a.bb[3])]; v.photo ||= e.tagName === 'image'; } else vus.set(a.bloc, {bb:a.bb, photo:e.tagName === 'image'});
  }
  let n = 0;
  for (const [e, {bb, photo}] of vus) {
    const [x0, y0, x1, y1] = bb; if (x1 < tol || y1 < tol || x0 > W - tol || y0 > H - tol) continue;
    const eps = 0.25, k = photo ? 1 : b / eps, X = [], Y = [];
    if (x0 <= tol && x0 > -b + tol) X.push([-b, x0 + b, [-k, x0 * (1 + k)]]); if (x1 >= W - tol && x1 < W + b - tol) X.push([x1, W + b - x1, [-k, x1 * (1 + k)]]);
    if (y0 <= tol && y0 > -b + tol) Y.push([-b, y0 + b, [-k, y0 * (1 + k)]]); if (y1 >= H - tol && y1 < H + b - tol) Y.push([y1, H + b - y1, [-k, y1 * (1 + k)]]);
    if (!X.length && !Y.length) continue;
    const pm = mat(e.parentElement), pi = pm.inverse(), M = (m) => `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(v => +v.toFixed(6)).join(' ')})`;
    const bandes = [...X.map(([x, w, t]) => [x, -b, w, H + 2 * b, [t[0], 0, 0, 1, t[1], 0]]), ...Y.map(([y, h, t]) => [-b, y, W + 2 * b, h, [1, 0, 0, t[0], 0, t[1]]]),
      ...X.flatMap(([x, w, t]) => Y.map(([y, h, u]) => [x, y, w, h, [t[0], 0, 0, u[0], t[1], u[1]]]))];
    let apres = e;
    for (const [x, y, w, h, S] of bandes) {
      const id = 'tc-fb' + (n++), cp = document.createElementNS(SVGNS, 'clipPath'); cp.setAttribute('id', id); cp.setAttribute('clipPathUnits', 'userSpaceOnUse');
      cp.innerHTML = `<rect x="${f3(x - .12)}" y="${f3(y - .12)}" width="${f3(w + .24)}" height="${f3(h + .24)}"/>`;
      const g = document.createElementNS(SVGNS, 'g'); g.setAttribute('transform', M(pi)); g.setAttribute('class', 'fond-perdu');
      const g1 = document.createElementNS(SVGNS, 'g'); g1.setAttribute('clip-path', `url(#${id})`); const g2 = document.createElementNS(SVGNS, 'g'); g2.setAttribute('transform', `matrix(${S.map(f3).join(' ')})`);
      const g3 = document.createElementNS(SVGNS, 'g'); g3.setAttribute('transform', M(pm)); const c = e.cloneNode(true); c.querySelectorAll?.('text').forEach(t => t.remove());
      g3.append(c); g2.append(g3); g1.append(g2); g.append(cp, g1); apres.after(g); apres = g;
    }
  }
}

/* Dessins colorés par un filtre (motif Zellige, logo en une encre) : svg2pdf ignore les filtres → la couleur est appliquée à l'image */
async function filtresImages(svg) {
  for (const e of [...svg.querySelectorAll('[filter]')]) {
    const id = ((e.getAttribute('filter') || '').match(/url\(["']?#([^"')]+)/) || [])[1], f = id && svg.querySelector('#' + CSS.escape(id));
    const mx = f?.querySelector('feColorMatrix'), fl = f?.querySelector('feFlood');
    if (e.tagName === 'image' && (mx || fl)) try {
      const im = new Image(); im.crossOrigin = 'anonymous'; im.src = e.getAttribute('href') || e.getAttribute('xlink:href'); await im.decode();
      const w = im.naturalWidth || 1200, h = im.naturalHeight || 1200, cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d', {willReadFrequently:true}); x.drawImage(im, 0, 0, w, h);
      const D = x.getImageData(0, 0, w, h), p = D.data;
      if (mx) { const v = mx.getAttribute('values').trim().split(/[\s,]+/).map(Number);
        for (let i = 0; i < p.length; i += 4) { const q = [p[i] / 255, p[i+1] / 255, p[i+2] / 255, p[i+3] / 255]; for (let j = 0; j < 4; j++) p[i+j] = 255 * (v[j*5] * q[0] + v[j*5+1] * q[1] + v[j*5+2] * q[2] + v[j*5+3] * q[3] + v[j*5+4]); } }
      else { const c = getComputedStyle(fl).floodColor.match(/[\d.]+/g).map(Number); for (let i = 0; i < p.length; i += 4) { p[i] = c[0]; p[i+1] = c[1]; p[i+2] = c[2]; } }
      x.putImageData(D, 0, 0); const u = cv.toDataURL('image/png'); e.setAttribute('href', u); if (e.hasAttribute('xlink:href')) e.setAttribute('xlink:href', u);
    } catch (err) { console.error(err); }
    e.removeAttribute('filter');
  }
}
/* Dégradés qui deviennent transparents (voile sombre sur une photo…) : svg2pdf en fait un voile uni, avec une cassure nette.
   → une fine image du dégradé avec sa transparence, étirée dans la forme. */
function degradesTransparents(svg) {
  const defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(SVGNS, 'defs'), svg.firstChild), cx = document.createElement('canvas').getContext('2d');
  const coul = (c) => { cx.fillStyle = '#000'; cx.fillStyle = c || '#000'; const v = cx.fillStyle, m = v.match(/^#(..)(..)(..)$/); if (m) return [1, 2, 3].map(i => parseInt(m[i], 16)).concat(1); return v.match(/[\d.]+/g).map(Number); };
  const src = (g, f, n = 0) => { if (!g || n > 4) return null; const v = f(g); if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) return v; return src(svg.querySelector((g.getAttribute('href') || g.getAttribute('xlink:href') || '') || 'nul'), f, n + 1); };
  const val = (v, d) => v == null ? d : /%/.test(v) ? parseFloat(v) / 100 : parseFloat(v);
  for (const e of [...svg.querySelectorAll('rect, path, circle, ellipse, polygon')]) {
    if (e.closest('clipPath, mask, pattern, symbol, defs')) continue;
    const id = ((e.getAttribute('fill') || '').match(/url\(["']?#([^"')]+)/) || [])[1], g = id && svg.querySelector('#' + CSS.escape(id)); if (!g || !/Gradient$/i.test(g.tagName)) continue;
    const stops = (src(g, x => [...x.querySelectorAll('stop')]) || []).map(x => { const cs = getComputedStyle(x), c = coul(cs.stopColor); return [Math.max(0, Math.min(1, val(x.getAttribute('offset'), 0))), c[0], c[1], c[2], (c[3] ?? 1) * parseFloat(cs.stopOpacity || 1)]; });
    if (stops.length < 2 || stops.every(x => x[4] > .995)) continue;
    const at = (n, d) => val(src(g, x => x.getAttribute(n)), d), user = src(g, x => x.getAttribute('gradientUnits')) === 'userSpaceOnUse'; let bb; try { bb = e.getBBox(); } catch (x) { continue; } if (!(bb.width > 0 && bb.height > 0)) continue;
    let M = new DOMMatrix(user ? [1, 0, 0, 1, 0, 0] : [bb.width, 0, 0, bb.height, bb.x, bb.y]); const gt = src(g, x => x.gradientTransform?.baseVal?.numberOfItems ? x.gradientTransform.baseVal.consolidate().matrix : null); if (gt) M = M.multiply(new DOMMatrix([gt.a, gt.b, gt.c, gt.d, gt.e, gt.f]));
    const I = M.inverse(), coins = [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(I));
    const couleur = (t) => { if (t <= stops[0][0]) return stops[0].slice(1); for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const A = stops[i-1], B = stops[i], u = B[0] > A[0] ? (t - A[0]) / (B[0] - A[0]) : 1; return [1, 2, 3, 4].map(k => A[k] + (B[k] - A[k]) * u); } return stops.at(-1).slice(1); };
    const cv = document.createElement('canvas'); let tr, bx;
    if (/linear/i.test(g.tagName)) {
      const x1 = at('x1', 0), y1 = at('y1', 0), x2 = at('x2', user ? bb.width : 1), y2 = at('y2', 0), dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy; if (!(L2 > 0)) continue;
      const T = coins.map(p => ((p.x - x1) * dx + (p.y - y1) * dy) / L2), S = coins.map(p => (-(p.x - x1) * dy + (p.y - y1) * dx) / L2); bx = [Math.min(...T), Math.min(...S), Math.max(...T), Math.max(...S)];
      cv.width = 512; cv.height = 2; const x = cv.getContext('2d'), D = x.createImageData(512, 2); for (let i = 0; i < 512; i++) { const c = couleur(bx[0] + (bx[2] - bx[0]) * (i + .5) / 512); for (const o of [i * 4, (512 + i) * 4]) { D.data[o] = c[0]; D.data[o+1] = c[1]; D.data[o+2] = c[2]; D.data[o+3] = c[3] * 255; } } x.putImageData(D, 0, 0);
      tr = M.multiply(new DOMMatrix([dx, dy, -dy, dx, x1, y1]));
    } else { const r = at('r', user ? bb.width / 2 : .5), X = at('cx', user ? bb.x + bb.width / 2 : .5), Y = at('cy', user ? bb.y + bb.height / 2 : .5); if (!(r > 0)) continue;
      bx = [Math.min(...coins.map(p => p.x)), Math.min(...coins.map(p => p.y)), Math.max(...coins.map(p => p.x)), Math.max(...coins.map(p => p.y))]; const n = 320; cv.width = cv.height = n; const x = cv.getContext('2d'), D = x.createImageData(n, n);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const c = couleur(Math.min(1, Math.hypot(bx[0] + (bx[2] - bx[0]) * (i + .5) / n - X, bx[1] + (bx[3] - bx[1]) * (j + .5) / n - Y) / r)), o = (j * n + i) * 4; D.data[o] = c[0]; D.data[o+1] = c[1]; D.data[o+2] = c[2]; D.data[o+3] = c[3] * 255; } x.putImageData(D, 0, 0); tr = M; }
    const cid = 'tc-dt' + Math.random().toString(36).slice(2, 9), cp = document.createElementNS(SVGNS, 'clipPath'); cp.setAttribute('id', cid); cp.setAttribute('clipPathUnits', 'userSpaceOnUse');
    const f = e.cloneNode(false); for (const n of ['transform', 'stroke', 'fill', 'clip-path', 'mask', 'filter', 'style', 'opacity', 'fill-opacity', 'id', 'class']) f.removeAttribute(n); cp.append(f); defs.append(cp);
    const ext = document.createElementNS(SVGNS, 'g'); for (const n of ['transform', 'opacity', 'clip-path', 'class']) if (e.hasAttribute(n)) ext.setAttribute(n, e.getAttribute(n)); const fo = e.getAttribute('fill-opacity');
    const u = 1000, w = bx[2] - bx[0], h = bx[3] - bx[1];   // image de 1000 × 1000 ramenée à la taille du dégradé (svg2pdf arrondit les très petites valeurs)
    const P = tr.multiply(new DOMMatrix([w / u, 0, 0, h / u, bx[0], bx[1]]));
    ext.innerHTML = `<g clip-path="url(#${cid})"${fo ? ` opacity="${fo}"` : ''}><image transform="matrix(${[P.a, P.b, P.c, P.d, P.e, P.f].map(v => +v.toFixed(7)).join(' ')})" x="0" y="0" width="${u}" height="${u}" preserveAspectRatio="none" href="${cv.toDataURL('image/png')}"/></g>`;
    if (e.getAttribute('stroke') && e.getAttribute('stroke') !== 'none') { const q = e.cloneNode(false); q.removeAttribute('transform'); q.removeAttribute('clip-path'); q.removeAttribute('opacity'); q.setAttribute('fill', 'none'); ext.append(q); }
    e.replaceWith(ext);
  }
}
/* Photos trop petites pour leur taille d'impression */
async function definitionPhotos(svg, alertes) {
  for (const e of svg.querySelectorAll('image')) {
    if (e.closest('defs, .fond-perdu')) continue; const u = e.getAttribute('href') || e.getAttribute('xlink:href') || ''; if (/svg/.test(u.slice(0, 40)) || /\.svg/.test(u)) continue;
    try { const im = new Image(); im.src = u; await im.decode(); const m = svg.getScreenCTM().inverse().multiply(e.getScreenCTM()), k = Math.hypot(m.a, m.b), w = k * parseFloat(e.getAttribute('width')), h = k * parseFloat(e.getAttribute('height'));
      const r = /slice/.test(e.getAttribute('preserveAspectRatio') || '') ? Math.max(w / im.naturalWidth, h / im.naturalHeight) : Math.min(w / im.naturalWidth, h / im.naturalHeight), ppp = Math.round(25.4 / r);
      if (ppp < 150 && w > 15) alertes.push(`Photo en basse définition : ${ppp} points par pouce à la taille d’impression (200 conseillés)`); } catch (x) {}
  }
}
/* Motifs (pattern) : svg2pdf ne les rend pas tous → on les remplace par les carreaux réels, découpés à la forme */
function deplierMotifs(svg) {
  const defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(SVGNS, 'defs'), svg.firstChild);
  const contenus = {};
  const formes = [...svg.querySelectorAll('rect, path, circle, ellipse, polygon, polyline')].filter(e => /url\(/.test(e.getAttribute('fill') || '') && !e.closest('pattern, clipPath, mask, defs'));
  for (const e of formes) {
    const id = ((e.getAttribute('fill') || '').match(/url\(["']?#([^"')]+)/) || [])[1]; const pat = id && svg.querySelector('#' + CSS.escape(id));
    if (!pat || pat.tagName.toLowerCase() !== 'pattern' || (pat.getAttribute('patternUnits') || 'objectBoundingBox') !== 'userSpaceOnUse' || pat.hasAttribute('patternTransform') || pat.hasAttribute('viewBox')) continue;
    const px = parseFloat(pat.getAttribute('x') || 0), py = parseFloat(pat.getAttribute('y') || 0), pw = parseFloat(pat.getAttribute('width') || 0), ph = parseFloat(pat.getAttribute('height') || 0);
    if (!(pw > 0 && ph > 0)) continue;
    let bb; try { bb = e.getBBox(); } catch (x) { continue; }
    const i0 = Math.floor((bb.x - px) / pw), i1 = Math.ceil((bb.x + bb.width - px) / pw), j0 = Math.floor((bb.y - py) / ph), j1 = Math.ceil((bb.y + bb.height - py) / ph);
    if ((i1 - i0) * (j1 - j0) > 5000) continue;
    if (!contenus[id]) { const g = document.createElementNS(SVGNS, 'g'); g.setAttribute('id', 'tc-pc-' + id); for (const c of pat.childNodes) g.append(c.cloneNode(true));
      const cp = document.createElementNS(SVGNS, 'clipPath'); cp.setAttribute('id', 'tc-pt-' + id); cp.setAttribute('clipPathUnits', 'userSpaceOnUse'); cp.innerHTML = `<rect x="-0.02" y="-0.02" width="${f3(pw + 0.04)}" height="${f3(ph + 0.04)}"/>`;
      defs.append(g, cp); contenus[id] = true; }
    const cid = 'tc-pf' + Math.random().toString(36).slice(2, 8), cp = document.createElementNS(SVGNS, 'clipPath'); cp.setAttribute('id', cid); cp.setAttribute('clipPathUnits', 'userSpaceOnUse');
    const forme = e.cloneNode(false); for (const at of ['transform', 'stroke', 'fill', 'clip-path', 'mask', 'filter', 'style', 'opacity', 'fill-opacity', 'id', 'class']) forme.removeAttribute(at); cp.append(forme); defs.append(cp);
    const ext = document.createElementNS(SVGNS, 'g'); if (e.hasAttribute('transform')) ext.setAttribute('transform', e.getAttribute('transform'));
    for (const at of ['opacity', 'fill-opacity']) if (e.hasAttribute(at)) ext.setAttribute(at === 'fill-opacity' ? 'opacity' : at, e.getAttribute(at));
    let tuiles = '';
    for (let i = i0; i < i1; i++) for (let j = j0; j < j1; j++) tuiles += `<g transform="translate(${f3(px + i * pw)} ${f3(py + j * ph)})"><g clip-path="url(#tc-pt-${id})"><use href="#tc-pc-${id}" xlink:href="#tc-pc-${id}"/></g></g>`;
    ext.innerHTML = `<g clip-path="url(#${cid})">${tuiles}</g>`;
    if (e.getAttribute('stroke') && e.getAttribute('stroke') !== 'none') { const tr = e.cloneNode(false); tr.removeAttribute('transform'); tr.setAttribute('fill', 'none'); ext.append(tr); }
    e.replaceWith(ext);
  }
}

/* Zone de sécurité : textes à moins de `marge` mm du bord fini */
function zoneSecurite(svg, W, H, marge, alertes) {
  for (const t of svg.querySelectorAll('text')) {
    let bb; try { bb = t.getBBox(); } catch (e) { continue; }
    const m = t.getCTM() && svg.getCTM() ? svg.getCTM().inverse().multiply(t.getCTM()) : null; if (!m || !bb.width) continue;
    const pts = [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]].map(([x, y]) => [m.a*x + m.c*y + m.e, m.b*x + m.d*y + m.f]);
    const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
    if (x1 < 0 || y1 < 0 || x0 > W || y0 > H) continue;
    if (x0 < marge || y0 < marge || x1 > W - marge || y1 > H - marge) alertes.push(`Texte à moins de ${marge} mm du bord : « ${t.textContent.trim().slice(0, 40)} »`);
  }
}

async function monter(markup, W, H) {
  const boite = document.createElement('div');
  boite.style.cssText = 'position:fixed;left:-30000px;top:0;width:' + Math.ceil(W * 4) + 'px;height:' + Math.ceil(H * 4) + 'px;overflow:hidden;pointer-events:none';
  boite.innerHTML = `<svg xmlns="${SVGNS}" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W * 4}" height="${H * 4}">${markup}</svg>`;
  document.body.append(boite);
  const svg = boite.firstElementChild;
  // polices utilisées : on attend qu'elles soient chargées pour que la mise en page soit la bonne
  const specs = new Set(); for (const t of svg.querySelectorAll('text, tspan, textPath')) { const cs = getComputedStyle(t); specs.add(`${cs.fontStyle} ${cs.fontWeight} 16px ${cs.fontFamily}|${t.textContent.slice(0, 50)}`); }
  await Promise.all([...specs].map(s => { const [f, txt] = s.split('|'); return document.fonts.load(f, txt || 'a').catch(() => {}); }));
  await document.fonts.ready;
  return {boite, svg};
}

/* Vectorise un dessin {W,H,svg} : renvoie le balisage sans <text> */
export async function vectoriser(d, alertes = [], fondPerdu = 0) {
  const {boite, svg} = await monter(d.svg, d.W, d.H);
  try { zoneSecurite(svg, d.W, d.H, 3, alertes); await definitionPhotos(svg, alertes); await filtresImages(svg); simplifier(svg); if (fondPerdu > 0) { prolongerAplats(svg, d.W, d.H, fondPerdu); prolongerBords(svg, d.W, d.H, fondPerdu); } degradesTransparents(svg); deplierMotifs(svg); await vectoriserTextes(svg, alertes, d.encres); return svg.innerHTML; } finally { boite.remove(); }
}

/* Page d'impression : dessin + fond perdu (miroir) + traits de coupe + légende */
export async function pageImpression(d, {fondPerdu = 5, legende = ''} = {}) {
  const alertes = [], W = d.W, H = d.H, b = fondPerdu, T = b > 0 ? b + 8 : 0;
  const dessin = await vectoriser(d, alertes, b);
  /* Légende : coupée en lignes de la largeur du format, la page s'allonge s'il le faut */
  let leg = '', E = 0;
  if (legende && T) { const mots = legende.split(' '), max = Math.max(24, Math.floor((W + 2 * b) / 1.16)), lg = ['']; for (const m of mots) { if (lg.at(-1) && (lg.at(-1) + ' ' + m).length > max) lg.push(m); else lg[lg.length - 1] += (lg.at(-1) ? ' ' : '') + m; }
    E = Math.max(0, lg.length * 2.8 - 5.6);
    const L = {W: W + 2 * T, H: 4 + lg.length * 2.8, svg: lg.map((t, i) => `<text x="${T - b}" y="${3 + i * 2.8}" font-family="Instrument Sans" font-size="2.1" fill="#000">${t.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`).join('')};
    leg = `<g transform="translate(${-T} ${H + b + 6.2})">${await vectoriser(L, [])}</g>`; E += 5; }
  const PW = W + 2 * T, PH = H + 2 * T + E;
  let defs = '', corps = '';
  if (b > 0) {
    defs += `<clipPath id="tc-fp" clipPathUnits="userSpaceOnUse"><rect x="${-b}" y="${-b}" width="${W + 2 * b}" height="${H + 2 * b}"/></clipPath>`;
    corps += `<g clip-path="url(#tc-fp)">${dessin}</g>`;
    // traits de coupe : 0,25 pt, noir de repérage, de b+1 mm à b+7 mm du format fini
    const e = 0.0882, a = b + 1, z = b + 7; let tr = '';
    for (const [x, sx] of [[0, -1], [W, 1]]) for (const [y, sy] of [[0, -1], [H, 1]]) {
      tr += `<line x1="${x + sx * a}" y1="${y}" x2="${x + sx * z}" y2="${y}"/><line x1="${x}" y1="${y + sy * a}" x2="${x}" y2="${y + sy * z}"/>`; }
    corps += `<g fill="none" stroke="#010203" stroke-width="${e}">${tr}</g>` + leg;
  } else corps = dessin;
  const svg = `<svg xmlns="${SVGNS}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${f3(PW)}mm" height="${f3(PH)}mm" viewBox="${-T} ${-T} ${f3(PW)} ${f3(PH)}"><defs>${defs}</defs><rect x="${-T}" y="${-T}" width="${f3(PW)}" height="${f3(PH)}" fill="#fff"/>${corps}</svg>`;
  return {svg, W, H, T, b, E, PW, PH, alertes, encres: d.encres || null};
}

/* PDF vectoriel d'une page d'impression */
export async function pdfImpression(page, titre) {
  await libs();
  const {jsPDF} = window.jspdf, PW = page.PW, PH = page.PH;
  const doc = new jsPDF({unit: 'mm', format: [PW, PH], orientation: PW > PH ? 'landscape' : 'portrait', compress: false, putOnlyUsedFonts: true});
  const boite = document.createElement('div'); boite.style.cssText = 'position:fixed;left:-30000px;top:0';
  boite.innerHTML = page.svg; document.body.append(boite);
  try { await window.svg2pdf.svg2pdf(boite.firstElementChild, doc, {x: 0, y: 0, width: PW, height: PH}); } finally { boite.remove(); }
  const pt = 72 / 25.4, ctx = doc.internal.getCurrentPageInfo().pageContext;
  const boiteDe = (m) => ({bottomLeftX: f3(m * pt), bottomLeftY: f3((m + (page.E || 0)) * pt), topRightX: f3((PW - m) * pt), topRightY: f3((PH - m) * pt)});
  ctx.trimBox = boiteDe(page.T); ctx.bleedBox = boiteDe(page.T - page.b);
  doc.setProperties({title: titre || 'Fichier d’impression', creator: 'Technic Compo — Design studio', subject: `Format fini ${f3(page.W)} × ${f3(page.H)} mm, fond perdu ${page.b} mm`});
  const rvb = doc.output('arraybuffer');
  try { const {versCmjn} = await import(BASE + 'cmjn.mjs?v=32'); const r = await versCmjn(rvb, {encres: page.encres}); page.alertes.push(...r.notes); page.couleurs = r.couleurs; return r.pdf; }
  catch (err) { console.error(err); page.alertes.push('Conversion CMJN impossible sur l’appareil du client : fichier en RVB, à convertir à l’atelier'); page.couleurs = 'RVB'; return rvb; }
}

/* Tout en un : renvoie {pdf: File, svg: File, alertes} */
export async function fichiersImpression(d, {fondPerdu = 5, legende = '', nom = 'impression'} = {}) {
  const page = await pageImpression(d, {fondPerdu, legende});
  const pdf = await pdfImpression(page, legende || nom);
  return {pdf: new File([pdf], nom + '.pdf', {type: 'application/pdf'}), svg: new File([page.svg], nom + '.svg', {type: 'image/svg+xml'}), alertes: page.alertes, couleurs: page.couleurs, page};
}
