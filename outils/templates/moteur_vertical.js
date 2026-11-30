/* Cartes de visite VERTICALES (55 × 85 mm) : une version verticale pour chacune des 869 cartes.
   16 mises en page verticales, habillées avec l'identité de la carte horizontale :
   sa palette, sa police, son habillage (tuiles du lot géométrie, dorure du premium, motif du métier,
   formes, dégradé ou aplat selon le style) et son emblème (motif du sous-métier, sinon le logo du client).
   S'exécute dans la page du studio : utilise tc, melange, logo, POLICES, MOTEUR_METIERS, MOTEUR_GEO, qrFactice, txtAr, monogramme. */
(function(){
const W = 55, H = 85, X = W/2, Mg = 5, LU = W - 2*Mg, r2 = (v) => +(+v).toFixed(2);
const GRIS = '#3B3B3B', GRIS2 = '#6B6B6B';
let n = 0; const uid = (p) => p + 'v' + (++n);
const fonce = (h, t) => melange(h, '#000000', t), clair = (h, t) => melange(h, '#ffffff', t);
const MS = POLICES.montserrat;
/* largeur moyenne d'un signe (en corps) par police, pour ne resserrer que ce qui dépasse */
const LG = {[POLICES.cormorant]:.43, [POLICES.cinzel]:.66, [POLICES.dmserif]:.5, [POLICES.baskerville]:.58, [POLICES.playfair]:.56, [MS]:.6, [POLICES.oswald]:.47, [POLICES.raleway]:.56, [POLICES.poppins]:.6, [POLICES.josefin]:.55, [POLICES.lora]:.52};
// estimation faite à la taille réellement imprimée (tx agrandit l'écriture si le client l'a demandé)
const aj = (t, s, ff, ls, max, caps) => (max && t && String(t).length * (tx(s, t)*(LG[ff]||.56)*(caps?1.18:1) + (ls||0)) > max) ? max : undefined;
const anc = (al) => al === 'c' ? 'middle' : al === 'd' ? 'end' : null;
const filet = (x1, y1, x2, y2, col, e=.2) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${col}" stroke-width="${e}"/>`;
const losange = (cx, cy, r, col) => `<polygon points="${r2(cx)},${r2(cy-r)} ${r2(cx+r)},${r2(cy)} ${r2(cx)},${r2(cy+r)} ${r2(cx-r)},${r2(cy)}" fill="${col}"/>`;
const sep = (cx, cy, l, col) => filet(cx - l/2, cy, cx - 1.6, cy, col) + losange(cx, cy, .7, col) + filet(cx + 1.6, cy, cx + l/2, cy, col);
/* contraste (WCAG) entre deux couleurs hex, et une couleur de texte assez lisible sur un fond donné */
const lum = (h) => { const x = h.replace('#', ''); return [0, 2, 4].map(i => { const v = parseInt(x.substr(i, 2), 16) / 255; return v <= .03928 ? v/12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0); };
const contraste = (a, b) => { const A = lum(a), B = lum(b); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); };
function lisibleSur(col, fond, min) { let c = col; for (let t = .12; contraste(c, fond) < min && t <= 1; t += .12) c = melange(col, lum(fond) > .4 ? '#000000' : '#ffffff', t); return c; }
function or(a){ const g = uid('or'); return {url:`url(#${g})`, defs:`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="${H}"><stop offset="0" stop-color="${fonce(a,.22)}"/><stop offset=".38" stop-color="${clair(a,.42)}"/><stop offset=".62" stop-color="${a}"/><stop offset="1" stop-color="${fonce(a,.28)}"/></linearGradient>`}; }

/* ---------- textes ---------- */
const nom = (f, x, y, al, o) => { const t = o.caps ? (f.nom||'').toUpperCase() : f.nom, s = o.s || 4.2, ff = o.ff;
  return tc(x, y, t, s, {ff, w:o.w || 600, anchor:anc(al), fill:o.fill, ls:o.ls||0, max:aj(t, s, ff, o.ls, o.max || LU, o.caps)}); };
const fonc = (f, x, y, al, o) => { const t = (f.fonction||'').toUpperCase(), s = o.s || 1.7, ls = o.ls ?? .45, mx = aj(t, s, MS, ls, o.max || LU, true);
  return tc(x, y, t, s, {ff:MS, w:500, anchor:anc(al), fill:o.fill, ls: mx ? 0 : ls, max:mx}); };
const soc = (f, x, y, al, o) => { const t = (f.societe||'').toUpperCase(), s = o.s || 1.9, mx = aj(t, s, o.ff || MS, .3, o.max || LU, true);
  return tc(x, y, t, s, {ff:o.ff || MS, w:700, anchor:anc(al), fill:o.fill, ls: mx ? 0 : .3, max:mx}); };
const lignes = (f, x, y, al, o) => (o.cles || ['tel','email','site','adresse']).filter(k => f[k]).map((k, i) => tc(x, y + i*(o.pas || 3.4), f[k], o.s || 1.8, {ff:MS, anchor:anc(al), fill:o.fill || GRIS, max:aj(f[k], o.s || 1.8, MS, 0, o.max || LU)})).join('');
/* bloc complet : nom, fonction, société, puis coordonnées */
function bloc(f, x, y, al, S, o={}) {
  const max = o.max || LU, dy = DYV();
  return nom(f, x, y, al, {ff:S.ff, fill:o.nc || S.c, max, s:o.s})
    + fonc(f, x, y + 4.1 + dy, al, {fill:o.fc || S.fc, max})
    + (o.sansSoc ? '' : soc(f, x, y + 8.2 + dy, al, {fill:o.sc || GRIS2, max}))
    + (o.sep === false ? '' : o.sep === 'filet' ? filet(al === 'c' ? x - 8 : al === 'd' ? x - 16 : x, y + 11.6 + dy, al === 'c' ? x + 8 : al === 'd' ? x : x + 16, y + 11.6 + dy, S.g, .3) : sep(x, y + 11.6 + dy, 18, S.g))
    + lignes(f, x, y + (o.gap || 17) + dy, al, {fill:o.lc, max, pas:3.4*Math.min(1.25, ECH_TEXTE)});
}
const DYV = () => (ECH_TEXTE - 1) * 3;

/* ---------- habillage : remplit une zone avec la matière de la carte horizontale ---------- */
function habillage(S, x, y, w, h) {
  if (S.hab === 'formes') { const id = uid('hz'); return `<defs><clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/></clipPath></defs><g clip-path="url(#${id})">${matiere(S, x, y, w, h)}</g>`; }
  return matiere(S, x, y, w, h);
}
function matiere(S, x, y, w, h) {
  const k = S.hab, m = Math.min(w, h);
  if (k === 'tuiles') return MOTEUR_GEO.grille(x, y, w, h, S.motifGeo, S.pal, Math.max(6.2, Math.min(9.5, w / 6)));
  let s = `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${S.c}"/>`;
  if (k === 'motif') s += `<g opacity=".13">${MOTEUR_METIERS.motif(S.sm, x + w - m*0.62, y + h - m*0.78, m*0.95, S.a, 1.6)}</g>`;
  else if (k === 'or') { const p = 2.2; for (let i = -h; i < w; i += p*2.4) s += `<line x1="${r2(x+i)}" y1="${r2(y+h)}" x2="${r2(x+i+h)}" y2="${r2(y)}" stroke="${S.a}" stroke-opacity=".09" stroke-width=".25"/>`; }
  else if (k === 'formes') s += `<circle cx="${r2(x + w*0.86)}" cy="${r2(y + h*0.12)}" r="${r2(m*0.62)}" fill="${S.a}"/>` + `<circle cx="${r2(x + w*0.08)}" cy="${r2(y + h*0.98)}" r="${r2(m*0.48)}" fill="${melange(S.a, S.c, .55)}"/>` + `<circle cx="${r2(x + w*0.86)}" cy="${r2(y + h*0.12)}" r="${r2(m*0.3)}" fill="${melange(S.a, '#ffffff', .25)}"/>`;
  else if (k === 'degrade') { const g = uid('dg'); s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${S.c}"/><stop offset="1" stop-color="${melange(S.c, S.a, .55)}"/></linearGradient></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${g})"/>`; }
  else s += `<rect x="${r2(x)}" y="${r2(y + h - .9)}" width="${r2(w)}" height=".9" fill="${S.a}"/>`;
  return s;
}
/* zone d'habillage découpée par une forme (cercle, arche, polygone) */
const decoupe = (S, forme, x, y, w, h) => { const id = uid('cl'); return `<defs><clipPath id="${id}">${forme}</clipPath></defs><g clip-path="url(#${id})">${habillage(S, x, y, w, h)}</g>`; };
/* emblème : le motif du sous-métier, sinon le logo du client (ou l'emplacement « votre logo ») */
const charge = (S) => S.hab === 'tuiles' || S.hab === 'formes';   // habillage chargé : le texte et le logo posés dessus ont besoin d'un fond calme
const emb = (S, f, x, y, s, sombre) => S.sm && !f.logo ? MOTEUR_METIERS.motif(S.sm, x, y, s, sombre ? S.or : S.c, 3.8)
  : sombre && charge(S) ? `<rect x="${r2(x - 1.6)}" y="${r2(y - 1.6)}" width="${r2(s + 3.2)}" height="${r2(s + 3.2)}" rx="${r2(s*0.2)}" fill="#fff"/>` + logo(f, x, y, s, S.c)
  : logo(f, x, y, s, S.c, sombre ? S.c : undefined);

/* ---------- 16 mises en page verticales ---------- */
const MISES = [
  {id:'tete', nom:'Tête habillée', d:(f, S) => habillage(S, 0, 0, W, 32) + filet(0, 32.6, W, 32.6, S.g, .45) + emb(S, f, X-7, 9, 14, true) + bloc(f, X, 43.5, 'c', S)},
  {id:'pied', nom:'Pied habillé', d:(f, S) => habillage(S, 0, H-22, W, 22) + filet(0, H-22.6, W, H-22.6, S.g, .45) + (charge(S) ? `<rect x="4" y="${H-19.6}" width="${W-8}" height="15.6" rx="1.4" fill="${S.c}"/>` : '') + emb(S, f, X-7, 8, 14) + nom(f, X, 33, 'c', {ff:S.ff, fill:S.c})
    + fonc(f, X, 37.2 + DYV(), 'c', {fill:S.fc}) + soc(f, X, 41.4 + DYV(), 'c', {fill:GRIS2}) + sep(X, 45 + DYV(), 18, S.g) + lignes(f, X, H-16, 'c', {fill:S.surC, pas:3.1, s:1.75})},
  {id:'colonne', nom:'Colonne', d:(f, S) => habillage(S, 0, 0, 14, H) + filet(14.6, 0, 14.6, H, S.g, .4) + emb(S, f, 2.5, 6, 9, true) + bloc(f, 19.5, 30, 'g', S, {max:31, sep:'filet'})},
  {id:'colonne_d', nom:'Colonne à droite', d:(f, S) => habillage(S, W-14, 0, 14, H) + filet(W-14.6, 0, W-14.6, H, S.g, .4) + emb(S, f, W-11.5, 6, 9, true) + bloc(f, W-19.5, 30, 'd', S, {max:31, sep:'filet'})},
  {id:'cadre', nom:'Cadre', d:(f, S) => `<rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="none" stroke="${S.c}" stroke-width=".35"/><rect x="4.7" y="4.7" width="${W-9.4}" height="${H-9.4}" fill="none" stroke="${S.g}" stroke-width=".2"/>`
    + [[3.5,3.5],[W-9.5,3.5],[3.5,H-9.5],[W-9.5,H-9.5]].map(([x, y]) => habillage(S, x, y, 6, 6)).join('') + emb(S, f, X-7, 12, 14) + bloc(f, X, 39, 'c', S, {max:40})},
  {id:'demi', nom:'Moitié pleine', d:(f, S) => habillage(S, 0, 0, W, 45) + (charge(S) ? `<rect y="25.5" width="${W}" height="19.5" fill="${S.c}"/>` + filet(0, 25.5, W, 25.5, S.g, .4) : '') + emb(S, f, Mg, 6, 11, true) + nom(f, Mg, 34, 'g', {ff:S.ff, fill:S.surC})
    + fonc(f, Mg, 38.4 + DYV(), 'g', {fill:S.clairA}) + soc(f, Mg, 52, 'g', {fill:S.c}) + filet(Mg, 55, Mg + 16, 55, S.g, .3) + lignes(f, Mg, 61, 'g', {})},
  {id:'nuit', nom:'Fond profond', d:(f, S) => habillage(S, 0, 0, W, H) + `<rect width="${W}" height="${H}" fill="${S.c}" fill-opacity="${S.hab === 'tuiles' || S.hab === 'formes' ? .9 : .55}"/>`
    + `<rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="none" stroke="${S.g}" stroke-width=".25"/>` + emb(S, f, X-7, 11, 14, true)
    + bloc(f, X, 40, 'c', S, {nc:S.surC, fc:S.clairA, sc:S.surC2, lc:S.surC2, max:42})},
  {id:'arche', nom:'Arche', d:(f, S) => decoupe(S, `<path d="M8 44V25A19.5 19.5 0 0 1 47 25V44Z"/>`, 8, 5, 39, 39) + `<path d="M6.6 45.4V25A20.9 20.9 0 0 1 48.4 25V45.4" fill="none" stroke="${S.g}" stroke-width=".3"/>`
    + emb(S, f, X-8, 20, 16, true) + nom(f, X, 54, 'c', {ff:S.ff, fill:S.c}) + fonc(f, X, 58.2 + DYV(), 'c', {fill:S.fc}) + soc(f, X, 62.2 + DYV(), 'c', {fill:GRIS2}) + lignes(f, X, 68 + DYV(), 'c', {pas:3.1, s:1.75})},
  {id:'medaillon', nom:'Médaillon', d:(f, S) => decoupe(S, `<circle cx="${X}" cy="23" r="14"/>`, X-14, 9, 28, 28) + `<circle cx="${X}" cy="23" r="15.4" fill="none" stroke="${S.g}" stroke-width=".3"/>`
    + emb(S, f, X-7, 16, 14, true) + bloc(f, X, 48, 'c', S)},
  {id:'diagonale', nom:'Coupe oblique', d:(f, S) => decoupe(S, `<polygon points="0,0 ${W},0 ${W},16 0,38"/>`, 0, 0, W, 38) + `<line x1="0" y1="39.4" x2="${W}" y2="17.4" stroke="${S.g}" stroke-width=".35"/>`
    + emb(S, f, Mg, 5, 11, true) + bloc(f, Mg, 50, 'g', S, {sep:'filet'})},
  {id:'bandes', nom:'Deux bandes', d:(f, S) => habillage(S, 0, 0, W, 8) + habillage(S, 0, H-8, W, 8) + filet(0, 8.6, W, 8.6, S.g, .35) + filet(0, H-8.6, W, H-8.6, S.g, .35)
    + emb(S, f, X-8, 16, 16) + bloc(f, X, 43, 'c', S)},
  {id:'filigrane', nom:'Filigrane', d:(f, S) => habillage(S, 0, 0, 3.2, H) + `<g opacity=".07">${S.sm ? MOTEUR_METIERS.motif(S.sm, X-20, 24, 40, S.c, 1.8) : monogramme(f, X, 44, 18, S.c, {initiales:true})}</g>`
    + emb(S, f, X-5.5, 8, 11) + bloc(f, X, 32, 'c', S, {gap:20})},
  {id:'coin', nom:'Coin habillé', d:(f, S) => decoupe(S, `<path d="M${W} ${H-26}V${H}H${W-26}A26 26 0 0 1 ${W} ${H-26}Z"/>`, W-26, H-26, 26, 26)
    + (S.sm && !f.logo ? emb(S, f, W-13.5, H-13.5, 9.5, true) : `<circle cx="${W}" cy="${H}" r="14" fill="none" stroke="${S.g}" stroke-width=".3"/>` + logo(f, Mg, 7, 11, S.c)) + bloc(f, Mg, S.sm && !f.logo ? 19 : 28, 'g', S, {sep:'filet', max:44})},
  {id:'fenetre', nom:'Fenêtre', d:(f, S) => decoupe(S, `<rect x="${Mg}" y="${Mg}" width="${W-2*Mg}" height="32" rx="2.6"/>`, Mg, Mg, W-2*Mg, 32)
    + emb(S, f, X-7, 14, 14, true) + bloc(f, Mg, 48, 'g', S, {sep:'filet'})},
  {id:'lettrine', nom:'Lettrine', d:(f, S) => '<g class="deco">' + tc(Mg - .6, 33, ((f.nom || f.societe || 'A').trim()[0] || 'A').toUpperCase(), 26, {ff:S.ff, w:600, fill:S.a}) + '</g>'
    + habillage(S, 0, H-6, W, 6) + emb(S, f, W-Mg-10, 7, 10) + bloc(f, Mg, 44, 'g', S, {sep:'filet'})},
  {id:'pastille', nom:'Pastille', d:(f, S) => decoupe(S, `<circle cx="${W-4}" cy="4" r="22"/>`, W-26, 0, 26, 26) + `<circle cx="${W-4}" cy="4" r="23.4" fill="none" stroke="${S.g}" stroke-width=".3"/>`
    + emb(S, f, W-17, 4.5, 10.5, true) + bloc(f, Mg, 42, 'g', S, {sep:'filet'})},
];

/* ---------- identité d'une carte : de quoi habiller la version verticale ---------- */
const HAB_STYLE = {simple:'uni', moderne:'degrade', couleur:'formes', prestige:'or', creatif:'formes', signature:'uni', sante:'or', eco:'uni', formes:'formes', luxe:'or', geo:'tuiles', identite:'motif'};
const SERIF = ['prestige', 'signature', 'sante', 'luxe', 'identite'];
const MOTIFS_GEO = ['bauhaus', 'quarts', 'demis', 'triangles', 'pastilles', 'arches'];
function identite(d, c, a) {
  const num = parseInt(String(d.id || '').replace(/\D/g, ''), 10) || 0, st = d.style;
  const S = {c, a, hab:HAB_STYLE[st] || 'uni', sm:d.specialites && d.specialites[0], num};
  S.ff = d.police || (SERIF.includes(st) ? (st === 'luxe' ? POLICES.cormorant : POLICES.playfair) : (st === 'geo' ? POLICES.oswald : MS));
  if (st === 'identite' && d.policeId) S.ff = d.policeId;
  S.fc = lisibleSur(melange(a, '#000000', .18), '#ffffff', 3.2);
  S.surC = lum(c) > .4 ? '#1E1E1E' : '#ffffff';                       // texte posé sur la couleur principale
  S.clairA = lisibleSur(melange(a, '#ffffff', .35), c, 3.2);           // accent lisible sur la couleur principale
  S.surC2 = lum(c) > .4 ? '#3B3B3B' : '#ffffffd9';
  S.or = melange(a, '#ffffff', .15);
  if (st === 'geo') { S.pal = d.palV ? d.palV(c, a) : [c, a, melange(a, '#ffffff', .4), melange(c, '#ffffff', .3)]; S.motifGeo = d.motifGeo || MOTIFS_GEO[num % MOTIFS_GEO.length]; }
  return S;
}
/* la mise en page verticale d'une carte : tournante, pour que deux cartes voisines ne se ressemblent pas */
const SUR_BLANC = ['tete', 'cadre', 'arche', 'medaillon', 'bandes', 'filigrane', 'fenetre', 'lettrine'];   // le texte reste sur fond blanc (pack éco : une seule encre)
const miseDe = (d) => { const num = parseInt(String(d.id || '').replace(/\D/g, ''), 10) || 0; if (d.miseV) return MISES.find(m => m.id === d.miseV);
  if (d.style === 'eco') return MISES.find(m => m.id === SUR_BLANC[num % SUR_BLANC.length]);
  return MISES[(num * 7 + Math.floor(num / 16)) % MISES.length]; };
function recto(d, f, c, a) {
  const S = identite(d, c, a), dor = ['or', 'motif'].includes(S.hab) ? or(a) : null;
  S.g = dor ? dor.url : a;
  return (dor ? `<defs>${dor.defs}</defs>` : '') + `<rect width="${W}" height="${H}" fill="#fff"/>` + miseDe(d).d(f, S);
}
/* versos verticaux : assorti (habillage + emblème), QR code, arabe, blanc */
function verso(type, d, f, c, a) {
  const S = identite(d, c, a), dor = or(a); S.g = dor.url;
  const fondV = `<defs>${dor.defs}</defs><rect width="${W}" height="${H}" fill="#fff"/>`;
  if (type === 'blanc') return fondV + tc(X, H/2, 'Verso blanc', 3, {anchor:'middle', fill:'#bbb'});
  if (type === 'qr') return fondV + `<rect width="${W}" height="${H}" fill="#F8F5EF"/>` + qrFactice(X-13, 20, 26, c) + tc(X, 56, 'Scannez-moi', 4, {ff:POLICES.playfair, w:600, anchor:'middle', fill:c})
    + tc(X, 61, (f.site || f.email || '').toUpperCase(), 1.8, {anchor:'middle', fill:melange(a, '#000000', .18), ls:.3, max:LU});
  if (type === 'arabe') return fondV + habillage(S, 0, 0, W, 6) + emb(S, f, X-6, 12, 12) + txtAr(X, 38, f.societe_ar, 3.4, {bold:true, fill:c, max:LU, anchor:'middle'})
    + txtAr(X, 47, f.nom_ar, 4.6, {bold:true, max:LU, anchor:'middle'}) + txtAr(X, 52.5, f.fonction_ar, 2.8, {fill:a, bold:true, max:LU, anchor:'middle'})
    + sep(X, 57, 18, dor.url) + lignes(f, X, 63, 'c', {cles:['tel','email'], pas:3.4}) + txtAr(X, H-Mg, f.adresse_ar, 2.3, {fill:'#666', max:LU, anchor:'middle'});
  /* assorti */
  return fondV + habillage(S, 0, 0, W, H) + `<rect width="${W}" height="${H}" fill="${c}" fill-opacity="${S.hab === 'tuiles' || S.hab === 'formes' ? .78 : .35}"/>`
    + `<rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="none" stroke="${dor.url}" stroke-width=".3"/>` + emb(S, f, X-9, 25, 18, true)
    + soc(f, X, 55, 'c', {ff:S.ff, s:2.6, fill:S.surC, max:LU-4}) + tc(X, 60, f.site || f.email || '', 1.8, {anchor:'middle', fill:S.surC2, max:LU-4});
}
window.MOTEUR_VERTICAL = {W, H, MISES, recto, verso, miseDe, identite, habillage, decoupe, charge};
})();
