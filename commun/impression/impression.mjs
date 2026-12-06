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

async function vectoriserTextes(svg, alertes) {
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
      p.setAttribute('fill', fill === 'none' ? 'none' : fill.replace(/"/g, "'"));
      if (cs.fillOpacity !== '1') p.setAttribute('fill-opacity', cs.fillOpacity);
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
  try { zoneSecurite(svg, d.W, d.H, 3, alertes); simplifier(svg); if (fondPerdu > 0) prolongerAplats(svg, d.W, d.H, fondPerdu); deplierMotifs(svg); await vectoriserTextes(svg, alertes); return svg.innerHTML; } finally { boite.remove(); }
}

/* Page d'impression : dessin + fond perdu (miroir) + traits de coupe + légende */
export async function pageImpression(d, {fondPerdu = 5, legende = ''} = {}) {
  const alertes = [], W = d.W, H = d.H, b = fondPerdu, T = b > 0 ? b + 8 : 0;
  const dessin = await vectoriser(d, alertes, b);
  let leg = '';
  if (legende && T) { const L = {W: W + 2 * T, H: 4, svg: `<text x="${T}" y="3" font-family="Instrument Sans" font-size="2.2" fill="#000">${legende.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`};
    leg = `<g transform="translate(${-T} ${H + b + 3.2})">${await vectoriser(L, [])}</g>`; }
  const PW = W + 2 * T, PH = H + 2 * T;
  let defs = '', corps = '';
  if (b > 0) {
    /* Fond perdu : la bande de 0,25 mm au bord du format est étirée vers l'extérieur sur b mm (aplats, bandeaux, photos, dégradés qui touchent le bord).
       Ce qui ne touche pas le bord (cadre intérieur, textes, logos) n'est pas recopié. */
    const eps = 0.25, k = b / eps;
    const bandes = [[-b, 0, b, H, [-k, 0, 0, 1, 0, 0]], [W, 0, b, H, [-k, 0, 0, 1, W * (1 + k), 0]], [0, -b, W, b, [1, 0, 0, -k, 0, 0]], [0, H, W, b, [1, 0, 0, -k, 0, H * (1 + k)]],
      [-b, -b, b, b, [-k, 0, 0, -k, 0, 0]], [W, -b, b, b, [-k, 0, 0, -k, W * (1 + k), 0]], [-b, H, b, b, [-k, 0, 0, -k, 0, H * (1 + k)]], [W, H, b, b, [-k, 0, 0, -k, W * (1 + k), H * (1 + k)]]];
    bandes.forEach(([x, y, w, h, m], i) => { defs += `<clipPath id="tc-fp${i}" clipPathUnits="userSpaceOnUse"><rect x="${f3(x - 0.02)}" y="${f3(y - 0.02)}" width="${f3(w + 0.04)}" height="${f3(h + 0.04)}"/></clipPath>`;
      corps += `<g clip-path="url(#tc-fp${i})"><g transform="matrix(${m.join(' ')})">${dessin}</g></g>`; });
    defs += `<clipPath id="tc-fp" clipPathUnits="userSpaceOnUse"><rect x="${-b}" y="${-b}" width="${W + 2 * b}" height="${H + 2 * b}"/></clipPath>`;
    corps += `<g clip-path="url(#tc-fp)">${dessin}</g>`;
    // traits de coupe : 0,25 pt, noir de repérage, de b+1 mm à b+7 mm du format fini
    const e = 0.0882, a = b + 1, z = b + 7; let tr = '';
    for (const [x, sx] of [[0, -1], [W, 1]]) for (const [y, sy] of [[0, -1], [H, 1]]) {
      tr += `<line x1="${x + sx * a}" y1="${y}" x2="${x + sx * z}" y2="${y}"/><line x1="${x}" y1="${y + sy * a}" x2="${x}" y2="${y + sy * z}"/>`; }
    corps += `<g fill="none" stroke="#000" stroke-width="${e}">${tr}</g>` + leg;
  } else corps = dessin;
  const svg = `<svg xmlns="${SVGNS}" xmlns:xlink="http://www.w3.org/1999/xlink" width="${f3(PW)}mm" height="${f3(PH)}mm" viewBox="${-T} ${-T} ${f3(PW)} ${f3(PH)}"><defs>${defs}</defs><rect x="${-T}" y="${-T}" width="${f3(PW)}" height="${f3(PH)}" fill="#fff"/>${corps}</svg>`;
  return {svg, W, H, T, b, PW, PH, alertes};
}

/* PDF vectoriel d'une page d'impression */
export async function pdfImpression(page, titre) {
  await libs();
  const {jsPDF} = window.jspdf, PW = page.PW, PH = page.PH;
  const doc = new jsPDF({unit: 'mm', format: [PW, PH], orientation: PW > PH ? 'landscape' : 'portrait', compress: true, putOnlyUsedFonts: true});
  const boite = document.createElement('div'); boite.style.cssText = 'position:fixed;left:-30000px;top:0';
  boite.innerHTML = page.svg; document.body.append(boite);
  try { await window.svg2pdf.svg2pdf(boite.firstElementChild, doc, {x: 0, y: 0, width: PW, height: PH}); } finally { boite.remove(); }
  const pt = 72 / 25.4, ctx = doc.internal.getCurrentPageInfo().pageContext;
  const boiteDe = (m) => ({bottomLeftX: f3(m * pt), bottomLeftY: f3(m * pt), topRightX: f3((PW - m) * pt), topRightY: f3((PH - m) * pt)});
  ctx.trimBox = boiteDe(page.T); ctx.bleedBox = boiteDe(page.T - page.b);
  doc.setProperties({title: titre || 'Fichier d’impression', creator: 'Technic Compo — Design studio', subject: `Format fini ${f3(page.W)} × ${f3(page.H)} mm, fond perdu ${page.b} mm`});
  return doc.output('arraybuffer');
}

/* Tout en un : renvoie {pdf: File, svg: File, alertes} */
export async function fichiersImpression(d, {fondPerdu = 5, legende = '', nom = 'impression'} = {}) {
  const page = await pageImpression(d, {fondPerdu, legende});
  const pdf = await pdfImpression(page, legende || nom);
  return {pdf: new File([pdf], nom + '.pdf', {type: 'application/pdf'}), svg: new File([page.svg], nom + '.svg', {type: 'image/svg+xml'}), alertes: page.alertes, page};
}
