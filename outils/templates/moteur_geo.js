/* Lot 3 — « Géométrie colorée » : cartes de visite (8,5 × 5,5 cm), Technic Compo.
   Un template = un PLACEMENT (où vit la composition géométrique) + un MOTIF (vocabulaire de formes) + une DISPOSITION des textes.
   Les formes sont des tuiles (quart de cercle, demi-cercle, triangle, cercle, anneau, losange, arche…) en 4 couleurs.
   S'exécute dans la page du studio : utilise tc, logo, logoBaseDans, estLogoBase, POLICES, CW, CH. */
(function(){
const W = CW, H = CH, r2 = (v) => +(+v).toFixed(2);
const F = {pop:POLICES.poppins, mont:POLICES.montserrat, jos:POLICES.josefin, ral:POLICES.raleway, osw:POLICES.oswald};
const GRIS = '#333a40', GRIS2 = '#6b7177';
let nId = 0; const uid = (p) => p + 'g' + (++nId);

/* ---------- tuiles : (x, y, t, fg, bg, rot) ---------- */
const rect = (x, y, w, h, c) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${c}"/>`;
const TUILES = {
  plein: (x, y, t, fg) => rect(x, y, t, t, fg),
  quart: (x, y, t, fg, bg, k) => { const c = [[x, y], [x+t, y], [x+t, y+t], [x, y+t]][k%4]; const a = [[x+t, y], [x+t, y+t], [x, y+t], [x, y]][k%4], b = [[x, y+t], [x, y], [x+t, y], [x+t, y+t]][k%4];
    return `<path d="M${r2(c[0])} ${r2(c[1])}L${r2(a[0])} ${r2(a[1])}A${r2(t)} ${r2(t)} 0 0 1 ${r2(b[0])} ${r2(b[1])}Z" fill="${fg}"/>`; },
  demi: (x, y, t, fg, bg, k) => { const m = t/2; const P = [[x, y+t, x+t, y+t, 0, -1], [x, y, x, y+t, 1, 0], [x+t, y, x, y, 0, 1], [x+t, y+t, x+t, y, -1, 0]][k%4];
    return `<path d="M${r2(P[0])} ${r2(P[1])}A${r2(m)} ${r2(m)} 0 0 1 ${r2(P[2])} ${r2(P[3])}Z" fill="${fg}"/>`; },
  triangle: (x, y, t, fg, bg, k) => { const p = [[[x, y], [x+t, y], [x, y+t]], [[x+t, y], [x+t, y+t], [x, y]], [[x+t, y+t], [x, y+t], [x+t, y]], [[x, y+t], [x, y], [x+t, y+t]]][k%4];
    return `<polygon points="${p.map(q => q.map(r2).join(',')).join(' ')}" fill="${fg}"/>`; },
  cercle: (x, y, t, fg) => `<circle cx="${r2(x+t/2)}" cy="${r2(y+t/2)}" r="${r2(t*0.42)}" fill="${fg}"/>`,
  anneau: (x, y, t, fg) => `<circle cx="${r2(x+t/2)}" cy="${r2(y+t/2)}" r="${r2(t*0.34)}" fill="none" stroke="${fg}" stroke-width="${r2(t*0.14)}"/>`,
  losange: (x, y, t, fg) => `<polygon points="${r2(x+t/2)},${r2(y+t*0.08)} ${r2(x+t*0.92)},${r2(y+t/2)} ${r2(x+t/2)},${r2(y+t*0.92)} ${r2(x+t*0.08)},${r2(y+t/2)}" fill="${fg}"/>`,
  arche: (x, y, t, fg) => `<path d="M${r2(x+t*0.12)} ${r2(y+t)}V${r2(y+t*0.5)}A${r2(t*0.38)} ${r2(t*0.38)} 0 0 1 ${r2(x+t*0.88)} ${r2(y+t*0.5)}V${r2(y+t)}Z" fill="${fg}"/>`,
  feuille: (x, y, t, fg, bg, k) => k%2 ? `<path d="M${r2(x)} ${r2(y)}A${r2(t)} ${r2(t)} 0 0 0 ${r2(x+t)} ${r2(y+t)}A${r2(t)} ${r2(t)} 0 0 0 ${r2(x)} ${r2(y)}Z" fill="${fg}"/>` : `<path d="M${r2(x+t)} ${r2(y)}A${r2(t)} ${r2(t)} 0 0 0 ${r2(x)} ${r2(y+t)}A${r2(t)} ${r2(t)} 0 0 0 ${r2(x+t)} ${r2(y)}Z" fill="${fg}"/>`,
  rayures: (x, y, t, fg) => [0, 1, 2].map(i => rect(x, y + t*(0.1 + i*0.32), t, t*0.16, fg)).join(''),
  point: (x, y, t, fg) => `<circle cx="${r2(x+t/2)}" cy="${r2(y+t/2)}" r="${r2(t*0.18)}" fill="${fg}"/>`,
  croix: (x, y, t, fg) => rect(x + t*0.38, y + t*0.12, t*0.24, t*0.76, fg) + rect(x + t*0.12, y + t*0.38, t*0.76, t*0.24, fg),
};

/* ---------- motifs : suites de tuiles [forme, couleurFG, couleurFond (-1 = blanc), rotation] ---------- */
const MOTIFS = {
  bauhaus:  [['quart',0,2,0],['cercle',1,3,0],['triangle',2,-1,1],['demi',3,0,2],['plein',1,-1,0],['quart',2,1,2],['anneau',0,-1,0],['demi',1,2,1]],
  arches:   [['arche',0,-1,0],['arche',1,-1,0],['arche',2,-1,0],['arche',3,-1,0]],
  quarts:   [['quart',0,-1,0],['quart',1,-1,1],['quart',2,-1,2],['quart',3,-1,3],['quart',1,-1,2],['quart',0,-1,3]],
  demis:    [['demi',0,1,0],['demi',2,3,2],['demi',1,-1,1],['demi',3,0,3],['demi',2,-1,0],['demi',0,2,2]],
  triangles:[['triangle',0,-1,0],['triangle',1,-1,2],['triangle',2,3,1],['triangle',3,-1,3],['triangle',0,1,2],['plein',2,-1,0]],
  pastilles:[['cercle',0,-1,0],['anneau',1,-1,0],['cercle',2,-1,0],['point',3,-1,0],['cercle',3,-1,0],['anneau',2,-1,0]],
  losanges: [['losange',0,-1,0],['losange',1,2,0],['losange',3,-1,0],['losange',2,0,0]],
  feuilles: [['feuille',0,-1,0],['feuille',1,-1,1],['feuille',2,-1,0],['feuille',3,-1,1],['feuille',1,-1,0],['feuille',0,-1,1]],
  rayures:  [['rayures',0,-1,0],['plein',1,-1,0],['rayures',2,-1,0],['cercle',3,1,0],['plein',3,-1,0],['rayures',1,-1,0]],
  mosaique: [['plein',0,-1,0],['quart',1,0,1],['plein',2,-1,0],['cercle',3,2,0],['triangle',1,3,3],['plein',3,-1,0],['demi',0,1,2],['plein',1,-1,0]],
  croix:    [['croix',0,-1,0],['point',2,-1,0],['croix',1,-1,0],['cercle',3,-1,0],['croix',2,-1,0],['point',0,-1,0]],
  mixte:    [['anneau',0,-1,0],['triangle',1,2,1],['arche',3,-1,0],['losange',2,-1,0],['quart',0,3,3],['cercle',1,-1,0]],
};
function grilleTuiles(x, y, w, h, motif, pal, t){
  const seq = MOTIFS[motif], cols = Math.max(1, Math.round(w / t)), rows = Math.max(1, Math.round(h / t)), tw = w / cols, th = h / rows, tt = Math.min(tw, th);
  let s = '', i = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const [f, fg, bg, k] = seq[(i + r) % seq.length]; i++;
    const X = x + c*tw + (tw - tt)/2, Y = y + r*th + (th - tt)/2;
    if (bg >= 0) s += rect(x + c*tw, y + r*th, tw + 0.02, th + 0.02, pal[bg]);
    s += TUILES[f](X, Y, tt, pal[fg], bg >= 0 ? pal[bg] : '#fff', k + r + c); }
  return s;
}

/* ---------- placements : où vit la composition, et la zone blanche des textes ---------- */
const PL = {
  droite:     {nom:'Panneau droit',     box:[57, 0, 28, H], t:14, z:{x0:6, x1:51, y0:6, y1:49}},
  gauche:     {nom:'Panneau gauche',    box:[0, 0, 28, H], t:14, z:{x0:34, x1:79, y0:6, y1:49}},
  haut:       {nom:'Bande haute',       box:[0, 0, W, 14.2], t:14.2, z:{x0:6, x1:79, y0:20, y1:49}},
  bas:        {nom:'Bande basse',       box:[0, H-14, W, 14], t:14, z:{x0:6, x1:79, y0:6, y1:37}},
  coin:       {nom:'Coin',              box:[W-24, 0, 24, 24], t:12, z:{x0:6, x1:57, y0:6, y1:49}},
  coin_bas:   {nom:'Coin bas',          box:[0, H-22, 22, 22], t:11, z:{x0:28, x1:79, y0:6, y1:49}},
  liseré_d:   {nom:'Liseré droit',      box:[W-11, 0, 11, H], t:11, z:{x0:6, x1:68, y0:6, y1:49}},
  liseré_g:   {nom:'Liseré gauche',     box:[0, 0, 11, H], t:11, z:{x0:17, x1:79, y0:6, y1:49}},
  bloc:       {nom:'Bloc central',      box:[W/2-12, 5, 24, 12], t:12, z:{x0:6, x1:79, y0:21, y1:49}, centre:true},
  deux_coins: {nom:'Deux coins',        box2:[[0, 0, 16, 16], [W-16, H-16, 16, 16]], t:8, z:{x0:21, x1:64, y0:6, y1:49}},
  equerre:    {nom:'Équerre',           box2:[[0, H-10, W, 10], [W-10, 0, 10, H-10]], t:10, z:{x0:6, x1:70, y0:6, y1:40}},
  cadre:      {nom:'Cadre de tuiles',   cadre:true, t:6.875, z:{x0:12, x1:73, y0:12, y1:43}},
  colonne:    {nom:'Colonne centrale',  box:[W/2-6, 0, 12, H], t:12, z:null, split:true},
  moitie:     {nom:'Moitié',            box:[0, 0, W/2, H], t:13.75, z:{x0:W/2+5, x1:79, y0:6, y1:49}},
};

/* ---------- textes ---------- */
const coordsL1 = (f) => [f.tel, f.email].filter(Boolean).join('   ·   ');
const coordsL2 = (f) => [f.site, f.adresse].filter(Boolean).join('   ·   ');
const LG = {[F.pop]:.58, [F.mont]:.6, [F.jos]:.52, [F.ral]:.55, [F.osw]:.6};
const aj = (t, s, ff, ls, max, caps) => (max && t && String(t).length * (s*(LG[ff]||.58)*(caps?1.12:1) + (ls||0)) > max) ? max : undefined;
const anc = (al) => al === 'c' ? 'middle' : al === 'd' ? 'end' : null;
function nom(f, x, y, al, o){ const s = o.s || 4.3, ff = o.ff || F.pop, t = o.caps ? (f.nom||'').toUpperCase() : f.nom;
  return tc(x, y, t, s, {ff, w:o.w || 600, anchor:anc(al), fill:o.fill, ls:o.ls||0, max:aj(t, s, ff, o.ls, o.max, o.caps)}); }
function fonc(f, x, y, al, o){ const t = (f.fonction||'').toUpperCase(), s = 1.8, ls = .45;
  return tc(x, y, t, s, {ff:F.mont, w:600, anchor:anc(al), fill:o.fill, ls, max:aj(t, s, F.mont, ls, o.max, true)}); }
/* coordonnées avec puces géométriques colorées */
function coords(f, x, y, al, o){ const pas = o.pas || 3.7, puce = ['cercle','losange','plein','triangle'];
  return ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => { const yy = y + i*pas;
    const p = al === 'g' ? TUILES[puce[i%4]](x, yy - 1.55, 1.6, o.pal[i%4], '#fff', 1) : '';
    return p + tc(al === 'g' ? x + 3 : x, yy, f[k], 1.95, {ff:F.mont, anchor:anc(al), fill:GRIS, max:aj(f[k], 1.95, F.mont, 0, (o.max||60) - (al === 'g' ? 3 : 0))}); }).join(''); }
function deux(f, x, y, al, o){ return tc(x, y, coordsL1(f), 1.9, {ff:F.mont, anchor:anc(al), fill:GRIS, max:aj(coordsL1(f), 1.9, F.mont, 0, o.max)}) + tc(x, y + 3.5, coordsL2(f), 1.85, {ff:F.mont, anchor:anc(al), fill:GRIS2, max:aj(coordsL2(f), 1.85, F.mont, 0, o.max)}); }
const sousligne = (x, y, al, l, pal) => { const x0 = al === 'c' ? x - l/2 : al === 'd' ? x - l : x; return rect(x0, y, l*0.5, 0.7, pal[0]) + rect(x0 + l*0.5, y, l*0.25, 0.7, pal[1]) + rect(x0 + l*0.75, y, l*0.25, 0.7, pal[2]); };

const lg = (o, ...a) => o.sansLogo ? '' : logo(...a);
const DISP = {
  pile:    {min:[42, 40], ecrire:(f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x0, z.y0, 9, o.pal[0]) + nom(f, z.x0, z.y0 + 18, 'g', {...o.n, max:w}) + fonc(f, z.x0, z.y0 + 22.2, 'g', {fill:o.acc, max:w}) + sousligne(z.x0, z.y0 + 24.6, 'g', 12, o.pal)
      + coords(f, z.x0, z.y1 - 3.7*3 - 0.6, 'g', {pal:o.pal, max:w}); }},
  haut_bas:{min:[50, 34], ecrire:(f, z, o) => { const w = z.x1 - z.x0;
    return nom(f, z.x0, z.y0 + 4.3, 'g', {...o.n, max:w - 13}) + fonc(f, z.x0, z.y0 + 8.6, 'g', {fill:o.acc, max:w - 13}) + lg(o, f, z.x1 - 10, z.y0, 10, o.pal[0])
      + coords(f, z.x0, z.y1 - 3.6 - 0.6, 'g', {pal:o.pal, max:w/2 - 2, pas:3.6}).split('</text>').slice(0, 2).join('</text>') + '</text>'
      + tc(z.x1, z.y1 - 4.2, f.site, 1.9, {ff:F.mont, anchor:'end', fill:GRIS, max:aj(f.site, 1.9, F.mont, 0, w/2)}) + tc(z.x1, z.y1 - 0.6, f.adresse, 1.9, {ff:F.mont, anchor:'end', fill:GRIS2, max:aj(f.adresse, 1.9, F.mont, 0, w/2)}); }},
  centre:  {min:[46, 34], ecrire:(f, z, o) => { const w = z.x1 - z.x0, x = (z.x0 + z.x1)/2, sansLogo = o.sansLogo;
    return (sansLogo ? '' : lg(o, f, x - 4.5, z.y0, 9, o.pal[0])) + nom(f, x, z.y0 + (sansLogo ? 6 : 16.5), 'c', {...o.n, max:w}) + fonc(f, x, z.y0 + (sansLogo ? 10.3 : 20.8), 'c', {fill:o.acc, max:w})
      + sousligne(x, z.y0 + (sansLogo ? 12.6 : 23.1), 'c', 12, o.pal) + deux(f, x, z.y1 - 4.1, 'c', {max:w}); }},
  droite:  {min:[42, 40], ecrire:(f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x1 - 9, z.y0, 9, o.pal[0]) + nom(f, z.x1, z.y0 + 18, 'd', {...o.n, max:w}) + fonc(f, z.x1, z.y0 + 22.2, 'd', {fill:o.acc, max:w}) + sousligne(z.x1, z.y0 + 24.6, 'd', 12, o.pal)
      + coords(f, z.x1, z.y1 - 3.7*3 - 0.6, 'd', {pal:o.pal, max:w}); }},
  nom_bas: {min:[50, 40], ecrire:(f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x0, z.y0, 9, o.pal[0]) + coords(f, z.x1, z.y0 + 2.2, 'd', {pal:o.pal, max:w - 13, pas:3.4}).split('</text>').slice(0, 3).join('</text>') + '</text>'
      + fonc(f, z.x0, z.y1 - 7.6, 'g', {fill:o.acc, max:w}) + nom(f, z.x0, z.y1 - 0.6, 'g', {...o.n, s:5.6, max:w}); }},
  icones:  {min:[50, 36], ecrire:(f, z, o) => { const w = z.x1 - z.x0;
    return nom(f, z.x0, z.y0 + 4.3, 'g', {...o.n, max:w - 13}) + fonc(f, z.x0, z.y0 + 8.6, 'g', {fill:o.acc, max:w - 13}) + lg(o, f, z.x1 - 10, z.y0, 10, o.pal[0])
      + ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => icone(k, z.x0 + 1.6, z.y1 - 15.4 + i*4.4 - 0.75, 1.6, o.pal[i%4], '#fff') + tc(z.x0 + 4.6, z.y1 - 15.4 + i*4.4, f[k], 1.95, {ff:F.mont, fill:GRIS, max:aj(f[k], 1.95, F.mont, 0, w - 5)})).join(''); }},
};
const DISP_SPLIT = (f, o) => { // colonne centrale : nom à gauche, coordonnées à droite
  const xl = W/2 - 9.5, xr = W/2 + 9.5;
  return lg(o, f, xl - 9, 7, 9, o.pal[0]) + nom(f, xl, 27, 'd', {...o.n, s:3.8, max:xl - 5}) + fonc(f, xl, 31, 'd', {fill:o.acc, max:xl - 5}) + sousligne(xl, 33.3, 'd', 10, o.pal)
    + coords(f, xr, 21.5, 'g', {pal:o.pal, max:W - 5 - xr, pas:3.9}); };

/* ---------- rendu d'un template ---------- */
function dessiner(cmb, f, pal, style){
  style = {titre:style.n.fill || pal[0], ...style}; style.n = {...style.n, fill:style.n.fill || style.titre};
  if (cmb.compo) return dessinerCompo(cmb, f, pal, style);
  const P = PL[cmb.pl], cl = uid('cl');
  let deco = '';
  const tuiles = (b) => grilleTuiles(b[0], b[1], b[2], b[3], cmb.motif, pal, P.t);
  if (P.box) deco = tuiles(P.box);
  if (P.box2) deco = P.box2.map(tuiles).join('');
  if (P.cadre) { const t = P.t; for (let x = 0; x < W - 0.1; x += t) { deco += grilleTuiles(x, 0, t, t, cmb.motif, pal, t); deco += grilleTuiles(x, H - t, t, t, cmb.motif, [pal[2], pal[3], pal[0], pal[1]], t); }
    for (let y = t; y < H - t - 0.1; y += t) { deco += grilleTuiles(0, y, t, t, cmb.motif, [pal[1], pal[0], pal[3], pal[2]], t); deco += grilleTuiles(W - t, y, t, t, cmb.motif, [pal[3], pal[2], pal[1], pal[0]], t); } }
  const o = {pal, acc:style.acc, n:style.n, sansLogo:false};
  const txt = P.split ? DISP_SPLIT(f, o) : DISP[cmb.disp].ecrire(f, P.z, o);
  return `<defs><clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><rect width="${W}" height="${H}" fill="#fff"/><g clip-path="url(#${cl})">${deco}</g>${txt}`;
}
function combinaisons(){
  const out = [];
  for (const [k, C] of Object.entries(COMPOS)) { const zw = C.z.x1 - C.z.x0, zh = C.z.y1 - C.z.y0, L = new Set(C.disp);
    if (!C.zc && C.auto !== false) { for (const [d, D] of Object.entries(DISP)) if (zw >= D.min[0] && zh >= D.min[1]) L.add(d); if (zw >= 40 && zh >= 40) L.add('deux_lignes'); }
    for (const d of L) out.push({id:`compo:${k}+${d}`, compo:k, disp:d}); }
  for (const [pl, P] of Object.entries(PL)) for (const motif of Object.keys(MOTIFS)) {
    if (P.split) { out.push({id:`${pl}+${motif}+split`, pl, motif, disp:'split'}); continue; }
    for (const [d, D] of Object.entries(DISP)) {
      const zw = P.z.x1 - P.z.x0, zh = P.z.y1 - P.z.y0; if (zw < D.min[0] || zh < D.min[1]) continue;
      if (P.centre && d !== 'centre') continue;
      out.push({id:`${pl}+${motif}+${d}`, pl, motif, disp:d}); }
  }
  return out;
}

/* ---------- compositions libres : grandes formes qui structurent la carte ----------
   d(p) dessine avec la palette p ; z = zone des textes ; disp = dispositions qui tiennent ; zc = zone colorée (texte en blanc) */
const X = W/2;
const circ = (cx, cy, r, c, o='') => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${c}"${o}/>`;
const poly = (pts, c) => `<polygon points="${pts.map(q => q.map(r2).join(',')).join(' ')}" fill="${c}"/>`;
const arcB = (cx, cy, r, c, e) => `<path d="M${r2(cx-r)} ${r2(cy)}A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx+r)} ${r2(cy)}" fill="none" stroke="${c}" stroke-width="${e}"/>`;
const COMPOS = {
  soleil_coupe:  {nom:'Soleil coupé', d:(p) => circ(W-4, 4, 22, p[0]) + circ(W-27, 25, 4.5, p[1]) + circ(W-9, 33, 2.2, p[2]), z:{x0:6, x1:52, y0:6, y1:49}, disp:['pile','nom_bas','deux_lignes']},
  lune_bas:      {nom:'Lune basse', d:(p) => circ(3, H, 20, p[0]) + `<circle cx="3" cy="${H}" r="24" fill="none" stroke="${p[1]}" stroke-width="1.2"/>`, z:{x0:32, x1:79, y0:6, y1:49}, disp:['pile','droite','haut_bas','deux_lignes']},
  demi_soleil:   {nom:'Demi-soleil', d:(p) => circ(X, H+1, 17, p[0]) + circ(X, H+1, 10, p[1]) + circ(X, H+1, 4.5, p[2]), z:{x0:8, x1:77, y0:5, y1:34}, disp:['centre_court'], auto:false},
  diagonale:     {nom:'Diagonale bicolore', d:(p) => poly([[0,0],[36,0],[20,H],[0,H]], p[0]) + poly([[36,0],[40,0],[24,H],[20,H]], p[1]) + circ(11, 12, 4, p[2]), z:{x0:42, x1:79, y0:6, y1:49}, disp:['pile','droite','deux_lignes'], logoBlanc:[8.5, H-16, 9]},
  grand_triangle:{nom:'Grand triangle', d:(p) => poly([[W,0],[W,H],[W-42,H]], p[0]) + poly([[W,H*0.45],[W,H],[W-23,H]], p[1]) + circ(W-8, 9, 3.2, p[2]), z:{x0:6, x1:44, y0:6, y1:49}, disp:['pile','deux_lignes']},
  coin_concentrique:{nom:'Coin concentrique', d:(p) => circ(0, 0, 27, p[0]) + circ(0, 0, 18, p[1]) + circ(0, 0, 9, p[2]), z:{x0:31, x1:79, y0:7, y1:49}, disp:['pile','droite','haut_bas']},
  arcs_coin:     {nom:'Arcs en coin', d:(p) => [0,1,2,3].map(i => `<path d="M${W} ${r2(H-30+i*6.5)}A${r2(30-i*6.5)} ${r2(30-i*6.5)} 0 0 0 ${r2(W-30+i*6.5)} ${H}" fill="none" stroke="${p[i]}" stroke-width="2.4"/>`).join(''), z:{x0:6, x1:54, y0:6, y1:49}, disp:['pile','haut_bas','deux_lignes']},
  confettis:     {nom:'Confettis', d:(p) => poly([[4,4],[13,4],[4,13]], p[0]) + circ(W-8, 9, 4, p[1]) + `<path d="M4 ${H-4}A8 8 0 0 1 20 ${H-4}Z" fill="${p[2]}"/>` + poly([[W-10,H-15],[W-4,H-9],[W-10,H-3],[W-16,H-9]], p[3]) + `<circle cx="${W-6}" cy="${H/2}" r="2.4" fill="none" stroke="${p[0]}" stroke-width="1"/>` + `<path d="M${X-5} 0A5 5 0 0 0 ${X+5} 0Z" fill="${p[3]}"/>`, z:{x0:19, x1:66, y0:9, y1:46}, disp:['centre'], auto:false},
  trois_cercles: {nom:'Trois cercles', d:(p) => circ(W-11, 11, 7, p[0]) + circ(W-11, 27.5, 7, p[1]) + circ(W-11, 44, 7, p[2]), z:{x0:6, x1:63, y0:6, y1:49}, disp:['pile','haut_bas','deux_lignes']},
  frise_haut:    {nom:'Frise de formes', d:(p) => { let s = ''; const seq = ['cercle','triangle','demi','losange','quart','anneau','plein','arche','cercle','triangle']; for (let i = 0; i < 10; i++) s += TUILES[seq[i]](4 + i*7.75, 4, 6.2, p[i%4], '#fff', i); return s; }, z:{x0:6, x1:79, y0:16, y1:49}, disp:['haut_bas','centre','icones'], auto:false},
  decoupe:       {nom:'Moitié découpée', d:(p) => rect(0, 0, 36, H, p[0]) + circ(18, H/2, 10, '#fff') + `<circle cx="18" cy="${H/2}" r="12.5" fill="none" stroke="${p[1]}" stroke-width=".9"/>` + rect(0, H-4, 36, 4, p[2]), z:{x0:42, x1:79, y0:6, y1:49}, disp:['pile','deux_lignes'], logoDans:[11, H/2-7, 14]},
  bande_evidee:  {nom:'Bande évidée', d:(p) => rect(W-16, 0, 16, H, p[0]) + [0,1,2].map(i => circ(W-8, 10 + i*17.5, 4.2, '#fff') + circ(W-8, 10 + i*17.5, 2, p[1+i])).join(''), z:{x0:6, x1:63, y0:6, y1:49}, disp:['pile','haut_bas','deux_lignes','icones']},
  pilule_nom:    {nom:'Pilule du nom', d:(p) => `<rect x="-8" y="11" width="66" height="15" rx="7.5" fill="${p[0]}"/>` + circ(64, 18.5, 3.2, p[1]) + circ(72, 18.5, 2, p[2]), z:{x0:6, x1:79, y0:30, y1:49}, zc:{x0:6, x1:54, y0:11, y1:26}, disp:['coords_bas']},
  demis_faces:   {nom:'Demi-lunes', d:(p) => `<path d="M0 ${H/2-13}A13 13 0 0 1 0 ${H/2+13}Z" fill="${p[0]}"/>` + `<path d="M${W} ${H/2-13}A13 13 0 0 0 ${W} ${H/2+13}Z" fill="${p[1]}"/>` + circ(13.5, H/2, 1.6, p[2]) + circ(W-13.5, H/2, 1.6, p[3]), z:{x0:17, x1:68, y0:6, y1:49}, disp:['centre']},
  losange_coupe: {nom:'Losange coupé', d:(p) => poly([[W,H/2-22],[W+22,H/2],[W,H/2+22],[W-22,H/2]], p[0]) + poly([[W,H/2-11],[W+11,H/2],[W,H/2+11],[W-11,H/2]], p[1]), z:{x0:6, x1:58, y0:6, y1:49}, disp:['pile','haut_bas','deux_lignes']},
  points_coin:   {nom:'Grille de points', d:(p) => { let s = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += circ(W-21 + i*7, H-21 + j*7, 2.6, p[(i+j)%4]); return s; }, z:{x0:6, x1:79, y0:6, y1:27}, disp:['haut_bas_court'], auto:false},
  plein_formes:  {nom:'Plein et formes', d:(p) => rect(0, 0, W, H, p[0]) + circ(W+4, H/2, 20, p[1]) + circ(W-19, 9, 3.4, p[2]) + `<path d="M${W-26} ${H}A7 7 0 0 1 ${W-12} ${H}Z" fill="${p[3]}"/>`, z:{x0:6, x1:58, y0:6, y1:49}, disp:['pile_blanc'], auto:false},
  barres:        {nom:'Barres', d:(p) => [16, 30, 22, 38].map((h, i) => rect(W-26 + i*5.5, H-h, 4.2, h, p[i])).join(''), z:{x0:6, x1:55, y0:6, y1:49}, disp:['pile','haut_bas','deux_lignes']},
  zigzag:        {nom:'Zigzag', d:(p) => { let s = ''; for (let i = 0; i < 12; i++) s += poly([[i*7.2, H],[i*7.2+3.6, H-7],[i*7.2+7.2, H]], p[i%4]); return s + rect(0, H-1.2, W, 1.2, p[0]); }, z:{x0:6, x1:79, y0:6, y1:42}, disp:['pile_court','haut_bas_court','centre_court']},
  cercle_partage:{nom:'Cercle partagé', d:(p) => `<path d="M18 ${H/2-13}A13 13 0 0 0 18 ${H/2+13}Z" fill="${p[0]}"/>` + `<path d="M18 ${H/2-13}A13 13 0 0 1 18 ${H/2+13}Z" fill="${p[1]}"/>` + circ(18, H/2, 4, '#fff'), z:{x0:37, x1:79, y0:6, y1:49}, disp:['pile','deux_lignes']},
  arches_bas:    {nom:'Arches emboîtées', d:(p) => [[22, p[0]], [15, p[1]], [8, p[2]]].map(([r, c]) => `<path d="M${r2(17-r)} ${H}V${r2(H-r*0.6)}A${r} ${r} 0 0 1 ${r2(17+r)} ${r2(H-r*0.6)}V${H}Z" fill="${c}"/>`).join(''), z:{x0:44, x1:79, y0:6, y1:49}, disp:['pile','deux_lignes']},
  triangles_opposes:{nom:'Triangles opposés', d:(p) => poly([[0,0],[24,0],[0,24]], p[0]) + poly([[W,H],[W-24,H],[W,H-24]], p[1]) + poly([[0,0],[12,0],[0,12]], p[2]) + poly([[W,H],[W-12,H],[W,H-12]], p[3]), z:{x0:14, x1:71, y0:9, y1:46}, disp:['centre']},
  disque_logo:   {nom:'Disque', d:(p) => circ(X, 13, 10, p[0]) + arcB(X, 13, 12.6, p[1], .9), z:{x0:8, x1:77, y0:26, y1:49}, disp:['centre_sans_logo'], logoDans:[X-6, 7, 12]},
  pixels:        {nom:'Pixels', d:(p) => { let s = ''; const g = [[0,0,0],[1,0,1],[0,1,2],[2,0,3],[1,1,0],[3,0,1],[2,1,2],[0,2,3]]; g.forEach(([i, j, k]) => s += rect(W-5.5*(i+1), 5.5*j, 5.5, 5.5, p[k])); return s; }, z:{x0:6, x1:60, y0:6, y1:49}, disp:['pile','deux_lignes']},
  cercles_croissants:{nom:'Cercles croissants', d:(p) => [2, 3, 4.2, 5.6, 7.2].map((r, i) => circ(W-48 + i*9.5 + r, 4 + r, r, p[i%4])).join(''), z:{x0:6, x1:79, y0:22, y1:49}, disp:['nom_bas','haut_bas','icones']},
  grand_anneau:  {nom:'Grand anneau', d:(p) => `<circle cx="${W+1}" cy="${H/2}" r="19" fill="none" stroke="${p[0]}" stroke-width="4"/>` + circ(W-18, H/2 - 15, 3, p[1]) + circ(W-12, H/2 + 17, 2, p[2]), z:{x0:6, x1:58, y0:6, y1:49}, disp:['pile','deux_lignes','haut_bas']},
  quart_bas:     {nom:'Quart de lune', d:(p) => circ(W, H, 26, p[0]) + circ(W, H, 15, p[1]) + circ(W-31, H-6, 2.6, p[2]), z:{x0:6, x1:79, y0:6, y1:27}, disp:['haut_court2']},
  carres_decales:{nom:'Carrés décalés', d:(p) => rect(W-25, 5, 15, 15, p[0]) + `<rect x="${W-20}" y="10" width="15" height="15" fill="${p[1]}" fill-opacity=".85"/>` + `<rect x="${W-15}" y="15" width="10" height="10" fill="${p[2]}" fill-opacity=".9"/>`, z:{x0:6, x1:56, y0:6, y1:49}, disp:['pile','deux_lignes']},
  demi_suspendu: {nom:'Demi-lune suspendue', d:(p) => `<path d="M${W-36} 0A15 15 0 0 0 ${W-6} 0Z" fill="${p[0]}"/>` + `<path d="M${W-28} 0A7 7 0 0 0 ${W-14} 0Z" fill="${p[1]}"/>` + circ(W-21, 21, 1.8, p[2]), z:{x0:6, x1:79, y0:23, y1:49}, disp:['nom_bas'], auto:false},
  pyramide:      {nom:'Pyramide', d:(p) => poly([[0,H],[26,H],[13,H-22]], p[0]) + poly([[13,H],[33,H],[23,H-16]], p[1]) + poly([[0,H],[11,H],[0,H-15]], p[2]), z:{x0:38, x1:79, y0:6, y1:49}, disp:['droite','pile']},
  festons:       {nom:'Festons', d:(p) => [0,1,2,3,4].map(i => `<path d="M0 ${r2(i*11)}A5.5 5.5 0 0 1 0 ${r2(i*11+11)}Z" fill="${p[i%4]}"/>`).join('') + rect(0, 0, 1.4, H, p[0]), z:{x0:12, x1:79, y0:6, y1:49}, disp:['haut_bas','deux_lignes','icones']},
  socle_festonne:{nom:'Socle festonné', d:(p) => { let s = rect(0, H-14, W, 14, p[0]); for (let i = 0; i < 9; i++) s += circ(4.7 + i*9.45, H-14, 4.7, p[0]); return s; }, z:{x0:6, x1:79, y0:6, y1:34}, zc:{x0:6, x1:79, y0:H-10, y1:H-2}, disp:['coords_socle']},
  equerres:      {nom:'Équerres pleines', d:(p) => rect(0, 0, 22, 4.5, p[0]) + rect(0, 0, 4.5, 22, p[0]) + rect(W-22, H-4.5, 22, 4.5, p[1]) + rect(W-4.5, H-22, 4.5, 22, p[1]) + rect(7, 7, 3, 3, p[2]) + rect(W-10, H-10, 3, 3, p[3]), z:{x0:13, x1:72, y0:9, y1:46}, disp:['centre']},
  eventail:      {nom:'Éventail', d:(p) => [0,1,2,3].map(i => { const a0 = -Math.PI/2 + i*Math.PI/4, a1 = a0 + Math.PI/4; return `<path d="M0 ${H/2}L${r2(26*Math.cos(a0))} ${r2(H/2+26*Math.sin(a0))}A26 26 0 0 1 ${r2(26*Math.cos(a1))} ${r2(H/2+26*Math.sin(a1))}Z" fill="${p[i]}"/>`; }).join(''), z:{x0:32, x1:79, y0:6, y1:49}, disp:['pile','droite','deux_lignes']},
  panneau_cercles:{nom:'Panneau à cercles', d:(p) => rect(W-30, 0, 30, H, p[0]) + `<circle cx="${W-15}" cy="${H/2}" r="11" fill="none" stroke="${p[1]}" stroke-width="1"/>` + `<circle cx="${W-15}" cy="${H/2}" r="7" fill="none" stroke="${p[2]}" stroke-width="1"/>`, z:{x0:6, x1:50, y0:6, y1:49}, disp:['pile','deux_lignes','haut_bas'], logoBlanc:[W-20, H/2-5, 10]},
  damier:        {nom:'Damier', d:(p) => { let s = ''; for (let j = 0; j < 11; j++) for (let i = 0; i < 2; i++) if ((i+j)%2 === 0) s += rect(i*5, j*5, 5, 5, p[(j>>1)%4]); return s; }, z:{x0:16, x1:79, y0:6, y1:49}, disp:['haut_bas','deux_lignes','icones','pile']},
  goutte:        {nom:'Goutte', d:(p) => `<path d="M${W-6} 6H${W-20}A14 14 0 1 0 ${W-6} 20Z" fill="${p[0]}"/>` + circ(W-13, 13, 3.4, p[1]), z:{x0:6, x1:48, y0:6, y1:49}, disp:['pile','deux_lignes'], auto:false},
  anneaux:       {nom:'Trois anneaux', d:(p) => [0,1,2].map(i => `<circle cx="${r2(W-26 + i*7.5)}" cy="${H-9.5}" r="5.8" fill="none" stroke="${p[i]}" stroke-width="1.3"/>`).join(''), z:{x0:6, x1:79, y0:6, y1:35}, disp:['haut_bas_court','centre_court'], auto:false},
  triangle_haut: {nom:'Triangle pendant', d:(p) => poly([[X-16,0],[X+16,0],[X,18]], p[0]) + poly([[X-7,0],[X+7,0],[X,8]], p[1]) + circ(X+19, 5, 2.2, p[2]), z:{x0:8, x1:77, y0:22, y1:49}, disp:['centre_sans_logo2'], auto:false},
  bande_mediane: {nom:'Bande médiane', d:(p) => rect(0, 24, W, 7.5, p[0]) + circ(W-9, 27.75, 2.3, p[1]) + circ(W-15, 27.75, 1.5, p[2]) + rect(6, 26.6, 2.3, 2.3, p[3]), z:{x0:6, x1:79, y0:4, y1:51}, disp:['autour_bande'], auto:false},
  colonne_formes:{nom:'Colonne de formes', d:(p) => TUILES.cercle(5, 6, 9, p[0]) + TUILES.triangle(5, 17, 9, p[1], '#fff', 1) + TUILES.plein(5.8, 28.8, 7.4, p[2]) + TUILES.demi(5, 39, 9, p[3], '#fff', 0), z:{x0:20, x1:79, y0:6, y1:49}, disp:['haut_bas','deux_lignes','pile','icones']},
  arcs_haut:     {nom:'Arc-en-ciel', d:(p) => [0,1,2].map(i => `<path d="M${r2(X-15+i*4)} 18A${r2(15-i*4)} ${r2(15-i*4)} 0 0 1 ${r2(X+15-i*4)} 18" fill="none" stroke="${p[i]}" stroke-width="2.6"/>`).join(''), z:{x0:8, x1:77, y0:22, y1:49}, disp:['centre_sans_logo2'], auto:false, logoDans:[X-3.5, 11, 7]},
  coins_ronds:   {nom:'Coins ronds', d:(p) => circ(0, 0, 11, p[0]) + circ(W, 0, 7, p[1]) + circ(0, H, 7, p[2]) + circ(W, H, 11, p[3]), z:{x0:16, x1:69, y0:8, y1:47}, disp:['centre'], auto:false},
  vague_bas:     {nom:'Vague pleine', d:(p) => `<path d="M0 ${H-10}C14 ${H-18} 28 ${H-2} 44 ${H-9}S72 ${H-17} ${W} ${H-11}V${H}H0Z" fill="${p[1]}"/>` + `<path d="M0 ${H-6}C16 ${H-13} 30 ${H} 46 ${H-5}S74 ${H-12} ${W} ${H-7}V${H}H0Z" fill="${p[0]}"/>`, z:{x0:6, x1:79, y0:6, y1:37}, disp:['haut_bas_court','centre_court','pile_court'], auto:false},
  losanges_grille:{nom:'Grille de losanges', d:(p) => { let s = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += TUILES.losange(W-27 + i*7, 4 + j*7, 7, p[(i*2+j)%4]); return s; }, z:{x0:6, x1:56, y0:6, y1:49}, disp:['pile','deux_lignes']},
  bandes_obliques:{nom:'Bandes obliques', d:(p) => [0,1,2,3].map(i => poly([[W-34+i*7,0],[W-29+i*7,0],[W-44+i*7,H],[W-49+i*7,H]], p[i])).join(''), z:{x0:6, x1:33, y0:6, y1:49}, disp:['pile_etroit']},
};
function prenomNom(n){ const m = String(n||'').split(' '); const t = /^(Dr|Maître|Me|Pr)$/i.test(m[0]) ? 2 : 1; return [m.slice(0, t).join(' '), m.slice(t).join(' ')]; }
const DISP2 = {
  deux_lignes: (f, z, o) => { const [a, b] = prenomNom(f.nom), w = z.x1 - z.x0, ff = o.n.ff, sz = 5.4;
    return lg(o, f, z.x0, z.y0, 8, o.pal[0]) + tc(z.x0, z.y0 + 17, a, sz, {ff, w:o.n.w, fill:o.pal[0] === '#F4F4F9' ? GRIS : o.titre, max:aj(a, sz, ff, 0, w)}) + tc(z.x0, z.y0 + 23, b, sz, {ff, w:o.n.w, fill:o.titre, max:aj(b, sz, ff, 0, w)})
      + fonc(f, z.x0, z.y0 + 27.6, 'g', {fill:o.acc, max:w}) + tc(z.x0, z.y1 - 4.1, coordsL1(f), 1.85, {ff:F.mont, fill:GRIS, max:aj(coordsL1(f), 1.85, F.mont, 0, w)}) + tc(z.x0, z.y1 - 0.6, coordsL2(f), 1.8, {ff:F.mont, fill:GRIS2, max:aj(coordsL2(f), 1.8, F.mont, 0, w)}); },
  coords_bas: (f, z, o, zc) => nom(f, zc.x0, zc.y0 + 7.4, 'g', {...o.n, fill:'#fff', max:zc.x1 - zc.x0}) + fonc(f, zc.x0, zc.y0 + 11.6, 'g', {fill:'#ffffffd0', max:zc.x1 - zc.x0})
      + lg(o, f, z.x1 - 9, 3.5, 7, o.pal[0]) + coords(f, z.x0, z.y0 + 4, 'g', {pal:o.pal, max:(z.x1 - z.x0)/2, pas:3.7}).split('</text>').slice(0, 2).join('</text>') + '</text>'
      + tc(z.x1, z.y0 + 4, f.site, 1.9, {ff:F.mont, anchor:'end', fill:GRIS, max:aj(f.site, 1.9, F.mont, 0, 34)}) + tc(z.x1, z.y0 + 7.7, f.adresse, 1.9, {ff:F.mont, anchor:'end', fill:GRIS2, max:aj(f.adresse, 1.9, F.mont, 0, 34)})
      + sousligne(z.x0, z.y1 - 2, 'g', z.x1 - z.x0, o.pal),
  haut_court2: (f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x1 - 9, z.y0 - 0.5, 9, o.pal[0]) + nom(f, z.x0, z.y0 + 4.3, 'g', {...o.n, max:w - 12}) + fonc(f, z.x0, z.y0 + 8.4, 'g', {fill:o.acc, max:w - 12})
      + ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => tc(z.x0, z.y0 + 16 + i*3.6, f[k], 1.9, {ff:F.mont, fill:GRIS, max:aj(f[k], 1.9, F.mont, 0, 44)})).join(''); },
  icones_bas: (f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x0, z.y0, 9, o.pal[0]) + nom(f, z.x0, z.y0 + 18, 'g', {...o.n, max:w - 30}) + fonc(f, z.x0, z.y0 + 22.2, 'g', {fill:o.acc, max:w - 30})
      + ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => { const x = z.x0 + (i%2)*(w/2), y = z.y1 - 4.2 + Math.floor(i/2)*4 - 3.4; return icone(k, x + 1.5, y - 0.75, 1.5, o.pal[i%4], '#fff') + tc(x + 4.2, y, f[k], 1.85, {ff:F.mont, fill:GRIS, max:aj(f[k], 1.85, F.mont, 0, w/2 - 5)}); }).join(''); },
  coords_socle: (f, z, o, zc) => DISP2.centre_court(f, {x0:z.x0, x1:z.x1, y0:z.y0 + 2, y1:z.y1 - 2}, o).replace(/<text[^>]*>[^<]*<\/text><text[^>]*>[^<]*<\/text>$/, '')
      + tc(W/2, zc.y0 + 3.2, coordsL1(f), 1.9, {ff:F.mont, anchor:'middle', fill:'#ffffffe8', max:aj(coordsL1(f), 1.9, F.mont, 0, 72)}) + tc(W/2, zc.y0 + 6.6, coordsL2(f), 1.8, {ff:F.mont, anchor:'middle', fill:'#ffffffb8', max:aj(coordsL2(f), 1.8, F.mont, 0, 72)}),
  centre_sans_logo2: (f, z, o) => { const x = (z.x0 + z.x1)/2, w = z.x1 - z.x0;
    return nom(f, x, z.y0 + 6, 'c', {...o.n, max:w}) + fonc(f, x, z.y0 + 10.3, 'c', {fill:o.acc, max:w}) + sousligne(x, z.y0 + 12.6, 'c', 12, o.pal) + deux(f, x, z.y1 - 4, 'c', {max:w}); },
  autour_bande: (f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x0, 6, 9, o.pal[0]) + nom(f, z.x0, 20.5, 'g', {...o.n, max:w}) + tc(13, 29, (f.fonction||'').toUpperCase(), 1.8, {ff:F.mont, w:600, fill:'#ffffffe0', ls:.45, max:aj((f.fonction||'').toUpperCase(), 1.8, F.mont, .45, 55, true)})
      + tc(z.x0, 40, coordsL1(f), 1.9, {ff:F.mont, fill:GRIS, max:aj(coordsL1(f), 1.9, F.mont, 0, w)}) + tc(z.x0, 43.6, coordsL2(f), 1.85, {ff:F.mont, fill:GRIS2, max:aj(coordsL2(f), 1.85, F.mont, 0, w)}); },
  haut_bas_court: (f, z, o) => DISP.haut_bas.ecrire(f, {...z, y1:z.y1 + 1}, o),
  centre_court: (f, z, o) => { const x = (z.x0 + z.x1)/2, w = z.x1 - z.x0;
    return lg(o, f, x - 4, z.y0 - 0.5, 8, o.pal[0]) + nom(f, x, z.y0 + 13, 'c', {...o.n, max:w}) + fonc(f, x, z.y0 + 17, 'c', {fill:o.acc, max:w}) + deux(f, x, z.y1 - 3.2, 'c', {max:w}); },
  pile_court: (f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x0, z.y0, 8, o.pal[0]) + nom(f, z.x0, z.y0 + 15.5, 'g', {...o.n, max:w}) + fonc(f, z.x0, z.y0 + 19.6, 'g', {fill:o.acc, max:w})
      + tc(z.x0, z.y1 - 4.2, coordsL1(f), 1.85, {ff:F.mont, fill:GRIS, max:aj(coordsL1(f), 1.85, F.mont, 0, w)}) + tc(z.x0, z.y1 - 0.7, coordsL2(f), 1.8, {ff:F.mont, fill:GRIS2, max:aj(coordsL2(f), 1.8, F.mont, 0, w)}); },
  pile_blanc: (f, z, o) => { const w = z.x1 - z.x0;
    return L_blanc(f, z.x0, z.y0, 9, o) + nom(f, z.x0, z.y0 + 18, 'g', {...o.n, fill:'#fff', max:w}) + fonc(f, z.x0, z.y0 + 22.2, 'g', {fill:'#ffffffcc', max:w})
      + ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => tc(z.x0, z.y1 - 11.8 + i*3.7, f[k], 1.95, {ff:F.mont, fill:'#ffffffe0', max:aj(f[k], 1.95, F.mont, 0, w)})).join(''); },
  pile_etroit: (f, z, o) => { const w = z.x1 - z.x0;
    return lg(o, f, z.x0, z.y0, 9, o.pal[0]) + nom(f, z.x0, z.y0 + 18, 'g', {...o.n, s:3.9, max:w}) + fonc(f, z.x0, z.y0 + 22, 'g', {fill:o.acc, max:w})
      + ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => tc(z.x0, z.y1 - 11.8 + i*3.7, f[k], 1.85, {ff:F.mont, fill:GRIS, max:aj(f[k], 1.85, F.mont, 0, w)})).join(''); },
  centre_sans_logo: (f, z, o) => { const x = (z.x0 + z.x1)/2, w = z.x1 - z.x0;
    return nom(f, x, z.y0 + 5, 'c', {...o.n, max:w}) + fonc(f, x, z.y0 + 9.2, 'c', {fill:o.acc, max:w}) + deux(f, x, z.y1 - 3.4, 'c', {max:w}); },
};
function L_blanc(f, x, y, s, o){ if (estLogoBase(f.logo)) return logoBaseDans({...f, teinte:'#ffffff|' + o.pal[2]}, x, y, s, s); if (!f.logo) return emplacementLogo(x, y, s, s, '#ffffffcc'); return lg(o, f, x, y, s, o.pal[0], o.pal[0]); }
function dessinerCompo(cmb, f, pal, style){
  const C = COMPOS[cmb.compo], cl = uid('cl'), o = {pal, acc:style.acc, n:style.n, titre:style.titre};
  let s = C.d(pal);
  if (C.logoDans) { const [x, y, t] = C.logoDans; s += estLogoBase(f.logo) ? logoBaseDans(f, x, y, t, t) : logo(f, x, y, t, pal[0]); }
  if (C.logoBlanc) { const [x, y, t] = C.logoBlanc; s += L_blanc(f, x, y, t, o); }
  const sansLogo = !!(C.logoDans || C.logoBlanc); o.sansLogo = sansLogo;
  let txt;
  if (DISP2[cmb.disp]) txt = DISP2[cmb.disp](f, C.z, o, C.zc);
  else txt = DISP[cmb.disp].ecrire(f, C.z, o);
  return `<defs><clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><rect width="${W}" height="${H}" fill="#fff"/><g clip-path="url(#${cl})">${s}</g>${txt}`;
}

/* palettes par métier : 4 couleurs franches mais accordées ; s = style du nom */
const PALETTES = {
  medical:      [['#0F7C80','#F28C7A','#8FD3C7','#12355B'], ['#2A6F97','#F4A259','#9CC5A1','#1B263B']],
  avocat:       [['#1C2541','#E0A526','#B5452B','#5BC0BE'], ['#3D2645','#D4A373','#2A9D8F','#E76F51']],
  conseil:      [['#2B3A67','#F08A24','#7FB7D8','#E5446D'], ['#264653','#E9C46A','#F4A261','#2A9D8F']],
  restaurant:   [['#C8553D','#F2A541','#6A7B3A','#2D3047'], ['#9B2226','#EE9B00','#0A9396','#94D2BD']],
  beaute:       [['#6D2E46','#E7A3B0','#F6C9A4','#7C9A7E'], ['#9D4EDD','#FFB4A2','#E5989B','#6D597A']],
  btp:          [['#2E2E2E','#F2C230','#E2711D','#7D8B99'], ['#1D3557','#F4A261','#E63946','#A8DADC']],
  auto:         [['#1B1B1E','#D7263D','#F4F4F9','#2E86AB'], ['#212529','#FCA311','#E63946','#4A6FA5']],
  transport:    [['#1B4F8C','#F5B700','#5DA9E9','#E4572E'], ['#003049','#F77F00','#FCBF49','#D62828']],
  informatique: [['#5B3FD9','#2EC4B6','#FF5D8F','#1A1A2E'], ['#3A0CA3','#4CC9F0','#F72585','#7209B7']],
  agriculture:  [['#3A7D44','#E9C46A','#8B5E34','#7FB069'], ['#386641','#F2A541','#BC4749','#A7C957']],
  commerce:     [['#E63946','#1D3557','#A8DADC','#F4A261'], ['#118AB2','#EF476F','#FFD166','#06D6A0']],
};
const STYLES = [
  {n:{ff:F.pop, w:600, s:4.3}}, {n:{ff:F.jos, w:700, s:4.6}}, {n:{ff:F.mont, w:700, s:4.1}}, {n:{ff:F.osw, w:500, s:5, caps:true, ls:.3}}, {n:{ff:F.ral, w:600, s:4.4}},
];
window.MOTEUR_GEO = {combinaisons, dessiner, PALETTES, STYLES, PL, MOTIFS, COMPOS, grille:grilleTuiles};
})();
