/* Moteur de templates de cartes de visite (8,5 × 5,5 cm) — Technic Compo
   Un template = un DÉCOUPAGE de la surface (formes) + une DISPOSITION des textes (nom, fonction, coordonnées, logo).
   Polices et couleurs ne comptent pas : le client les change. Le moteur assemble, le test de silhouette trie.
   S'exécute dans la page du studio (conception/index.html) : utilise tc, logo, icone, PF, MS, POLICES, CW, CH, M, uid. */
(function(){
const W = CW, H = CH;
const r2 = (v) => +(+v).toFixed(2);
const P = (pts) => pts.map(p => p.map(r2).join(',')).join(' ');
const blanc = '#ffffff', gris = '#3A3A3A', gris2 = '#6A6A6A';

/* ---------- Découpages ----------
   z  = zone blanche où vont les textes {x0, x1, y0, y1}
   zc = zone colorée qui reçoit un élément en blanc : 'logo', 'coords' ou 'nom' (le reste va dans z) */
const D = [];
const dec = (id, fam, nom, dessin, z, zc) => D.push({id, fam, nom, dessin, z, zc});

dec('nu', 'Épurés', 'Page blanche', () => '', {x0:6, x1:79, y0:6, y1:49});
dec('filet_g', 'Épurés', 'Filet vertical', (c,a) => `<rect x="0" y="0" width="2.2" height="${H}" fill="${c}"/><rect x="2.2" y="0" width="0.8" height="${H}" fill="${a}"/>`, {x0:9, x1:79, y0:6, y1:49});
dec('bande_h_logo', 'Bandes', 'Bandeau haut', (c,a) => `<rect width="${W}" height="13" fill="${c}"/><rect y="13" width="${W}" height="0.9" fill="${a}"/>`, {x0:6, x1:79, y0:18.5, y1:49}, {role:'logo', x0:6, x1:79, y0:2, y1:11});
dec('bande_b_coords', 'Bandes', 'Bandeau bas', (c,a) => `<rect y="${H-12}" width="${W}" height="12" fill="${c}"/><rect y="${H-12.9}" width="${W}" height="0.9" fill="${a}"/>`, {x0:6, x1:79, y0:6, y1:39}, {role:'coords', x0:6, x1:79, y0:H-12, y1:H});
dec('bande_g_logo', 'Bandes', 'Colonne gauche', (c,a) => `<rect width="25" height="${H}" fill="${c}"/><rect x="25" width="0.9" height="${H}" fill="${a}"/>`, {x0:31, x1:79, y0:6, y1:49}, {role:'logo', x0:0, x1:25, y0:0, y1:H});
dec('bande_d_logo', 'Bandes', 'Colonne droite', (c,a) => `<rect x="${W-25}" width="25" height="${H}" fill="${c}"/><rect x="${W-25.9}" width="0.9" height="${H}" fill="${a}"/>`, {x0:6, x1:54, y0:6, y1:49}, {role:'logo', x0:W-25, x1:W, y0:0, y1:H});
dec('moitie_nom', 'Moitiés', 'Moitié nom', (c,a) => `<rect width="40" height="${H}" fill="${c}"/><rect x="6" y="${H-9}" width="10" height="0.9" fill="${a}"/>`, {x0:45, x1:80, y0:7, y1:48}, {role:'nom', x0:6, x1:36, y0:6, y1:49});
dec('tiers_nom', 'Moitiés', 'Tiers haut nom', (c,a) => `<rect width="${W}" height="21" fill="${c}"/><rect x="6" y="21" width="16" height="1.2" fill="${a}"/>`, {x0:6, x1:79, y0:27, y1:50}, {role:'nom', x0:6, x1:79, y0:4, y1:19});
dec('echarpe', 'Diagonales', 'Écharpe', (c,a) => `<polygon points="${P([[50,H],[W,22],[W,32],[61,H]])}" fill="${c}"/><polygon points="${P([[63.5,H],[W,34.5],[W,37.5],[66.5,H]])}" fill="${a}"/>`, {x0:6, x1:54, y0:6, y1:49});
dec('coin_plie', 'Coins', 'Coin plié', (c,a) => `<polygon points="${P([[W-18,0],[W,0],[W,18]])}" fill="${c}"/><polygon points="${P([[W-18,0],[W,18],[W-18,18]])}" fill="${a}" fill-opacity=".85"/>`, {x0:6, x1:64, y0:6, y1:49});
dec('escalier', 'Formes', 'Marches', (c,a) => `<rect x="${W-30}" y="${H-8}" width="30" height="8" fill="${a}"/><rect x="${W-20}" y="${H-16}" width="20" height="16" fill="${c}"/><rect x="${W-10}" y="${H-26}" width="10" height="26" fill="${c}" fill-opacity=".75"/>`, {x0:6, x1:52, y0:6, y1:49});
dec('demi_soleil', 'Cercles', 'Demi-soleil', (c,a) => `<circle cx="${W/2}" cy="${H+2}" r="15" fill="${c}"/><circle cx="${W/2}" cy="${H+2}" r="18" fill="none" stroke="${a}" stroke-width="0.8"/>`, {x0:8, x1:77, y0:5, y1:37});
dec('pilule_logo', 'Cercles', 'Pilule droite', (c,a) => `<rect x="${W-27}" y="7" width="45" height="41" rx="20.5" fill="${c}"/><rect x="${W-30}" y="7" width="0.9" height="41" fill="${a}"/>`, {x0:6, x1:53, y0:6, y1:49}, {role:'logo', x0:W-27, x1:W, y0:7, y1:48});
dec('cadre_l', 'Cadres', 'Équerre', (c,a) => `<rect x="4" y="4" width="22" height="1.3" fill="${c}"/><rect x="4" y="4" width="1.3" height="22" fill="${c}"/><rect x="${W-26}" y="${H-5.3}" width="22" height="1.3" fill="${a}"/><rect x="${W-5.3}" y="${H-26}" width="1.3" height="22" fill="${a}"/>`, {x0:9, x1:76, y0:9, y1:46});
dec('mosaique', 'Formes', 'Mosaïque', (c,a) => `<rect x="${W-23}" y="6" width="8" height="8" fill="${c}"/><rect x="${W-14}" y="6" width="8" height="8" fill="${a}"/><rect x="${W-23}" y="15" width="8" height="8" fill="${a}" fill-opacity=".5"/><rect x="${W-14}" y="15" width="8" height="8" fill="${c}" fill-opacity=".85"/>`, {x0:6, x1:58, y0:6, y1:49});
dec('hexa_logo', 'Formes', 'Hexagone', (c,a) => { const pts = [0,1,2,3,4,5].map(i => { const t = Math.PI/180*(60*i-30); return [17+15*Math.cos(t), H/2+15*Math.sin(t)]; });
  const pts2 = [0,1,2,3,4,5].map(i => { const t = Math.PI/180*(60*i-30); return [17+17.2*Math.cos(t), H/2+17.2*Math.sin(t)]; });
  return `<polygon points="${P(pts)}" fill="${c}"/><polygon points="${P(pts2)}" fill="none" stroke="${a}" stroke-width="0.7"/>`; }, {x0:37, x1:80, y0:6, y1:49}, {role:'logo', x0:4, x1:30, y0:H/2-13, y1:H/2+13});
dec('vague_g', 'Vagues', 'Vague gauche', (c,a) => `<path d="M0 0H16C24 9 10 18 18 27.5S26 46 16 ${H}H0Z" fill="${c}"/><path d="M16 0C24 9 10 18 18 27.5S26 46 16 ${H}" fill="none" stroke="${a}" stroke-width="0.9" transform="translate(2.2 0)"/>`, {x0:28, x1:79, y0:6, y1:49});
dec('onglet_nom', 'Bandes', 'Onglet du nom', (c,a) => `<rect x="0" y="9" width="58" height="16" fill="${c}"/><rect x="58" y="9" width="2.4" height="16" fill="${a}"/>`, {x0:6, x1:79, y0:30, y1:50}, {role:'nom', x0:6, x1:54, y0:10, y1:24});
dec('points_d', 'Motifs', 'Trame de points', (c,a) => { let s = ''; for (let i = 0; i < 7; i++) for (let j = 0; j < 9; j++) s += `<circle cx="${r2(W-4-i*3.6)}" cy="${r2(4+j*3.6)}" r="${r2(0.55+0.05*(6-i))}" fill="${(i+j)%5 ? c : a}" fill-opacity="${r2(1-i*0.12)}"/>`; return s; }, {x0:6, x1:58, y0:6, y1:49});
dec('double_bande', 'Bandes', 'Double bande', (c,a) => `<rect width="${W}" height="2.4" fill="${c}"/><rect y="${H-7}" width="${W}" height="7" fill="${a}"/><rect y="${H-8.2}" width="${W}" height="0.5" fill="${c}"/>`, {x0:6, x1:79, y0:7, y1:44});
dec('ruban', 'Motifs', 'Ruban', (c,a) => `<polygon points="${P([[W-17,0],[W-7,0],[W-7,24],[W-12,20],[W-17,24]])}" fill="${a}"/><rect x="${W-17}" y="0" width="10" height="2" fill="${c}"/>`, {x0:6, x1:64, y0:6, y1:49});
dec('arc_coin', 'Cercles', 'Quart de cercle', (c,a) => `<path d="M0 ${H-24}A24 24 0 0 1 24 ${H}H0Z" fill="${c}"/><path d="M0 ${H-29}A29 29 0 0 1 29 ${H}" fill="none" stroke="${a}" stroke-width="0.9"/>`, {x0:33, x1:79, y0:6, y1:49});
dec('barres_v', 'Motifs', 'Trois barres', (c,a) => `<rect x="5" y="6" width="1.6" height="43" fill="${c}"/><rect x="8.2" y="14" width="1.6" height="35" fill="${a}"/><rect x="11.4" y="24" width="1.6" height="25" fill="${c}" fill-opacity=".45"/>`, {x0:17, x1:79, y0:6, y1:49});
dec('cercles_d', 'Cercles', 'Cercles croisés', (c,a) => `<circle cx="${W+1}" cy="12" r="17" fill="${c}"/><circle cx="${W-6}" cy="${H+2}" r="13" fill="${a}" fill-opacity=".9"/>`, {x0:6, x1:60, y0:6, y1:49});
dec('trapeze_coords', 'Diagonales', 'Socle incliné', (c,a) => `<polygon points="${P([[0,H-11],[W,H-17],[W,H],[0,H]])}" fill="${c}"/><polygon points="${P([[0,H-12.6],[W,H-18.6],[W,H-17.6],[0,H-11.6]])}" fill="${a}"/>`, {x0:6, x1:79, y0:6, y1:34}, {role:'coords', x0:6, x1:79, y0:H-10, y1:H-1});
dec('cartouche', 'Cadres', 'Cartouche', (c,a) => `<rect x="12" y="8" width="${W-24}" height="22" fill="none" stroke="${c}" stroke-width="0.7"/><rect x="${W/2-5}" y="29.3" width="10" height="1.4" fill="${a}"/>`, {x0:8, x1:77, y0:33, y1:50}, {role:'nomcadre', x0:14, x1:W-14, y0:10, y1:28});
dec('bande_texte_v', 'Bandes', 'Bande à texte vertical', (c,a) => `<rect width="12" height="${H}" fill="${c}"/><rect x="12" width="0.8" height="${H}" fill="${a}"/>`, {x0:18, x1:79, y0:6, y1:49}, {role:'societe_v', x0:0, x1:12, y0:0, y1:H});
dec('chevron_g', 'Diagonales', 'Flèche gauche', (c,a) => `<polygon points="${P([[0,0],[14,0],[24,H/2],[14,H],[0,H]])}" fill="${c}"/><polygon points="${P([[16,0],[19,0],[29,H/2],[19,H],[16,H],[26,H/2]])}" fill="${a}"/>`, {x0:33, x1:79, y0:6, y1:49});
dec('fenetre', 'Cadres', 'Fenêtre', (c,a) => `<rect x="${W-30}" y="6" width="24" height="24" fill="${c}"/><rect x="${W-33}" y="9" width="24" height="24" fill="none" stroke="${a}" stroke-width="0.8"/>`, {x0:6, x1:50, y0:6, y1:49}, {role:'logo', x0:W-30, x1:W-6, y0:6, y1:30});
dec('ligne_mediane', 'Épurés', 'Ligne médiane', (c,a) => `<rect x="6" y="${H/2-0.25}" width="${W-12}" height="0.5" fill="${c}"/><rect x="6" y="${H/2-1}" width="9" height="2" fill="${a}"/>`, {x0:6, x1:79, y0:6, y1:49}, {role:'mediane'});
dec('bloc_bas_g', 'Formes', 'Bloc d’angle', (c,a) => `<rect x="0" y="${H-20}" width="36" height="20" fill="${c}"/><rect x="36" y="${H-20}" width="3" height="20" fill="${a}"/>`, {x0:6, x1:79, y0:6, y1:31}, {role:'nom', x0:5, x1:33, y0:H-19, y1:H-2});

/* ---------- Dispositions des textes ----------
   Chaque disposition écrit dans z ; o = {sans:{logo,coords,nom}, ff (police du nom), c, a} */
const nomF = (o) => o.ff || PF;
function blocNom(f, x, y, o, al, larg, inv){
  const an = al === 'g' ? null : (al === 'c' ? 'middle' : 'end');
  return tc(x, y, f.nom, 4.6, {f: o.ff === MS ? null : 'pf', ff:nomF(o), w:700, anchor:an, fill: inv ? blanc : o.c, max:larg})
    + tc(x, y + 4.6, f.fonction, 2.5, {w:600, ls:0.35, anchor:an, fill: inv ? '#ffffffd0' : o.aT, max:larg});
}
function lignesCoords(f, x, y, o, al, larg, inv, quoi=['tel','email','site','adresse'], pas=4.1){
  const an = al === 'g' ? null : (al === 'c' ? 'middle' : 'end');
  return quoi.filter(k => f[k]).map((k, i) => tc(x, y + i*pas, f[k], 2.15, {anchor:an, fill: inv ? '#ffffffe0' : gris, max:larg})).join('');
}
function lignesIcones(f, x, y, o, larg, inv){
  return ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => icone(k, x+1.5, y + i*4.6 - 0.8, 1.5, inv ? blanc : o.c, inv ? o.c : blanc) + tc(x + 4.4, y + i*4.6, f[k], 2.15, {fill: inv ? '#ffffffe0' : gris, max:larg - 4.4})).join('');
}
const unLigne = (f) => [f.tel, f.email].filter(Boolean).join('   ·   ');
const deuxLigne = (f) => [f.site, f.adresse].filter(Boolean).join('   ·   ');
const S = [];
const disp = (id, nom, min, ecrire) => S.push({id, nom, min, ecrire});
/* min = {w, h} de la zone blanche nécessaire */
disp('pile', 'Empilé à gauche', {w:42, h:40}, (f, z, o) => { let s = '', y = z.y0;
  if (!o.sans.logo) { s += logo(f, z.x0, y, 10, o.c); y += 15.5; } else y += 4;
  if (!o.sans.nom) { s += blocNom(f, z.x0, y, o, 'g', z.x1 - z.x0); y += 10.5; }
  if (!o.sans.coords) s += lignesCoords(f, z.x0, Math.max(y + 1, z.y1 - 4.1*3 - 0.5), o, 'g', z.x1 - z.x0);
  return s; });
disp('haut_bas', 'Nom en haut, coordonnées en bas', {w:52, h:34}, (f, z, o) => { let s = '';
  if (!o.sans.nom) s += blocNom(f, z.x0, z.y0 + 4.2, o, 'g', z.x1 - z.x0 - (o.sans.logo ? 0 : 14));
  if (!o.sans.logo) s += logo(f, z.x1 - 10, z.y0, 10, o.c);
  if (!o.sans.coords) { const m = (z.x1 - z.x0)/2; s += lignesCoords(f, z.x0, z.y1 - 4.6, o, 'g', m - 2, false, ['tel','email'], 4.2) + lignesCoords(f, z.x0 + m, z.y1 - 4.6, o, 'g', m, false, ['site','adresse'], 4.2); }
  return s; });
disp('centre', 'Centré', {w:46, h:36}, (f, z, o) => { let s = '', x = (z.x0 + z.x1)/2, y = z.y0;
  if (!o.sans.logo) { s += logo(f, x - 5, y, 10, o.c); y += 15.5; } else y += 5;
  if (!o.sans.nom) { s += blocNom(f, x, y, o, 'c', z.x1 - z.x0); s += `<rect x="${r2(x-6)}" y="${r2(y+7.3)}" width="12" height="0.45" fill="${o.a}"/>`; }
  if (!o.sans.coords) s += tc(x, z.y1 - 4.4, unLigne(f), 2.1, {anchor:'middle', fill:gris, max:z.x1 - z.x0}) + tc(x, z.y1 - 0.2, deuxLigne(f), 2.1, {anchor:'middle', fill:gris2, max:z.x1 - z.x0});
  return s; });
disp('droite', 'Aligné à droite', {w:42, h:40}, (f, z, o) => { let s = '', y = z.y0;
  if (!o.sans.logo) { s += logo(f, z.x1 - 10, y, 10, o.c); y += 15.5; } else y += 4;
  if (!o.sans.nom) { s += blocNom(f, z.x1, y, o, 'd', z.x1 - z.x0); y += 10.5; }
  if (!o.sans.coords) s += lignesCoords(f, z.x1, Math.max(y + 1, z.y1 - 4.1*3 - 0.5), o, 'd', z.x1 - z.x0);
  return s; });
disp('split', 'Nom à gauche, coordonnées à droite', {w:64, h:30}, (f, z, o) => { let s = '', m = z.x0 + (z.x1 - z.x0)*0.46, yc = (z.y0 + z.y1)/2;
  if (!o.sans.logo) s += logo(f, z.x0, yc - 15, 10, o.c);
  if (!o.sans.nom) s += blocNom(f, z.x0, o.sans.logo ? yc - 1 : yc + 3, o, 'g', m - z.x0 - 3);
  s += `<rect x="${r2(m)}" y="${r2(yc-11)}" width="0.35" height="22" fill="${o.a}"/>`;
  if (!o.sans.coords) s += lignesIcones(f, m + 3, yc - 6.5, o, z.x1 - m - 3);
  return s; });
disp('nom_bas', 'Nom en bas', {w:52, h:40}, (f, z, o) => { let s = '';
  if (!o.sans.logo) s += logo(f, z.x0, z.y0, 10, o.c);
  if (!o.sans.coords) s += lignesCoords(f, z.x1, z.y0 + 2.4, o, 'd', (z.x1 - z.x0) - (o.sans.logo ? 0 : 14), false, ['tel','email','site'], 3.8);
  if (!o.sans.nom) s += tc(z.x0, z.y1 - 8.6, f.fonction, 2.4, {w:600, ls:0.35, fill:o.aT, max:z.x1 - z.x0}) + tc(z.x0, z.y1 - 1.2, f.nom, 5.6, {f:'pf', ff:nomF(o), w:700, fill:o.c, max:z.x1 - z.x0});
  if (!o.sans.coords && f.adresse) s += tc(z.x1, z.y1 - 1.2, '', 2);
  return s; });
disp('ligne', 'Coordonnées sur une ligne', {w:56, h:30}, (f, z, o) => { let s = '', y = z.y0 + (z.y1 - z.y0)*0.42;
  if (!o.sans.logo) s += logo(f, z.x0, y - 8.5, 12, o.c);
  if (!o.sans.nom) s += blocNom(f, z.x0 + (o.sans.logo ? 0 : 16), y - 1.5, o, 'g', z.x1 - z.x0 - 16);
  if (!o.sans.coords) s += `<rect x="${z.x0}" y="${r2(z.y1 - 8.2)}" width="${r2(z.x1 - z.x0)}" height="0.3" fill="${o.c}" fill-opacity=".35"/>` + tc(z.x0, z.y1 - 4.2, unLigne(f), 2.05, {fill:gris, max:z.x1 - z.x0}) + tc(z.x0, z.y1 - 0.4, deuxLigne(f), 2.05, {fill:gris2, max:z.x1 - z.x0});
  return s; });
disp('icones', 'Coordonnées à pictogrammes', {w:44, h:40}, (f, z, o) => { let s = '';
  if (!o.sans.nom) s += blocNom(f, z.x0, z.y0 + 4.4, o, 'g', z.x1 - z.x0 - (o.sans.logo ? 0 : 13));
  if (!o.sans.logo) s += logo(f, z.x1 - 10, z.y0, 10, o.c);
  if (!o.sans.coords) s += lignesIcones(f, z.x0, z.y1 - 4.6*3 - 0.4, o, z.x1 - z.x0);
  return s; });

/* ---------- Contenu de la zone colorée (en blanc) ---------- */
function zoneColoree(f, zc, o){
  if (!zc) return '';
  const cx = (zc.x0 + zc.x1)/2, cy = (zc.y0 + zc.y1)/2;
  if (zc.role === 'logo') { const s = Math.min(14, (zc.x1 - zc.x0) - 8, (zc.y1 - zc.y0) - 3); return logo(f, cx - s/2, cy - s/2, s, o.c, o.c); }
  if (zc.role === 'coords') return tc(zc.x0, cy - 0.9, unLigne(f), 2.05, {fill:'#ffffffe8', max:zc.x1 - zc.x0}) + tc(zc.x0, cy + 2.7, deuxLigne(f), 1.95, {fill:'#ffffffb8', max:zc.x1 - zc.x0});
  if (zc.role === 'nom') { const larg = zc.x1 - zc.x0, h = zc.y1 - zc.y0; const y = h > 20 ? zc.y1 - 9 : cy + 0.6;
    return (h > 20 ? logo(f, zc.x0, zc.y0, 10, o.c, o.c) : '') + blocNom(f, zc.x0, y, o, 'g', larg, true); }
  if (zc.role === 'nomcadre') return blocNom(f, cx, cy + 0.6, o, 'c', zc.x1 - zc.x0);
  if (zc.role === 'societe_v') return `<g transform="translate(${r2(cx + 1.2)} ${r2(H/2)}) rotate(-90)">${tc(0, 0, (f.societe || '').toUpperCase(), 2.6, {w:700, ls:0.9, anchor:'middle', fill:blanc, max:H - 12})}</g>`;
  return '';
}
const SANS_DE = {logo:{logo:true}, coords:{coords:true}, nom:{nom:true}, nomcadre:{nom:true}, societe_v:{}, mediane:{}};

/* Toutes les combinaisons qui tiennent */
function combinaisons(){
  const out = [];
  for (const d of D) for (const s of S) {
    const zw = d.z.x1 - d.z.x0, zh = d.z.y1 - d.z.y0;
    if (zw < s.min.w || zh < s.min.h) continue;
    if (d.zc && d.zc.role === 'mediane' && !['split','haut_bas'].includes(s.id)) continue;
    if (d.zc && d.zc.role === 'nomcadre' && s.id !== 'centre') continue;
    if (d.zc && d.zc.role === 'nom' && ['split','nom_bas'].includes(s.id)) continue;
    if (d.zc && d.zc.role === 'coords' && s.id === 'split') continue;
    if (d.zc && d.zc.role === 'mediane' && s.id !== 'haut_bas') continue;
    if (s.id === 'droite' && ['points_d','echarpe','escalier','cercles_d'].includes(d.id)) continue;
    if (s.id === 'nom_bas' && ['points_d','mosaique'].includes(d.id)) continue;
    out.push({id: d.id + '+' + s.id, d, s});
  }
  return out;
}
function dessiner(cmb, f, c, a, ff){
  const aT = typeof lisible === 'function' ? lisible(a) : a;
  const o = {sans: (cmb.d.zc && SANS_DE[cmb.d.zc.role]) || {}, c, a, aT, ff};
  return `<rect width="${W}" height="${H}" fill="#fff"/>` + cmb.d.dessin(c, a) + zoneColoree(f, cmb.d.zc, o) + cmb.s.ecrire(f, cmb.d.z, o);
}
window.MOTEUR = {DECOUPAGES:D, DISPOSITIONS:S, combinaisons, dessiner};
})();
