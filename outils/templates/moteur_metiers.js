/* Lot 4 — cartes de visite PREMIUM « identité métier » : 10 par sous-métier (45 sous-métiers, 6 familles).
   Chaque sous-métier a son motif au trait (dessin original, grille de 100) ; 24 mises en page premium,
   la plupart en deux sens (miroir), habillées du motif, de la palette de la famille et de vrais textes.
   S'exécute dans la page du studio : utilise tc, melange, logo, PICTOS_LOGO, POLICES, CW, CH. */
(function(){
const W = CW, H = CH, X = W/2, r2 = (v) => +(+v).toFixed(2);
const F = {cor:POLICES.cormorant, cin:POLICES.cinzel, pf:POLICES.playfair, dm:POLICES.dmserif, bask:POLICES.baskerville, mont:POLICES.montserrat};
const GRIS = '#3B3B3B', GRIS2 = '#737373';
let n = 0; const uid = (p) => p + 'm' + (++n);
const fonce = (h, t) => melange(h, '#000000', t), clair = (h, t) => melange(h, '#ffffff', t);
function or(a){ const g = uid('or'); return {url:`url(#${g})`, defs:`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="${H}"><stop offset="0" stop-color="${fonce(a,.22)}"/><stop offset=".38" stop-color="${clair(a,.42)}"/><stop offset=".62" stop-color="${a}"/><stop offset="1" stop-color="${fonce(a,.28)}"/></linearGradient>`}; }

/* ---------- motifs nouveaux (trait, grille 100, comme la logothèque) ---------- */
const T = (k, d) => `<path d="${d}" fill="none" stroke="${k.s}" stroke-width="${k.w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C = (k, cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${k.s}" stroke-width="${k.w}"/>`;
const P = (k, cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${k.s}"/>`;
const NOUVEAUX = {
  ourson: (k) => T(k, 'M37 31A7 7 0 1 1 41 23M63 31A7 7 0 1 0 59 23') + C(k, 50, 38, 14) + P(k, 44, 35, 1.8) + P(k, 56, 35, 1.8) + C(k, 50, 43, 4) + P(k, 50, 41.5, 1.3) + T(k, 'M38 51C31 56 30 68 34 74H66C70 68 69 56 62 51') + T(k, 'M37 59L28 56M63 59L72 56') + T(k, 'M36 74C34 80 44 82 46 76M64 74C66 80 56 82 54 76'),
  hygie: (k) => T(k, 'M30 34H70C70 46 61 54 50 54C39 54 30 46 30 34Z') + T(k, 'M50 54V74M38 80H62M42 74H58') + T(k, 'M42 72C58 70 58 65 46 63C38 61 40 58 52 57C64 56 73 48 71 34C70 27 64 24 60 27') + P(k, 59, 28, 2.4),
  berceau: (k) => C(k, 50, 31, 8) + T(k, 'M40 42Q50 38 60 42Q64 60 50 70Q36 60 40 42Z') + T(k, 'M42 50Q50 55 58 49') + T(k, 'M22 56C28 72 40 80 50 80C60 80 72 72 78 56M22 56L30 52M78 56L70 52'),
  seringue: (k) => T(k, 'M30 70L62 38M56 32L68 44M52 36L64 48M40 60L46 66M34 54L40 60M62 38L74 26M70 22L78 30M30 70L22 78'),
  clinique: (k) => T(k, 'M38 82V22H62V82M18 82V42H38M62 42H82V82M12 82H88') + T(k, 'M50 28V40M44 34H56') + T(k, 'M44 82V70A6 6 0 0 1 56 70V82') + T(k, 'M24 50H32M24 60H32M24 70H32M68 50H76M68 60H76M68 70H76M44 50H56M44 58H56'),
  gyneco: (k) => C(k, 50, 38, 16) + T(k, 'M50 54V82M40 70H60') + T(k, 'M44 36Q50 30 56 36'),
  dermato: (k) => T(k, 'M50 18C50 18 30 42 30 56A20 20 0 0 0 70 56C70 42 50 18 50 18Z') + T(k, 'M38 58Q44 52 50 58T62 58') + T(k, 'M40 66Q46 61 52 66T62 66'),
  oreille: (k) => T(k, 'M36 40A16 18 0 1 1 66 48C66 58 56 60 56 70A10 10 0 0 1 38 74') + T(k, 'M44 44A8 8 0 0 1 58 46C58 52 52 54 50 58'),
  psy: (k) => T(k, 'M62 82V70C72 66 78 58 78 46A28 28 0 0 0 26 34L20 48L28 50V62A8 8 0 0 0 36 70H44V82') + T(k, 'M42 40A6 6 0 1 1 52 46A8 8 0 0 0 58 54'),
  radio: (k) => T(k, 'M24 18H76V82H24Z') + T(k, 'M50 26V74') + T(k, 'M50 36Q38 34 34 42M50 46Q36 44 32 52M50 56Q38 54 34 62M50 36Q62 34 66 42M50 46Q64 44 68 52M50 56Q62 54 66 62'),
  sagefemme: (k) => C(k, 47, 22, 7) + T(k, 'M43 30C38 38 40 44 42 48C30 54 32 70 44 72V84M51 30C57 42 57 60 53 84') + T(k, 'M44 52Q50 60 46 66'),
  lunettes: (k) => C(k, 32, 54, 13) + C(k, 68, 54, 13) + T(k, 'M45 52Q50 46 55 52M19 52L12 40M81 52L88 40'),
  patte: (k) => T(k, 'M50 58C38 58 30 70 34 78C38 84 46 80 50 80C54 80 62 84 66 78C70 70 62 58 50 58Z') + C(k, 30, 46, 6) + C(k, 42, 34, 6) + C(k, 58, 34, 6) + C(k, 70, 46, 6),
  bouclier: (k) => T(k, 'M50 16L78 26V48C78 66 66 78 50 84C34 78 22 66 22 48V26Z') + T(k, 'M38 50L47 59L63 41'),
  maison: (k) => T(k, 'M16 48L50 20L84 48') + T(k, 'M26 40V80H74V40') + T(k, 'M42 80V60H58V80') + T(k, 'M64 28V16H72V34'),
  avion: (k) => T(k, 'M18 56L82 30L70 72L52 58L46 74L42 54Z') + T(k, 'M42 54L82 30'),
  toque: (k) => T(k, 'M12 40L50 24L88 40L50 56Z') + T(k, 'M28 47V64C28 70 72 70 72 64V47') + T(k, 'M88 40V60'),
  mains: (k) => T(k, 'M50 38C44 28 30 30 32 42C34 52 50 60 50 60C50 60 66 52 68 42C70 30 56 28 50 38Z') + T(k, 'M14 70L30 62H50L58 68H40M58 68L78 58C84 56 86 62 82 66L62 80H30L14 80'),
  compas: (k) => P(k, 50, 20, 4) + T(k, 'M50 24L32 82M50 24L68 82') + T(k, 'M36 62Q50 70 64 62') + T(k, 'M50 14V18'),
  gateau: (k) => T(k, 'M22 80H78V58H22Z') + T(k, 'M28 58V44H72V58') + T(k, 'M22 66Q31 72 40 66T58 66T78 66') + T(k, 'M50 44V32') + T(k, 'M50 32C46 28 48 22 50 20C52 22 54 28 50 32'),
  burger: (k) => T(k, 'M22 46C22 28 78 28 78 46Z') + T(k, 'M20 54H80') + T(k, 'M22 62Q31 58 40 62T58 62T78 62') + T(k, 'M24 70H76V74C76 78 24 78 24 74Z'),
  cle: (k) => C(k, 32, 40, 14) + T(k, 'M42 50L76 84M62 70L70 62M70 78L78 70') + P(k, 32, 40, 4),
  cartons: (k) => T(k, 'M14 82H86') + T(k, 'M18 82V56H46V82M54 82V56H82V82M34 56V30H62V56') + T(k, 'M28 56V64M64 56V64M44 30V38'),
  livres: (k) => T(k, 'M20 80H80M24 80V30H36V80M40 80V22H52V80M56 80L66 30L78 33L68 80') + T(k, 'M24 40H36M40 32H52'),
  fleur: (k) => T(k, 'M50 52C37 48 35 31 40 22L46 31L50 20L54 31L60 22C65 31 63 48 50 52Z') + T(k, 'M50 52V84') + T(k, 'M50 72Q62 60 72 63Q63 75 50 74') + T(k, 'M50 66Q40 58 32 61Q39 70 50 68'),
  photo: (k) => T(k, 'M16 34H34L40 26H60L66 34H84V76H16Z') + C(k, 50, 54, 13) + C(k, 50, 54, 6) + P(k, 76, 42, 2.5),
};
/* motif de chaque sous-métier : [famille de la logothèque, index] ou un nouveau dessin */
const MOTIF = {
  'medecin-generaliste':['medical',9], 'dentiste':['medical',2], 'cardiologue':['medical',3], 'pediatre':'ourson', 'gynecologue':'gyneco', 'ophtalmologue':['medical',4],
  'dermatologue':'dermato', 'orl':'oreille', 'kinesitherapeute':['medical',6], 'psychiatre':'psy', 'laboratoire':['medical',7], 'radiologie':'radio', 'pharmacie':'hygie',
  'infirmier':'seringue', 'sage-femme':'berceau', 'clinique':'clinique', 'opticien':'lunettes', 'veterinaire':'patte',
  'avocat':['avocat',0], 'notaire':['avocat',2], 'huissier':['avocat',4], 'conseil-juridique':['avocat',5],
  'expert-comptable':['conseil',1], 'assurance':'bouclier', 'immobilier':'maison', 'agence-voyage':'avion', 'formation':'toque', 'association':'mains', 'bureau-etudes':'compas',
  'restaurant':['restaurant',0], 'cafe':['restaurant',3], 'patisserie':'gateau', 'traiteur':['restaurant',2], 'fast-food':'burger', 'hotel':'cle',
  'alimentation':['commerce',3], 'boutique':['commerce',0], 'bijouterie':['commerce',5], 'grossiste':'cartons', 'librairie':'livres', 'fleuriste':'fleur',
  'services-informatiques':['informatique',0], 'agence-web':['informatique',1], 'telephonie':['informatique',7], 'photographe':'photo',
};
function motif(sm, x, y, s, col, w=4){ const m = MOTIF[sm], k = {s:col, w};
  const g = Array.isArray(m) ? PICTOS_LOGO[m[0]][m[1] % PICTOS_LOGO[m[0]].length][1](k) : NOUVEAUX[m](k);
  return `<svg x="${r2(x)}" y="${r2(y)}" width="${r2(s)}" height="${r2(s)}" viewBox="12 12 76 76" overflow="visible">${g}</svg>`; }

/* ---------- textes ---------- */
const LG = {[F.cor]:.43, [F.cin]:.66, [F.dm]:.5, [F.bask]:.58, [F.pf]:.52, [F.mont]:.6};
const aj = (t, s, ff, ls, max, caps) => (max && t && String(t).length * (s*(LG[ff]||.56)*(caps?1.18:1) + (ls||0)) > max) ? max : undefined;
const anc = (al) => al === 'c' ? 'middle' : al === 'd' ? 'end' : null;
const nom = (f, x, y, al, o) => { const t = o.caps ? (f.nom||'').toUpperCase() : f.nom, s = o.s || 4.4, ff = o.ff || F.cor;
  return tc(x, y, t, s, {ff, w:o.w || 600, it:o.it, anchor:anc(al), fill:o.fill, ls:o.ls||0, max:aj(t, s, ff, o.ls, o.max, o.caps || ff === F.cin)}); };
const fonc = (f, x, y, al, o) => { const t = (f.fonction||'').toUpperCase(), s = o.s || 1.8, ls = o.ls ?? .55;
  const mx = aj(t, s, F.mont, ls, o.max, true); return tc(x, y, t, s, {ff:F.mont, w:500, anchor:anc(al), fill:o.fill, ls: mx ? 0 : ls, max:mx}); };
const lignes = (f, x, y, al, o) => (o.cles || ['tel','email','site','adresse']).filter(k => f[k]).map((k, i) => tc(x, y + i*(o.pas || 3.6), f[k], o.s || 1.9, {ff:F.mont, anchor:anc(al), fill:o.fill || GRIS, max:aj(f[k], o.s || 1.9, F.mont, 0, o.max)})).join('');
const L1 = (f) => [f.tel, f.email].filter(Boolean).join('   ·   '), L2 = (f) => [f.site, f.adresse].filter(Boolean).join('   ·   ');
const deux = (f, x, y, al, o) => tc(x, y, L1(f), 1.9, {ff:F.mont, anchor:anc(al), fill:o.fill || GRIS, max:aj(L1(f), 1.9, F.mont, 0, o.max)}) + tc(x, y + (o.pas || 3.4), L2(f), 1.85, {ff:F.mont, anchor:anc(al), fill:o.fill2 || o.fill || GRIS2, max:aj(L2(f), 1.85, F.mont, 0, o.max)});
const filet = (x1, y1, x2, y2, col, e=.2) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${col}" stroke-width="${e}"/>`;
const losange = (cx, cy, r, col) => `<polygon points="${r2(cx)},${r2(cy-r)} ${r2(cx+r)},${r2(cy)} ${r2(cx)},${r2(cy+r)} ${r2(cx-r)},${r2(cy)}" fill="${col}"/>`;
const sep = (cx, cy, l, col) => filet(cx - l/2, cy, cx - 1.6, cy, col) + losange(cx, cy, .7, col) + filet(cx + 1.6, cy, cx + l/2, cy, col);
/* le logo du client s'il en a un ; sinon rien (le motif du métier tient lieu d'emblème) */
const LOGO = (f, x, y, s, c, sombre) => f.logo ? logo(f, x, y, s, c, sombre ? c : undefined) : '';

/* ---------- 24 mises en page ; m = miroir (true = composition inversée gauche/droite) ----------
   o = {sm, c, a, g (dorure), ff (police du nom)} */
const MX = (m, x, w=0) => m ? W - x - w : x;           // position miroir d'un élément de largeur w
const AL = (m, al) => m ? (al === 'g' ? 'd' : al === 'd' ? 'g' : al) : al;
const MISES = [
  {id:'medaillon', sym:true, d:(f, o) => `<circle cx="${X}" cy="13.5" r="8.4" fill="none" stroke="${o.g}" stroke-width=".4"/><circle cx="${X}" cy="13.5" r="7.4" fill="none" stroke="${o.g}" stroke-width=".12"/>` + motif(o.sm, X-4.6, 8.9, 9.2, o.c, 4.4)
    + nom(f, X, 29.4, 'c', {s:4.4, ff:o.ff, fill:o.c, max:68}) + fonc(f, X, 33.4, 'c', {fill:fonce(o.a,.15), max:64}) + sep(X, 36.4, 16, o.g) + deux(f, X, 44.4, 'c', {max:70})},
  {id:'filigrane', d:(f, o, m) => { const cl = uid('cl'); return `<defs><clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${cl})" opacity=".16">${motif(o.sm, MX(m, W-30, 38), 18, 38, o.c, 2.2)}</g>`
    + LOGO(f, MX(m, 6, 8), 6, 8, o.c) + nom(f, MX(m, 6), 24, AL(m,'g'), {s:4.8, ff:o.ff, fill:o.c, max:52}) + fonc(f, MX(m, 6), 28.2, AL(m,'g'), {fill:fonce(o.a,.15), max:52})
    + filet(MX(m, 6), 31.6, MX(m, 20), 31.6, o.g, .35) + lignes(f, MX(m, 6), 37.4, AL(m,'g'), {max:48, pas:3.4, s:1.85}); }},
  {id:'panneau', d:(f, o, m) => `<rect x="${MX(m, W-28, 28)}" width="28" height="${H}" fill="${o.c}"/>` + filet(MX(m, W-28.7), 0, MX(m, W-28.7), H, o.g, .5)
    + motif(o.sm, MX(m, W-21, 14), H/2-11, 14, o.a, 3.6) + LOGO(f, MX(m, W-18, 8), H-14, 8, o.c, true)
    + nom(f, MX(m, 6), 18, AL(m,'g'), {s:4.4, ff:o.ff, fill:o.c, max:47}) + fonc(f, MX(m, 6), 22.2, AL(m,'g'), {fill:fonce(o.a,.15), max:47}) + lignes(f, MX(m, 6), 32.5, AL(m,'g'), {max:47, pas:3.6})},
  {id:'nuit', d:(f, o, m) => `<rect width="${W}" height="${H}" fill="${o.c}"/><rect x="3.6" y="3.6" width="${W-7.2}" height="${H-7.2}" fill="none" stroke="${o.g}" stroke-width=".22"/>`
    + motif(o.sm, MX(m, 9, 18), H/2-9, 18, o.a, 3.4) + filet(MX(m, 32), 13, MX(m, 32), H-13, o.g, .25)
    + nom(f, MX(m, 36), 22, AL(m,'g'), {s:4.4, ff:o.ff, fill:'#fff', max:42}) + fonc(f, MX(m, 36), 26.2, AL(m,'g'), {fill:clair(o.a,.25), max:42}) + lignes(f, MX(m, 36), 33, AL(m,'g'), {fill:'#ffffffd6', max:42, pas:3.4, s:1.8})},
  {id:'arche', d:(f, o, m) => `<path d="M${MX(m, 7)} ${H-8}V21A9.5 9.5 0 0 1 ${MX(m, 26)} 21V${H-8}Z" fill="none" stroke="${o.g}" stroke-width=".35"/>` + motif(o.sm, MX(m, 10.5, 12), 25, 12, o.c, 3.8)
    + nom(f, MX(m, 32), 20.5, AL(m,'g'), {s:4.4, ff:o.ff, fill:o.c, max:47}) + fonc(f, MX(m, 32), 24.6, AL(m,'g'), {fill:fonce(o.a,.15), max:47}) + lignes(f, MX(m, 32), 32.8, AL(m,'g'), {max:47, pas:3.5, s:1.85})},
  {id:'capitales', sym:true, d:(f, o) => motif(o.sm, X-4.5, 6.5, 9, o.a, 3.6) + nom(f, X, 25.6, 'c', {caps:true, s:3.7, ls:.7, ff:F.cin, fill:o.c, max:72}) + filet(X-12, 29.4, X+12, 29.4, o.g, .35)
    + fonc(f, X, 33.6, 'c', {fill:fonce(o.a,.15), ls:.9, max:66}) + tc(X, H-8.6, L1(f), 1.8, {ff:F.mont, anchor:'middle', fill:GRIS, ls:.25, max:aj(L1(f), 1.8, F.mont, .25, 72)}) + tc(X, H-5.4, L2(f), 1.75, {ff:F.mont, anchor:'middle', fill:GRIS2, ls:.25, max:aj(L2(f), 1.75, F.mont, .25, 72)})},
  {id:'bandeau', d:(f, o, m) => `<rect width="${W}" height="11" fill="${o.c}"/>` + filet(0, 11.6, W, 11.6, o.g, .4) + motif(o.sm, MX(m, 6, 7), 2, 7, o.a, 4)
    + tc(MX(m, 15), 7.2, (f.societe||'').toUpperCase(), 2, {ff:F.mont, w:600, anchor:anc(AL(m,'g')), fill:clair(o.a,.3), ls:.8, max:aj((f.societe||'').toUpperCase(), 2, F.mont, .8, 62, true)})
    + nom(f, MX(m, 6), 23, AL(m,'g'), {s:4.6, ff:o.ff, fill:o.c, max:60}) + fonc(f, MX(m, 6), 27.2, AL(m,'g'), {fill:fonce(o.a,.15), max:60}) + LOGO(f, MX(m, W-15, 9), 16, 9, o.c)
    + deux(f, MX(m, 6), 41, AL(m,'g'), {max:73, pas:3.6})},
  {id:'losange', d:(f, o, m) => { const cx = MX(m, 16); return `<polygon points="${cx},${H/2-13} ${cx+13},${H/2} ${cx},${H/2+13} ${cx-13},${H/2}" fill="none" stroke="${o.g}" stroke-width=".4"/>` + motif(o.sm, cx-6, H/2-6, 12, o.c, 3.8)
    + filet(MX(m, 33), 12, MX(m, 33), H-12, o.g, .22) + nom(f, MX(m, 37), 21, AL(m,'g'), {s:4.3, ff:o.ff, fill:o.c, max:42}) + fonc(f, MX(m, 37), 25.2, AL(m,'g'), {fill:fonce(o.a,.15), max:42})
    + lignes(f, MX(m, 37), 32.5, AL(m,'g'), {max:42, pas:3.5, s:1.8}); }},
  {id:'cadre_motif', sym:true, d:(f, o) => `<path d="M${X-7} 4.5H4.5V${H-4.5}H${W-4.5}V4.5H${X+7}" fill="none" stroke="${o.g}" stroke-width=".3"/><path d="M${X-7} 5.7H5.7V${H-5.7}H${W-5.7}V5.7H${X+7}" fill="none" stroke="${o.g}" stroke-width=".1"/>`
    + motif(o.sm, X-4.5, 0.6, 9, o.c, 4) + nom(f, X, 22.5, 'c', {s:4.5, ff:o.ff, fill:o.c, max:64}) + fonc(f, X, 26.8, 'c', {fill:fonce(o.a,.15), max:62}) + deux(f, X, 39.5, 'c', {max:66, pas:3.6})},
  {id:'geant', d:(f, o, m) => { const cl = uid('cl'); return `<defs><clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${cl})">${motif(o.sm, MX(m, -14, 46), 5, 46, o.g, 1.6)}</g>`
    + nom(f, MX(m, 38), 19, AL(m,'g'), {s:4.4, ff:o.ff, fill:o.c, max:41}) + fonc(f, MX(m, 38), 23.2, AL(m,'g'), {fill:fonce(o.a,.15), max:41}) + lignes(f, MX(m, 38), 31.5, AL(m,'g'), {max:41, pas:3.5, s:1.8}); }},
  {id:'frise', sym:true, d:(f, o) => { let s = ''; for (let i = 0; i < 9; i++) s += motif(o.sm, 6 + i*8.6, H-10.5, 5.4, i % 2 ? o.c : o.g, 4.6);
    return s + filet(6, H-12.8, W-6, H-12.8, o.g, .2) + nom(f, X, 16, 'c', {s:4.6, ff:o.ff, fill:o.c, max:70}) + fonc(f, X, 20.4, 'c', {fill:fonce(o.a,.15), max:66}) + deux(f, X, 30.5, 'c', {max:70}); }},
  {id:'coin_sombre', d:(f, o, m) => `<circle cx="${MX(m, 0)}" cy="0" r="22" fill="${o.c}"/><circle cx="${MX(m, 0)}" cy="0" r="24.2" fill="none" stroke="${o.g}" stroke-width=".35"/>`
    + motif(o.sm, MX(m, 3.5, 11), 3.5, 11, o.a, 3.6) + nom(f, MX(m, W-6), 26, AL(m,'d'), {s:4.6, ff:o.ff, fill:o.c, max:54}) + fonc(f, MX(m, W-6), 30.2, AL(m,'d'), {fill:fonce(o.a,.15), max:54})
    + lignes(f, MX(m, W-6), 37.8, AL(m,'d'), {max:52, pas:3.4, s:1.8})},
  {id:'embleme', d:(f, o, m) => motif(o.sm, MX(m, 6, 11), 9, 11, o.c, 3.6) + nom(f, MX(m, 20), 14.6, AL(m,'g'), {s:4.4, ff:o.ff, fill:o.c, max:58}) + fonc(f, MX(m, 20), 18.8, AL(m,'g'), {fill:fonce(o.a,.15), max:58})
    + filet(6, 34, W-6, 34, o.c, .3) + filet(6, 35.1, W-6, 35.1, o.g, .15) + lignes(f, MX(m, 6), 41.5, AL(m,'g'), {cles:['tel','email'], max:36, pas:3.5, s:1.85}) + lignes(f, MX(m, W-6), 41.5, AL(m,'d'), {cles:['site','adresse'], max:36, pas:3.5, s:1.85})},
  {id:'ivoire', sym:true, d:(f, o) => `<rect width="${W}" height="${H}" fill="${clair(o.a,.9)}"/><rect x="10" y="12.5" width="${W-20}" height="19" fill="#fff" stroke="${o.g}" stroke-width=".3"/>` + motif(o.sm, X-3.5, 3.6, 7, o.c, 4.2)
    + nom(f, X, 21.8, 'c', {s:4.3, ff:o.ff, fill:o.c, max:60}) + fonc(f, X, 26.2, 'c', {fill:fonce(o.a,.15), max:58}) + deux(f, X, 41, 'c', {max:72, pas:3.5})},
  {id:'colonne', d:(f, o, m) => `<rect x="${MX(m, 0, 13)}" width="13" height="${H}" fill="${o.c}"/>` + filet(MX(m, 13.6), 0, MX(m, 13.6), H, o.g, .5) + motif(o.sm, MX(m, 2.5, 8), 7, 8, o.a, 4)
    + nom(f, MX(m, 20), 21, AL(m,'g'), {s:4.6, ff:o.ff, fill:o.c, max:58}) + fonc(f, MX(m, 20), 25.2, AL(m,'g'), {fill:fonce(o.a,.15), max:58}) + LOGO(f, MX(m, W-15, 9), 7, 9, o.c)
    + lignes(f, MX(m, 20), 33.5, AL(m,'g'), {max:58, pas:3.5, s:1.85})},
  {id:'lune', d:(f, o, m) => { const cl = uid('cl'); return `<defs><clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${cl})"><circle cx="${MX(m, W-6)}" cy="${H+2}" r="23" fill="${o.c}"/><circle cx="${MX(m, W-6)}" cy="${H+2}" r="25.3" fill="none" stroke="${o.g}" stroke-width=".35"/></g>`
    + motif(o.sm, MX(m, W-22, 12), H-17, 12, o.a, 3.6) + nom(f, MX(m, 6), 15, AL(m,'g'), {s:4.6, ff:o.ff, fill:o.c, max:60}) + fonc(f, MX(m, 6), 19.2, AL(m,'g'), {fill:fonce(o.a,.15), max:60})
    + lignes(f, MX(m, 6), 30, AL(m,'g'), {max:44, pas:3.6, s:1.85}); }},
  {id:'lettrine', d:(f, o, m) => motif(o.sm, MX(m, 4, 24), H/2-12, 24, o.g, 2.4) + filet(MX(m, 31), 13, MX(m, 31), H-13, o.g, .2)
    + nom(f, MX(m, 35), 21, AL(m,'g'), {s:4.4, ff:o.ff, fill:o.c, max:44}) + fonc(f, MX(m, 35), 25.2, AL(m,'g'), {fill:fonce(o.a,.15), max:44}) + lignes(f, MX(m, 35), 32.5, AL(m,'g'), {max:44, pas:3.4, s:1.8})},
  {id:'tete_sombre', sym:true, d:(f, o) => `<rect width="${W}" height="29" fill="${o.c}"/>` + filet(0, 29.6, W, 29.6, o.g, .55) + motif(o.sm, X-4.5, 4.5, 9, o.a, 3.8)
    + nom(f, X, 20.5, 'c', {s:4.4, ff:o.ff, fill:'#fff', max:70}) + fonc(f, X, 24.8, 'c', {fill:clair(o.a,.25), max:66}) + deux(f, X, 40.5, 'c', {max:72, pas:3.7})},
  {id:'sceau_registre', d:(f, o, m) => { const cx = MX(m, 16); const lab = {tel:'T', email:'E', site:'W', adresse:'A'};
    return `<circle cx="${cx}" cy="${H/2}" r="10.5" fill="${o.c}"/><circle cx="${cx}" cy="${H/2}" r="11.9" fill="none" stroke="${o.g}" stroke-width=".25"/>` + motif(o.sm, cx-6, H/2-6, 12, o.a, 3.6)
      + nom(f, MX(m, 32), 18, AL(m,'g'), {s:4.3, ff:o.ff, fill:o.c, max:47}) + fonc(f, MX(m, 32), 22.2, AL(m,'g'), {fill:fonce(o.a,.15), max:47})
      + ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => tc(MX(m, 32), 30 + i*3.7, lab[k], 1.6, {ff:F.cin, w:600, anchor:anc(AL(m,'g')), fill:o.g}) + tc(MX(m, 35.4), 30 + i*3.7, f[k], 1.85, {ff:F.mont, anchor:anc(AL(m,'g')), fill:GRIS, max:aj(f[k], 1.85, F.mont, 0, 43)})).join(''); }},
  {id:'ecusson', d:(f, o, m) => { const x = MX(m, 7, 18), y = 10, w = 18, h = 22, p = `M${x} ${y}H${x+w}V${y+h*0.55}Q${x+w} ${y+h*0.85} ${x+w/2} ${y+h}Q${x} ${y+h*0.85} ${x} ${y+h*0.55}Z`;
    return `<path d="${p}" fill="${o.c}"/><path d="${p}" fill="none" stroke="${o.g}" stroke-width=".3" transform="translate(${x+w/2} ${y+h/2}) scale(.86) translate(${-(x+w/2)} ${-(y+h/2)})"/>` + motif(o.sm, x+3.5, y+3.5, 11, o.a, 3.8)
      + nom(f, MX(m, 31), 18.5, AL(m,'g'), {s:4.3, ff:o.ff, fill:o.c, max:48}) + fonc(f, MX(m, 31), 22.7, AL(m,'g'), {fill:fonce(o.a,.15), max:48}) + lignes(f, MX(m, 31), 32, AL(m,'g'), {max:48, pas:3.6, s:1.85}) + filet(7, H-7, W-7, H-7, o.g, .15); }},
  {id:'fenetre', d:(f, o, m) => `<rect x="${MX(m, W-27, 20)}" y="7" width="20" height="20" fill="${o.c}"/><rect x="${MX(m, W-29.5, 20)}" y="9.5" width="20" height="20" fill="none" stroke="${o.g}" stroke-width=".3"/>` + motif(o.sm, MX(m, W-22.5, 11), 11.5, 11, o.a, 3.8)
    + nom(f, MX(m, 6), 17.5, AL(m,'g'), {s:4.4, ff:o.ff, fill:o.c, max:46}) + fonc(f, MX(m, 6), 21.7, AL(m,'g'), {fill:fonce(o.a,.15), max:46}) + lignes(f, MX(m, 6), 35, AL(m,'g'), {max:72, pas:3.5, s:1.85})},
  {id:'filigrane_centre', sym:true, d:(f, o) => `<g opacity=".06">${motif(o.sm, X-21, H/2-21, 42, o.c, 1.8)}</g>` + LOGO(f, X-4, 5, 8, o.c) + nom(f, X, 22.5, 'c', {s:5, ff:o.ff, fill:o.c, max:70}) + fonc(f, X, 27, 'c', {fill:fonce(o.a,.15), max:66})
    + sep(X, 31, 20, o.g) + deux(f, X, 40, 'c', {max:72, pas:3.6})},
  {id:'diagonale', d:(f, o, m) => `<polygon points="${m ? `${W},0 ${W-26},0 ${W},26` : `0,0 26,0 0,26`}" fill="${o.c}"/>` + `<line x1="${MX(m, 29)}" y1="0" x2="${MX(m, 0)}" y2="29" stroke="${o.g}" stroke-width=".35"/>` + motif(o.sm, MX(m, 3.5, 9), 3.5, 9, o.a, 4)
    + nom(f, MX(m, W-6), 27, AL(m,'d'), {s:4.6, ff:o.ff, fill:o.c, max:58}) + fonc(f, MX(m, W-6), 31.2, AL(m,'d'), {fill:fonce(o.a,.15), max:58}) + lignes(f, MX(m, W-6), 38.6, AL(m,'d'), {max:58, pas:3.3, s:1.8})},
  {id:'plinthe', sym:true, d:(f, o) => `<rect y="${H-11}" width="${W}" height="11" fill="${o.c}"/>` + filet(0, H-11.6, W, H-11.6, o.g, .35) + motif(o.sm, X-5, 6, 10, o.c, 3.8)
    + nom(f, X, 25.5, 'c', {s:4.8, ff:o.ff, fill:o.c, max:70}) + fonc(f, X, 30.2, 'c', {fill:fonce(o.a,.15), max:66}) + deux(f, X, H-6.4, 'c', {fill:'#ffffffe0', fill2:'#ffffffa8', max:73, pas:3.2})},
];
/* familles de mise en page (pour le classement du studio) */
const FAM_MISE = {medaillon:'Médaillons', filigrane:'Filigranes', panneau:'Panneaux', nuit:'Fonds profonds', arche:'Arches', capitales:'Typographiques', bandeau:'Bandeaux', losange:'Médaillons', cadre_motif:'Cadres',
  geant:'Filigranes', frise:'Frises', coin_sombre:'Coins', embleme:'Typographiques', ivoire:'Cadres', colonne:'Panneaux', lune:'Coins', lettrine:'Typographiques', tete_sombre:'Fonds profonds',
  sceau_registre:'Médaillons', ecusson:'Médaillons', fenetre:'Panneaux', filigrane_centre:'Filigranes', diagonale:'Coins', plinthe:'Bandeaux'};
/* palettes premium par famille [foncé, accent doré] */
const PAL = {
  medical:[['#0E3B43','#B8955A'],['#1D3557','#C9A45C'],['#123B33','#B39A5B'],['#14213D','#D4AF7A']],
  avocat:[['#5A1A26','#C2A060'],['#0F1E33','#B8955A'],['#161616','#B08D57'],['#123B33','#B39A5B']],
  conseil:[['#0F1E33','#B8955A'],['#2B3440','#B87333'],['#123B33','#B39A5B'],['#3D1F3A','#C2A060']],
  restaurant:[['#5A1A26','#C2A060'],['#2F3A1F','#B39A5B'],['#161616','#B87333'],['#3B2416','#C9A45C']],
  commerce:[['#161616','#C2A060'],['#3D1F3A','#B76E79'],['#0F1E33','#B8955A'],['#123B33','#B39A5B']],
  informatique:[['#111827','#B87333'],['#0F1E33','#9AA5B1'],['#1F2937','#C2A060'],['#1E1B4B','#A3A9C9']],
};
const POL = [F.cor, F.pf, F.dm, F.bask, F.cor, F.pf];
/* les 10 mises en page d'un sous-métier : sélection tournante pour varier d'un sous-métier à l'autre */
function plan(indexSM){
  const out = []; let k = (indexSM * 7) % MISES.length;
  while (out.length < 10) { const M = MISES[k % MISES.length]; const m = M.sym ? false : ((indexSM*31 + (k % MISES.length)*17 + Math.floor(indexSM/3)) % 7) % 2 === 1; out.push({mise:M.id, miroir:m}); k += 5; }
  return out;
}
function dessiner(spec, f, c, a, sm, ff){
  const M = MISES.find(x => x.id === spec.mise), g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="#fff"/>` + M.d(f, {sm, c, a, g:g.url, ff:ff || F.cor}, !!spec.miroir);
}
window.MOTEUR_METIERS = {MISES, MOTIF, PAL, POL, FAM_MISE, plan, dessiner, motif};
})();
