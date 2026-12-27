const PRODUITS = {
  cartes:  {nom:'Cartes de visite', unite:'cartes', parUnite:' / carte', designs:CARTES, duo:true, styles:STYLES, principal:'nom', champs:['nom','fonction','societe','activite','tel','email','site','adresse'],
    quantites:() => Object.keys(PRIX_CARTES).map(Number), prix:(e,q) => estEco(e) ? prixCarteEco(e, q) : PRIX_CARTES[q],
    note:() => '350 g, quadri, pelliculage mat ou brillant compris.',
    quoi:(e) => `Cartes de visite ${e.sens === 'v' ? 'verticales 5,5 × 8,5 cm' : '8,5 × 5,5 cm'}, 350 g, quadri, pelliculées · modèle ${e.design.id.slice(1)} « ${e.design.nom} » · verso « ${VERSOS[e.verso].nom} »`,
    icone:'<svg viewBox="0 0 44 44"><rect x="4" y="11" width="36" height="23" rx="2.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="8" y="16" width="8" height="8" rx="1.5" fill="#0D6E6E"/><rect x="19" y="17" width="15" height="2.2" rx="1" fill="#12151A"/><rect x="19" y="21.5" width="10" height="1.6" rx=".8" fill="#9AA0A8"/><rect x="8" y="28" width="22" height="1.6" rx=".8" fill="#9AA0A8"/></svg>'},
  entetes: {nom:'En-têtes de lettre', unite:'feuilles', parUnite:' / feuille', designs:ENTETES, duo:true, styles:STYLES, principal:'societe', champs:['societe','activite','adresse','tel','email','site','mf'],
    quantites:() => [1000,2000,3000,5000], prix:(e,q) => estEco(e) ? PRIX_ECO.entetes[q] : ({1000:210,2000:378,3000:546,5000:875})[q],
    note:() => 'A4, papier offset 80 g, même prix en 1 couleur ou en quadri.',
    quoi:(e) => `En-têtes de lettre A4, offset 80 g · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><rect x="9" y="4" width="26" height="36" rx="1.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="9" y="4" width="26" height="3" fill="#0D6E6E"/><rect x="12" y="10" width="5" height="5" rx="1" fill="#12151A"/><rect x="19" y="11" width="12" height="1.8" fill="#12151A"/><rect x="12" y="19" width="20" height="1.2" fill="#C8CCD2"/><rect x="12" y="22.5" width="20" height="1.2" fill="#C8CCD2"/><rect x="12" y="26" width="14" height="1.2" fill="#C8CCD2"/><rect x="12" y="35" width="20" height="1" fill="#9AA0A8"/></svg>'},
  enveloppes: {nom:'Enveloppes', unite:'enveloppes', parUnite:' / enveloppe', designs:ENVELOPPES, duo:true, styles:{...STYLES, bilingue:'Français + arabe'}, principal:'societe', champs:['societe','activite','adresse','tel','email'], ar:['societe_ar','activite_ar','adresse_ar'],
    quantites:() => [1000,2000,3000,5000], prix:(e,q) => (e.fenetre === 'oui' ? ({1000:215,2000:396,3000:548,5000:825}) : estEco(e) ? PRIX_ECO.enveloppes : ({1000:200,2000:368,3000:510,5000:750}))[q],
    note:(e) => '11 × 22 cm, blanches' + (e?.fenetre === 'oui' ? ', à fenêtre transparente (emplacement confirmé sur le BAT)' : '') + '. Impression en 2 couleurs au plus, en aplat (enveloppes déjà fabriquées) ; votre logo est adapté à ces 2 couleurs par notre infographiste.',
    quoi:(e) => `Enveloppes 11 × 22 cm${e.fenetre === 'oui' ? ' À FENÊTRE' : ''} · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><rect x="3" y="11" width="38" height="22" rx="1.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="6" y="14" width="4" height="4" rx=".8" fill="#0D6E6E"/><rect x="12" y="14.5" width="10" height="1.4" fill="#12151A"/><rect x="12" y="17.5" width="7" height="1" fill="#9AA0A8"/><rect x="24" y="24" width="13" height="1.2" fill="#C8CCD2"/><rect x="24" y="27" width="10" height="1.2" fill="#C8CCD2"/></svg>'},
  chemises: {nom:'Chemises à rabat', unite:'chemises', parUnite:' / chemise', designs:CHEMISES, duo:true, styles:STYLES, principal:'societe', champs:['societe','activite','adresse','tel','email','site','mf'], faces:['couverture','dos'],
    quantites:() => [1000,2000,3000], prix:(e,q) => PRIX_CHEMISES_A4[q],
    note:(e) => 'Carton 300 g, quadri, pelliculage ' + (e.pellic === 'brillant' ? 'brillant' : 'mat') + ', découpe, pliage et collage compris. Intérieur et rabat non imprimés.',
    quoi:(e) => `Chemises à rabat ${FMT_CHEMISE[e.format] ? FMT_CHEMISE[e.format].nom : 'A4'} (${(FMT_CHEMISE[e.format]||FMT_CHEMISE.A4).d.toLowerCase()}), carton 300 g quadri, couverture ${e.fond === 'blanc' ? 'sur fond blanc' : 'en couleur'}, ${(e.pellic === 'brillant' ? 'pelliculage brillant' : 'pelliculage mat')} · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><path d="M7 6h24l6 6v26H7z" fill="#fff" stroke="#12151A" stroke-width="1.6"/><path d="M7 26h30v12H7z" fill="#0D6E6E"/><path d="M7 26l4-4h22l4 4" fill="none" stroke="#12151A" stroke-width="1.2"/><rect x="12" y="11" width="9" height="2" fill="#12151A"/><rect x="12" y="15" width="6" height="1.4" fill="#9AA0A8"/></svg>'},
  ordonnances: {nom:'Ordonnances', unite:'ordonnances', parUnite:' / ordonnance', designs:ORDONNANCES, duo:true, styles:STYLES, principal:'nom', bilingue:true,
    champs:['nom','fonction','societe','adresse','tel','site'], ar:['nom_ar','fonction_ar','societe_ar','adresse_ar'],
    quantites:() => [1000,2000,3000], prix:(e,q) => estEco(e) ? PRIX_ECO.ordonnances[q] : PRIX_ORDO_1C[q],
    note:(e) => 'A5, offset 80 g, en blocs de 100 collés en tête. ' + (e.encre === 'mono' ? 'Impression 1 couleur.' : 'Impression quadri.'),
    quoi:(e) => `Ordonnances A5 bilingues, offset 80 g, blocs de 100 collés, ${e.encre === 'mono' ? '1 couleur' : 'quadri'} · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><rect x="10" y="4" width="24" height="36" rx="1.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="13" y="8" width="7" height="1.8" fill="#12151A"/><rect x="24" y="8" width="7" height="1.8" fill="#12151A"/><rect x="13" y="11.5" width="5" height="1.2" fill="#9AA0A8"/><rect x="26" y="11.5" width="5" height="1.2" fill="#9AA0A8"/><rect x="13" y="15" width="18" height="0.8" fill="#0D6E6E"/><path d="M15 21h3.2a2 2 0 0 1 0 4H15v-4zm0 4l4 4" fill="none" stroke="#0D6E6E" stroke-width="1.4"/><rect x="13" y="34" width="18" height="1" fill="#9AA0A8"/></svg>'},
  certificats: {nom:'Certificats médicaux', unite:'certificats', parUnite:' / certificat', designs:CERTIFICATS, duo:true, styles:STYLES, principal:'nom', bilingue:true,
    champs:['nom','fonction','societe','adresse','tel','site'], ar:['nom_ar','fonction_ar','societe_ar','adresse_ar'],
    quantites:() => [1000,2000,3000], prix:(e,q) => estEco(e) ? PRIX_ECO.ordonnances[q] : PRIX_ORDO_1C[q],
    note:(e) => 'A5, offset 80 g, en blocs de 100 collés en tête. ' + (e.encre === 'mono' ? 'Impression 1 couleur.' : 'Impression quadri.'),
    quoi:(e) => `Certificats médicaux A5, texte en ${e.champs.cert_langue === 'ar' ? 'arabe' : 'français'}, offset 80 g, blocs de 100 collés, ${e.encre === 'mono' ? '1 couleur' : 'quadri'} · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><rect x="10" y="4" width="24" height="36" rx="1.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="13" y="8" width="7" height="1.8" fill="#12151A"/><rect x="24" y="8" width="7" height="1.8" fill="#12151A"/><rect x="15" y="15" width="14" height="1.6" fill="#0D6E6E"/><rect x="13" y="20" width="8" height="1" fill="#9AA0A8"/><rect x="23" y="20" width="8" height="1" fill="#9AA0A8"/><rect x="13" y="23.5" width="8" height="1" fill="#9AA0A8"/><rect x="23" y="23.5" width="8" height="1" fill="#9AA0A8"/><rect x="13" y="27" width="8" height="1" fill="#9AA0A8"/><rect x="23" y="27" width="8" height="1" fill="#9AA0A8"/><circle cx="27" cy="33.5" r="2.6" fill="none" stroke="#0D6E6E" stroke-width="1.2"/></svg>'},
  fiches: {nom:'Fiches patients pliées 22 × 31', unite:'fiches', parUnite:' / fiche', designs:FICHES, duo:true, styles:STYLES, principal:'nom', bilingue:true,
    champs:['nom','fonction','societe','adresse','tel','site'], ar:['nom_ar','fonction_ar','societe_ar','adresse_ar'],
    faces:['couverture','dos','interieur'],
    quantites:(e) => [500,1000,2000].filter(q => PRODUITS.fiches.prix(e, q) != null), prix:(e,q) => estEco(e) ? PRIX_ECO.fiches[e.papier || 350][q] : e.encre === 'mono' ? PRIX_FICHES[e.papier || 350][q] : ((PRIX_FICHES_4C[e.papier || 350] || {})[q] ?? null),
    note:(e) => `44 × 31 cm pliée en 22 × 31, couché mat ${e.papier || 350} g${(e.papier || 350) == 350 ? ', rainée et pliée' : ', pliée'}. ` + (e.encre === 'mono' ? '4 pages en 1 couleur.' : PRIX_FICHES_4C[e.papier || 350] ? '4 pages en quadri.' : 'Quadri : prix confirmé par notre commercial avec le BAT.'),
    quoi:(e) => `Fiches patients 44 × 31 cm pliées (22 × 31), couché mat ${e.papier || 350} g, 4 pages en ${e.encre === 'mono' ? '1 couleur' : 'quadri'}, tableau pages 2 et 3 : ${(e.cols || COLS_FICHE).map(k => [k.fr, k.ar].filter(Boolean).join(' / ') || '(sans titre)').join(' | ')} · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><path d="M8 6h28v32H8z" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="18" y="9" width="8" height="5" rx="1" fill="#0D6E6E"/><rect x="14" y="17" width="16" height="1.8" fill="#12151A"/><rect x="11" y="22" width="22" height="10" rx="1" fill="none" stroke="#9AA0A8" stroke-width="1"/><rect x="13" y="25" width="18" height="0.9" fill="#9AA0A8"/><rect x="13" y="28.5" width="18" height="0.9" fill="#9AA0A8"/></svg>'},
  blocs: {nom:'Blocs-notes', unite:'blocs', parUnite:' / bloc', designs:BLOCS, duo:true, styles:STYLES, principal:'societe', champs:['societe','activite','adresse','tel','email','site','mf'],
    quantites:() => [50,100,200,500], prix:(e,q) => estEco(e) ? PRIX_ECO.blocs[fmtBloc(e)][e.feuilles || 50][q] : ((PRIX_BLOCS[fmtBloc(e)][e.feuilles || 50] || {})[e.encre === 'mono' ? 'mono' : 'quadri'] || {})[q] ?? null,
    note:(e) => `${fmtBloc(e)} (${BLOC_FMT[fmtBloc(e)].d}), offset 80 g, ${REGLES[e.regle] || 'lignes'}, blocs de ${e.feuilles || 50} feuilles collés en tête avec carton au dos, ${e.encre === 'mono' ? '1 couleur' : 'quadri'}.`,
    quoi:(e) => `Blocs-notes ${fmtBloc(e)}, ${REGLES[e.regle] || 'lignes'}, offset 80 g, ${e.feuilles || 50} feuilles par bloc, ${e.encre === 'mono' ? '1 couleur' : 'quadri'} · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`,
    icone:'<svg viewBox="0 0 44 44"><rect x="10" y="6" width="24" height="33" rx="1.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="10" y="6" width="24" height="4" fill="#12151A"/><rect x="13" y="13" width="5" height="4" rx="1" fill="#0D6E6E"/><rect x="20" y="14" width="10" height="1.6" fill="#12151A"/><rect x="13" y="21" width="18" height="0.9" fill="#C8CCD2"/><rect x="13" y="25" width="18" height="0.9" fill="#C8CCD2"/><rect x="13" y="29" width="18" height="0.9" fill="#C8CCD2"/><rect x="13" y="33" width="18" height="0.9" fill="#C8CCD2"/></svg>'},
  carnets: {nom:'Carnets autocopiants', unite:'carnets', parUnite:' / carnet', designs:CARNETS, styles:STYLES, principal:'societe', champs:['societe','activite','adresse','tel','email','mf'],
    quantites:() => QTE_CARNETS, prix:(e, q) => prixCarnet(e, q),   // grille du 6 déc. 2026 (option B), avec ou sans numéro au même prix
    note:(e) => CarnetsTC.recap(e,e.quantite),
    quoi:(e) => CarnetsTC.description(e),
    icone:'<svg viewBox="0 0 44 44"><rect x="12" y="5" width="24" height="32" rx="2" fill="#F4E28A"/><rect x="10" y="7" width="24" height="32" rx="2" fill="#9CC8F0"/><rect x="8" y="9" width="24" height="32" rx="2" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="11" y="13" width="18" height="3.6" rx="1" fill="#0D6E6E"/><rect x="11" y="20" width="18" height="1.4" fill="#9AA0A8"/><rect x="11" y="24" width="18" height="1.4" fill="#9AA0A8"/><rect x="11" y="28" width="18" height="1.4" fill="#9AA0A8"/></svg>'},
};
/* ============ Imprimés de métier (hôtel, restauration, commerce, santé…) : même identité que l'en-tête du même numéro ============
   Chaque dessin est fait sur une page « virtuelle » : 210 de large pour un format en hauteur, 148 de haut pour un format en largeur,
   puis réduit au format réel. Les décors des en-têtes (cfg.orn) s'adaptent ainsi à tous les formats. */
const IMP_AR = (cfg) => POLICES[AR_DE[cfg.ff] || 'cairo'] || POLICES.cairo;
const arI = (x, y, t, size, cfg, o={}) => txtAr(x, y, t, size, {...o, ff:IMP_AR(cfg)});
/* Texte sur plusieurs lignes (coupure approximative au nombre de caractères) */
function paragraphe(x, y, w, texte, size, o={}){
  const n = Math.max(6, Math.floor(w / (size * (o.w >= 600 ? 0.6 : 0.53)))), L = [];
  String(texte || '').split('\n').forEach(par => { let l = ''; par.split(/\s+/).filter(Boolean).forEach(m => { if ((l + ' ' + m).trim().length > n && l) { L.push(l); l = m; } else l = (l + ' ' + m).trim(); }); L.push(l); });
  const lignesMax = o.lignes ? L.slice(0, o.lignes) : L, pas = size * (o.interligne || 1.42);
  const svg = lignesMax.map((l, i) => tc(o.anchor === 'middle' ? x + w/2 : o.anchor === 'end' ? x + w : x, y + i*pas, l, size, {ff:o.ff, w:o.w, fill:o.fill || '#333', anchor:o.anchor, max:w})).join('');
  return {svg, y: y + lignesMax.length * pas};
}
/* Panneau : décor de l'en-tête (facultatif) + identité en tête ; renvoie le svg, la ligne sous l'en-tête et les marges */
function identite(f, c, a, cfg, Z, o={}){
  const z = {h:0, g:0, d:0, b:0, ...(o.decor === false ? {} : (cfg.zone || {}))}, M = o.M ?? PM, x0 = M + z.g, x1 = Z.W - M - z.d;
  const ff = POLICES[cfg.ff] || MS, aT = lisible(a), s = o.s || 1, nom = cfg.maj ? maj(f.societe) : f.societe;
  let svg = o.decor === false || !cfg.orn ? '' : cfg.orn(c, a, f, {W:Z.W, H:Z.H, M});
  const bande = o.decor !== false && cfg.tete === 'bande' && cfg.bande;
  const t = o.centre ? 'centre' : bande ? 'bande' : (cfg.tete === 'droite' ? 'droite' : cfg.tete === 'centre' ? 'centre' : 'gauche');
  let y0 = Math.max(o.y0 ?? ((cfg.y0 || 16) + z.h), o.decor !== false && cfg.bande && t !== 'bande' ? cfg.bande + 6 : 0);   // sous le bandeau du modèle
  let bas;
  if (t === 'bande') { const yy = cfg.bande/2; const dl = f.sansLogo ? 0 : 23*s; svg += logo(f, x0, yy - 9*s, 18*s, c, c) + tc(x0 + dl, yy + 0.5*s, nom, 6*s, {ff, w:700, fill:'#fff', max:x1-x0-25*s}) + tc(x0 + dl, yy + (5.8 + DY_TX())*s, f.activite, 3*s, {fill:'#ffffffcc', max:x1-x0-25*s}); bas = cfg.bande + 6; }
  else if (t === 'centre') { const mid = (x0 + x1)/2; if (f.sansLogo) y0 -= 20*s; svg += logo(f, mid - 11*s, y0, 22*s, c) + tc(mid, y0 + 31*s, nom, 6.4*s, {ff, w:700, fill:c, anchor:'middle', max:x1-x0, ls:cfg.maj ? 0.8 : 0}) + tc(mid, y0 + (37 + DY_TX())*s, f.activite, 3.1*s, {anchor:'middle', fill:aT, max:x1-x0}); bas = y0 + (41 + DY_TX())*s; }
  else if (t === 'droite') { svg += logo(f, x1 - 20*s, y0, 20*s, c) + tc(x0, y0 + 8.5*s, nom, 6.4*s, {ff, w:700, fill:c, max:x1-x0-25*s}) + tc(x0, y0 + (14.2 + DY_TX())*s, f.activite, 3.1*s, {fill:aT, max:x1-x0-25*s}); bas = y0 + 24*s; }
  else { const dl = f.sansLogo ? 0 : 25*s; svg += logo(f, x0, y0, 20*s, c) + tc(x0 + dl, y0 + 8.5*s, nom, 6.2*s, {ff, w:700, fill:c, max:x1-x0-27*s}) + tc(x0 + dl, y0 + (14.2 + DY_TX())*s, f.activite, 3.1*s, {fill:aT, max:x1-x0-27*s}); bas = y0 + 24*s; }
  return {svg, bas, x0, x1, ff, aT};
}
/* Pied : bande de couleur du modèle si elle existe, sinon filet + coordonnées */
function piedImp(f, c, a, cfg, Z, x0, x1, o={}){
  const s = o.s || 1, quoi = (o.quoi || ['adresse','tel','email','site']).map(k => f[k]).filter(Boolean).join('   ·   ');
  if (o.decor !== false && cfg.pied === 'bande' && cfg.piedH) return {svg: tc(Z.W/2, Z.H - cfg.piedH/2 + 1.2*s, quoi, 2.7*s, {anchor:'middle', fill:'#fff', max:Z.W - 2*PM}), haut: Z.H - cfg.piedH - 4};
  const yb = Z.H - (o.bas ?? 12) - (o.decor === false ? 0 : (cfg.zone && cfg.zone.b) || 0);
  return {svg: `<rect x="${x0}" y="${yb - 7*s}" width="${x1 - x0}" height="${0.3*s}" fill="${cfg.filet || c}"/>` + tc((x0 + x1)/2, yb - 2*s, quoi, 2.6*s, {anchor:'middle', fill:'#555', max:x1 - x0}), haut: yb - 10*s};
}
/* Ligne à remplir à la main : libellé français, pointillés, libellé arabe */
function ligneRemplir(x0, x1, y, fr, ar, cfg, c, s=1){
  const lf = fr ? fr.length * 3.2*s*0.56*ECH_TEXTE + 3*s : 0, la = ar ? ar.length * 3.2*s*0.5*ECH_TEXTE + 3*s : 0;
  return tc(x0, y, fr, 3.2*s, {w:600, fill:c}) + `<line x1="${x0 + lf}" y1="${y + 0.8*s}" x2="${x1 - la}" y2="${y + 0.8*s}" stroke="${c}" stroke-opacity=".55" stroke-width="${0.35*s}" stroke-dasharray="${0.6*s} ${0.9*s}"/>` + (ar ? arI(x1, y, ar, 3.2*s, cfg, {bold:true, fill:c}) : '');
}
const repere = (svg) => `<g class="repere">${svg}</g>`;              // vu à l'écran, jamais imprimé (découpe, pli, perforation)
const numeroImp = (svg) => `<g class="numero">${svg}</g>`;           // posé par le numéroteur : sur l'aperçu, pas sur les plaques
const pliV = (x, H) => repere(`<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#9AA0A8" stroke-width="0.35" stroke-dasharray="2 1.6"/>`);
const pliH = (y, W) => repere(`<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#9AA0A8" stroke-width="0.35" stroke-dasharray="2 1.6"/>`);
const panneau = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const tourne = (W, H, inner) => `<g transform="rotate(180 ${W/2} ${H/2})">${inner}</g>`;
/* Menu : « # Titre » ou « Titre : » = rubrique ; « Plat - 12 DT » ou « Plat ; 12 » = plat et prix */
function carteMenu(texte, x0, x1, y0, yMax, c, a, ff){
  const L = String(texte || '').split('\n').map(l => l.trim()).filter(Boolean); let y = y0, svg = '', col = 0;
  const larg = x1 - x0, deux = L.length > 18, w = deux ? (larg - 10)/2 : larg;
  for (const l of L) {
    const xa = x0 + col*(w + 10), titre = /^#/.test(l) || /:\s*$/.test(l);
    const pasL = titre ? 13 : 8;
    if (y + pasL > yMax) { if (deux && col === 0) { col = 1; y = y0; } else break; }
    const xb = x0 + col*(w + 10);
    if (titre) { svg += tc(xb, y + 7, l.replace(/^#\s*/, '').replace(/:\s*$/, ''), 6, {ff, w:700, fill:c, max:w}) + `<rect x="${xb}" y="${y + 9.5}" width="16" height="0.7" fill="${a}"/>`; y += 15; }
    else { const m = l.match(/^(.*?)\s*[-;–|]\s*([\d.,]+\s*(DT|TND|د\.?ت)?)\s*$/); const nom = m ? m[1] : l, prix = m ? m[2] : '';
      svg += tc(xb, y + 5, nom, 4.4, {fill:'#222', max:w - (prix ? 24 : 0)}) + (prix ? tc(xb + w, y + 5, prix, 4.4, {w:700, fill:c, anchor:'end'}) : ''); y += pasL; }
  }
  return svg;
}
const DEF_CARTE = 'Entrées :\nSalade méchouia - 9 DT\nBrik à l’œuf - 6 DT\nChorba frik - 7 DT\nPlats :\nCouscous au poisson - 28 DT\nOjja merguez - 16 DT\nGrillade mixte - 32 DT\nDesserts :\nAssida zgougou - 8 DT\nSalade de fruits - 7 DT\nBoissons :\nCitronnade - 5 DT\nThé à la menthe - 3 DT';
const DEF_TEXTE = 'Qui sommes-nous\nUne équipe à votre service depuis plus de dix ans, avec le sens du détail et des prix justes.\n\nNos services\nConseil, devis rapide et suivi personnalisé de chaque client.\n\nPourquoi nous choisir\nDes délais tenus, un travail soigné et une équipe qui répond au téléphone.';
Object.assign(COMMUN, {slogan:'Bienvenue chez nous', texte:DEF_TEXTE, carte:DEF_CARTE, evenement:'Grande tombola', tirage:'Tirage le 31 décembre à 22 h', prix_billet:'5 DT', lots:'1er lot : un séjour pour deux · 2e lot : un dîner', produit_nom:'Huile d’olive extra vierge', contenance:'1 litre', valeur:'100 DT', titre_doc:'Attestation de formation', conditions:'Valable 6 mois, non remboursable, non échangeable contre de l’argent.'});
Object.assign(CHAMPS, {slogan:'Titre ou accroche', texte:'Votre texte (un titre puis le paragraphe, une ligne vide entre deux parties)', carte:'Votre carte : « Rubrique : » puis « Plat - prix », une ligne par plat',
  evenement:'Nom de l’événement', tirage:'Date du tirage', prix_billet:'Prix du billet', lots:'Lots à gagner', produit_nom:'Nom du produit', contenance:'Poids ou contenance', valeur:'Valeur du bon', titre_doc:'Titre du document', conditions:'Conditions'});
const CHAMPS_LONGS = ['texte', 'carte', 'lots', 'conditions'];

/* ---- Les dessins, produit par produit (dimensions réelles en mm, dessin sur la page virtuelle) ---- */
const FMT_POCHETTE = {'229':{W:229, H:324, nom:'22,9 × 32,4 cm', d:'Compte rendu à plat'}, '250':{W:250, H:350, nom:'25 × 35 cm', d:'Films et CD'}, '300':{W:300, H:400, nom:'30 × 40 cm', d:'Grands films IRM'}, 'A3':{W:297, H:420, nom:'A3 (29,7 × 42 cm)', d:'Pochette patient, carton rigide'}};
const fmtPochette = (e) => FMT_POCHETTE[e.format] ? e.format : '250';
/* ---- Calendriers 2027 : sous-main de bureau et calendrier de poche (ajout du 5 déc. 2026) ---- */
const CAL_AN = 2027;
const CAL_MOIS = [['JANVIER','جانفي'],['FÉVRIER','فيفري'],['MARS','مارس'],['AVRIL','أفريل'],['MAI','ماي'],['JUIN','جوان'],['JUILLET','جويلية'],['AOÛT','أوت'],['SEPTEMBRE','سبتمبر'],['OCTOBRE','أكتوبر'],['NOVEMBRE','نوفمبر'],['DÉCEMBRE','ديسمبر']];
/* Un mois : titre FR + AR, initiales des jours (semaine du lundi au dimanche), dimanches en couleur d'accent ; hauteur ≈ 11 × s */
function moisCal(x, y, w, m, s, c, a, cfg, ff){
  const pas = w / 7, nbJ = new Date(CAL_AN, m + 1, 0).getDate(), dec = (new Date(CAL_AN, m, 1).getDay() + 6) % 7, h = s * 1.4, y1 = y + s * 1.7;
  let svg = tc(x, y, CAL_MOIS[m][0], s * 1.1, {ff, w:700, fill:c, max:w * 0.6}) + arI(x + w, y, CAL_MOIS[m][1], s * 1.05, cfg, {bold:true, fill:c, anchor:'end'});
  svg += ['L','M','M','J','V','S','D'].map((j, i) => tc(x + pas*i + pas/2, y1, j, s * 0.8, {w:700, fill: i === 6 ? a : '#8A8F96', anchor:'middle'})).join('');
  for (let d = 1; d <= nbJ; d++) { const p = dec + d - 1, col = p % 7, lig = Math.floor(p / 7);
    svg += tc(x + pas*col + pas/2, y1 + h*(lig + 1), String(d), s * 0.88, {fill: col === 6 ? a : '#222', w: col === 6 ? 700 : 400, anchor:'middle'}); }
  return svg;
}
const DESSINS_IMP = {
  pochettes:(f, c, a, cfg, e) => { const F = FMT_POCHETTE[fmtPochette(e)], Z = {W:210, H:210*F.H/F.W};
    const I = identite(f, c, a, cfg, Z, {decor:false, M:20, y0:22}), p = piedImp(f, c, a, cfg, Z, I.x0, I.x1, {decor:false, bas:20});
    const ar = f.societe_ar ? arI(I.x1, I.bas + 14, f.societe_ar, 5.2, cfg, {bold:true, fill:c, max:90}) + arI(I.x1, I.bas + 21, f.activite_ar, 3.2, cfg, {fill:I.aT, max:90}) : '';
    const y = Z.H*0.54, lig = [['Patient','المريض(ة)'],['Examen','الفحص'],['Date','التاريخ'],['Médecin','الطبيب(ة)']].map(([fr, arb], i) => ligneRemplir(I.x0, I.x1, y + i*16, fr + ' :', arb, cfg, c, 1.3)).join('');
    return {Z, svg: I.svg + ar + `<rect x="${I.x0}" y="${I.bas + 4}" width="${I.x1 - I.x0}" height="0.5" fill="${a}"/>` + lig + p.svg}; },
  bandes:(f, c, a, cfg) => { const Z = {W:888, H:148}, ff = POLICES[cfg.ff] || MS;
    return {Z, svg: logo(f, 40, 34, 80, c) + tc(140, 66, cfg.maj ? maj(f.societe) : f.societe, 16, {ff, w:700, fill:c, max:230}) + tc(140, 90, f.activite, 9, {fill:c, max:230})
      + `<rect x="398" y="30" width="1.4" height="88" fill="${c}"/>` + tc(594, 74, 'DÉSINFECTÉ', 34, {ff, w:700, fill:c, anchor:'middle', ls:3, max:340}) + tc(594, 104, 'SANITIZED  ·  DESINFIZIERT  ·  DISINFETTATO', 9.5, {fill:c, anchor:'middle', max:340})
      + `<rect x="790" y="30" width="1.4" height="88" fill="${c}"/>` + arI(840, 86, 'معقّم', 30, cfg, {bold:true, fill:c, anchor:'middle'})}; },
  portecartes:(f, c, a, cfg) => { const Z = {W:444, H:148}, P = {W:222, H:148}, ff = POLICES[cfg.ff] || MS;
    const dos = identite(f, c, a, cfg, P, {decor:false, y0:18}), pd = piedImp(f, c, a, cfg, P, dos.x0, dos.x1, {decor:false, quoi:['tel','email','site'], s:2, bas:13});
    const verso = dos.svg + tc(P.W/2, 80, 'Bon séjour', 11, {ff, w:600, fill:c, anchor:'middle'}) + tc(P.W/2, 92, 'Enjoy your stay', 5, {fill:dos.aT, anchor:'middle'}) + arI(P.W/2, 106, 'إقامة طيبة', 7, cfg, {bold:true, fill:c, anchor:'middle'}) + pd.svg;
    const I = identite(f, c, a, cfg, P, {centre:true, y0:18});
    const face = I.svg + tc(P.W/2, I.bas + 16, 'VOTRE CHAMBRE  ·  YOUR ROOM', 4.4, {w:700, ls:1, fill:I.aT, anchor:'middle'}) + arI(P.W/2, I.bas + 26, 'غرفتكم', 6, cfg, {bold:true, fill:c, anchor:'middle'})
      + `<rect x="${P.W/2 - 38}" y="${I.bas + 31}" width="76" height="20" rx="3" fill="none" stroke="${c}" stroke-width="0.8"/>` + tc(P.W/2 - 32, I.bas + 44, 'N°', 6, {w:700, fill:c});
    return {Z, svg: panneau(0, 0, verso) + panneau(222, 0, face) + pliV(222, 148)}; },
  accroches:(f, c, a, cfg, e, face) => { const Z = {W:210, H:513}, ff = POLICES[cfg.ff] || MS, ver = face === 'verso';
    const trou = repere(`<circle cx="105" cy="78" r="40" fill="#fff" stroke="#9AA0A8" stroke-width="0.6" stroke-dasharray="3 2"/><path d="M137 54L196 0" stroke="#9AA0A8" stroke-width="0.6" stroke-dasharray="3 2"/>`);
    const fondC = ver ? '' : `<rect width="210" height="513" fill="${c}"/><rect y="470" width="210" height="43" fill="${a}"/>`, tx = ver ? c : '#fff';
    const [l1, l2, en, arb] = ver ? ['CHAMBRE', 'À FAIRE', 'Please make up the room', 'الرجاء تنظيف الغرفة'] : ['NE PAS', 'DÉRANGER', 'Do not disturb', 'الرجاء عدم الإزعاج'];
    const deco = ver && cfg.orn ? cfg.orn(c, a, f, {W:210, H:513, M:PM}) : '';
    return {Z, svg: fondC + deco + trou + tc(105, 196, l1, 26, {ff, w:700, fill:tx, anchor:'middle', ls:2, max:180}) + tc(105, 228, l2, 26, {ff, w:700, fill:tx, anchor:'middle', ls:2, max:180})
      + `<rect x="80" y="244" width="50" height="1.2" fill="${ver ? a : '#fff'}"/>` + tc(105, 270, en, 11, {fill:tx, anchor:'middle', max:180}) + arI(105, 300, arb, 15, cfg, {bold:true, fill:tx, anchor:'middle', max:180})
      + logo(f, 87, 370, 36, c, ver ? null : c) + tc(105, 428, cfg.maj ? maj(f.societe) : f.societe, 11, {ff, w:700, fill:tx, anchor:'middle', max:180}) + tc(105, 442, f.activite, 6, {fill: ver ? '#555' : '#ffffffcc', anchor:'middle', max:180})}; },
  tombola:(f, c, a, cfg, e) => { const Z = {W:411, H:148}, ff = POLICES[cfg.ff] || MS, num = String(e.numero || '0001').padStart(4, '0');
    const souche = tc(12, 24, 'SOUCHE', 6, {w:700, ls:1, fill:c}) + numeroImp(txt(98, 24, 'N° ' + num, 7, {bold:true, anchor:'end', fill:'#C0392B'})) + tc(12, 38, f.evenement, 5, {fill:'#444', max:86})
      + ['Nom', 'Téléphone', 'Chambre ou adresse'].map((k, i) => tc(12, 66 + i*22, k, 4.4, {w:600, fill:c}) + `<line x1="12" y1="${76 + i*22}" x2="98" y2="${76 + i*22}" stroke="#9AA0A8" stroke-width="0.4" stroke-dasharray="1 1.4"/>`).join('');
    const B = {W:301, H:148}, I = identite(f, c, a, cfg, B, {s:0.9});
    const billet = I.svg + tc(I.x0, I.bas + 22, maj(f.evenement || 'Tombola'), 17, {ff, w:700, fill:c, max:I.x1 - I.x0 - 40}) + tc(I.x0, I.bas + 34, f.tirage, 6, {fill:I.aT, max:I.x1 - I.x0})
      + paragraphe(I.x0, I.bas + 45, I.x1 - I.x0 - 70, f.lots, 4.6, {fill:'#444', lignes:3}).svg
      + `<rect x="${I.x1 - 60}" y="${B.H - 44}" width="60" height="24" rx="3" fill="${c}"/>` + tc(I.x1 - 30, B.H - 28, f.prix_billet, 9, {w:700, fill:'#fff', anchor:'middle', max:54})
      + numeroImp(txt(I.x1, B.H - 50, 'N° ' + num, 8, {bold:true, anchor:'end', fill:'#C0392B'})) + arI(I.x0 + 120, B.H - 22, 'حظ سعيد', 7, cfg, {bold:true, fill:c, anchor:'start'});
    return {Z, svg: souche + panneau(110, 0, billet) + pliV(110, 148)}; },
  chevalets:(f, c, a, cfg) => { const Z = {W:210, H:651}, P = {W:210, H:294}, ff = POLICES[cfg.ff] || MS;
    const face = () => { const I = identite(f, c, a, cfg, P, {centre:true, s:0.9}), q = 104;
      return I.svg + tc(105, I.bas + 16, 'Scannez notre menu', 11, {ff, w:700, fill:c, anchor:'middle', max:170}) + tc(105, I.bas + 26, 'Scan for our menu  ·  Scannen Sie unser Menü', 5, {fill:I.aT, anchor:'middle', max:170})
        + `<rect x="${105 - q/2 - 6}" y="${I.bas + 34}" width="${q + 12}" height="${q + 12}" rx="6" fill="#fff" stroke="${c}" stroke-width="1"/>` + qrFactice(105 - q/2, I.bas + 40, q, '#16181D')
        + arI(105, I.bas + q + 62, 'امسح الرمز لمشاهدة القائمة', 7.5, cfg, {bold:true, fill:c, anchor:'middle', max:170}); };
    return {Z, svg: tourne(210, 294, face()) + panneau(0, 294, face()) + `<rect y="588" width="210" height="63" fill="#fff"/>` + pliH(294, 210) + pliH(588, 210)}; },
  minimenus:(f, c, a, cfg, e, face) => { const Z = {W:210, H:148}, P = {W:105, H:148}, ff = POLICES[cfg.ff] || MS;
    if (face === 'verso') { const q = 62;
      return {Z, svg: tc(52.5, 60, 'Bienvenue', 10, {ff, w:600, fill:c, anchor:'middle'}) + tc(52.5, 72, 'Welcome  ·  Willkommen', 4.2, {fill:c, anchor:'middle'}) + arI(52.5, 86, 'مرحبا بكم', 7, cfg, {bold:true, fill:c, anchor:'middle'})
        + tc(157.5, 26, 'Scannez pour voir le menu', 5.4, {w:700, fill:c, anchor:'middle', max:90}) + tc(157.5, 33, 'Scan to see the menu', 3.6, {fill:c, anchor:'middle'})
        + qrFactice(157.5 - q/2, 40, q, c) + arI(157.5, 116, 'امسح الرمز لمشاهدة القائمة', 4.6, cfg, {bold:true, fill:c, anchor:'middle', max:90}) + pliV(105, 148)}; }
    const I = identite(f, c, a, cfg, P, {centre:true, s:0.8, M:12}), d = identite(f, c, a, cfg, P, {decor:false, centre:true, s:0.6, M:12, y0:30});
    const couv = I.svg + tc(52.5, I.bas + 26, 'MENU', 16, {ff, w:700, fill:c, anchor:'middle', ls:3}) + arI(52.5, I.bas + 40, 'قائمة الطعام', 7, cfg, {bold:true, fill:I.aT, anchor:'middle'});
    const dos = d.svg + paragraphe(14, 92, 77, [f.adresse, f.tel, f.email, f.site].filter(Boolean).join('\n'), 3.4, {anchor:'middle', fill:'#555'}).svg + tc(52.5, 132, 'Merci de votre visite', 4.2, {ff, w:600, fill:c, anchor:'middle'});
    return {Z, svg: panneau(0, 0, dos) + panneau(105, 0, couv) + pliV(105, 148)}; },
  sets:(f, c, a, cfg) => { const Z = {W:209.3, H:148}, ff = POLICES[cfg.ff] || MS, I = identite(f, c, a, cfg, Z, {centre:true, s:0.8, y0:10}), p = piedImp(f, c, a, cfg, Z, I.x0, I.x1, {s:0.8, bas:8});
    return {Z, svg: I.svg + tc(Z.W/2, I.bas + 14, f.slogan, 9, {ff, w:600, fill:c, anchor:'middle', max:150})
      + tc(Z.W/2, p.haut - 2, 'Bon appétit  ·  Enjoy your meal', 4, {fill:I.aT, anchor:'middle'}) + arI(Z.W/2, p.haut - 9, 'شهية طيبة', 5, cfg, {bold:true, fill:c, anchor:'middle'}) + p.svg}; },
  menus:(f, c, a, cfg, e, face) => { const Z = {W:210, H:297}, ff = POLICES[cfg.ff] || MS;
    if (face === 'verso') { const I = identite(f, c, a, cfg, Z, {s:0.8}), p = piedImp(f, c, a, cfg, Z, I.x0, I.x1, {s:0.9});
      return {Z, svg: I.svg + carteMenu(f.carte, I.x0, I.x1, I.bas + 10, p.haut - 4, c, a, ff) + p.svg}; }
    const I = identite(f, c, a, cfg, Z, {centre:true, s:1.6, y0:70});
    return {Z, svg: I.svg + tc(105, I.bas + 40, 'MENU', 30, {ff, w:700, fill:c, anchor:'middle', ls:6}) + arI(105, I.bas + 60, 'قائمة الطعام', 12, cfg, {bold:true, fill:I.aT, anchor:'middle'}) + tc(105, 270, [f.tel, f.adresse].filter(Boolean).join('   ·   '), 3.4, {fill:'#555', anchor:'middle', max:170})}; },
  depliants:(f, c, a, cfg, e, face) => { const Z = {W:209.3, H:148}, P = {W:69.8, H:148}, ff = POLICES[cfg.ff] || MS;
    const parts = String(f.texte || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean).map(x => { const [t, ...r] = x.split('\n'); return {t, r:r.join(' ')}; });
    const col = (q, M=8) => { let y = 20, s = ''; q.forEach(({t, r}) => { s += tc(M, y, t, 5, {ff, w:700, fill:c, max:P.W - 2*M}) + `<rect x="${M}" y="${y + 2.5}" width="10" height="0.6" fill="${a}"/>`; const pa = paragraphe(M, y + 10, P.W - 2*M, r, 3.3, {fill:'#333'}); s += pa.svg; y = pa.y + 8; }); return s; };
    if (face === 'verso') return {Z, svg: [0, 1, 2].map(i => panneau(i*P.W, 0, col(parts.filter((_, k) => k % 3 === i)))).join('') + pliV(P.W, 148) + pliV(2*P.W, 148)};
    const I = identite(f, c, a, cfg, P, {centre:true, s:0.62, M:8}), d = identite(f, c, a, cfg, P, {decor:false, centre:true, s:0.5, M:8, y0:24});
    const couv = I.svg + paragraphe(I.x0, I.bas + 16, I.x1 - I.x0, f.slogan, 6.4, {ff, w:700, fill:c, anchor:'middle'}).svg;
    const dos = d.svg + paragraphe(8, 86, P.W - 16, [f.adresse, f.tel, f.email, f.site].filter(Boolean).join('\n'), 3, {anchor:'middle', fill:'#555'}).svg;
    return {Z, svg: panneau(0, 0, col(parts.slice(0, 1))) + panneau(P.W, 0, dos) + panneau(2*P.W, 0, couv) + pliV(P.W, 148) + pliV(2*P.W, 148)}; },
  flyers:(f, c, a, cfg, e, face) => { const Z = {W:210, H:297.9}, ff = POLICES[cfg.ff] || MS, I = identite(f, c, a, cfg, Z), p = piedImp(f, c, a, cfg, Z, I.x0, I.x1);
    if (face === 'verso') { let y = I.bas + 16, s = ''; String(f.texte || '').split(/\n\s*\n/).filter(x => x.trim()).forEach(x => { const [t, ...r] = x.trim().split('\n'); s += tc(I.x0, y, t, 7, {ff, w:700, fill:c, max:I.x1 - I.x0}); const pa = paragraphe(I.x0, y + 11, I.x1 - I.x0, r.join(' '), 4.6, {fill:'#333'}); s += pa.svg; y = pa.y + 10; });
      return {Z, svg: I.svg + s + p.svg}; }
    const t = paragraphe(I.x0, I.bas + 40, I.x1 - I.x0, f.slogan, 15, {ff, w:700, fill:c});
    return {Z, svg: I.svg + t.svg + `<rect x="${I.x0}" y="${t.y}" width="24" height="1.6" fill="${a}"/>` + paragraphe(I.x0, t.y + 16, I.x1 - I.x0, String(f.texte || '').split(/\n\s*\n/)[0].split('\n').slice(1).join(' '), 5.2, {fill:'#333', lignes:6}).svg + p.svg}; },
  affiches:(f, c, a, cfg) => { const Z = {W:210, H:297}, ff = POLICES[cfg.ff] || MS, I = identite(f, c, a, cfg, Z), p = piedImp(f, c, a, cfg, Z, I.x0, I.x1);
    const t = paragraphe(I.x0, I.bas + 50, I.x1 - I.x0, f.slogan, 20, {ff, w:700, fill:c});
    return {Z, svg: I.svg + t.svg + `<rect x="${I.x0}" y="${t.y - 4}" width="30" height="2" fill="${a}"/>` + paragraphe(I.x0, t.y + 14, I.x1 - I.x0, String(f.texte || '').split(/\n\s*\n/)[0].split('\n').slice(1).join(' '), 6, {fill:'#333', lignes:6}).svg + p.svg}; },
  etiquettes:(f, c, a, cfg) => { const Z = {W:211, H:148}, ff = POLICES[cfg.ff] || MS, I = identite(f, c, a, cfg, Z, {s:1.1});
    const t = paragraphe(I.x0, I.bas + 22, I.x1 - I.x0, f.produit_nom, 13, {ff, w:700, fill:c, lignes:2});
    return {Z, svg: I.svg + t.svg + tc(I.x0, Math.min(t.y + 6, Z.H - 27), f.contenance, 9, {w:600, fill:I.aT}) + tc(I.x0, Z.H - 14, [f.adresse, f.tel].filter(Boolean).join('   ·   '), 4.2, {fill:'#555', max:I.x1 - I.x0})}; },
  autocollants:(f, c, a, cfg, e) => { const Z = {W:222, H:148}, ff = POLICES[cfg.ff] || MS, dep = e.modele === 'depannage';
    const tete = logo(f, 14, 12, 30, c) + tc(52, 26, cfg.maj ? maj(f.societe) : f.societe, 10, {ff, w:700, fill:c, max:156}) + tc(52, 38, f.activite, 6, {fill:c, max:156}) + `<rect x="14" y="50" width="194" height="1" fill="${c}"/>`;
    if (dep) return {Z, svg: tete + tc(111, 78, 'DÉPANNAGE  7 j / 7', 13, {w:700, fill:c, anchor:'middle', max:194}) + tc(111, 112, f.tel, 22, {w:700, fill:c, anchor:'middle', max:194}) + arI(111, 134, 'للتدخل السريع', 9, cfg, {bold:true, fill:c, anchor:'middle'})};
    return {Z, svg: tete + tc(111, 74, 'PROCHAINE VIDANGE', 13, {w:700, fill:c, anchor:'middle', max:194}) + ligneRemplir(14, 208, 97, 'Le', '', cfg, c, 2.4) + ligneRemplir(14, 208, 121, 'À', 'km', cfg, c, 2.4) + tc(111, 136.5, f.tel, 7, {w:600, fill:c, anchor:'middle'})}; },
  etiqcles:(f, c, a, cfg, e) => { const Z = {W:210, H:378}, ff = POLICES[cfg.ff] || MS, num = String(e.numero || '0001').padStart(4, '0');
    return {Z, svg: repere(`<circle cx="105" cy="34" r="14" fill="#fff" stroke="#9AA0A8" stroke-width="1" stroke-dasharray="3 2"/>`) + logo(f, 75, 66, 60, c) + tc(105, 156, cfg.maj ? maj(f.societe) : f.societe, 15, {ff, w:700, fill:c, anchor:'middle', max:180})
      + numeroImp(txt(105, 206, 'N° ' + num, 26, {bold:true, anchor:'middle', fill:'#C0392B'})) + ['Véhicule', 'Immatriculation', 'Date'].map((k, i) => ligneRemplir(16, 194, 252 + i*36, k, '', cfg, c, 3)).join('')}; },
  colis:(f, c, a, cfg) => { const Z = {W:210, H:296}, I = identite(f, c, a, cfg, Z, {decor:false, M:14, y0:14});
    const exp = tc(I.x0, I.bas + 4, 'EXPÉDITEUR', 4, {w:700, ls:1, fill:c}) + paragraphe(I.x0, I.bas + 12, I.x1 - I.x0, [f.adresse, f.tel].filter(Boolean).join('   ·   '), 3.8, {fill:'#333'}).svg;
    const y = I.bas + 30;
    return {Z, svg: I.svg + exp + `<rect x="${I.x0}" y="${y}" width="${I.x1 - I.x0}" height="140" rx="4" fill="none" stroke="${c}" stroke-width="1.2"/>` + tc(I.x0 + 8, y + 14, 'DESTINATAIRE', 6, {w:700, ls:1, fill:c}) + arI(I.x1 - 8, y + 14, 'المرسل إليه', 6, cfg, {bold:true, fill:c})
      + ['Nom', 'Adresse', '', 'Ville', 'Téléphone'].map((k, i) => ligneRemplir(I.x0 + 8, I.x1 - 8, y + 36 + i*22, k, '', cfg, c, 1.4)).join('')
      + ligneRemplir(I.x0, I.x1, y + 166, 'N° de suivi', '', cfg, c, 1.4) + ligneRemplir(I.x0, (I.x0 + I.x1)/2 - 6, y + 190, 'Poids', '', cfg, c, 1.4) + ligneRemplir((I.x0 + I.x1)/2 + 6, I.x1, y + 190, 'Date', '', cfg, c, 1.4)}; },
  boncadeaux:(f, c, a, cfg, e, face) => { const Z = {W:310.8, H:148}, ff = POLICES[cfg.ff] || MS, num = String(e.numero || '0001').padStart(4, '0');
    if (face === 'verso') { const I = identite(f, c, a, cfg, Z, {decor:false, s:0.9});
      return {Z, svg: I.svg + numeroImp(txt(I.x1, Z.H - 24, 'N° ' + num, 7, {bold:true, anchor:'end', fill:'#C0392B'})) + ligneRemplir(I.x0, I.x1, I.bas + 14, 'Offert à', 'إلى', cfg, c, 1.4) + ligneRemplir(I.x0, I.x1, I.bas + 32, 'De la part de', 'من', cfg, c, 1.4)
        + ligneRemplir(I.x0, I.x1, I.bas + 50, 'Valable jusqu’au', 'صالح إلى غاية', cfg, c, 1.4) + paragraphe(I.x0, I.bas + 66, I.x1 - I.x0, f.conditions, 3.6, {fill:'#666', lignes:2}).svg + piedImp(f, c, a, cfg, Z, I.x0, I.x1, {decor:false, bas:8}).svg}; }
    const I = identite(f, c, a, cfg, Z, {s:0.9});
    return {Z, svg: I.svg + tc(I.x0, I.bas + 30, 'BON CADEAU', 24, {ff, w:700, fill:c, ls:2, max:I.x1 - I.x0}) + arI(I.x1, I.bas + 62, 'قسيمة هدية', 13, cfg, {bold:true, fill:I.aT, max:80})
      + `<rect x="${I.x0}" y="${I.bas + 40}" width="30" height="1.6" fill="${a}"/>` + tc(I.x0, I.bas + 62, 'Valeur', 7, {w:600, fill:I.aT}) + tc(I.x0 + 34, I.bas + 62, f.valeur, 14, {ff, w:700, fill:c})}; },
  garanties:(f, c, a, cfg, e) => { const Z = {W:210, H:296}, ff = POLICES[cfg.ff] || MS, I = identite(f, c, a, cfg, Z), p = piedImp(f, c, a, cfg, Z, I.x0, I.x1), num = String(e.numero || '0001').padStart(4, '0');
    const y = I.bas + 22;
    return {Z, svg: I.svg + tc(105, y, 'CERTIFICAT DE GARANTIE', 10, {ff, w:700, fill:c, anchor:'middle', ls:1, max:I.x1 - I.x0}) + arI(105, y + 13, 'شهادة ضمان', 8, cfg, {bold:true, fill:I.aT, anchor:'middle'})
      + numeroImp(txt(I.x1, y + 26, 'N° ' + num, 6, {bold:true, anchor:'end', fill:'#C0392B'}))
      + [['Client', 'الحريف'], ['Produit', 'المنتوج'], ['Marque et modèle', 'العلامة'], ['N° de série', 'الرقم التسلسلي'], ['Date d’achat', 'تاريخ الشراء'], ['Durée de garantie', 'مدة الضمان']].map(([fr, arb], i) => ligneRemplir(I.x0, I.x1, y + 40 + i*15, fr, arb, cfg, c, 1.1)).join('')
      + `<rect x="${I.x1 - 62}" y="${y + 132}" width="62" height="34" rx="3" fill="none" stroke="#9AA0A8" stroke-width="0.5" stroke-dasharray="2 1.5"/>` + tc(I.x1 - 31, y + 140, 'Cachet et signature', 3.4, {fill:'#777', anchor:'middle'}) + p.svg}; },
  attestations:(f, c, a, cfg) => { const Z = {W:209.3, H:148}, ff = POLICES[cfg.ff] || MS, I = identite(f, c, a, cfg, Z, {centre:true, s:0.7, y0:10});
    const y = I.bas + 14, m = (I.x0 + I.x1)/2;
    return {Z, svg: I.svg + tc(m, y, maj(f.titre_doc), 11, {ff, w:700, fill:c, anchor:'middle', ls:1.2, max:I.x1 - I.x0}) + `<rect x="${m - 12}" y="${y + 4}" width="24" height="0.8" fill="${a}"/>`
      + tc(m, y + 16, 'est décernée à', 4, {fill:'#555', anchor:'middle'}) + `<line x1="${m - 55}" y1="${y + 30}" x2="${m + 55}" y2="${y + 30}" stroke="#9AA0A8" stroke-width="0.35" stroke-dasharray="0.8 1.2"/>`
      + ligneRemplir(I.x0 + 20, I.x1 - 20, y + 44, 'Pour', '', cfg, c, 1.1) + ligneRemplir(I.x0 + 20, m - 6, y + 58, 'Fait à', '', cfg, c, 1.1) + ligneRemplir(m + 6, I.x1 - 20, y + 58, 'Le', '', cfg, c, 1.1)
      + tc(I.x1 - 20, y + 72, 'Signature', 3.6, {fill:'#777', anchor:'end'})}; },
  sousmain:(f, c, a, cfg) => { const Z = {W:197.33, H:148}, ff = POLICES[cfg.ff] || MS, aT = lisible(a), cx = Z.W/2, nom = cfg.maj ? maj(f.societe) : f.societe;
    let svg = `<rect width="${Z.W}" height="3" fill="${c}"/><rect y="${Z.H - 3}" width="${Z.W}" height="3" fill="${c}"/>`
      + `<line x1="48.5" y1="8" x2="48.5" y2="${Z.H - 8}" stroke="${c}" stroke-opacity=".35" stroke-width=".3"/><line x1="148.8" y1="8" x2="148.8" y2="${Z.H - 8}" stroke="${c}" stroke-opacity=".35" stroke-width=".3"/>`;
    if (cfg.orn) svg += `<g transform="translate(49.3 3)"><svg width="99" height="142" viewBox="0 0 210 301" overflow="hidden">${cfg.orn(c, a, f, {W:210, H:301, M:PM})}</svg></g>`;
    for (let m = 0; m < 6; m++) svg += moisCal(6, 11 + m*22.3, 38, m, 1.85, c, a, cfg, ff) + moisCal(153.3, 11 + m*22.3, 38, m + 6, 1.85, c, a, cfg, ff);
    svg += logo(f, cx - 8, 9, 16, c) + tc(cx, 32, nom, 5.4, {ff, w:700, fill:c, anchor:'middle', max:92}) + tc(cx, 37.5, f.activite, 2.7, {fill:aT, anchor:'middle', max:92})
      + tc(cx, 52, String(CAL_AN), 12, {ff, w:700, fill:a, anchor:'middle', ls:1.5})
      + tc(cx, 60, 'NOTES  ·  RENDEZ-VOUS', 2.8, {w:700, ls:.8, fill:c, anchor:'middle'}) + arI(cx, 65, 'ملاحظات · مواعيد', 2.8, cfg, {bold:true, fill:c, anchor:'middle'});
    for (let y = 73; y <= 131; y += 5.8) svg += `<line x1="55" y1="${y}" x2="142.3" y2="${y}" stroke="${c}" stroke-opacity=".3" stroke-width=".25"/>`;
    svg += tc(cx, 139, [f.adresse, f.tel, f.email, f.site].filter(Boolean).join('   ·   '), 2.2, {fill:'#555', anchor:'middle', max:92});
    return {Z, svg}; },
  calpoche:(f, c, a, cfg, e, face) => { const Z = {W:228.73, H:148}, ff = POLICES[cfg.ff] || MS;
    if (face === 'verso') { let svg = `<rect width="${Z.W}" height="17" fill="${c}"/>` + tc(Z.W/2, 14.3, String(CAL_AN), 7.6, {ff, w:700, fill:'#fff', anchor:'middle', ls:2});
      for (let m = 0; m < 12; m++) svg += moisCal(9 + (m % 4)*54.2, 27 + Math.floor(m / 4)*40.3, 48, m, 3.25, c, a, cfg, ff);
      return {Z, svg}; }
    const I = identite(f, c, a, cfg, Z, {centre:true, y0:10, s:1.65}), m = Z.W/2;
    return {Z, svg: I.svg + tc(m, Math.min(I.bas + 14, 114), 'CALENDRIER ' + CAL_AN, 8.5, {ff, w:700, fill:c, anchor:'middle', ls:1.2, max:200}) + arI(m, Math.min(I.bas + 25, 125), 'رزنامة ' + CAL_AN, 7.5, cfg, {bold:true, fill:I.aT, anchor:'middle'})
      + tc(m, 140, [f.tel, f.site || f.email].filter(Boolean).join('   ·   '), 4, {fill:'#555', anchor:'middle', max:200})}; },
};
/* Dessin d'un imprimé de métier au format réel */
function dessinImp(prod, design, e, face, f){
  const I = IMPS[prod], [c0, a0] = String(e.couleur || '#1B3A8A|#C9A45C').split('|'), mono = I.mono || e.encre === 'mono', c = c0, a = mono ? c0 : (a0 || c0);
  const {W, H} = I.format(e); ECH_REEL = W <= H ? W / 210 : H / 148;
  const r = (design.gabarit && window.FLYERS_PHOTO ? window.FLYERS_PHOTO.dessin : DESSINS_IMP[prod])(f, c, a, design.cfg || {}, {...e, design}, face || I.faces?.[0] || 'recto'); ECH_REEL = 1;
  const k = W / r.Z.W, svg = `<rect width="${W}" height="${H}" fill="#fff"/><g transform="scale(${k})">${r.svg}</g>`;
  return {W,H,svg};
}
/* Catalogue : format réel, prix HT par quantité, options du studio */
const IMP_DESIGNS = (lettre, k) => ENTETES.filter(d => d.style !== 'eco').filter(pourProduit(k)).map(d => ({id:lettre + d.id.slice(1), nom:d.nom, style:d.style, metiers:d.metiers, specialites:d.specialites, cfg:d.cfg}));
const STYLES_IMP = Object.fromEntries(Object.entries(STYLES).filter(([k]) => k !== 'eco'));
const grille = (o) => ({quantites:() => Object.keys(o).map(Number), prix:(e, q) => o[q] ?? null});
const IMPS = {
  pochettes:{nom:'Pochettes d’imagerie', unite:'pochettes', lettre:'P', fabrique:true, bilingue:true, ar:['societe_ar','activite_ar'], champs:['societe','activite','adresse','tel','email','site'],
    format:(e) => FMT_POCHETTE[fmtPochette(e)], defauts:{format:'250'},
    options:[{cle:'format', titre:'Format', choix:Object.entries(FMT_POCHETTE).map(([k, F]) => [k, F.nom, F.d])}],
    quantites:(e) => fmtPochette(e) === 'A3' ? [500,1000,2000] : [1000,2000,3000],
    prix:(e, q) => ({'229':{1000:350,2000:644,3000:892}, '250':{1000:380,2000:699,3000:969}, '300':{1000:450,2000:828,3000:1148}, 'A3':{500:260,1000:478,2000:884}})[fmtPochette(e)][q] ?? null,
    note:(e) => fmtPochette(e) === 'A3' ? 'Pochette patient A3 en carton rigide, imprimée au recto.' : 'Pochette blanche déjà fabriquée, imprimée au recto ; rien n’est imprimé au bord.',
    quoi:(e) => `Pochettes ${FMT_POCHETTE[fmtPochette(e)].nom}, impression recto`},
  bandes:{nom:'Bandes de toilette', unite:'bandes', lettre:'W', mono:true, champs:['societe','activite'],
    format:() => ({W:300, H:50}), ...grille({5000:750, 10000:1500, 20000:3000}),   // par lots de 5 000 minimum (déc. 2026)
    note:() => 'Bande « désinfecté » pour abattant de WC, 30 × 5 cm, offset 80 g, 1 couleur.', quoi:() => 'Bandes de toilette 30 × 5 cm, offset 80 g, 1 couleur'},
  portecartes:{nom:'Porte-cartes clés', unite:'porte-cartes', lettre:'K', champs:['societe','activite','tel','email','site'],
    format:() => ({W:180, H:60}), ...grille({500:159, 1000:291.5, 2000:530, 5000:1192.5}),
    note:() => 'Étui pour la carte-clé de la chambre : 18 × 6 cm ouvert, plié en 9 × 6 cm, couché mat 350 g, quadri, rainé et plié.', quoi:() => 'Porte-cartes clés 18 × 6 cm ouvert (9 × 6 plié), couché mat 350 g, quadri recto'},
  accroches:{nom:'Accroche-portes', unite:'accroche-portes', lettre:'D', faces:['recto','verso'], legendes:{recto:'Ne pas déranger', verso:'Chambre à faire'}, champs:['societe','activite'],
    format:() => ({W:90, H:220}), ...grille({250:212, 500:388.5, 1000:706.5, 2000:1272}),
    note:() => '9 × 22 cm, couché mat 350 g, quadri recto-verso, découpé pour la poignée. La forme de découpe est facturée une seule fois en plus, sur devis.',
    quoi:() => 'Accroche-portes 9 × 22 cm « Ne pas déranger / Chambre à faire », couché mat 350 g, quadri recto-verso, découpés'},
  tombola:{nom:'Carnets de tombola', unite:'carnets', lettre:'T', numerote:true, champs:['societe','activite','evenement','tirage','lots','prix_billet'],
    format:() => ({W:250, H:90}), ...grille({20:165.5, 50:379.5, 100:689.5, 200:1241.5}),
    note:() => 'Carnets de 50 billets 9 × 25 cm (souche + billet), offset 80 g, quadri recto, numérotés et perforés, agrafés avec carton au dos.',
    quoi:(e) => `Carnets de tombola de 50 billets 9 × 25 cm, quadri recto, numérotés${e.numero ? ' dès n° ' + e.numero : ''} et perforés`},
  chevalets:{nom:'Chevalets QR code', unite:'chevalets', lettre:'Q', champs:['societe','activite'],
    format:() => ({W:100, H:310}), ...grille({200:164, 500:376, 1000:683.5, 2000:1230}),
    note:() => 'Chevalet de table 10 × 14 cm par face (10 × 31 cm à plat), couché mat 350 g, quadri, pelliculé mat, rainé, livré à plat. Notre équipe pose le QR code de votre menu en ligne (Scandar, abonnement à part). Chevalet seul, sans abonnement.',
    quoi:() => 'Chevalets QR code 10 × 14 cm par face, couché mat 350 g, quadri, pelliculés mat, rainés'},
  sets:{nom:'Sets de table', unite:'sets', lettre:'S', champs:['societe','activite','slogan','adresse','tel','site'], defauts:{encre:'quadri'},
    format:() => ({W:420, H:297}), options:[{cle:'encre', titre:'Impression', choix:[['quadri','Quadri',localLabel('Palette du modèle','ألوان النموذج')],['mono','1 couleur',localLabel('10 encres au choix','١٠ ألوان حبر')]]}],
    quantites:() => [1000,2000,5000,10000], prix:(e, q) => (e.encre === 'mono' ? {1000:110, 2000:192, 5000:440, 10000:850} : {1000:217.5, 2000:399, 5000:906, 10000:1631})[q] ?? null,
    note:(e) => 'Set de table papier A3 (29,7 × 42 cm), offset 80 g, ' + (e.encre === 'mono' ? '1 couleur.' : 'quadri.'), quoi:(e) => `Sets de table A3, offset 80 g, ${e.encre === 'mono' ? '1 couleur' : 'quadri'}`},
  /* 13 déc. 2026 — un seul menu : le menu à emporter, A4 plié en 3 volets comme le dépliant, couché mat 170 g, au prix du dépliant (525 DT HT les 1 000) */
  menus:{nom:'Menus à emporter', unite:'menus', lettre:'M', faces:['recto','verso'], legendes:{recto:'Extérieur', verso:'Votre carte'}, champs:['societe','activite','slogan','carte','adresse','tel','email','site'],
    format:() => ({W:297, H:210}), ...grille({1000:525, 2000:955, 5000:2149}),
    note:() => 'A4 plié en 3 volets, couché mat 170 g, quadri recto-verso, pliage compris. 525 DT HT les 1 000.', quoi:() => 'Menus à emporter A4 pliés en 3 volets, couché mat 170 g, quadri recto-verso, pliés'},
  depliants:{nom:'Dépliants 3 volets', unite:'dépliants', lettre:'V', faces:['recto','verso'], legendes:{recto:'Extérieur', verso:'Intérieur'}, champs:['societe','activite','slogan','texte','adresse','tel','email','site'],
    format:() => ({W:297, H:210}), ...grille({500:286.5, 1000:525, 2000:955, 5000:2149}),
    note:() => 'A4 plié en 3 volets, couché mat 170 g, quadri recto-verso, pliage compris.', quoi:() => 'Dépliants A4 3 volets, couché mat 170 g, quadri recto-verso, pliés'},
  flyers:{nom:'Flyers A5', unite:'flyers', lettre:'F', faces:['recto','verso'], champs:['societe','activite','slogan','texte','adresse','tel','email','site'],
    format:() => ({W:148, H:210}), ...grille({1000:244, 2000:366, 5000:915, 10000:1830}),
    note:() => 'A5 recto-verso, couché mat 170 g, quadri.', quoi:() => 'Flyers A5 recto-verso, couché mat 170 g, quadri'},
  affiches:{nom:'Affiches A3', unite:'affiches', lettre:'A', champs:['societe','activite','slogan','texte','adresse','tel','email','site'],
    format:() => ({W:297, H:420}), ...grille({50:250}),   // 20 déc. 2026 : une seule quantité, 50 à 250 DT HT
    note:() => 'A3 (29,7 × 42 cm), couché mat 170 g, quadri recto. 250 DT HT les 50.', quoi:() => 'Affiches A3, couché mat 170 g, quadri recto'},
  etiquettes:{nom:'Étiquettes produit', unite:'étiquettes', lettre:'E', champs:['produit_nom','contenance','societe','activite','adresse','tel'], principal:'produit_nom',
    format:() => ({W:100, H:70}), ...grille({2000:148, 3000:204, 5000:314, 10000:554}),
    note:() => 'Autocollant 10 × 7 cm, papier adhésif brillant, quadri, coupé à l’unité.', quoi:() => 'Étiquettes autocollantes 10 × 7 cm, adhésif brillant, quadri'},
  autocollants:{nom:'Petits autocollants', unite:'autocollants', lettre:'R', mono:true, champs:['societe','activite','tel'], defauts:{modele:'vidange'},
    format:() => ({W:60, H:40}), options:[{cle:'modele', titre:'Modèle', choix:[['vidange','Rappel de vidange','Pour le pare-brise'],['depannage','Dépannage','Votre numéro sur le tableau électrique ou le chauffe-eau']]}],
    ...grille({2000:47.5, 3000:65.5, 5000:101, 10000:177.5}),
    note:() => 'Autocollant 6 × 4 cm, adhésif brillant, 1 couleur.', quoi:(e) => `Autocollants 6 × 4 cm « ${e.modele === 'depannage' ? 'Dépannage' : 'Prochaine vidange'} », adhésif brillant, 1 couleur`},
  etiqcles:{nom:'Étiquettes porte-clés', unite:'étiquettes', lettre:'C', mono:true, numerote:true, champs:['societe','activite'],
    format:() => ({W:50, H:90}), ...grille({500:62, 1000:113.5, 2000:206.5, 5000:465}),
    note:() => 'Étiquette 5 × 9 cm pour les clés des véhicules, bristol 300 g, 1 couleur, numérotée et percée.', quoi:(e) => `Étiquettes porte-clés 5 × 9 cm, bristol 300 g, 1 couleur, numérotées${e.numero ? ' dès n° ' + e.numero : ''}, percées`},
  colis:{nom:'Étiquettes colis', unite:'étiquettes', lettre:'L', mono:true, champs:['societe','activite','adresse','tel'],
    format:() => ({W:105, H:148}), ...grille({2000:135.5, 3000:186.5, 5000:287, 10000:536.5}),
    note:() => 'Étiquette d’expédition A6 (10,5 × 14,8 cm), adhésif brillant, 1 couleur.', quoi:() => 'Étiquettes colis A6, adhésif brillant, 1 couleur'},
  boncadeaux:{nom:'Bons cadeaux', unite:'bons', lettre:'B', numerote:true, faces:['recto','verso'], champs:['societe','activite','valeur','conditions','adresse','tel','site'],
    format:() => ({W:210, H:100}), ...grille({100:185, 250:424, 500:771, 1000:1387.5}),
    note:() => '21 × 10 cm, couché mat 350 g, quadri recto-verso, numérotés.', quoi:(e) => `Bons cadeaux 21 × 10 cm, couché mat 350 g, quadri recto-verso, numérotés${e.numero ? ' dès n° ' + e.numero : ''}`},
  garanties:{nom:'Certificats de garantie', unite:'certificats', lettre:'G', numerote:true, champs:['societe','activite','adresse','tel','email','site'],
    format:() => ({W:105, H:148}), ...grille({250:109.5, 500:200.5, 1000:365, 2000:657}),
    note:() => 'A6 (10,5 × 14,8 cm), bristol 250 g, quadri recto, numérotés.', quoi:(e) => `Certificats de garantie A6, bristol 250 g, quadri recto, numérotés${e.numero ? ' dès n° ' + e.numero : ''}`},
  attestations:{nom:'Diplômes et attestations', unite:'attestations', lettre:'J', champs:['titre_doc','societe','activite'], principal:'titre_doc',
    format:() => ({W:297, H:210}), ...grille({50:150}),   // 20 déc. 2026 : une seule quantité, 50 à 150 DT HT
    note:() => 'A4, bristol 250 g, quadri recto ; le nom se remplit à la main ou à l’imprimante. 150 DT HT les 50.', quoi:(e) => `Diplômes et attestations A4 « ${(e.champs.titre_doc || COMMUN.titre_doc).trim()} », bristol 250 g, quadri recto`},
  sousmain:{nom:'Sous-main calendrier 2027', unite:'sous-mains', lettre:'X', champs:['societe','activite','adresse','tel','email','site'],
    format:() => ({W:400, H:300}), ...grille({10:200, 50:750, 100:1200}),   // 20 déc. 2026 : 20 DT l'unité les 10, 15 DT les 50, 12 DT les 100
    note:() => 'Sous-main de bureau 40 × 30 cm : bloc de 50 feuilles détachables, offset 80 g, calendrier 2027 et zone de notes, quadri recto, collé en tête avec carton au dos. 200 DT HT les 10 sous-mains.',
    quoi:() => 'Sous-mains calendrier 2027, 40 × 30 cm, blocs de 50 feuilles offset 80 g, quadri recto, collés en tête avec carton au dos'},
  calpoche:{nom:'Calendriers de poche 2027', unite:'calendriers', lettre:'Y', faces:['recto','verso'], legendes:{recto:'Votre identité', verso:'Les 12 mois'}, champs:['societe','activite','tel','email','site'],
    format:() => ({W:85, H:55}), ...grille({500:136.5, 1000:250, 2000:454.5, 5000:1022.5}),   // 250 DT HT les 1 000 (6 déc. 2026)
    note:() => 'Format carte 8,5 × 5,5 cm, couché mat 350 g, quadri recto-verso, pelliculé mat : votre identité au recto, les 12 mois de 2027 au verso. 250 DT HT les 1 000.',
    quoi:() => 'Calendriers de poche 2027, 8,5 × 5,5 cm, couché mat 350 g, quadri recto-verso, pelliculés mat'},
};
/* Petite icône du produit, dessinée à partir de son format */
const iconeImp = (W, H, coul) => { const k = 30 / Math.max(W, H), w = W*k, h = H*k, x = 22 - w/2, y = 22 - h/2;
  return `<svg viewBox="0 0 44 44"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#fff" stroke="#12151A" stroke-width="1.6"/><rect x="${x + w*0.14}" y="${y + h*0.14}" width="${Math.min(w, h)*0.28}" height="${Math.min(w, h)*0.28}" rx="1" fill="${coul}"/><rect x="${x + w*0.14}" y="${y + h*0.62}" width="${w*0.72}" height="1.4" fill="#9AA0A8"/></svg>`; };
const IMP_PRODUITS = Object.fromEntries(Object.entries(IMPS).map(([k, I]) => { const F = I.format({});
  return [k, {nom:I.nom, unite:I.unite, parUnite:' / ' + (k === 'portecartes' ? 'porte-cartes' : I.unite.replace(/^sous-mains$/, 'sous-main').replace(/s$/, '').replace(/x$/, '')), designs:IMP_DESIGNS(I.lettre, k), duo:true, styles:STYLES_IMP, principal:I.principal || 'societe', champs:I.champs,
    ar:I.ar, bilingue:I.bilingue, faces:I.faces, legendes:I.legendes, fabrique:I.fabrique, numerote:I.numerote, quantites:I.quantites, prix:I.prix, note:I.note, imp:true,
    quoi:(e) => I.quoi(e) + ` · modèle ${e.design.id.slice(1)} « ${e.design.nom} »`, icone:iconeImp(F.W, F.H, k === 'pochettes' ? '#0B7F71' : '#0BA894')}]; }));

Object.assign(PRODUITS, IMP_PRODUITS);
/* 13 déc. 2026 — flyers avec photo (commun/flyers-photo.js) en tête de la galerie des flyers */
/* 13 déc. 2026 (soir) — là où il existe des modèles avec photo, on ne garde QUE ceux-là (les anciens modèles sans illustration sont retirés) */
if (window.FLYERS_PHOTO) for (const [k, L] of Object.entries(window.FLYERS_PHOTO.parProduit)) if (PRODUITS[k] && L.length) PRODUITS[k].designs = [...L]; TC28.install();
const nomPolice = (k, L) => (L.find(x => x[0] === k) || [k, k])[1];
const PEL_FR = {mat:'pelliculage mat', brillant:'pelliculage brillant'}, PEL_AR = {mat:'تغليف مطفي', brillant:'تغليف لامع'};
const NOTE_ECO = {
  cartes:(e) => L2(`Couché 350 g, ${e.coul2 === 'oui' ? '2 couleurs' : '1 couleur'}, ${PEL_FR[e.pel1] || 'sans pelliculage'}. ${e.verso === 'blanc' ? 'Recto seul.' : 'Recto-verso.'}`,
    `ورق مطلي 350 غ، ${e.coul2 === 'oui' ? 'لونان' : 'لون واحد'}، ${PEL_AR[e.pel1] || 'دون تغليف'}. ${e.verso === 'blanc' ? 'وجه واحد.' : 'وجه وظهر.'}`),
  entetes:() => 'Pack médical éco : A4, offset 80 g, 1 couleur.',
  enveloppes:() => 'Pack médical éco : 11 × 22 cm blanches, 1 couleur, zone d’adresse laissée libre.',
  blocs:(e) => `Pack médical éco : ${fmtBloc(e)}, offset 80 g, ${REGLES[e.regle] || 'lignes'}, ${e.feuilles || 50} feuilles, 1 couleur, collé en tête avec carton au dos.`,
  ordonnances:() => 'Pack médical éco : A5, offset 80 g, 1 couleur, blocs de 100 collés en tête.',
  certificats:() => 'Pack médical éco : A5, offset 80 g, 1 couleur, blocs de 100 collés en tête.',
  fiches:(e) => `Pack médical éco : 44 × 31 cm pliée, 4 pages en 1 couleur, couché ${e.papier || 350} g.`,
};
for (const [k, P] of Object.entries(PRODUITS)) { if (!NOTE_ECO[k]) continue; const q0 = P.quoi, n0 = P.note;
  P.note = (e) => estEco(e) ? NOTE_ECO[k](e) : n0(e);
  P.quoi = (e) => estEco(e) ? q0(e).replace(/quadri, pelliculées|quadri/g, k === 'cartes' ? (e.coul2 === 'oui' ? '2 couleurs' : '1 couleur') + ', ' + (PEL_FR[e.pel1] || 'sans pelliculage') : '1 couleur') + ` · pack médical éco, ${k === 'cartes' && e.coul2 === 'oui' ? '2 encres ' + TC25.duoCarte(e).join(' + ') : '1 encre ' + String(e.couleur||'').split('|')[0]} · police ${nomPolice(ECO.fr, ECO_FR)} / ${nomPolice(ECO.ar, ECO_AR)}` : q0(e); }
/* Textes affichés : ceux du client, sinon l'exemple du métier choisi */
/* ============ Logothèque : logos de base par métier et par style ============
   Chaque logo = un pictogramme du métier (dessiné sur une grille de 100) + un habillage de style.
   Couleurs : c = couleur principale du modèle, a = accent. Traits ≥ 2,2 unités (≥ 0,2 mm pour un logo de 10 mm), aucun dégradé.
   Dessins originaux. */
const LT = (k, d, x='') => `<path d="${d}" fill="none" stroke="${k.s}" stroke-width="${k.w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const LF = (k, d) => `<path d="${d}" fill="${k.s}"/>`;
const LC = (k, cx, cy, r, plein) => plein ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${k.s}"/>` : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${k.s}" stroke-width="${k.w}"/>`;
const LR = (k, x, y, w, h, rx=0, plein) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${plein ? `fill="${k.s}"` : `fill="none" stroke="${k.s}" stroke-width="${k.w}" stroke-linejoin="round"`}/>`;
const rayons = (k, cx, cy, r1, r2, n, a0=0) => Array.from({length:n}, (_, i) => { const t = a0 + i*2*Math.PI/n; return LT(k, `M${f2(cx+r1*Math.cos(t))} ${f2(cy+r1*Math.sin(t))}L${f2(cx+r2*Math.cos(t))} ${f2(cy+r2*Math.sin(t))}`); }).join('');
const engrenage = (k, cx, cy, r, n) => { let d = ''; for (let i = 0; i < n*4; i++) { const t = i*Math.PI/(n*2) - Math.PI/(n*4), rr = (i % 4 < 2) ? r : r*0.8; d += (i ? 'L' : 'M') + f2(cx + rr*Math.cos(t)) + ' ' + f2(cy + rr*Math.sin(t)); } return LT(k, d + 'Z') + LC(k, cx, cy, r*0.36); };

const PICTOS_LOGO = {
  medical: [
    ['Croix', k => LT(k, 'M42 24h16v18h18v16H58v18H42V58H24V42h18z')],
    ['Bâton d’Esculape', k => LT(k, 'M50 22v58') + LT(k, 'M58 30c-12 1-15 8-6 12s13 9 1 14-13 9-3 13') + LC(k, 59, 29, 2.6, true)],
    ['Dent', k => LT(k, 'M35 30c6-7 12-5 15-1 3-4 9-6 15 1 6 7 3 18 0 24-2 5-3 18-7 18-4 0-4-12-8-12s-4 12-8 12c-4 0-5-13-7-18-3-6-6-17 0-24z')],
    ['Cœur et tracé', k => LT(k, 'M50 74C31 61 24 51 24 41c0-8 6-14 13-14 6 0 10 4 13 8 3-4 7-8 13-8 7 0 13 6 13 14 0 10-7 20-26 33z') + LT(k, 'M30 50h10l4-8 6 15 5-11 3 4h12')],
    ['Œil', k => LT(k, 'M20 50c8-12 18-18 30-18s22 6 30 18c-8 12-18 18-30 18s-22-6-30-18z') + LC(k, 50, 50, 9) + LC(k, 50, 50, 3.5, true)],
    ['Pédiatrie', k => LC(k, 50, 54, 18) + LT(k, 'M43 37c1-7 10-10 14-4 2 3-1 6-4 5') + LT(k, 'M42 60c4 4 12 4 16 0') + LC(k, 43, 51, 2.4, true) + LC(k, 57, 51, 2.4, true)],
    ['Colonne vertébrale', k => [0,1,2,3].map(i => LR(k, 41 + (i%2 ? 3 : 0) - (i===3 ? 2 : 0), 22 + i*14, 18, 9, 4)).join('') + LT(k, 'M36 30l-6-3M64 30l6-3M38 58l-6 2M66 58l6 2')],
    ['Laboratoire', k => LT(k, 'M42 24h16M45 24v18L30 70c-2 4 0 6 4 6h32c4 0 6-2 4-6L55 42V24') + LT(k, 'M36 60h28') + LC(k, 46, 68, 2.2, true) + LC(k, 56, 66, 1.8, true)],
    ['Pharmacie', k => `<g transform="rotate(-38 50 50)">` + LR(k, 24, 39, 52, 22, 11) + LT(k, 'M50 39v22') + `</g>` + LT(k, 'M63 66h12M69 60v12')],
    ['Stéthoscope', k => LT(k, 'M34 24v14c0 10 7 17 16 17s16-7 16-17V24') + LT(k, 'M50 55v5c0 9 6 15 13 15s12-5 12-12v-6') + LC(k, 75, 52, 6) + LC(k, 34, 23, 2.4, true) + LC(k, 66, 23, 2.4, true)],
  ],
  transport: [
    ['Camion', k => LT(k, 'M18 40h38v26H18zM56 48h14l9 10v8H56') + LC(k, 31, 68, 6) + LC(k, 67, 68, 6)],
    ['Route', k => LT(k, 'M36 78L46 24M64 78L54 24') + LT(k, 'M50 30v6M50 44v8M50 60v12')],
    ['Vitesse', k => LT(k, 'M34 50h36M58 36l14 14-14 14') + LT(k, 'M22 40h12M18 60h14')],
    ['Roue', k => LC(k, 50, 50, 24) + LC(k, 50, 50, 7) + rayons(k, 50, 50, 10, 21, 6)],
    ['Colis', k => LT(k, 'M50 24l25 12v28L50 76 25 64V36zM25 36l25 12 25-12M50 48v28M37 30l25 12')],
    ['Itinéraire', k => LT(k, 'M50 78s-20-20-20-35a20 20 0 0 1 40 0c0 15-20 35-20 35z') + LC(k, 50, 43, 7)],
    ['Conteneur', k => LR(k, 20, 34, 60, 32, 2) + [30,40,50,60,70].map(x => LT(k, `M${x} 40v20`)).join('')],
    ['Globe', k => LC(k, 50, 48, 24) + LT(k, 'M26 48h48M50 24c-10 12-10 36 0 48M50 24c10 12 10 36 0 48') + LT(k, 'M20 70c14 8 44 8 60-6M74 58l6 6-8 3')],
  ],
  btp: [
    ['Maison', k => LT(k, 'M22 50L50 26l28 24M30 44v32h40V44') + LT(k, 'M44 76V60h12v16')],
    ['Grue', k => LT(k, 'M34 78V24M30 78h12M34 24h42M34 34l12-10M42 24l-8 10M68 24v18') + LT(k, 'M64 42h8v8h-8z')],
    ['Briques', k => LR(k, 22, 26, 26, 14, 1) + LR(k, 52, 26, 26, 14, 1) + LR(k, 22, 44, 12, 14, 1) + LR(k, 38, 44, 24, 14, 1) + LR(k, 66, 44, 12, 14, 1) + LR(k, 22, 62, 26, 14, 1) + LR(k, 52, 62, 26, 14, 1)],
    ['Casque', k => LT(k, 'M22 64h56M28 64c0-15 9-26 22-26s22 11 22 26M50 38v-6M42 40v12M58 40v12')],
    ['Truelle', k => LT(k, 'M42 58l20-28 14 14-28 20z') + LT(k, 'M42 58l-12 12M26 74l6-6')],
    ['Équerre', k => LT(k, 'M26 76V26l50 50z') + LT(k, 'M34 66V46l20 20z') + LT(k, 'M26 36h5M26 46h5M26 56h5')],
    ['Immeubles', k => LT(k, 'M22 76V42h16v34M38 76V26h20v50M58 76V48h20v28M18 76h64') + [32,40,48,56].map(y => LT(k, `M44 ${y}h8`)).join('')],
    ['Pont', k => LT(k, 'M18 66h64M24 66c0-15 12-26 26-26s26 11 26 26M34 66V52M66 66V52M50 66V40')],
  ],
  restaurant: [
    ['Couverts', k => LT(k, 'M34 24v14M40 24v14M46 24v14M34 38c0 6 12 6 12 0M40 42v34') + LT(k, 'M64 24c-7 7-7 23 0 28v24')],
    ['Toque', k => LT(k, 'M34 58c-8 0-12-6-12-12s6-12 12-10c2-8 8-12 16-12s14 4 16 12c6-2 12 4 12 10s-4 12-12 12zM36 58v14h28V58')],
    ['Cloche', k => LT(k, 'M22 66h56M27 66c0-14 10-25 23-25s23 11 23 25M50 41v-5M45 35h10M18 73h64')],
    ['Café', k => LT(k, 'M28 44h36v12c0 10-8 18-18 18s-18-8-18-18zM64 47h4c4 0 7 3 7 6s-3 7-7 7h-4') + LT(k, 'M40 34c-2-4 2-6 0-10M52 34c-2-4 2-6 0-10')],
    ['Olivier', k => LT(k, 'M26 74C38 58 52 42 74 28') + [[38,58,-40],[48,47,-40],[58,38,-40],[44,64,50],[54,52,50],[64,42,50]].map(([x,y,r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.4" transform="rotate(${r} ${x} ${y})" fill="none" stroke="${k.s}" stroke-width="${k.w*0.8}"/>`).join('') + LC(k, 70, 36, 3.4, true)],
    ['Poisson', k => LT(k, 'M20 50c10-12 26-16 40-8l14-9v34l-14-9c-14 8-30 4-40-8z') + LC(k, 34, 47, 2.6, true)],
    ['Grill', k => LT(k, 'M50 78c-12 0-20-8-20-18 0-12 10-16 12-28 6 6 8 12 8 17 2-4 6-8 6-14 8 8 14 16 14 25 0 10-8 18-20 18z')],
    ['Couscous', k => LT(k, 'M22 52h56c0 14-12 24-28 24S22 66 22 52z') + LT(k, 'M30 52c2-9 10-14 20-14s18 5 20 14') + LT(k, 'M44 30c-2-3 2-5 0-8M56 30c-2-3 2-5 0-8')],
  ],
  commerce: [
    ['Sac', k => LT(k, 'M26 40h48l-4 36H30zM40 40v-6c0-6 4-10 10-10s10 4 10 10v6')],
    ['Boutique', k => LT(k, 'M24 40l4-14h44l4 14c0 5-4 8-8 8s-8-3-8-8c0 5-4 8-8 8s-8-3-8-8c0 5-4 8-8 8s-8-3-8-8z') + LT(k, 'M28 48v26h44V48M44 74V60h12v14')],
    ['Étiquette', k => LT(k, 'M26 28h24l26 26-22 22-26-26z') + LC(k, 37, 39, 4)],
    ['Panier', k => LT(k, 'M22 46h56l-7 28H29zM36 46l9-18M64 46l-9-18M38 54v12M50 54v12M62 54v12')],
    ['Cadeau', k => LT(k, 'M28 46h44v28H28zM24 36h52v10H24zM50 36v38') + LT(k, 'M50 36c-4-10-16-10-14-2 1 4 14 2 14 2zM50 36c4-10 16-10 14-2-1 4-14 2-14 2z')],
    ['Diamant', k => LT(k, 'M34 28h32l12 14-28 34-28-34zM22 42h56M42 28l-6 14 14 34 14-34-6-14')],
    ['Chariot', k => LT(k, 'M18 28h10l8 32h34l7-22H32') + LC(k, 41, 70, 4.5) + LC(k, 65, 70, 4.5)],
    ['Étoile', k => LT(k, 'M50 22l8 16 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2z')],
  ],
  auto: [
    ['Voiture', k => LT(k, 'M18 62v-9l9-2 8-12h26l11 12 10 2v9H18zM39 39v12M27 51h46') + LC(k, 33, 62, 6) + LC(k, 67, 62, 6)],
    ['Clé', k => LT(k, 'M64 24a13 13 0 0 0-12 18L27 67a5 5 0 0 0 7 7l25-25a13 13 0 0 0 18-11l-8 4-7-7 4-8z')],
    ['Jante', k => LC(k, 50, 50, 25) + LC(k, 50, 50, 8) + Array.from({length:5}, (_, i) => { const t = i*2*Math.PI/5 - Math.PI/2; return LT(k, `M${f2(50+9*Math.cos(t))} ${f2(50+9*Math.sin(t))}Q${f2(50+18*Math.cos(t+0.35))} ${f2(50+18*Math.sin(t+0.35))} ${f2(50+23*Math.cos(t+0.2))} ${f2(50+23*Math.sin(t+0.2))}`); }).join('')],
    ['Volant', k => LC(k, 50, 50, 25) + LC(k, 50, 54, 7) + LT(k, 'M25 50c8 2 14 4 18 4M75 50c-8 2-14 4-18 4M50 61v14')],
    ['Engrenage', k => engrenage(k, 50, 50, 26, 8)],
    ['Compteur', k => LT(k, 'M24 64a26 26 0 1 1 52 0') + rayons(k, 50, 64, 20, 25, 7, Math.PI) + LT(k, 'M50 64l15-16') + LC(k, 50, 64, 3.5, true)],
    ['Piston', k => LR(k, 36, 22, 28, 20, 3) + LT(k, 'M36 30h28M36 36h28M50 42l-6 18') + LC(k, 44, 66, 8)],
    ['Électrique', k => LR(k, 24, 34, 48, 30, 4) + LT(k, 'M72 44h6v10h-6') + LT(k, 'M50 38l-8 12h10l-6 12')],
  ],
  beaute: [
    ['Ciseaux', k => LT(k, 'M40 58L70 26M56 58L30 26') + LC(k, 36, 66, 8) + LC(k, 60, 66, 8)],
    ['Peigne', k => LR(k, 22, 34, 56, 10, 3) + [28,35,42,49,56,63,70].map(x => LT(k, `M${x} 44v24`)).join('')],
    ['Miroir', k => LC(k, 50, 42, 19) + LT(k, 'M50 61v15M42 77h16') + LT(k, 'M40 36c2-5 6-8 10-8')],
    ['Lotus', k => LT(k, 'M50 72c-8-8-10-20 0-34 10 14 8 26 0 34zM50 72c-14 0-24-10-24-22 12 0 20 8 24 22zM50 72c14 0 24-10 24-22-12 0-20 8-24 22z') + LT(k, 'M30 76h40')],
    ['Parfum', k => LR(k, 32, 44, 36, 32, 6) + LR(k, 43, 34, 14, 10, 2) + LT(k, 'M50 34v-8M45 26h10') + LT(k, 'M40 54c4-4 10-4 14 0')],
    ['Cils', k => LT(k, 'M24 46c8 12 44 12 52 0') + LT(k, 'M30 53l-5 7M40 57l-2 8M50 58v8M60 57l2 8M70 53l5 7')],
    ['Rouge à lèvres', k => LR(k, 38, 52, 24, 24, 2) + LT(k, 'M41 52V38l18-10v24') + LT(k, 'M38 62h24')],
    ['Galets', k => `<ellipse cx="50" cy="68" rx="24" ry="8" fill="none" stroke="${k.s}" stroke-width="${k.w}"/><ellipse cx="50" cy="51" rx="17" ry="6.5" fill="none" stroke="${k.s}" stroke-width="${k.w}"/><ellipse cx="50" cy="37" rx="11" ry="5" fill="none" stroke="${k.s}" stroke-width="${k.w}"/>` + LT(k, 'M56 28c2-6 8-8 12-6-2 6-8 8-12 6z')],
  ],
  conseil: [
    ['Mallette', k => LR(k, 22, 38, 56, 36, 4) + LT(k, 'M40 38v-8h20v8M22 54h56M46 54v6h8v-6')],
    ['Croissance', k => LT(k, 'M22 76h56M30 70V60M42 70V52M54 70V44M66 70V36') + LT(k, 'M26 50l14-10 12 6 20-18M64 28h8v8')],
    ['Cible', k => LC(k, 46, 54, 22) + LC(k, 46, 54, 13) + LC(k, 46, 54, 4, true) + LT(k, 'M46 54l26-26M66 26h8v8')],
    ['Idée', k => LT(k, 'M41 62c-7-4-11-11-11-19a20 20 0 0 1 40 0c0 8-4 15-11 19v8H41zM43 76h14') + LT(k, 'M44 50l6 6 6-6')],
    ['Puzzle', k => LT(k, 'M28 32h14c-2-8 14-8 12 0h14v14c8-2 8 14 0 12v14H54c2 8-14 8-12 0H28V58c8 2 8-14 0-12z')],
    ['Boussole', k => LC(k, 50, 50, 25) + LT(k, 'M50 30l7 20-7 20-7-20z') + LF(k, 'M50 30l7 20H43z')],
    ['Escalier', k => LT(k, 'M22 76h14V64h14V52h14V40h14') + LT(k, 'M74 40V22l9 4-9 4')],
    ['Dialogue', k => LT(k, 'M22 30h34v22H36l-8 8v-8h-6zM62 44h16v20h-5v7l-8-7H50V56')],
  ],
  informatique: [
    ['Écran', k => LR(k, 20, 28, 60, 36, 3) + LT(k, 'M42 64v8M32 74h36')],
    ['Code', k => LT(k, 'M38 34L22 50l16 16M62 34l16 16-16 16M55 28L45 72')],
    ['Circuit', k => LT(k, 'M24 30h20l10 10v30M76 40H62l-8 8M24 70h16l8-8') + LC(k, 24, 30, 4) + LC(k, 76, 40, 4) + LC(k, 24, 70, 4) + LC(k, 54, 72, 4)],
    ['Nuage', k => LT(k, 'M34 66c-8 0-13-6-13-12s5-12 13-11c2-9 9-15 18-15 10 0 17 7 18 16 6 0 11 5 11 11s-5 11-11 11z') + LT(k, 'M50 60V46M43 52l7-7 7 7')],
    ['Curseur', k => LT(k, 'M32 22l34 32-15 2 9 19-7 3-9-19-12 10z')],
    ['Puce', k => LR(k, 32, 32, 36, 36, 4) + LR(k, 42, 42, 16, 16, 2) + [40,50,60].map(v => LT(k, `M${v} 32v-8M${v} 68v8M32 ${v}h-8M68 ${v}h8`)).join('')],
    ['Réseau', k => LT(k, 'M50 30L30 66M50 30l20 36M30 66h40M50 30v18') + LC(k, 50, 28, 6) + LC(k, 28, 68, 6) + LC(k, 72, 68, 6) + LC(k, 50, 50, 4, true)],
    ['Mobile', k => LR(k, 35, 22, 30, 56, 5) + LT(k, 'M46 70h8')],
  ],
  avocat: [
    ['Balance', k => LT(k, 'M50 24v50M36 76h28M26 34h48') + LT(k, 'M26 34l-8 18h16zM74 34l-8 18h16z') + LC(k, 50, 24, 3, true)],
    ['Colonne', k => LT(k, 'M30 26h40M34 32h32M36 32v40M44 32v40M56 32v40M64 32v40M32 72h36M28 78h44')],
    ['Plume', k => LT(k, 'M30 74C34 50 50 30 72 24c-4 22-20 38-36 42') + LT(k, 'M30 74l16-18M40 54l8 2M46 46l8 2')],
    ['Sceau', k => `<path d="${Array.from({length:24}, (_, i) => { const t = i*Math.PI/12, r = i%2 ? 22 : 26; return (i ? 'L' : 'M') + f2(50+r*Math.cos(t)) + ' ' + f2(50+r*Math.sin(t)); }).join('')}Z" fill="none" stroke="${k.s}" stroke-width="${k.w}" stroke-linejoin="round"/>` + LC(k, 50, 50, 14)],
    ['Maillet', k => `<g transform="rotate(-40 50 44)">` + LR(k, 34, 30, 32, 14, 3) + LT(k, 'M50 44v24') + `</g>` + LT(k, 'M30 76h34')],
    ['Code civil', k => LT(k, 'M50 34c-8-6-18-6-28-4v40c10-2 20-2 28 4 8-6 18-6 28-4V30c-10-2-20-2-28 4zM50 34v40')],
    ['Fronton', k => LT(k, 'M20 40L50 22l30 18zM26 46v24M38 46v24M50 46v24M62 46v24M74 46v24M20 76h60')],
    ['Parchemin', k => LT(k, 'M32 26h36c4 0 6 3 6 6v40c0 4-3 6-6 6H30M32 26c-4 0-6 3-6 6s2 6 6 6h4M30 78c-4 0-6-3-6-6s2-6 6-6h4') + LT(k, 'M44 42h20M44 52h20M44 62h12')],
  ],
  agriculture: [
    ['Feuille', k => LT(k, 'M26 74c0-26 16-46 48-48-2 30-20 48-48 48zM26 74l28-28')],
    ['Épi de blé', k => LT(k, 'M50 78V26') + [32,42,52,62].map(y => `<ellipse cx="43" cy="${y}" rx="7" ry="4" transform="rotate(-35 43 ${y})" fill="none" stroke="${k.s}" stroke-width="${k.w*0.85}"/><ellipse cx="57" cy="${y}" rx="7" ry="4" transform="rotate(35 57 ${y})" fill="none" stroke="${k.s}" stroke-width="${k.w*0.85}"/>`).join('')],
    ['Tracteur', k => LT(k, 'M30 58V36h18l6 14h14v12M48 36v14') + LC(k, 34, 64, 11) + LC(k, 68, 68, 7)],
    ['Soleil sur les champs', k => LT(k, 'M30 52a20 20 0 0 1 40 0') + rayons(k, 50, 52, 25, 31, 5, Math.PI*1.17) + LT(k, 'M18 60h64M24 68h52M32 76h36')],
    ['Olivier', k => LT(k, 'M50 78V52M50 60l-10-8M50 56l10-8') + LC(k, 50, 38, 18) + LC(k, 42, 36, 3, true) + LC(k, 56, 32, 3, true) + LC(k, 54, 44, 3, true)],
    ['Irrigation', k => LT(k, 'M50 22c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30z') + LT(k, 'M50 78V62M50 70c-6-2-10-6-10-10M50 66c6-2 10-6 10-10')],
    ['Arbre', k => LT(k, 'M50 78V46M50 58l-10-8M50 54l9-7') + LT(k, 'M30 46c-6-12 4-24 14-22 2-6 10-8 14-4 8-2 16 8 12 16 6 6 0 16-8 14-4 6-26 6-32-4z')],
    ['Abeille', k => `<ellipse cx="50" cy="56" rx="14" ry="18" fill="none" stroke="${k.s}" stroke-width="${k.w}"/>` + LT(k, 'M37 52h26M37 62h26M50 38l-4-8M54 38l4-8') + `<ellipse cx="36" cy="38" rx="10" ry="6" transform="rotate(-25 36 38)" fill="none" stroke="${k.s}" stroke-width="${k.w}"/><ellipse cx="64" cy="38" rx="10" ry="6" transform="rotate(25 64 38)" fill="none" stroke="${k.s}" stroke-width="${k.w}"/>`],
  ],
};

/* Habillages de style. g = fonction du pictogramme ; c, a = couleurs ; t = textes (initiales, lettre arabe) */
const echelle = (s, svg) => `<g transform="translate(50 50) scale(${s}) translate(-50 -50)">${svg}</g>`;
const LOGO_STYLES = {
  silhouette:{nom:'Silhouette', dessin:(g, c, a) => (a !== c ? `<circle cx="61" cy="41" r="31" fill="${a}" fill-opacity=".9"/>` : '') + echelle(1.04, g({s:c, w:6}))},
  picto:    {nom:'Pictogramme', dessin:(g, c, a) => `<rect x="5" y="5" width="90" height="90" rx="24" fill="${c}"/>` + echelle(0.78, g({s:'#ffffff', w:6.4}))},
  rond:     {nom:'Pictogramme', dessin:(g, c, a) => `<circle cx="50" cy="50" r="45" fill="${c}"/><circle cx="50" cy="50" r="39.5" fill="none" stroke="#ffffff" stroke-width="2.2"/>` + echelle(0.66, g({s:'#ffffff', w:7}))},
  trait:    {nom:'Trait fin', dessin:(g, c, a) => `<circle cx="50" cy="50" r="45" fill="none" stroke="${a}" stroke-width="2.6"/>` + echelle(0.8, g({s:c, w:4}))},
  trait2:   {nom:'Trait fin', dessin:(g, c, a) => echelle(1.05, g({s:c, w:3.4})) + `<circle cx="80" cy="22" r="4.5" fill="${a}"/>`},
  geo:      {nom:'Géométrique', dessin:(g, c, a) => { const p = Array.from({length:6}, (_, i) => { const t = Math.PI/6 + i*Math.PI/3; return f2(50+47*Math.cos(t)) + ',' + f2(50+47*Math.sin(t)); }).join(' ');
              return `<polygon points="${p}" fill="${c}"/><path d="M50 3L90.7 26.5V50H50z" fill="${a}"/>` + echelle(0.66, g({s:'#ffffff', w:7})); }},
  geo2:     {nom:'Géométrique', dessin:(g, c, a) => `<path d="M50 4L96 50 50 96 4 50z" fill="${c}"/><path d="M50 4L96 50H50z" fill="${a}"/>` + echelle(0.56, g({s:'#ffffff', w:8}))},
  embleme:  {nom:'Emblème', dessin:(g, c, a) => `<path d="M50 4l38 12v30c0 24-16 40-38 50C28 86 12 70 12 46V16z" fill="${c}"/><path d="M50 12l31 10v24c0 20-13 33-31 42C32 79 19 66 19 46V22z" fill="none" stroke="${a}" stroke-width="2.6"/>`
              + `<g transform="translate(0 -3)">${echelle(0.6, g({s:'#ffffff', w:7.4}))}</g>`},
  prestige: {nom:'Prestige', dessin:(g, c, a) => `<circle cx="50" cy="50" r="46" fill="none" stroke="${c}" stroke-width="2.4"/><circle cx="50" cy="50" r="40.5" fill="none" stroke="${a}" stroke-width="4"/>`
              + [0,1,2,3].map(i => { const t = i*Math.PI/2 - Math.PI/4; return `<path d="M${f2(50+43.3*Math.cos(t))} ${f2(50+43.3*Math.sin(t)-2.6)}l2.6 2.6-2.6 2.6-2.6-2.6z" fill="${c}"/>`; }).join('') + echelle(0.62, g({s:c, w:5.2}))},
  mono:     {nom:'Monogramme', dessin:(g, c, a, t) => `<rect x="7" y="7" width="86" height="86" fill="none" stroke="${c}" stroke-width="2.6"/><rect x="13" y="13" width="74" height="74" fill="none" stroke="${a}" stroke-width="2.2"/>`
              + `<g transform="translate(0 -26)">${echelle(0.3, g({s:a, w:9}))}</g>` + `<text x="50" y="74" font-family="${PF}" font-size="${t.ini.length > 1 ? 34 : 42}" font-weight="700" text-anchor="middle" fill="${c}" letter-spacing="1">${ESC(t.ini)}</text>`},
  arabe:    {nom:'Calligraphie arabe', dessin:(g, c, a, t) => `<g fill="none" stroke="${a}" stroke-width="2.6" stroke-linejoin="round"><rect x="17" y="17" width="66" height="66"/><rect x="17" y="17" width="66" height="66" transform="rotate(45 50 50)"/></g>`
              + `<text x="50" y="62" font-family="'Reem Kufi', 'Noto Kufi Arabic', 'Amiri', sans-serif" font-size="38" font-weight="700" text-anchor="middle" fill="${c}" direction="rtl">${ESC(t.lettre)}</text>`
              + `<circle cx="50" cy="86" r="10.5" fill="${c}"/><circle cx="50" cy="86" r="8" fill="none" stroke="#ffffff" stroke-width="1.4"/><g transform="translate(0 36)">${echelle(0.15, g({s:'#ffffff', w:14}))}</g>`},
};
const NOMS_STYLES = {silhouette:'Silhouette', picto:'Pictogramme', trait:'Trait fin', geo:'Géométrique', embleme:'Emblème', prestige:'Prestige', mono:'Monogramme', arabe:'Calligraphie arabe'};
const famille = (st) => ({rond:'picto', trait2:'trait', geo2:'geo'})[st] || st;
const ORDRE_STYLES = ['picto','trait','geo','embleme','prestige','mono','arabe','geo2','rond','trait2'];

/* Catalogue : chaque pictogramme reçoit un style différent (ordre tournant), numérotation continue */
const LOGOS = [];
const BASE7 = ['picto','trait','geo','embleme','prestige','mono','arabe'], EXTRA3 = ['geo2','rond','trait2'];
Object.entries(PICTOS_LOGO).forEach(([met, liste], im) => {
  const r = im % 7, styles = BASE7.slice(r).concat(BASE7.slice(0, r)).concat(liste.length > 8 ? EXTRA3 : [EXTRA3[im % 3]]);
  liste.forEach(([nom, g], i) => {
  const st = styles[i % styles.length];
  LOGOS.push({id:'L' + String(LOGOS.length + 1).padStart(3, '0'), metier:met, nom, style:st, famille:famille(st), g});
  }); });
/* v21 : 99 symboles pleins (11 métiers × 9), à la suite des 90 premiers ; chaque symbole reçoit un style, un sur trois en Silhouette */
const STYLES_IA = ['silhouette','picto','embleme','silhouette','rond','prestige','geo','silhouette','trait'];
Object.entries(window.LOGOS_IA || {}).forEach(([met, liste], im) => { if (!PICTOS_LOGO[met]) return;
  liste.forEach(([nom, d], i) => { const st = STYLES_IA[(i + im) % STYLES_IA.length], g = (k) => `<path d="${d}" fill="${k.s}" fill-rule="evenodd"/>`;
    LOGOS.push({id:'L' + String(LOGOS.length + 1).padStart(3, '0'), metier:met, nom, style:st, famille:famille(st), g, plein:true}); }); });
const LOGO_PAR_ID = Object.fromEntries(LOGOS.map(l => [l.id, l]));

/* Lettre arabe de la société (on saute « ال »), sinon celle du métier */
function lettreArabe(f){
  const s = String(f.societe_ar || f.nom_ar || '').replace(/[ًٌٍَُِّْـ]/g, '').trim();
  const mots = s.split(/\s+/).filter(Boolean); let m = mots.find(w => !/^(مكتب|عيادة|شركة|مؤسسة|مطعم|مركز|د\.|الأستاذ|الدكتور)$/.test(w)) || mots[0] || '';
  m = m.replace(/^ال/, ''); const l = [...m].find(ch => !/[اأإآء]/.test(ch));
  return l || 'ت';
}
/* Le logo complet : symbole seul, ou avec le nom à côté, ou dessous */
const COMPOS = {seul:'Symbole seul', cote:'Nom à côté', dessous:'Nom dessous'};
function logoBase(id, compo, f, c, a, mono){
  const L = LOGO_PAR_ID[id]; if (!L) return null; if (mono) a = c;   // v21 : logo en une seule couleur
  const t = {ini: (initiales(f) || 'TC').slice(0, 2), lettre: lettreArabe(f)};
  const sym = LOGO_STYLES[L.style].dessin(L.g, c, a, t);
  const nom = String(f.societe || f.nom || '').trim(), act = String(f.activite || '').trim(), ar = L.style === 'arabe' && f.societe_ar ? f.societe_ar : '';
  const ffn = ['prestige','mono','embleme'].includes(L.famille) ? PF : MS;
  if (compo === 'cote') return {W:340, H:100, svg: sym
    + tc(114, ar ? 46 : 56, nom, 27, {ff:ffn, w:700, fill:c, max:222}) + (ar ? ar_txt(336, 80, ar, 24, c) : tc(116, 80, maj(act), 12.5, {w:600, ls:2, fill:a === c ? c : a, max:220}))};
  if (compo === 'dessous') return {W:220, H:150, svg: `<g transform="translate(60 0)">${sym}</g>`
    + tc(110, 128, nom, 21, {ff:ffn, w:700, fill:c, anchor:'middle', max:212}) + (ar ? ar_txt(110, 146, ar, 15, c, 'middle') : tc(110, 145, maj(act), 9.5, {w:600, ls:1.6, fill:a === c ? c : a, anchor:'middle', max:212}))};
  return {W:100, H:100, svg: sym};
}
const ar_txt = (x, y, t, s, fill, anchor='end') => `<text x="${x}" y="${y}" font-family="'Cairo', 'Tajawal', sans-serif" font-size="${s}" font-weight="700" text-anchor="${anchor}" fill="${fill}" direction="rtl">${ESC(t)}</text>`;
const estLogoBase = (v) => typeof v === 'string' && v.startsWith('base:');
const lireLogoBase = (v) => { const [, id, compo, coul] = String(v).split(':'); return {id, compo: COMPOS[compo] ? compo : 'seul', mono: coul === 'mono'}; };
const valeurLogo = (id, compo, mono) => 'base:' + id + ':' + compo + (mono ? ':mono' : '');
/* Dans un modèle : le logo de base est dessiné directement (vectoriel, polices du site) dans le cadre prévu pour le logo */
function logoBaseDans(f, x, y, w, h){
  const {id, compo, mono} = lireLogoBase(f.logo), [c, a] = String(f.teinte || '#12151A|#B08D57').split('|');
  const d = logoBase(id, 'seul', f, c, a || c, mono); if (!d) return '';   // sur les imprimés : le symbole (le nom est déjà écrit par le modèle)
  return `<svg x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" viewBox="0 0 ${d.W} ${d.H}" preserveAspectRatio="xMidYMid meet" overflow="visible">${d.svg}</svg>`;
}

function textes(metier, champs, logoClient){
  const ex = (METIERS[metier] && METIERS[metier].exemple) || METIERS.transport.exemple;
  const f = {...COMMUN, ...ex, picto:(METIERS[metier]||{}).picto || null};
  Object.entries(champs || {}).forEach(([k,v]) => { if (typeof v === 'string') f[k] = v.trim(); });
  f.logo = logoClient || null;
  return f;
}
/* 13 déc. 2026 — Fichiers envoyés à l'atelier : jamais de texte d'exemple.
   Un champ que le client n'a pas rempli reste vide (le modèle ne dessine rien à sa place). */
function viderExemples(f, champs){ const c = champs || {};
  for (const k of Object.keys(f)) if (k !== 'picto' && k !== 'logo' && typeof f[k] === 'string' && !(typeof c[k] === 'string' && c[k].trim())) f[k] = '';
  return f; }
const CHAMPS_CONTENU = ['evenement','tirage','lots','prix_billet','carte','texte','valeur','produit_nom','titre_doc'];
/* Champs indispensables avant de commander : le nom principal du produit et ses textes de contenu */
function champsManquants(prod, champs){
  const P = PRODUITS[prod]; if (!P) return [];
  const pr = (memo.propres && memo.propres[prod] && memo.propres[prod].textes) || {}, c = champs || {};
  const req = [P.principal].concat((P.champs || []).filter(k => CHAMPS_CONTENU.includes(k)));
  return [...new Set(req)].filter(k => k && (memo.propres?.[prod]?.masques?.includes(k)||(!String(c[k] || '').trim() && !String(pr[k] || '').trim())));
}
/* Nom lisible d'une couleur (#1B3A8A -> « bleu (#1B3A8A) ») pour les récapitulatifs et WhatsApp */
function nomCouleur(hex){ const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim()); if (!m) return String(hex || '');
  const n = parseInt(m[1], 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let nom;
  if (l < .13) nom = 'noir'; else if (l > .93) nom = 'blanc'; else if (d < .08 || d / (1 - Math.abs(2 * l - 1)) < .12) nom = l < .45 ? 'gris foncé' : 'gris';
  else { let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
    nom = h < 15 || h >= 345 ? 'rouge' : h < 40 ? 'orange' : h < 55 ? (l < .45 ? 'brun doré' : 'doré') : h < 70 ? 'jaune' : h < 160 ? 'vert' : h < 195 ? 'turquoise' : h < 255 ? 'bleu' : h < 295 ? 'violet' : 'rose';
    if (l < .36 && nom === 'bleu') nom = 'bleu marine'; else if (l < .3 && nom !== 'brun doré') nom += ' foncé'; }
  return nom + ' (#' + m[1].toUpperCase() + ')'; }
const nomsCouleurs = (c) => [...new Set(String(c || '').split('|').filter(Boolean))].map(nomCouleur).join(' + ');

/* ============ 12 déc. 2026 — Textes propres à un produit ============
   Masquer ou changer une ligne sur un seul produit (ex. pas d'e-mail sur l'enveloppe),
   sans toucher aux autres imprimés. Gardé dans memo.propres[produit] = {masques:[], textes:{}}. */
function appliquerPropres(prod, f){
  const p = (typeof memo !== 'undefined' && memo.propres && memo.propres[prod]) || null; if (!p) return f;
  (p.masques || []).forEach(k => { f[k] = ''; });
  Object.entries(p.textes || {}).forEach(([k,v])=>{if(String(v||'').trim() && !p.masques?.includes(k)) f[k]=String(v).trim()});
  return f;
}
function textePropres(prod){
  const p = memo.propres && memo.propres[prod]; if (!p) return '';
  const L = [...(p.masques || []).map(c => '- ' + (CHAMPS[c] || c) + ' : masqué sur ce produit'),
    ...Object.entries(p.textes || {}).filter(([, v]) => (v || '').trim()).map(([c, v]) => '- ' + (CHAMPS[c] || c) + ' : « ' + v.trim() + ' » sur ce produit')];
  return L.length ? '\n\nRéglages propres à ce produit :\n' + L.join('\n') : '';
}
const estEco = (e) => !!(e && e.design && e.design.style === 'eco');
/* ============ v21 : police et réglages d'écriture choisis par le client (5 déc. 2026) ============
   Appliqués après le dessin, sur tous les produits : police française, police arabe, gras et italique (nom et titres),
   couleur du texte, espacement des lettres, interligne et alignement des blocs de texte.
   Tout est sur « Auto » par défaut : le modèle reste alors exactement tel que dessiné. */
Object.assign(POLICES, {
  bodoni:"'Bodoni Moda', Didot, 'Times New Roman', serif", marcellus:"'Marcellus', Georgia, serif", tenor:"'Tenor Sans', Arial, sans-serif",
  pinyon:"'Pinyon Script', 'Brush Script MT', cursive", ruqaa:"'Aref Ruqaa', 'Times New Roman', serif", naskh:"'Noto Naskh Arabic', 'Times New Roman', serif",
  lalezar:"'Lalezar', Tahoma, sans-serif", harmattan:"'Harmattan', Tahoma, sans-serif"});
const TYPO_FR = [['auto','Celle du modèle'],['montserrat','Montserrat'],['poppins','Poppins'],['raleway','Raleway'],['josefin','Josefin Sans'],['oswald','Oswald'],['tenor','Tenor Sans'],
  ['playfair','Playfair'],['lora','Lora'],['baskerville','Baskerville'],['cormorant','Cormorant'],['cinzel','Cinzel'],['dmserif','DM Serif'],['bodoni','Bodoni'],['marcellus','Marcellus'],['pinyon','Pinyon Script']];
const TYPO_AR = [['auto','Celle du modèle'],['cairo','Cairo'],['tajawal','Tajawal'],['almarai','Almarai'],['changa','Changa'],['kufi','Noto Kufi'],['reemkufi','Reem Kufi'],
  ['messiri','El Messiri'],['amiri','Amiri'],['naskh','Noto Naskh'],['ruqaa','Aref Ruqaa'],['lalezar','Lalezar'],['harmattan','Harmattan']];
const TYPO_DEF = {fr:'auto', ar:'auto', gras:false, ital:false, couleur:'auto', lettres:0, lignes:1, align:'auto'};
const TYPO = {...TYPO_DEF};
const TYPO_COULEURS = [['auto','Celles du modèle'],['noir','Noir'],['principale','Couleur principale'],['accent','Couleur d’accent']];
const TYPO_LETTRES = [[-0.02,'Serré'],[0,'Normal'],[0.06,'Large'],[0.14,'Très large']];
const TYPO_LIGNES = [[0.9,'Serré'],[1,'Normal'],[1.15,'Aéré'],[1.3,'Très aéré']];
const TYPO_ALIGN = [['auto','Celui du modèle'],['gauche','À gauche'],['centre','Centré'],['droite','À droite']];
const typoActive = () => Object.keys(TYPO_DEF).some(k => TYPO[k] !== TYPO_DEF[k]);
function typoResume(){
  if (!typoActive()) return '';
  const n = (L, v) => (L.find(x => x[0] === v) || [v, v])[1], r = [];
  if (TYPO.fr !== 'auto') r.push('police ' + n(TYPO_FR, TYPO.fr));
  if (TYPO.ar !== 'auto') r.push('police arabe ' + n(TYPO_AR, TYPO.ar));
  if (TYPO.gras) r.push('nom en gras'); if (TYPO.ital) r.push('nom en italique');
  if (TYPO.couleur !== 'auto') r.push('texte ' + n(TYPO_COULEURS, TYPO.couleur).toLowerCase());
  if (TYPO.lettres) r.push('lettres ' + n(TYPO_LETTRES, TYPO.lettres).toLowerCase());
  if (TYPO.lignes !== 1) r.push('interligne ' + n(TYPO_LIGNES, TYPO.lignes).toLowerCase());
  if (TYPO.align !== 'auto') r.push('alignement ' + n(TYPO_ALIGN, TYPO.align).toLowerCase());
  return ' · ' + r.join(', ');
}
const TYPO_LUM = (h) => { h = String(h || '').trim(); if (!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(h)) return 255; if (h.length === 4) h = '#' + [...h.slice(1)].map(x => x + x).join('');
  const v = [1,3,5].map(i => parseInt(h.substr(i, 2), 16)); return 0.2126*v[0] + 0.7152*v[1] + 0.0722*v[2]; };
function appliquerTypo(d, couleur, eco){
  if (!d || !d.svg || !typoActive()) return d;
  const [c, a] = String(couleur || '').split('|'), lisA = a && /^#/.test(a) ? lisible(a) : c;
  const RX = /<text\b([^>]*)>([\s\S]*?)<\/text>/g, at = (s, k) => { const m = s.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const items = []; let m;
  while ((m = RX.exec(d.svg))) {
    const attrs = m[1], corps = m[2], brut = corps.replace(/<[^>]+>/g, '');
    if (/^(VOTRE|LOGO ICI)$/.test(brut.trim())) continue;
    const s = parseFloat(at(attrs, 'font-size')), x = parseFloat(at(attrs, 'x')), y = parseFloat(at(attrs, 'y'));
    if (!(s > 0) || isNaN(x) || isNaN(y) || /transform=/.test(attrs)) { items.push({deb:m.index, fin:m.index + m[0].length, attrs, corps, fige:true}); continue; }
    items.push({deb:m.index, fin:m.index + m[0].length, attrs, corps, s, x, y, anc:at(attrs, 'text-anchor') || 'start', ar:/&#x202B;|[؀-ۿ]/.test(corps), long:brut.length, tl:parseFloat(at(attrs, 'textLength')) || 0});
  }
  const vivants = items.filter(t => !t.fige);
  if (!vivants.length) return d;
  const sMax = Math.max(...vivants.map(t => t.s));
  // blocs : textes d'une même colonne (même x, même ancrage) qui se suivent de près
  const cols = new Map();
  for (const t of vivants) { const k = t.anc + '|' + t.x.toFixed(1); if (!cols.has(k)) cols.set(k, []); cols.get(k).push(t); }
  const blocs = [];
  for (const L of cols.values()) { L.sort((p, q) => p.y - q.y); let b = [L[0]];
    for (let i = 1; i < L.length; i++) { const dy = L[i].y - L[i-1].y; if (dy > 0 && dy <= 2.6 * Math.max(L[i].s, L[i-1].s)) b.push(L[i]); else { blocs.push(b); b = [L[i]]; } }
    blocs.push(b); }
  const decal = [];   // rangées déplacées par l'interligne : on y emmène les pictogrammes (téléphone, e-mail…)
  for (const b of blocs) {
    if (b.length < 2) continue;
    if (TYPO.lignes !== 1) for (let i = 1; i < b.length; i++) { const ny = b[0].y + (b[i].y - b[0].y) * TYPO.lignes; decal.push({y:b[i].y, s:b[i].s, x:b[i].x, dy:ny - b[i].y}); b[i].ny = ny; }
    // alignement : seulement les blocs de 2 lignes et plus, sans colonne voisine sur les mêmes lignes (lettres T/E/W devant les coordonnées)
    if (TYPO.align === 'auto') continue;
    const voisins = vivants.some(t => !b.includes(t) && Math.abs(t.y - b[1].y) < .05 && Math.abs(t.x - b[0].x) < 14 * b[1].s);
    if (voisins) continue;
    const larg = (t) => t.tl || t.long * t.s * (t.ar ? 0.5 : 0.56) * (1 + TYPO.lettres);
    const W = Math.max(...b.map(larg)), x0 = b[0].anc === 'middle' ? b[0].x - W/2 : b[0].anc === 'end' ? b[0].x - W : b[0].x;
    const [anc, nx] = TYPO.align === 'gauche' ? ['start', x0] : TYPO.align === 'centre' ? ['middle', x0 + W/2] : ['end', x0 + W];
    for (const t of b) { t.nanc = anc; t.nx = nx; }
  }
  const pose = (attrs, k, v) => new RegExp('\\s' + k + '="').test(attrs) ? attrs.replace(new RegExp('(\\s' + k + '=")[^"]*"'), `$1${v}"`) : attrs + ` ${k}="${v}"`;
  let out = '', pos = 0;
  for (const t of items) {
    let attrs = t.attrs;
    const activeFont = /[؀-ۿ]/.test(t.corps) || t.ar ? TYPO.ar : TYPO.fr;
    if (!eco && activeFont !== 'auto' && POLICES[activeFont]) attrs=pose(attrs,'font-family',POLICES[activeFont].replace(/"/g,"'"));
    if (!t.fige) {
      const titre = t.s >= sMax * 0.62 && t.long > 2;
      if (titre && TYPO.gras) attrs = pose(attrs, 'font-weight', '700');
      if (titre && TYPO.ital && !t.ar) attrs = pose(attrs, 'font-style', 'italic');
      if (!eco && !d.encre && TYPO.couleur !== 'auto') { const fl = at(attrs, 'fill') || '#000000'; if (TYPO_LUM(fl) < 110) attrs = pose(attrs, 'fill', TYPO.couleur === 'noir' ? '#111111' : TYPO.couleur === 'principale' ? c : lisA); }
      if (TYPO.lettres && !t.ar) attrs = pose(attrs, 'letter-spacing', +((parseFloat(at(attrs, 'letter-spacing')) || 0) + TYPO.lettres * t.s).toFixed(3));
      if (t.ny != null) attrs = pose(attrs, 'y', +t.ny.toFixed(3));
      if (t.nanc) { attrs = pose(attrs, 'text-anchor', t.nanc); attrs = pose(attrs, 'x', +t.nx.toFixed(3)); }
    }
    out += d.svg.slice(pos, t.deb) + `<text${attrs}>${t.corps}</text>`; pos = t.fin;
  }
  out += d.svg.slice(pos);
  if (decal.length) {   // pictogrammes ronds (cercle + tracé) posés sur la même rangée qu'une ligne déplacée
    const trouve = (cx, cy) => decal.find(r => cy > r.y - 1.3 * r.s && cy < r.y + 0.4 * r.s && cx < r.x + 1 && cx > r.x - 10 * r.s);
    out = out.replace(/<circle cx="([-\d.]+)" cy="([-\d.]+)"/g, (z, cx, cy) => { const r = trouve(+cx, +cy); return r ? `<circle cx="${cx}" cy="${+(+cy + r.dy).toFixed(3)}"` : z; })
      .replace(/transform="translate\(([-\d.]+) ([-\d.]+)\) scale/g, (z, tx, ty) => { const r = trouve(+tx + 1, +ty + 1); return r ? `transform="translate(${tx} ${+(+ty + r.dy).toFixed(3)}) scale` : z; });
  }
  return {...d, svg: out};
}

/* Numéros de téléphone à imprimer sur ce produit (texte propre au produit, sinon texte commun) */
const telDe = (prod, e) => e.tc26Trial?.tel ?? (memo.propres?.[prod]?.masques?.includes('tel') ? '' : memo.propres?.[prod]?.textes?.tel || (e.champs || {}).tel || '');
function dessin(prod, design, e, face){ return TCTel.dessiner(telDe(prod, e), () => TC25.artwork(prod, design, e, face)); }
function dessinModele(prod, design, e, face){
  if (!design || design.style !== 'eco' || prod === 'carnets') return dessinBrut(prod, design, e, face);
  const c = String(e.couleur || '').split('|')[0] || ECO_COULEURS[0];
  for (const o of [SPEC_ENTETE.eco[design.nom], design.cfg]) if (o) { o.ff = ECO.fr; o.ffa = ECO.ar; }
  const d = dessinBrut(prod, design, {...e, couleur: c + '|' + (prod === 'cartes' && e.coul2 === 'oui' ? String(e.couleur).split('|')[1] || c : c), encre:'mono'}, face);
  return d;
}
function dessinBrut(prod, design, e, face){
  ECH_TEXTE = +(memo.taille || 1); ECH_REEL = 1;
  const f = textes(MEDICAL.includes(prod) && e.metier !== 'medical' ? 'medical' : e.metier, e.champs, e.logo); if (e.sansExemples) viderExemples(f, e.champs); appliquerPropres(prod, f);
  if (e.tc26Trial) Object.assign(f,e.tc26Trial);
  f.tel = TCTel.premier(f.tel);
  if (e.tc26Bundle && PRODUITS[prod].principal === 'nom' && f.nom === f.societe) {
    f.societe = '';
    if (f.nom_ar === f.societe_ar) f.societe_ar = '';
  }
  f.sansLogo = e.tc26HideLogo ?? !!memo.sansLogo;
  f.teinte = e.couleur;
  if(design.v28)TC28.fill(design,e,f); if (IMPS[prod]) return dessinImp(prod, design, e, face, f);
  if (prod === 'cartes' && e.sens === 'v') { const [c,a] = e.couleur.split('|'); return {W:MOTEUR_VERTICAL.W, H:MOTEUR_VERTICAL.H, svg: face === 'verso' ? MOTEUR_VERTICAL.verso(e.verso, design, f, c, a) : MOTEUR_VERTICAL.recto(design, f, c, a)}; }
  if (prod === 'cartes') { const [c,a] = e.couleur.split('|'); return {W:CW, H:CH, svg: `<rect width="${CW}" height="${CH}" fill="#fff"/>` + (face === 'verso' ? VERSOS[e.verso].dessin(f, c, a, design) : design.recto(f, c, a))}; }
  if (prod === 'entetes') { const [c,a] = e.couleur.split('|'); return {W:PW, H:PH, svg: design.page(f, c, a)}; }
  if (prod === 'chemises') { const [c,a] = e.couleur.split('|'), F = FMT_CHEMISE[e.format] || FMT_CHEMISE.A4; return {W:F.W, H:F.H, svg: faceChemise(design.cfg, (!face || face === 'recto') ? 'couverture' : face, F.nom, e.fond !== 'blanc')(f, c, a)}; }
  if (prod === 'enveloppes') { const [c,a] = e.couleur.split('|'); return {W:EW, H:EH, svg: deuxEncres(design.env(f, c, a), c, a) + (e.fenetre === 'oui' ? `<g class="repere"><rect x="${EW - 120}" y="${EH - 55}" width="100" height="35" rx="3" fill="#eaf1f5" stroke="#7d8a94" stroke-width="0.5" stroke-dasharray="2 1.5"/></g>` : '')}; }   // 2 encres au plus (calage)
  if (prod === 'blocs') { const [c,a0] = e.couleur.split('|'), fm = fmtBloc(e), F = BLOC_FMT[fm]; return {W:F.W, H:F.H, svg: design.pages[fm](f, c, e.encre === 'mono' ? c : a0, e.regle)}; }
  if (prod === 'fiches') { const [c,a0] = e.couleur.split('|'), a = e.encre === 'mono' ? c : a0, fc = (!face || face === 'recto') ? 'couverture' : face; return {W: fc === 'interieur' ? 2*FW : FW, H:FH, svg: faceFiche(design.cfg, fc, e.cols)(f, c, a)}; }
  if (prod === 'ordonnances' || prod === 'certificats') { const [c,a] = e.couleur.split('|'); return {W:OW, H:OH, svg: design.page(f, c, e.encre === 'mono' ? c : a)}; }
  return TC24.carnet(carnetSvg(design,e.doc,e.format,f,e.encreCarnet==='noir'?'#000000':e.couleur.split('|')[0],CarnetsTC.start(e)),e);
}
const enSvg = (d, w) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d.W} ${d.H}"${w?` width="${d.W*w}" height="${d.H*w}"`:''}>${d.svg}</svg>`;
function noeud(d){ const b = document.createElement('div'); b.innerHTML = enSvg(d); return b.firstChild; }

/* ============ Fiche de chaque produit : ce que le client reçoit, affiché dès qu'il choisit le produit ============ */
const FICHES_PRODUIT = {
  sousmain:{usage:'Le grand calendrier de bureau à votre nom : votre client l’a sous les yeux toute l’année.', l:[['Format','40 × 30 cm, à l’italienne'],['Pages','Bloc de 50 feuilles détachables : les 12 mois de 2027 et une zone de notes'],['Papier','Offset blanc 80 g, carton gris au dos'],['Impression','Quadri recto'],['Finition','Collé en tête'],['Prix','200 DT HT les 10 sous-mains (20 DT l’unité), 15 DT l’unité par 50, 12 DT l’unité par 100']]},
  calpoche:{usage:'Le petit calendrier 2027 au format carte, à glisser dans le portefeuille de vos clients.', l:[['Format','8,5 × 5,5 cm'],['Papier','Couché mat 350 g'],['Impression','Quadri recto-verso : votre identité au recto, les 12 mois au verso'],['Finition','Pelliculage mat'],['Prix','250 DT HT les 1 000 calendriers']]},
  cartes:{usage:'La carte que vous donnez à vos clients et à vos patients.', l:[['Format','8,5 × 5,5 cm, en horizontal ou en vertical'],['Papier','Couché mat 350 g'],['Impression','Quadri recto-verso (ou recto seul)'],['Finition','Pelliculage mat ou brillant compris'],['Quantité','À partir de 1 000 cartes']]},
  entetes:{usage:'Le papier à lettre de vos courriers, factures et comptes rendus.', l:[['Format','A4 · 21 × 29,7 cm'],['Papier','Offset blanc 80 g'],['Impression','Recto, 1 couleur ou quadri'],['Quantité','À partir de 1 000 feuilles']]},
  enveloppes:{usage:'L’enveloppe assortie à votre papier à lettre.', l:[['Format','11 × 22 cm (DL), pour une feuille A4 pliée en 3'],['Papier','Enveloppe blanche 80 g, déjà fabriquée'],['Impression','Recto, 2 couleurs au plus ; rien n’est imprimé au bord'],['Quantité','À partir de 1 000']]},
  chemises:{usage:'La chemise qui range et présente vos documents, devis ou dossiers.', l:[['Format','A4 : 22 × 32 cm fermée, avec rabat intérieur'],['Papier','Carton 300 g'],['Impression','Quadri sur la face et le dos ; intérieur et rabat non imprimés'],['Finition','Pelliculage mat ou brillant, découpe, pliage et collage compris'],['Quantité','À partir de 1 000 chemises']]},
  ordonnances:{usage:'Vos ordonnances en français et en arabe, à votre nom.', l:[['Format','A5 · 14,8 × 21 cm'],['Papier','Offset blanc 80 g'],['Impression','Recto, 1 couleur ou quadri'],['Finition','Blocs de 100 feuilles collés en tête'],['Quantité','Par 1 000 (10 blocs)']]},
  certificats:{usage:'Vos certificats médicaux : en-tête du modèle, texte en français ou en arabe au choix, prêt à remplir.', l:[['Format','A5 · 14,8 × 21 cm'],['Papier','Offset blanc 80 g'],['Impression','Recto, 1 couleur ou quadri'],['Finition','Blocs de 100 feuilles collés en tête'],['Quantité','Par 1 000 (10 blocs)']]},
  fiches:{usage:'Le dossier de suivi de chaque patient : la fiche se range dans votre classeur.', l:[['Format','44 × 31 cm ouverte, pliée en 22 × 31 cm'],['Pages','4 pages : face, dos et un grand tableau Date / Observations à l’intérieur'],['Papier','Couché mat 350 g (rainé et plié) ou 170 g (plié)'],['Impression','1 couleur ou quadri'],['Quantité','500, 1 000 ou 2 000 (quadri : 500 ou 1 000)']]},
  blocs:{usage:'Le bloc de prise de notes à votre nom, pour le bureau ou à offrir.', l:[['Format','A4, A5 ou A6'],['Pages','50 ou 100 feuilles par bloc, avec lignes, pointillés ou page libre'],['Papier','Offset blanc 80 g, carton gris au dos'],['Impression','1 couleur ou quadri'],['Finition','Collé en tête'],['Quantité','À partir de 50 blocs']]},
  carnets:{usage:'Factures, bons de livraison, reçus… en plusieurs exemplaires, sans carbone.', l:[['Format','A4, A5 ou A6'],['Pages','2, 3 ou 4 feuillets ; 25 ou 50 liasses par carnet'],['Papier','Autocopiant : 1er feuillet blanc, dernier jaune ; au milieu vert, bleu ou rose au choix'],['Impression','En couleur, ou tout en noir'],['Finition','Avec ou sans numéro, perforés, agrafés'],['Quantité','De 50 à 500 carnets']]},
  pochettes:{usage:'La pochette qui protège les films, CD et comptes rendus de vos patients.', l:[['Formats','22,9 × 32,4 · 25 × 35 · 30 × 40 cm, ou pochette patient A3 en carton'],['Papier','Pochette blanche déjà fabriquée'],['Impression','Recto ; rien n’est imprimé au bord'],['Quantité','Par 1 000 (pochette A3 : par 500)']]},
  bandes:{usage:'La bande « désinfecté » posée sur l’abattant des toilettes de vos chambres.', l:[['Format','30 × 5 cm'],['Papier','Offset blanc 80 g'],['Impression','1 couleur'],['Quantité','À partir de 1 000 bandes']]},
  portecartes:{usage:'L’étui de la carte-clé remis au client à l’arrivée, avec le numéro de chambre.', l:[['Format','18 × 6 cm ouvert, plié en 9 × 6 cm'],['Papier','Couché mat 350 g'],['Impression','Quadri recto'],['Finition','Rainé et plié'],['Quantité','À partir de 500']]},
  accroches:{usage:'« Ne pas déranger » d’un côté, « Chambre à faire » de l’autre.', l:[['Format','9 × 22 cm, découpé pour la poignée'],['Papier','Couché mat 350 g'],['Impression','Quadri recto-verso'],['Finition','Découpe à la forme (forme facturée une fois, sur devis)'],['Quantité','À partir de 250']]},
  tombola:{usage:'Vos carnets de billets de tombola, avec souche.', l:[['Format','Billet 9 × 25 cm (souche + billet)'],['Pages','50 billets par carnet'],['Papier','Offset blanc 80 g, carton au dos'],['Impression','Quadri recto'],['Finition','Numérotés, perforés, agrafés'],['Quantité','À partir de 20 carnets']]},
  chevalets:{usage:'Le chevalet posé sur la table : vos clients scannent le QR code et lisent le menu.', l:[['Format','10 × 14 cm par face (10 × 31 cm à plat)'],['Papier','Couché mat 350 g'],['Impression','Quadri, avec le QR code de votre menu en ligne'],['Finition','Pelliculé mat, rainé, livré à plat prêt à monter'],['Quantité','À partir de 200']]},
  sets:{usage:'Le set de table en papier, à votre image.', l:[['Format','A3 · 29,7 × 42 cm'],['Papier','Offset blanc 80 g'],['Impression','Quadri ou 1 couleur'],['Quantité','À partir de 1 000']]},
  menus:{usage:'Le menu que vos clients emportent à la maison : votre carte, vos prix et votre numéro de téléphone.', l:[['Format','A4 plié en 3 volets (environ 10 × 21 cm fermé)'],['Papier','Couché mat 170 g'],['Impression','Quadri recto-verso'],['Finition','Pliage compris'],['Quantité','À partir de 1 000']]},
  depliants:{usage:'Le dépliant qui présente votre activité, vos services ou votre menu à emporter.', l:[['Format','A4 plié en 3 volets (environ 10 × 21 cm fermé)'],['Pages','6 faces imprimées'],['Papier','Couché mat 170 g'],['Impression','Quadri recto-verso'],['Finition','Pliage compris'],['Quantité','À partir de 500']]},
  flyers:{usage:'Le flyer à distribuer ou à laisser sur le comptoir.', l:[['Format','A5 · 14,8 × 21 cm'],['Papier','Couché mat 170 g'],['Impression','Quadri recto-verso'],['Quantité','À partir de 1 000']]},
  affiches:{usage:'L’affiche pour votre vitrine, une promotion ou un événement.', l:[['Format','A3 · 29,7 × 42 cm'],['Papier','Couché mat 170 g'],['Impression','Quadri recto'],['Prix','250 DT HT les 50 (une seule quantité)']]},
  etiquettes:{usage:'L’étiquette de vos bouteilles, pots, boîtes ou caisses.', l:[['Format','10 × 7 cm'],['Papier','Papier adhésif brillant'],['Impression','Quadri'],['Finition','Coupées à l’unité'],['Quantité','À partir de 2 000']]},
  autocollants:{usage:'Le petit autocollant « prochaine vidange » ou « dépannage » laissé chez le client.', l:[['Format','6 × 4 cm'],['Papier','Papier adhésif brillant'],['Impression','1 couleur'],['Quantité','À partir de 2 000']]},
  etiqcles:{usage:'L’étiquette accrochée aux clés des véhicules confiés à l’atelier.', l:[['Format','5 × 9 cm, percée'],['Papier','Bristol 300 g'],['Impression','1 couleur'],['Finition','Numérotées et percées'],['Quantité','À partir de 500']]},
  colis:{usage:'L’étiquette d’expédition : expéditeur, destinataire, n° de suivi.', l:[['Format','A6 · 10,5 × 14,8 cm'],['Papier','Papier adhésif brillant'],['Impression','1 couleur'],['Quantité','À partir de 2 000']]},
  boncadeaux:{usage:'Le bon cadeau à offrir, numéroté pour le suivi.', l:[['Format','21 × 10 cm'],['Papier','Couché mat 350 g'],['Impression','Quadri recto-verso'],['Finition','Numérotés'],['Quantité','À partir de 100']]},
  garanties:{usage:'Le certificat de garantie remis avec le produit vendu.', l:[['Format','A6 · 10,5 × 14,8 cm'],['Papier','Bristol 250 g'],['Impression','Quadri recto'],['Finition','Numérotés'],['Quantité','À partir de 250']]},
  attestations:{usage:'Attestations de formation, diplômes, certificats de participation.', l:[['Format','A4 · 21 × 29,7 cm'],['Papier','Bristol 250 g'],['Impression','Quadri recto ; le nom se remplit à la main ou à l’imprimante'],['Prix','150 DT HT les 50 (une seule quantité)']]},
};
function ficheProduitGalerie(k){
  const F = FICHES_PRODUIT[k], P = PRODUITS[k]; if (!F) return null;
  const d = el('details',{class:'fiche-galerie'}, el('summary',{}, el('span',{class:'fg-nom'}, el('b',{}, P.nom), el('span',{}, F.usage)), el('span',{class:'fg-resume'}, F.l.slice(0, 3).map(x => x[1]).join(' · ')), el('span',{class:'fg-plus'}, 'Détail du produit')), ficheProduit(k, true));
  if (matchMedia('(min-width:701px)').matches) d.open = true; return d;
}
function ficheProduit(k, compact){
  const F = FICHES_PRODUIT[k], P = PRODUITS[k]; if (!F) return null;
  return el('div',{class:'fiche-produit' + (compact ? ' compact' : '')},
    compact ? null : el('div',{class:'fp-tete'}, el('b',{}, P.nom), el('p',{}, F.usage)),
    el('dl',{}, ...F.l.flatMap(([t, v]) => [el('dt',{}, t), el('dd',{}, v)])),
    el('p',{class:'fp-pied'}, L2('Prix HT selon la quantité, affiché à l’étape « Quantité ». Livraison offerte dès 400 DT HT de commande, 20 DT en dessous.','السعر دون الأداءات حسب الكمية، يظهر في خطوة « الكمية ». التوصيل مجاني ابتداءً من 400 د.ت، و20 د.ت لما دون ذلك.')));
}

/* ============ 6 déc. 2026 — Téléphone : métier et produit se choisissent dans un écran avec recherche ============
   (au lieu des rangées de boutons qui défilent vers la droite ; sur ordinateur, les boutons restent affichés) */
const sansAccent = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’'\-]/g, ' ');
const familleTC = (k) => ((window.TC_METIERS && window.TC_METIERS.familles) || []).find(f => f.cle === k);
const nomMetier = (k) => k === 'tous' ? L2('Tous les métiers','كل المهن') : L2(METIERS[k].nom, (familleTC(k) || {}).ar || METIERS[k].nom);
const nbModeles = (k) => PRODUITS[k].designs.filter(d => visibleGalerie(PRODUITS[k], d)).length;
const picMetier = (k) => { const x = METIERS[k], pic = el('span',{class:'pic', style:'background:' + (k === 'tous' ? '#E4E1D8' : x.couleur)}); if (x.picto) pic.innerHTML = pictoSvg(x.picto, x.couleur); else pic.textContent = '★'; return pic; };
function rendreSelecteurs(){
  const sm = $('#selMetier'), sp = $('#selProduit'); if (!sm || !sp) return;
  const spe = specialite && ((window.TC_METIERS && window.TC_METIERS.specialites) || []).find(s => s.slug === specialite);
  sm.replaceChildren(picMetier(metier), el('span',{class:'sel-txt'}, el('small',{}, L2('Votre métier','مهنتك')), el('b',{}, spe ? L2(spe.fr, spe.ar) : nomMetier(metier))), el('span',{class:'sel-chg'}, L2('Changer','تغيير')));
  sm.onclick = choisirMetier;
  const ic = el('span',{class:'ico'}); ic.innerHTML = PRODUITS[produit].icone || '';
  sp.replaceChildren(ic, el('span',{class:'sel-txt'}, el('small',{}, L2('Produit','المنتج')), el('b',{}, trA(PRODUITS[produit].nom)), el('em',{}, nbModeles(produit) + L2(' modèles',' نموذج'))), el('span',{class:'sel-chg'}, L2('Changer','تغيير')));
  sp.onclick = choisirProduit;
}
const champRecherche = (ph) => el('input',{type:'search', class:'fe-cherche', placeholder:ph, 'aria-label':ph, autocomplete:'off', enterkeyhint:'search'});
const motsDe = (s) => sansAccent(s).split(/\s+/).filter(Boolean);
function choisirMetier(){
  const champ = champRecherche(L2('Rechercher : dentiste, garage, avocat…','ابحث: طبيب أسنان، ميكانيك، محامي…')), liste = el('div');
  const choisir = (k, s) => {
    metier = k; specialite = s && PERTINENCE.specialites[s.slug] ? s.slug : null; tousProduits = false;
    if (s) { if (!(memo.champs.activite || '').trim()) memo.champs.activite = s.fr; if (!(memo.champs.activite_ar || '').trim()) memo.champs.activite_ar = s.ar; try { sauverMemo(); } catch(err) {} }
    dlg.close(); galerie(); lienPage();
  };
  const tuile = (k) => el('button',{type:'button', class:'fe-tuile', 'aria-pressed':String(k === metier && !specialite), onclick:() => choisir(k)}, picMetier(k), el('span',{}, el('b',{}, nomMetier(k))));
  const ligneSpe = (s) => el('button',{type:'button', class:'fe-tuile', 'aria-pressed':String(specialite === s.slug), onclick:() => choisir(s.famille, s)}, picMetier(s.famille), el('span',{}, el('b',{}, L2(s.fr, s.ar)), el('small',{}, nomMetier(s.famille))));
  const r = () => {
    const q = motsDe(champ.value), tous = Object.keys(METIERS);
    if (!q.length) { liste.replaceChildren(el('div',{class:'fe-liste grille2'}, ...tous.map(tuile))); return; }
    const ok = (txt) => { const t = sansAccent(txt); return q.every(w => t.includes(w)); };
    const F = tous.filter(k => k !== 'tous' && ok(METIERS[k].nom + ' ' + ((familleTC(k) || {}).fr || '') + ' ' + ((familleTC(k) || {}).ar || '')));
    const S = ((window.TC_METIERS && window.TC_METIERS.specialites) || []).filter(s => METIERS[s.famille] && ok(s.fr + ' ' + s.ar + ' ' + (s.mots || ''))).slice(0, 30);
    liste.replaceChildren(...(F.length || S.length ? [el('div',{class:'fe-liste'}, ...F.map(tuile), ...S.map(ligneSpe))]
      : [el('p',{class:'fe-vide'}, L2('Aucun métier trouvé. Choisissez le plus proche :','لم نجد هذه المهنة. اختر الأقرب:')), el('div',{class:'fe-liste grille2'}, ...tous.map(tuile))]));
  };
  champ.oninput = r; r();
  const dlg = feuille(L2('Choisissez votre métier','اختر مهنتك'), [champ, liste]);
}
function choisirProduit(){
  const champ = champRecherche(L2('Rechercher : tampon, flyer, carnet…','ابحث: ختم، مطوية، دفتر…')), liste = el('div');
  const utiles = (metier !== 'tous' ? produitsUtiles(metier) : POPULAIRES).filter(k => PRODUITS[k]);
  const tuile = (k) => { const P = PRODUITS[k], b = el('button',{type:'button', class:'fe-tuile', 'aria-pressed':String(k === produit), onclick:() => {
      produit = k; style = 'tous'; affiches = 24; if (!utiles.slice(0, 8).includes(k)) tousProduits = true; dlg.close(); galerie(); lienPage(); }});
    b.innerHTML = P.icone || ''; b.append(el('span',{}, el('b',{}, trA(P.nom)), el('small',{}, nbModeles(k) + L2(' modèles',' نموذج')))); return b; };
  const r = () => {
    const q = motsDe(champ.value);
    const ok = (k) => { const t = sansAccent(PRODUITS[k].nom + ' ' + trA(PRODUITS[k].nom) + ' ' + ((FICHES_PRODUIT[k] || {}).usage || '')); return q.every(w => t.includes(w)); };
    const A = utiles.filter(ok), B = Object.keys(PRODUITS).filter(k => !utiles.includes(k) && ok(k));
    liste.replaceChildren(
      A.length ? el('p',{class:'fe-sec'}, metier !== 'tous' ? L2('Pour votre métier','لمهنتك') : L2('Les plus demandés','الأكثر طلباً')) : null,
      A.length ? el('div',{class:'fe-liste grille2'}, ...A.map(tuile)) : null,
      B.length ? el('p',{class:'fe-sec'}, L2('Tous les autres produits','كل المنتجات الأخرى')) : null,
      B.length ? el('div',{class:'fe-liste grille2'}, ...B.map(tuile)) : null,
      A.length || B.length ? null : el('p',{class:'fe-vide'}, L2('Aucun produit trouvé.','لم نجد هذا المنتج.')));
  };
  champ.oninput = r; r();
  const dlg = feuille(L2('Choisissez votre produit','اختر المنتج'), [champ, liste]);
}

/* ============ Galerie ============ */
let produit = 'cartes', metier = 'tous', doc = 'facture', style = 'tous', affiches = 24, sens = 'h';   // sens : cartes horizontales (h) ou verticales (v)
// Favoris : gardés sur l'appareil du client (produit:id)
const CLE_FAV = 'tc-favoris';
let FAVORIS = (() => { try { return new Set(JSON.parse(localStorage.getItem(CLE_FAV) || '[]')); } catch (_) { return new Set(); } })();
const estFavori = (k, d) => FAVORIS.has(k + ':' + d.id);
function basculerFavori(k, d){ const c = k + ':' + d.id; FAVORIS.has(c) ? FAVORIS.delete(c) : FAVORIS.add(c); try { localStorage.setItem(CLE_FAV, JSON.stringify([...FAVORIS])); } catch (_) {} return FAVORIS.has(c); }
const COEUR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>';
/* Ce que le client a tapé (textes, logo, colonnes, coordonnées) : repris sur tous les produits et gardé sur l'appareil */
const CLE_MEMO = 'tc-conception-v1';
const memo = (() => { const m = {champs:{}, logo:null, logoFichier:null, cols:null, taille:1, contact:{nom:'', email:'', telephone:''}, propres:{}};
  try { const d = JSON.parse(localStorage.getItem(CLE_MEMO) || 'null'); if (d) { Object.assign(m.champs, d.champs || {}); if (d.police) Object.assign(ECO, d.police); if (d.typo) for (const k in TYPO_DEF) if (d.typo[k] !== undefined) TYPO[k] = d.typo[k]; m.logo = d.logo || null; m.cols = d.cols || null; m.taille = [1, 1.2, 1.4].includes(+d.taille) ? +d.taille : 1; Object.assign(m.contact, d.contact || {}); if (d.propres && typeof d.propres === 'object') m.propres = d.propres; if (typeof d.photoPerso === 'string') m.photoPerso = d.photoPerso; m.sansLogo = !!d.sansLogo; } } catch(err) {}
  return m; })();
function sauverMemo(){
  const d = {champs:memo.champs, propres:memo.propres, sansLogo:!!memo.sansLogo, photoPerso:memo.photoPerso || null, cols:memo.cols, taille:memo.taille, contact:memo.contact, logo:memo.logo, police:{...ECO}, typo:{...TYPO}};
  try { localStorage.setItem(CLE_MEMO, JSON.stringify(d)); } catch(err) { try { localStorage.setItem(CLE_MEMO, JSON.stringify({...d, logo:null})); } catch(err2) {} }
  majRappel();
}
const aDesInfos = () => !!memo.logo || Object.values(memo.champs).some(v => v && String(v).trim());
function majRappel(){
  const r = $('#rappel'); if (!r) return;
  if (!aDesInfos()) { r.hidden = true; return; }
  const qui = ['nom','societe','nom_ar','societe_ar'].map(k => (memo.champs[k] || '').trim()).filter(Boolean).slice(0, 2).join(' · ');
  r.hidden = false;
  r.replaceChildren(el('span',{class:'rappel-ic'}, memo.logo ? vignetteLogo(memo.logo) : '✓'),
    el('span',{class:'rappel-tx'}, el('b',{}, 'Vos informations sont enregistrées' + (qui ? ' · ' + qui : '')), el('small',{}, 'Textes et logo apparaissent déjà sur tous les modèles : carte, en-tête, enveloppe, chemise, bloc-notes…')),
    el('button',{type:'button', class:'rappel-x', onclick:()=>{ if (!confirm('Effacer vos textes et votre logo de cet appareil ?')) return; Object.keys(memo.champs).forEach(k => delete memo.champs[k]); memo.logo = null; memo.logoFichier = null; memo.cols = null; memo.propres={}; TC24.forget(); sauverMemo(); galerie(); }}, 'Effacer'));
}
/* Petite image du logo du client (téléchargé ou logo de base) */
function vignetteLogo(src, teinte){
  if (!estLogoBase(src)) return el('img',{src, alt:''});
  const f = textes(metier !== 'tous' ? metier : 'conseil', memo.champs, src); f.teinte = teinte || '#12151A|#B08D57';
  const {id, compo, mono} = lireLogoBase(src), [c, a] = f.teinte.split('|'), d = logoBase(id, 'seul', f, c, a || c, mono);
  return d ? noeud(d) : el('span',{}, '✓');
}
/* Métier de l'exemple quand le client n'en a pas choisi : une vidange pour un garage, une bande de toilette pour un hôtel… */
const METIER_NATUREL = {autocollants:'auto', etiqcles:'auto', bandes:'restaurant', portecartes:'restaurant', accroches:'restaurant', colis:'commerce', garanties:'commerce', boncadeaux:'beaute', etiquettes:'commerce', tombola:'commerce', flyers:'commerce', affiches:'commerce', depliants:'commerce'};
const metierDe = (d) => { if (metier !== 'tous') return metier; const n = METIER_NATUREL[produit]; return n && METIERS[n] && !d.v28 ? n : d.metiers[0]; };
function teinteDe(design){ if (design.teinte && (design.v28||produit === 'cartes')) return design.teinte; if (design.style === 'eco') return ECO_COULEURS[1] + '|' + ECO_COULEURS[1]; const m = METIERS[metierDe(design)]; return PRODUITS[produit].duo ? m.duo : m.couleur; }
function chip(v){
 const [a,b=a]=v.split('|');
 return '<svg class="tc-chip" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="'+a+'"/><path d="M4.93 19.07A10 10 0 0 0 19.07 4.93Z" fill="'+b+'"/></svg>';
}
const fondPastille = (v) => v.includes('|') ? `linear-gradient(135deg, ${v.split('|')[0]} 50%, ${v.split('|')[1]} 50%)` : v;
const POPULAIRES = ['cartes','entetes','enveloppes','carnets','ordonnances','flyers','blocs','chemises'];   // quand aucun métier n'est choisi
const fermerDeroulants = (sauf) => document.querySelectorAll('details.deroulant[open]').forEach(d => { if (d !== sauf) d.open = false; });
document.addEventListener('click', (ev) => { if (!ev.target.closest('details.deroulant')) fermerDeroulants(); });
document.addEventListener('toggle', (ev) => { if (ev.target.matches && ev.target.matches('details.deroulant') && ev.target.open) fermerDeroulants(ev.target); }, true);
let completeGallery=false;
const variantsButton=el('button',{type:'button',id:'tc-variants','aria-pressed':'false',onclick:()=>{
  completeGallery=!completeGallery; affiches=24; galerie();
}});
$('#tcCount').after(variantsButton);
const visibleGalerie = (P, d) => completeGallery || !P.styles || d.bilingue || !MASQUES_GALERIE.has(d.id.slice(1)) || !!(specialite && d.specialites && d.specialites.includes(specialite));
/* v21 : galerie « panachée » — on alterne les styles et les familles de modèles pour montrer le choix dès qu'on descend */
const hashId = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const familleDe = (d) => String(d.nom).split(' · ')[0].replace(/\s+\d+$/, '');
function panacher(liste, pert){
  const tourniquet = (files) => { const r = []; let k = 0; while (files.some(a => a.length)) { const a = files[k % files.length]; if (a.length) r.push(a.shift()); k++; } return r; };
  const out = []; let i = 0;
  while (i < liste.length) {
    const p = pert(liste[i]); let j = i; while (j < liste.length && pert(liste[j]) === p) j++;
    const parStyle = new Map();
    liste.slice(i, j).forEach(d => { const g = grp(d), f = familleDe(d); if (!parStyle.has(g)) parStyle.set(g, new Map()); const m = parStyle.get(g); if (!m.has(f)) m.set(f, []); m.get(f).push(d); });
    out.push(...tourniquet([...parStyle.values()].map(m => tourniquet([...m.values()].map(a => a.sort((x, y) => hashId(x.id) - hashId(y.id))).sort((x, y) => hashId(x[0].id + '·') - hashId(y[0].id + '·'))))));
    i = j;
  }
  liste.splice(0, liste.length, ...out);
}
function galerie(){
  const actif = document.activeElement;
  const groupeActif = actif && actif.closest('#metiers, #produits, #styles, #sens, #docs');
  const indexActif = groupeActif ? [...groupeActif.querySelectorAll('button')].indexOf(actif) : -1;
  const filtre = !tousProduits, utiles = metier !== 'tous' ? produitsUtiles(metier) : POPULAIRES;
  if (filtre && !utiles.includes(produit)) produit = utiles[0], style = 'tous';
  const court = utiles.slice(0, 8); if (!court.includes(produit)) court[7] = produit;   // 8 produits au plus : le reste derrière « Voir les … produits »
  const liste = filtre ? court : Object.keys(PRODUITS);
  const listeP = Object.entries(PRODUITS).filter(([k]) => liste.includes(k)).sort((a, b) => filtre ? utiles.indexOf(a[0]) - utiles.indexOf(b[0]) : 0);
  const autres = Object.keys(PRODUITS).length - court.length;
  $('#produits').replaceChildren(...listeP.map(([k,p]) => { const b = el('button',{type:'button', class:'puce-produit', 'aria-pressed':String(k===produit), onclick:()=>{ produit=k; style='tous'; affiches=24; galerie(); }}); b.innerHTML = p.icone; b.append(el('span',{}, el('b',{}, p.nom), el('small',{}, p.designs.filter(d => visibleGalerie(p, d)).length + ' modèles'))); return b; }),
    el('button',{type:'button', class:'puce-produit tous-produits', 'aria-pressed':String(tousProduits), onclick:()=>{ tousProduits = !tousProduits; galerie(); }},
      el('span',{}, el('b',{}, tousProduits ? (metier !== 'tous' ? 'Mon métier' : 'Les plus demandés') : 'Voir les ' + Object.keys(PRODUITS).length + ' produits'), el('small',{}, tousProduits ? 'Moins de choix' : '+ ' + autres + ' autres'))));
  $('#produitsInfo').textContent = tousProduits ? 'Tous nos produits.' : metier !== 'tous' ? 'Les imprimés utiles à votre métier.' : 'Les plus demandés. Choisissez votre métier pour voir les vôtres.';
  $('#metiers').replaceChildren(...Object.entries(METIERS).map(([k,x]) => {
    const pic = el('span',{class:'pic', style:'background:'+(k==='tous'?'#E4E1D8':x.couleur)}); if (x.picto) pic.innerHTML = pictoSvg(x.picto, x.couleur); else pic.textContent = '★';
    return el('button',{type:'button','aria-pressed':String(k===metier), onclick:(ev)=>{ metier=k; specialite=null; tousProduits=false; galerie(); }}, pic, x.nom); }));
  // la puce choisie reste visible dans les rangées qui défilent (téléphone), en français comme en arabe
  const centrer = (sel, milieu) => { const a = $(sel + ' [aria-pressed=true]'); if (!a) return; const r = $(sel).parentNode; if (r.scrollWidth <= r.clientWidth + 2) return;
    const ra = a.getBoundingClientRect(), rr = r.getBoundingClientRect(); const dx = milieu ? (ra.left + ra.width/2) - (rr.left + rr.width/2) : (ra.left < rr.left + 16 ? ra.left - rr.left - 16 : ra.right > rr.right - 16 ? ra.right - rr.right + 16 : 0);
    if (Math.abs(dx) > 2) r.scrollBy({left:dx, behavior:'smooth'}); };
  requestAnimationFrame(() => { centrer('#metiers', true); centrer('#produits', false); });
  rendreSelecteurs();
  $('#ficheProduit').replaceChildren(ficheProduitGalerie(produit) || '');
  $('#blocDocs').hidden = produit !== 'carnets';
  $('#blocSens').hidden = produit !== 'cartes';
  $('#sens').replaceChildren(...[['h','Horizontales'],['v','Verticales']].map(([k, l]) => el('button',{type:'button', class:'btn-sens '+k, 'aria-pressed':String(k===sens), onclick:()=>{ sens=k; galerie(); }}, el('i',{}), el('span',{}, l))));
  const PP = PRODUITS[produit];
  $('#trioInfo').hidden = !TRIO.includes(produit);
  if (GROUPE_DE[style]) style = GROUPE_DE[style];   // anciens liens (?style=luxe…)
  if (style !== 'tous' && style !== 'favoris' && !(PP.styles && PP.styles[style])) style = 'tous';
  favoritesComparison(produit,PP.designs);
  const nFav = PP.designs.filter(d => estFavori(produit, d)).length;
  const stylesP = PP.styles || {tous:'Tous'};
  $('#blocStyles').hidden = !PP.styles; $('#blocStyles').open = false;
  $('#styleChoisi').textContent = style === 'favoris' ? 'Favoris' : (stylesP[style] || 'Tous');
  $('#styles').replaceChildren(...Object.entries(stylesP).filter(([k]) => k === 'tous' || PP.designs.some(d => visibleGalerie(PP, d) && grp(d) === k)).map(([k,l]) => el('button',{type:'button','aria-pressed':String(k===style), onclick:()=>{ style=k; affiches=24; galerie(); }}, el('span',{}, l), el('small',{}, String(PP.designs.filter(d => visibleGalerie(PP, d) && (k==='tous' || grp(d)===k)).length)))));
  const fb = $('#favBtn'); fb.setAttribute('aria-pressed', String(style==='favoris')); fb.innerHTML = COEUR; fb.append(el('span',{}, 'Favoris · ' + nFav));
  fb.onclick = () => { style = style === 'favoris' ? 'tous' : 'favoris'; affiches=24; galerie(); };
  const docsM = metier !== 'tous' && !tousProduits ? TC28.optionsDoc(metier) : Object.keys(DOCS);
  if (!docsM.includes(doc) || !docChoisi) doc = docsM[0];   // le document du métier d'abord, tant que le client n'en a pas choisi un
  $('#docChoisi').textContent = DOCS[doc]; $('#blocDocs').open = false;
  $('#docs').replaceChildren(...docsM.map(k => el('button',{type:'button','aria-pressed':String(k===doc), onclick:()=>{ doc=k; docChoisi=true; galerie(); }}, el('span',{}, DOCS[k]))));
  const P = PRODUITS[produit];
  window.TCAtelier?.rendreCoupDoeil(produit);
  vitrine();
  vitrineException();
  const pert = (d) => (specialite && d.specialites && d.specialites.includes(specialite) ? 2 : 0) + (metier!=='tous' && d.metiers.includes(metier) ? 1 : 0) + (d.vedette ? .5 : 0) + (d.photo ? .6 : 0);   // 13 déc. 2026 : flyers avec photo mis en avant
  const search = $('#tcSearch');
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  if (search.dataset.product !== produit || search.dataset.job !== metier) {
    search.value = ''; affiches = 24; search.dataset.product = produit; search.dataset.job = metier;
  }
  const query = normalize(search.value);
  search.oninput = () => { affiches = 24; galerie(); };
  variantsButton.hidden = !!TC28.targets[produit] || !P.styles || style==='favoris';
  variantsButton.textContent = completeGallery ? L2('Masquer les variantes proches','إخفاء النماذج المتشابهة') : L2('Afficher aussi les variantes proches','عرض النماذج المتشابهة أيضاً');
  variantsButton.setAttribute('aria-pressed',String(completeGallery));
  const focus28=TC28.tools(produit,P,metier,specialite,search,()=>{affiches=24;galerie()}); const designs = [...P.designs].filter(d=> !focus28||d.v28?.topic===focus28).filter(d => !query || normalize(d.nom+' '+d.id+' '+(d.v28?.keys||'')).includes(query)).filter(d => style==='favoris' ? estFavori(produit, d) : (visibleGalerie(P, d) || (query && d.id.slice(1)===query)) && (!P.styles || style==='tous' || grp(d)===style)).sort((a,b) => pert(b) - pert(a));
  panacher(designs, (d) => Math.floor(pert(d))); TC28.order(designs,produit,specialite,metier);   // la vedette (Exception) ne forme plus un bloc à part : elle se mêle aux autres styles
  $('#tcCount').textContent = designs.length + ' نموذج';
  const sceneStyle = $('#atelierStyle');
  const nomsScene = {classiques:'مطبوعات بسيطة', elegants:'مطبوعات مكاتب الاستشارة', couleur:'مطبوعات إبداعية', metier:'مطبوعات حسب المهنة', eco:'مطبوعات طبية', exception:'المجموعة الاستثنائية'};
  const exemple = designs[0];
  sceneStyle.hidden = !(exemple && nomsScene[style]);
  if (!sceneStyle.hidden) {
    const apercus = el('div',{class:'atelier-style-art','aria-hidden':'true'});
    const options = {metier:metierDe(exemple), couleur:teinteDe(exemple), verso:'assorti', sens, doc, format:'A5', champs:memo.champs, logo:memo.logo, cols:memo.cols};
    apercus.append(noeud(dessin(produit, exemple, options, 'recto')));
    if (produit==='cartes') apercus.append(noeud(dessin(produit, exemple, options, 'verso')));
    const action = el('button',{type:'button',class:'btn btn-ligne',onclick:()=>ouvrirStudio(exemple, options.couleur, options.metier)}, 'افتح هذا النموذج');
    sceneStyle.replaceChildren(apercus, el('div',{class:'atelier-style-copy'}, el('strong',{}, nomsScene[style]), el('p',{}, exemple.nom), action));
  }
  const compact = window.matchMedia("(max-width:650px)").matches;
  const perPage = compact ? 12 : 24;
  const limit = (query ? perPage : compact ? 4 : 6) + (Math.ceil(affiches / 24) - 1) * perPage;
  const visibles = designs.slice(0, Math.max(1, limit)); galerie.premier = visibles[0];
  const coeurTuile = (d) => { const on = estFavori(produit, d); const b = el('button',{type:'button', class:'coeur'+(on?' on':''), 'aria-pressed':String(on), 'aria-label': on ? 'Retirer des favoris' : 'Ajouter aux favoris', title: on ? 'Retirer des favoris' : 'Ajouter aux favoris',
    onclick:(ev)=>{ ev.stopPropagation(); const now = basculerFavori(produit, d); favoritesComparison(produit,P.designs); if (style === 'favoris' && !now) { galerie(); return; } b.classList.toggle('on', now); b.setAttribute('aria-pressed', String(now)); b.setAttribute('aria-label', now ? 'Retirer des favoris' : 'Ajouter aux favoris'); b.title = b.getAttribute('aria-label');
      const f = $('#favBtn span'); if (f) f.textContent = 'Favoris · ' + PRODUITS[produit].designs.filter(x => estFavori(produit, x)).length; }}); b.innerHTML = COEUR; return b; };
  Bureaux.reset();
  const tuiles = visibles.map(d => {
    const base = teinteDe(d);
    const teintes = [base, ...(d.style === 'eco' ? ECO_COULEURS.map(x => x+'|'+x) : P.duo?DUOS:COULEURS).filter(c=>c!==base)].slice(0,4);
    let couleur = d.v28 ? base : d.style === 'eco' ? base : teintes[hashId(d.id) % teintes.length];   // v21 : couleurs variées d'une carte à l'autre
    const ap = el('div',{class:'produit-scene'});
    const maj = () => { const e = {metier: metierDe(d), couleur, verso:'assorti', sens, doc, format:'A5', champs:memo.champs, logo:memo.logo, cols:memo.cols};
      Bureaux.preview(ap,produit,d,e); };
    maj();
    const past = el('div',{class:'pastilles'}, teintes.map((c, i) => el('button',{
      type:'button', style:'--nuance:'+fondPastille(c), class:c===couleur?'on':'', 'aria-pressed':String(c===couleur),
      'aria-label':(document.documentElement.lang==='ar' ? 'اللون ' : 'Couleur ') + (i+1),
      onclick:(e)=>{ couleur=c; past.querySelectorAll('button').forEach(b=>{
        const choisi = b===e.currentTarget;
        b.classList.toggle('on', choisi); b.setAttribute('aria-pressed', String(choisi));
      }); maj(); }
    })));
    [...past.children].forEach((b,i)=>{b.innerHTML=chip(teintes[i]);});
    const ouvrir = () => ouvrirStudio(d, couleur, metierDe(d));
    const action = document.documentElement.lang === 'ar' ? 'خصّص النموذج' : 'Personnaliser le modèle';
    const fam28=TC28.targets[produit],nom28=TC28.title(d,metier,specialite); return el('div',{class:'tuile atelier-model'+(fam28?' tc28-card tc28-'+produit:'')},
      el('button',{type:'button',class:'atelier-model-open','data-modele':d.id,'aria-label':action+' '+nom28,onclick:ouvrir}),
      d.vedette ? el('span',{class:'vedette'},'Exception') : d.photo ? el('span',{class:'vedette vedette-photo'}, L2('Avec photo','بالصورة')) : null,
      metier!=='tous' && d.metiers.includes(metier) ? el('span',{class:'conseille'},'Conseillé') : null,
      ap, P.styles ? el('span',{class:'num'}, d.id.slice(1)) : null, coeurTuile(d), el('div',{class:'survol'}, el('span',{},'Personnaliser')), el('div',{class:'tx'}, el('b',{}, nom28), fam28?el('small',{class:'tc28-ref'},d.id.slice(1)):null, past));
  });
  const versDesigner = (titre, sous, ic, fonce, go) => el('button',{class:'tuile speciale'+(fonce?' fonce':''), type:'button', onclick:()=>{ const sel = $('#formDesigner select[name=produit]'); if (sel) sel.value = P.nom; $('#designer').scrollIntoView({behavior:'smooth'}); setTimeout(() => { const t = $('#formDesigner textarea'); if (t) t.focus({preventScroll:true}); }, 600); }},
    el('span',{class:'ic'},ic), el('b',{},titre), el('small',{},sous), go ? el('span',{class:'go'}, go, ' →') : null);
  if (!query && style === 'favoris' && !tuiles.length) tuiles.push(el('div',{class:'vide-favoris'}, el('b',{}, 'Aucun favori pour l’instant.'), el('br'), 'Touchez le cœur d’un modèle pour le retrouver ici.'));
  $('#grille').replaceChildren(...tuiles);
  $('#tc-services').replaceChildren(
    versDesigner(L2('J’ai déjà mon fichier','لديّ ملف جاهز'), '', '↥', false),
    versDesigner(L2('Parler au designer','تحدّث مع المصمّم'), '', '✦', false)
  );
  if (query) {
    const clear = el('button',{type:'button',class:'btn btn-ligne',onclick:()=>{search.value='';galerie();search.focus();}},document.documentElement.lang==='ar'?'مسح البحث':'Effacer la recherche');
    $('#grille').replaceChildren(...tuiles,...(tuiles.length?[]:[clear]));
  }
  const reste = designs.length - visibles.length, plus = $('#plus');
  plus.hidden = reste <= 0; plus.textContent = 'Voir plus de modèles (' + reste + ')'; plus.onclick = () => {
    const precedent = visibles.length;
    affiches += 24;
    galerie();
    $('#grille').querySelectorAll('.atelier-model-open')[precedent]?.focus();
  };
  if (indexActif >= 0) {
    const filtre = groupeActif.closest('details:not([open])');
    const prochain = filtre ? filtre.querySelector('summary') : groupeActif.querySelectorAll('button')[indexActif];
    prochain?.focus({preventScroll:true});
  }
}

/* ============ Vitrine de la collection Exception (au-dessus des cartes de visite) ============ */
function vitrineException(){
  const v = $('#vitrineEx'); if (!v) return;
  const voir = produit === 'cartes' && (style === 'tous' || style === 'exception'); v.hidden = !voir; if (!voir) return;
  const L = PRODUITS.cartes.designs.filter(d => d.vedette), choix = ['Sceau d’or', 'Carthage', 'Nero'].map(n => L.find(d => d.nom === n)).filter(Boolean);
  const met = metier !== 'tous' ? metier : null;
  const cartes = choix.map((d, i) => noeud(dessin('cartes', d, {metier: met || d.metiers[0], couleur:d.teinte, verso:'assorti', sens:'h', champs:memo.champs, logo:memo.logo}, i === 1 ? 'recto' : 'verso')));
  const ouverte = style === 'exception';
  const b = el('button', {type:'button', onclick:() => { style = ouverte ? 'tous' : 'exception'; affiches = 24; galerie(); $('#grille').scrollIntoView({behavior:'smooth', block:'start'}); }}, ouverte ? 'Voir tous les modèles' : 'Voir les ' + L.length + ' modèles');
  v.replaceChildren(el('div', {class:'txt'}, el('h3', {}, 'Collection Exception'),
    el('p', {}, L.length + ' cartes dessinées une à une : effets dorés, marbres, Art déco et motifs de chez nous (zellige, Sidi Bou Saïd, Carthage). Chacune existe en vertical et se décline sur votre en-tête, votre enveloppe et vos imprimés.'), b),
    el('div', {class:'eventail', 'aria-hidden':'true'}, ...cartes));
}

/* ============ Identité assortie : carte, en-tête, enveloppe du même numéro ============ */
const TRIO = ['cartes','entetes','enveloppes','chemises','blocs','ordonnances','certificats','fiches'];
const MEDICAL = ['ordonnances','certificats','fiches'];
const trioDe = (prod, met) => TRIO.filter(k => (!MEDICAL.includes(k) || MEDICAL.includes(prod) || met === 'medical') && (k === prod || !PERTINENCE.familles[met] || produitsUtiles(met).includes(k)));
const NOMS_COURTS = {cartes:'Carte de visite', entetes:'En-tête de lettre', enveloppes:'Enveloppe', chemises:'Chemise à rabat', blocs:'Bloc-notes', ordonnances:'Ordonnance', certificats:'Certificat', fiches:'Fiche patient'};
const numDe = (d) => d.id.slice(1);
function assorti(k, d){ if(k==='carnets')return CARNETS_BASE.some(x=>x.id===d.id) ? d : CARNETS.find(x=>x.id==='bandeau'); if (d.bilingue) return null; const L = PRODUITS[k].designs, propre = L.find(x => numDe(x) === numDe(d) && !x.bilingue);
  if (propre) return propre;   // le style a sa propre déclinaison sur ce produit
  const n = (k !== 'cartes' && d.assortiDe) || numDe(d); return L.find(x => numDe(x) === n && !x.bilingue) || null; }
const PACK = {prix:455, q:1000};   // Pack Démarrage : 1 000 cartes + 1 000 en-têtes + 1 000 enveloppes
/* 23 déc. 2026 : les trois packs de la page Tarifs s'appliquent dans le studio et dans le panier */
const PACKS = [
  {cle:'demarrage', nom:'Pack Démarrage', nomAr:'باقة الانطلاق', prix:455, q:{cartes:1000, entetes:1000, enveloppes:1000}},
  {cle:'societe', nom:'Pack Société', nomAr:'باقة الشركة', prix:905, q:{cartes:2000, entetes:2000, enveloppes:2000}, fenetre:true},
  {cle:'complet', nom:'Pack Complet', nomAr:'الباقة الكاملة', prix:1195, q:{cartes:2000, entetes:3000, enveloppes:3000}, fenetre:true},
];
/* 27 déc. 2026 — commande préparée avec Hassan (assistant) : produit, quantité, réglages et textes, gardés dans l'onglet seulement */
const CMD_H = (() => { try { const c = JSON.parse(sessionStorage.getItem('tc-commande') || 'null'); return c && PRODUITS[c.produit] && Date.now() - c.t < 1800000 ? c : null; } catch(_) { return null; } })();
function textesHassan(){
  if (!CMD_H || !CMD_H.champs) return false; let fait = false;
  for (const k of ['nom','fonction','societe','tel','email','adresse']) { const v = String(CMD_H.champs[k] || '').trim().slice(0, 80); if (!v) continue;
    const cle = /[\u0600-\u06ff]/.test(v) && ['nom','fonction','societe','adresse'].includes(k) ? k + '_ar' : k; memo.champs[cle] = v; if (cle !== k && k === 'nom' && !(memo.champs.nom || '').trim()) memo.champs.nom = v; fait = true; }
  const c = CMD_H.champs; if (c.tel && !memo.contact.telephone) memo.contact.telephone = String(c.tel).slice(0, 30); if (c.email && !memo.contact.email) memo.contact.email = String(c.email).slice(0, 80); if ((c.nom || c.societe) && !memo.contact.nom) memo.contact.nom = String(c.nom || c.societe).slice(0, 80);
  return fait;
}
function reglagesHassan(prod, e){
  if (!CMD_H || CMD_H.produit !== prod) return; const r = CMD_H.reglages || {};
  const permis = {format:['A4','A5','A6'], plis:['2','3','4'], liasses:['25','50'], encreCarnet:['noir','couleur'], fmtBloc:['A5','A6'], fenetre:['oui'], papier:[170,350], encre:['mono','quadri'], verso:['assorti'], pel1:['mat','brillant'], coul2:['oui']};
  for (const k in permis) if (permis[k].includes(r[k]) && k in e) e[k] = r[k];
  try { const q = Number(CMD_H.quantite); if (PRODUITS[prod].quantites(e).includes(q)) e.quantite = q; } catch(_) {}
}
const packVoulu = PACKS.find(p => p.cle === new URLSearchParams(location.search).get('pack')) || null;
/* L = [[produit, quantité, prix]…] → le pack complet et sa remise, ou rien */
function trouverPack(L){
  for (const p of PACKS) { const t = Object.entries(p.q).map(([k, q]) => L.find(l => l[0] === k && l[1] === q && l[2] != null)); if (!t.every(Boolean)) continue;
    const remise = t.reduce((s, l) => s + l[2], 0) - p.prix; if (remise > 0) return {pack:p, remise}; }
  return null; }
const nomPack = (T) => T.packInfo ? L2(T.packInfo.nom, T.packInfo.nomAr) : '';
function totalCommande(prod, e){
  const L = [];
  if (e.quantite) L.push([prod, e.quantite, PRODUITS[prod].prix(e, e.quantite)]);
  Object.entries(e.extras || {}).forEach(([k,x]) => { if (x.actif) L.push([k, x.q, PRODUITS[k].prix(ctxExtra(e, k, x), x.q)]); });
  const somme = L.reduce((t,l) => t + (l[2] || 0), 0);
  const pk = trouverPack(L), remise = pk ? pk.remise : 0;
  return {L, somme, total: somme - remise, pack:!!pk, packInfo:pk && pk.pack, remise, devis: L.some(l => l[2] == null)};
}

/* ============ 6 déc. 2026 — Produits assortis : chaque assorti garde ses propres réglages (x.opts) ============
   Modifier un assorti ne touche ni la commande principale ni les autres assortis. */
const L2 = (fr, ar) => document.documentElement.lang === 'ar' ? ar : fr;
const trA = (s) => { const D = document.documentElement.lang === 'ar' && window.TC_AR; if (!D || !s) return s; if (D[s]) return D[s];
  const n = String(s).match(/\d+/g), m = n && D[String(s).replace(/\d+/g, '#')]; return m ? m.replace(/#/g, () => n.shift() ?? '') : s; };
const NOMS_EXTRAS = {cartes:'Cartes de visite assorties', entetes:'En-têtes de lettre assortis', enveloppes:'Enveloppes assorties', chemises:'Chemises à rabat assorties', blocs:'Blocs-notes assortis', ordonnances:'Ordonnances assorties (français + arabe)', certificats:'Certificats médicaux assortis (français + arabe)', fiches:'Fiches patients assorties'};
function ctxExtra(e, k, x){
  const o = (x && x.opts) || {}, r = {...e, design: assorti(k, e.design) || e.design, verso:'assorti', format:(x && x.format) || 'A4', pellic:(x && x.pellic) || 'mat'};
  for (const [c, v] of Object.entries(o)) if (c !== 'cert_langue') r[c] = v;
  if(k==='carnets'){
    r.couleur=e.couleur.split('|')[0];r.doc=o.doc||'bl';r.format=o.format||'A5';
    r.plis=o.plis||'2';r.liasses=o.liasses||'50';r.numerotation=o.numerotation||'oui';
    r.encreCarnet=o.encreCarnet||'couleur';r.numero=o.numero||'0001';r.quantite=x.q;
    CarnetsTC.normalize(r);
  }
  if (o.cert_langue) r.champs = {...e.champs, cert_langue:o.cert_langue};
  return TC25.related(e,k,r,o);
}
const ENCRE_OPT = ['encre', ['Impression','الطباعة'], [['mono',['1 couleur','لون واحد']], ['quadri',['Quadri','أربعة ألوان']]]];
const OPTS_EXTRA = {
  entetes:[ENCRE_OPT],
  enveloppes:[['fenetre',['Fenêtre','النافذة'],[['non',['Sans fenêtre','دون نافذة']],['oui',['À fenêtre','بنافذة']]]],['encre',['Impression','الطباعة'],[['mono',['1 couleur','لون واحد']],['quadri',['2 couleurs','لونان']]]]],
  cartes:[['coul2',['Impression','الطباعة'],[['non',['1 couleur','لون واحد']],['oui',['2 couleurs','لونان'],L2('+ 10 DT / 1 000','+ 10 د.ت / 1000')]]],['pel1',['Pelliculage','التغليف'],[['non',['Sans','دون تغليف']],['mat',['Mat','مطفي'],L2('+ 20 DT / 1 000','+ 20 د.ت / 1000')],['brillant',['Brillant','لامع'],L2('+ 20 DT / 1 000','+ 20 د.ت / 1000')]]],['sens', ['Sens de la carte','اتجاه البطاقة'], [['h',['Horizontale','أفقية'],'8,5 × 5,5 cm'], ['v',['Verticale','عمودية'],'5,5 × 8,5 cm']]]],
  chemises:[['pellic', ['Pelliculage','التغليف'], [['mat',['Mat','مطفي']], ['brillant',['Brillant','لامع']]]], ['fond', ['Couverture','الغلاف'], [['couleur',['En couleur','ملوّن']], ['blanc',['Fond blanc','خلفية بيضاء']]]]],
  blocs:[['fmtBloc', ['Format','المقاس'], [['A4',['A4','A4'],'21 × 29,7 cm'], ['A5',['A5','A5'],'14,8 × 21 cm'], ['A6',['A6','A6'],'10,5 × 14,8 cm']]], ['feuilles', ['Feuilles par bloc','عدد الأوراق في الكنش'], [[50,['50 feuilles','50 ورقة']], [100,['100 feuilles','100 ورقة']]]], ['regle', ['Pages','الصفحات'], [['lignes',['Lignes','أسطر']], ['pointilles',['Pointillés','نقاط']], ['blanc',['Sans lignes','بدون أسطر']]]], ENCRE_OPT],
  ordonnances:[ENCRE_OPT],
  certificats:[['cert_langue', ['Langue du texte','لغة النص'], [['fr',['Français','الفرنسية']], ['ar',['Arabe','العربية']]]], ENCRE_OPT],
  fiches:[['papier', ['Papier','الورق'], [[350,['Couché mat 350 g','ورق مطفي 350 غ'],L2('rainée et pliée','مخطّطة ومطوية')], [170,['Couché mat 170 g','ورق مطفي 170 غ'],L2('pliée','مطوية')]]], ENCRE_OPT],
};
const valOpt = (c, cle) => cle === 'cert_langue' ? (c.champs && c.champs.cert_langue === 'ar' ? 'ar' : 'fr') : cle === 'fmtBloc' ? fmtBloc(c) : cle === 'encre' ? (c.encre === 'mono' ? 'mono' : 'quadri')
  : (c[cle] ?? ({feuilles:50, regle:'lignes', papier:350, sens:'h', pellic:'mat', fond:'couleur', fenetre:'non', pel1:'non', coul2:'non'})[cle]);
const ENCRE_AR = (c) => c.encre === 'mono' ? 'طباعة بلون واحد' : 'طباعة بأربعة ألوان';
const NOTES_AR = {
  cartes:(c) => estEco(c) ? PRODUITS.cartes.note(c) : 'ورق 350 غ، طباعة بأربعة ألوان، التغليف المطفي أو اللامع مشمول.',
  entetes:() => 'A4، ورق أوفست 80 غ، نفس السعر بلون واحد أو بأربعة ألوان.',
  enveloppes:(c) => '11 × 22 سم، بيضاء' + (c?.fenetre === 'oui' ? '، بنافذة شفافة (يُؤكَّد موضعها في نسخة الإثبات)' : '') + '. طباعة بلونين على الأكثر (ظروف جاهزة الصنع).',
  chemises:(c) => 'كرتون 300 غ، طباعة بأربعة ألوان، تغليف ' + (c.pellic === 'brillant' ? 'لامع' : 'مطفي') + '، القص والطي واللصق مشمولة.',
  blocs:(c) => { const f = fmtBloc(c); return f + ' (' + BLOC_FMT[f].d.replace('cm', 'سم') + ')، ورق أوفست 80 غ، ' + ({lignes:'بأسطر', pointilles:'بنقاط', blanc:'بدون أسطر'})[c.regle || 'lignes'] + '، كنشات من ' + (c.feuilles || 50) + ' ورقة ملصوقة من الأعلى مع كرتون في الخلف، ' + ENCRE_AR(c) + '.'; },
  ordonnances:(c) => 'A5، ورق أوفست 80 غ، في كنشات من 100 ورقة ملصوقة من الأعلى. ' + ENCRE_AR(c) + '.',
  certificats:(c) => 'A5، ورق أوفست 80 غ، في كنشات من 100 ورقة ملصوقة من الأعلى. النص ' + (c.champs && c.champs.cert_langue === 'ar' ? 'بالعربية' : 'بالفرنسية') + '. ' + ENCRE_AR(c) + '.',
  fiches:(c) => '44 × 31 سم مطوية إلى 22 × 31، ورق مطفي ' + (c.papier || 350) + ' غ' + ((c.papier || 350) == 350 ? '، مخطّطة ومطوية' : '، مطوية') + '. 4 صفحات، ' + ENCRE_AR(c) + '.',
};
const noteExtra = (k, c) => document.documentElement.lang === 'ar' && NOTES_AR[k] ? NOTES_AR[k](c) : PRODUITS[k].note(c);
/* Fenêtre en bas d'écran (téléphone) ou au centre (ordinateur) */
function feuille(titre, corps, pied){
  document.getElementById('tcFeuille')?.remove();
  const fermer = el('button',{type:'button', class:'fe-x', 'aria-label':L2('Fermer','إغلاق')}, '×');
  const d = el('dialog',{id:'tcFeuille', class:'feuille', 'aria-label':titre},
    el('div',{class:'fe-tete'}, el('b',{}, titre), fermer), el('div',{class:'fe-corps'}, ...[].concat(corps)), pied ? el('div',{class:'fe-pied'}, ...[].concat(pied)) : null);
  fermer.onclick = () => d.close();
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', (ev) => { if (ev.target === d) d.close(); });
  d.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') ev.stopPropagation(); });
  document.body.append(d); d.showModal(); return d;
}
function detailsExtra(k, ctx){
  const P = PRODUITS[k];
  const dlg = feuille(trA(NOMS_EXTRAS[k] || P.nom), [el('p',{class:'fe-intro'}, noteExtra(k, ctx)), ficheProduit(k)],
    [el('button',{type:'button', class:'btn','data-cart-nav':'close', onclick:() => dlg.close()}, L2('Fermer','إغلاق'))]);
}

/* ============ 12 déc. 2026 — Panier : plusieurs imprimés, une seule commande ============
   Chaque article garde son produit, son modèle, sa couleur, ses réglages et sa quantité.
   Les textes et le logo restent ceux du client (écrits une fois, repris partout),
   plus les réglages propres à chaque produit (memo.propres). */
const Panier = {
  CLE:'tc-panier-v1', edition:null, restaurer:null,
  lire(){ try { const a = JSON.parse(localStorage.getItem(this.CLE) || '[]'); return Array.isArray(a) ? a.filter(it => it && PRODUITS[it.prod] && PRODUITS[it.prod].designs.some(d => d.id === it.design)) : []; } catch(_) { return []; } },
  ecrire(a){ try { localStorage.setItem(this.CLE, JSON.stringify(a)); } catch(_) {} majBoutonsPanier(); },
  mettre(it, id){ const a = this.lire(); let i = id ? a.findIndex(x => x.id === id) : -1; if (i < 0) i = a.findIndex(x => x.prod === it.prod && x.design === it.design);
    const n = {...it, id: i >= 0 ? a[i].id : 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)};
    if (i >= 0) a[i] = n; else a.push(n); this.ecrire(a); return n; },
  retirer(id){ this.ecrire(this.lire().filter(x => x.id !== id)); },
  vider(){ this.ecrire([]); },
  contient(prod, d){ return !!d && this.lire().some(x => x.prod === prod && x.design === d.id); },
  reglagesDe(c){ const r = {}; for (const [k, v] of Object.entries(c)) if (!['design','champs','logo','extras','quantite','metier','couleur'].includes(k) && typeof v !== 'function') r[k] = v;
    if (c.champs && c.champs.cert_langue) r.cert_langue = c.champs.cert_langue;
    try { return JSON.parse(JSON.stringify(r)); } catch(_) { return {}; } },
};
function designArticle(it){ return PRODUITS[it.prod].designs.find(d => d.id === it.design); }
function ctxArticle(it){
  const r = {verso:'assorti', sens:'h', format:'A5', extras:{}, ...(it.reglages || {}), design:designArticle(it), metier:it.metier, couleur:it.couleur, champs:memo.champs, logo:memo.logo, quantite:it.quantite};
  if(it.prod==='carnets')CarnetsTC.normalize(r);
  TC25.sync(it.prod,r);
  if (r.cert_langue) r.champs = {...memo.champs, cert_langue:r.cert_langue};
  return r;
}
function prixArticle(it){ try { const p = PRODUITS[it.prod].prix(ctxArticle(it), it.quantite); return p == null ? null : p; } catch(_) { return null; } }
function totalPanier(a){
  const L = a.map(it => [it.prod, it.quantite, prixArticle(it)]);
  const somme = L.reduce((t, l) => t + (l[2] || 0), 0);
  const pk = trouverPack(L), pack = !!pk, remise = pk ? pk.remise : 0;
  const total = somme - Math.max(0, remise);
  /* Code promo (20 déc. 2026) : remise sur les imprimés HT, livraison non remisée */
  const remisePromo = window.TCPromo ? TCPromo.remise(total) : 0, promo = remisePromo ? TCPromo.actif() : null;
  return {somme, total, pack, packInfo: pk && pk.pack, remise: Math.max(0, remise), devis: L.some(l => l[2] == null), remisePromo, promo, net: Math.round((total - remisePromo) * 1000) / 1000};
}
const SAC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
function majBoutonsPanier(){
  const n = Panier.lire().length;
  document.querySelectorAll('[data-panier-compte]').forEach(s => { s.textContent = n ? String(n) : ''; s.hidden = !n; });
  document.querySelectorAll('.btn-panier').forEach(b => b.setAttribute('aria-label', L2('Panier', 'السلة') + (n ? ' (' + n + ')' : '')));
}
function poserBoutonsPanier(){
  const fab = (cls) => { const b = el('button',{type:'button', class:'btn-panier ' + cls, onclick:() => ouvrirPanier(), 'data-aide':L2('Votre panier : commandez tous vos imprimés en une fois','سلتك: اطلب كل مطبوعاتك مرة واحدة')});
    b.innerHTML = SAC; b.append(el('span',{class:'bp-txt'}, L2('Panier','السلة')), el('span',{class:'bp-n', 'data-panier-compte':''})); return b; };
  const tete = document.querySelector('.top .outils-tete');
  if (tete && !tete.querySelector('.btn-panier')) tete.prepend(fab('tete'));
  const bh = document.querySelector('#studio .barre-h .wrap'), coeur = document.getElementById('studioCoeur');
  if (bh && !bh.querySelector('.btn-panier')) bh.insertBefore(fab('studio-panier'), coeur || null);
  majBoutonsPanier();
}
function rouvrirArticle(it){
  const d = designArticle(it); if (!d) return;
  document.getElementById('tcFeuille')?.close();
  produit = it.prod; try { rendreSelecteurs(); } catch(_) {}
  Panier.edition = it.id; Panier.restaurer = it;
  ouvrirStudio(d, it.couleur, it.metier);
}
function nomArticle(it){ const d = designArticle(it); if(it.prod==='carnets')return trA(PRODUITS[it.prod].nom)+(d?' · '+d.nom:''); return trA(PRODUITS[it.prod].nom) + L2(' · modèle ', ' · النموذج ') + (d ? d.id.slice(1) + ' « ' + d.nom + ' »' : ''); }
function quoiArticle(it){ const P = PRODUITS[it.prod], c = ctxArticle(it); try { return P.quoi ? P.quoi(c) : P.nom; } catch(_) { return P.nom; } }
/* Code promo dans le panier (20 déc. 2026) */
function blocPromo(rafraichir){
  if (!window.TCPromo) return null;
  const p = TCPromo.actif(), msg = el('p',{class:'pa-promo-msg', role:'status'});
  if (p) {
    return el('div',{class:'pa-promo ok'},
      el('span',{}, L2('Code ','الرمز ') , el('b',{}, p.code), L2(' appliqué : −',' مطبّق: −') + p.pct + ' %' + (p.min ? L2(' (dès ',' (ابتداءً من ') + p.min + L2(' DT HT)',' د.ت)') : '')),
      el('button',{type:'button', class:'extra-btn', onclick:() => { TCPromo.retirer(); rafraichir(); }}, L2('Retirer','حذف')));
  }
  const inp = el('input',{type:'text', name:'code-promo', autocomplete:'off', autocapitalize:'characters', spellcheck:'false', maxlength:'32', placeholder:L2('Code promo','رمز التخفيض'), 'aria-label':L2('Code promo','رمز التخفيض')});
  const go = el('button',{type:'button', class:'extra-btn'}, L2('Appliquer','تطبيق'));
  const essayer = async () => { go.disabled = true; const r = await TCPromo.valider(inp.value); go.disabled = false;
    if (r.ok) rafraichir(); else { msg.textContent = r.message; msg.classList.add('erreur'); } };
  go.onclick = essayer; inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); essayer(); } });
  return el('div',{class:'pa-promo'}, el('label',{class:'pa-promo-champ'}, el('span',{}, L2('Vous avez un code promo ?','لديك رمز تخفيض؟')), el('span',{class:'pa-promo-ligne-saisie'}, inp, go)), msg);
}
function ouvrirPanier(){
  const corps = el('div',{class:'pa-corps'}), pied = el('div',{class:'pa-pied'});
  const dlg = feuille(L2('Votre panier','سلتك'), [corps], [pied]);
  dlg.classList.add('feuille-panier');
  const r = () => {
    const a = Panier.lire();
    if (!a.length) { corps.replaceChildren(el('p',{class:'pa-vide'}, L2('Votre panier est vide.','سلتك فارغة.')), el('p',{class:'note'}, L2('Dans le studio, choisissez la quantité puis touchez « Ajouter au panier ». Ajoutez autant d’imprimés que vous voulez : carte, en-tête, enveloppe… puis commandez le tout en une fois.','في الاستوديو، اختر الكمية ثم المس « أضف إلى السلة ». أضف ما تشاء من المطبوعات ثم اطلبها كلها مرة واحدة.')));
      pied.replaceChildren(el('button',{type:'button', class:'btn','data-cart-nav':'close', onclick:() => dlg.close()}, L2('Fermer','إغلاق'))); return; }
    const T = totalPanier(a);
    corps.replaceChildren(
      ...a.map(it => { const P = PRODUITS[it.prod], c = ctxArticle(it), d = designArticle(it), p = prixArticle(it);
        const mini = el('span',{class:'pa-mini'}); try { mini.append(noeud(dessin(it.prod, d, c, 'recto'))); } catch(_) {}
        const qs = (() => { try { return P.quantites(c); } catch(_) { return [it.quantite]; } })();
        const sel = el('select',{'aria-label':L2('Quantité','الكمية'), onchange:(ev) => { Panier.mettre({...it, quantite:Number(ev.target.value)}, it.id); r(); }},
          qs.map(q => { const pq = P.prix({...c, quantite:q}, q); return el('option',{value:q, selected:q === it.quantite}, nb(q) + ' ' + P.unite + ' · ' + (pq == null ? L2('sur devis','حسب عرض السعر') : dt(pq) + ' HT')); }));
        return el('div',{class:'pa-article'}, mini,
          el('div',{class:'pa-info'}, el('b',{}, nomArticle(it)),TC25.detail(it.prod,c), el('small',{}, it.prod==='carnets' ? CarnetsTC.recap(c,it.quantite) : document.documentElement.lang === 'ar' ? noteExtra(it.prod, c) : quoiArticle(it)),
            textePropres(it.prod) ? el('small',{class:'pa-propre'}, L2('Textes adaptés pour ce produit','نصوص معدّلة لهذا المنتج')) : null,
            el('div',{class:'pa-ligne'}, sel, el('b',{class:'pa-prix'}, p == null ? L2('Sur devis','حسب عرض السعر') : dt(p))),
            el('div',{class:'pa-actions'}, el('button',{type:'button', class:'extra-btn', onclick:() => rouvrirArticle(it)}, L2('Modifier','تعديل')),
              el('button',{type:'button', class:'extra-btn pa-retirer', onclick:() => { Panier.retirer(it.id); r(); }}, L2('Retirer','حذف'))))); }),
      window.TCVente ? TCVente.bloc(a, T, r) : '',
      el('div',{class:'total pa-total'},
        T.pack ? el('div',{class:'pack'}, el('span',{}, nomPack(T) + L2(' (cartes, en-têtes, enveloppes)',' (بطاقات، رؤوس رسائل، ظروف)')), el('span',{}, '− ' + dt(T.remise))) : null,
        T.remisePromo ? el('div',{class:'pack pa-promo-ligne'}, el('span',{}, L2('Code promo ','رمز التخفيض ') + T.promo.code + ' (−' + T.promo.pct + ' %)'), el('span',{dir:'ltr'}, '− ' + dt(T.remisePromo))) : null,
        el('div',{class:'grand'}, el('span',{}, T.devis ? L2('Total HT (hors devis)','المجموع دون الأداءات (دون ما هو حسب العرض)') : L2('Total HT','المجموع دون الأداءات')), el('span',{}, dt(T.net)))),
      blocPromo(r),
      el('p',{class:'note'}, L2('Prix HT · FODEC 1 % et TVA 19 % en sus · BAT par e-mail avant impression.','الأسعار دون الأداءات · نسخة إثبات بالبريد قبل الطباعة.')));
    pied.replaceChildren(el('button',{type:'button', class:'btn btn-ligne','data-cart-nav':'continue', onclick:() => dlg.close()}, L2('Continuer','متابعة')),
      el('button',{type:'button', class:'btn','data-cart-nav':'next', onclick:() => commanderPanier(corps, pied, dlg)}, L2('Passer commande','إتمام الطلب') + ' →'));
  };
  r();
}
async function apercuJpg(d, nom){
  const st = await policesIntegrees(d.svg);
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(enSvg({...d, svg: st + (window.photosIntegrees ? await window.photosIntegrees(d.svg) : d.svg)}, 1)); await im.decode();
  const k = 1600 / Math.max(d.W, d.H), cv = document.createElement('canvas'); cv.width = Math.round(d.W * k); cv.height = Math.round(d.H * k);
  const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height);
  return new File([await new Promise(res => cv.toBlob(res, 'image/jpeg', 0.86))], nom, {type:'image/jpeg'});
}
const telTunisien = (v) => TCTel.valide(v, (x) => /^[2-9]\d{7}$/.test(x.replace(/[\s.\-()]/g, '').replace(/^(\+|00)216/, '')));
function commanderPanier(corps, pied, dlg){
  const a = Panier.lire(); if (!a.length) return;
  const T = totalPanier(a), ar = document.documentElement.lang === 'ar';
  const champ = (nom, lib, attrs = {}) => el('label',{class:'champ' + (attrs.large ? ' large' : '')}, el('span',{}, lib), el(attrs.zone ? 'textarea' : 'input',{name:nom, rows:attrs.zone ? 3 : null, type:attrs.type || null, autocomplete:attrs.ac || null, inputmode:attrs.im || null, placeholder:attrs.ph || null, value:attrs.zone ? null : (attrs.v || '')}));
  const f = el('form',{class:'pa-form', novalidate:true},
    el('div',{class:'champs'},
      champ('nom', L2('Nom et prénom *','الاسم واللقب *'), {ac:'name', v:memo.contact.nom}),
      champ('email', L2('E-mail *','البريد الإلكتروني *'), {type:'email', ac:'email', v:memo.contact.email}),
      champ('telephone', L2('Téléphone *','الهاتف *'), {type:'tel', ac:'tel', im:'tel', v:memo.contact.telephone, ph:L2('8 chiffres','8 أرقام')}),
      champ('ville', L2('Ville *','المدينة *'), {ac:'address-level2'}),
      champ('adresse', L2('Adresse de livraison *','عنوان التسليم *'), {ac:'street-address', large:true}),
      champ('mf', L2('Matricule fiscal (facultatif)','المعرف الجبائي (اختياري)'), {ph:'1234567A/A/M/000', large:true}),
      champ('remarques', L2('Remarques (facultatif)','ملاحظات (اختياري)'), {zone:true, large:true})),
    el('input',{class:'cache', name:'bot-field', tabindex:'-1', autocomplete:'off'}),
    el('p',{class:'note'}, L2('Livraison : 20 DT HT pour une commande de moins de 400 DT HT, offerte au-dessus. Rien à payer en ligne : vous recevez le BAT par e-mail pour accord avant impression.',
      'التسليم: 20 د.ت دون الأداءات لطلبية أقل من 400 د.ت، ومجاني فوق ذلك. لا شيء للدفع على الخط: تصلك نسخة الإثبات بالبريد للموافقة قبل الطباعة.')),
    el('p',{class:'erreur', role:'alert'}));
  corps.replaceChildren(el('p',{class:'pa-recap'}, a.length + L2(' article' + (a.length > 1 ? 's' : '') + ' · Total ',' منتج · المجموع ') + dt(T.net) + ' HT' + (T.promo ? L2(' (code ',' (الرمز ') + T.promo.code + ' −' + T.promo.pct + ' %)' : '')), f);
  const envoyer = el('button',{type:'button', class:'btn'}, L2('Envoyer ma commande','أرسل طلبيتي') + ' →');
  pied.replaceChildren(el('button',{type:'button', class:'btn btn-ligne','data-cart-nav':'back', onclick:() => ouvrirPanierDans(dlg)}, L2('← Panier','← السلة')), envoyer);
  const resumeTexte = (numero, quand, client, v, F) => {
    const lignes = a.map((it, i) => { const p = prixArticle(it), P = PRODUITS[it.prod];
      return `${i + 1}. ${nomArticle(it)} — couleur ${TC25.single(it.prod,ctxArticle(it))?'1 encre '+TC25.pick(it.prod,ctxArticle(it))[1]+' ('+TC25.pick(it.prod,ctxArticle(it))[0]+')':nomsCouleurs(it.couleur)} — ${nb(it.quantite)} ${P.unite} — ${p == null ? 'sur devis' : dt(p) + ' HT'}\n   ${quoiArticle(it)}${textePropres(it.prod).replace(/\n/g, '\n   ')}`; });
    const tx = Object.entries(memo.champs || {}).filter(([k, v]) => typeof v === 'string' && v.trim() && CHAMPS[k]).map(([k, v]) => `${CHAMPS[k]} : ${v.trim()}`);
    const vides = [...new Set(a.flatMap(it => PRODUITS[it.prod].champs || []))].filter(k => CHAMPS[k] && !String((memo.champs || {})[k] || '').trim()).map(k => CHAMPS[k]);
    const logo = estLogoBase(memo.logo) ? (() => { const {id} = lireLogoBase(memo.logo); return 'logo de base n° ' + id.slice(1); })() : memo.logo ? 'fourni par le client (fichier joint)' : 'aucun';
    const coord = `Client : ${client.nom}${client.societe ? ' (' + client.societe + ')' : ''}\nE-mail : ${client.email}\nTéléphone : ${client.telephone}\nAdresse de livraison : ${[client.adresse, client.ville].filter(Boolean).join(', ')}\nMatricule fiscal : ${client.mf || '—'}${(v.remarques || '').trim() ? '\nRemarques : ' + v.remarques.trim() : ''}`;
    return `${numero ? 'DEMANDE ' + numero + ' du ' + quand + ' — PANIER, BAT à envoyer par e-mail pour validation avant impression' : 'PANIER du ' + quand + ' — commande envoyée par WhatsApp (le site n’a pas pu l’enregistrer)'}\n\n${coord}\n\nPANIER — ${a.length} article(s)\n\n${lignes.join('\n\n')}\n\n${T.pack ? T.packInfo.nom + ' : − ' + dt(T.remise) + '\n' : ''}${T.promo ? 'CODE PROMO : ' + T.promo.code + ' — ' + T.promo.nom + ' (−' + T.promo.pct + ' %, valable jusqu’au ' + T.promo.fin + ') : − ' + dt(T.remisePromo) + ' HT — à vérifier avant le BAT\n' : ''}TOTAL : ${dt(T.net)} HT${T.devis ? ' (hors articles sur devis)' : ''} + livraison ${fraisLivraison(T.net) ? dt(LIVRAISON) + ' HT' : 'offerte'} = ${dt(F.ht)} HT · ${dt(F.ttc)} TTC${numero ? ' (devis joint)' : ''}\n\nTEXTES DU CLIENT (communs à tous les produits)\n${tx.length ? tx.join('\n') : '(aucun)'}${vides.length ? '\nLaissés vides (rien d’imprimé) : ' + vides.join(', ') : ''}\nLogo : ${logo}`;
  };
  const bouton = (t) => { envoyer.disabled = false; envoyer.textContent = t || L2('Envoyer ma commande','أرسل طلبيتي') + ' →'; };
  envoyer.onclick = async () => {
    const v = Object.fromEntries(new FormData(f)), err = f.querySelector('.erreur'); err.textContent = '';
    const manque = [];
    if (!(v.nom || '').trim()) manque.push(L2('votre nom','اسمك'));
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test((v.email || '').trim())) manque.push(L2('un e-mail valide','بريد إلكتروني صحيح'));
    if (!telTunisien(v.telephone)) manque.push(L2('un numéro tunisien à 8 chiffres','رقم تونسي من 8 أرقام'));
    if (!(v.ville || '').trim()) manque.push(L2('la ville','المدينة'));
    if (!(v.adresse || '').trim()) manque.push(L2('l’adresse de livraison','عنوان التسليم'));
    if (!VALIDE.mf(v.mf || '')) manque.push(L2('un matricule fiscal au format 1234567A/A/M/000 (ou laissez vide)','معرف جبائي بالشكل 1234567A/A/M/000 (أو اتركه فارغاً)'));
    if (manque.length) { err.textContent = L2('Il manque : ','ينقص: ') + manque.join(', ') + '.'; return; }
    /* 13 déc. 2026 : jamais de texte d'exemple imprimé — le nom principal et les textes de contenu sont obligatoires */
    const manqA = [...new Set(a.flatMap(it => champsManquants(it.prod, memo.champs)))];
    if (manqA.length) { err.textContent = L2('Avant de commander, remplissez dans le studio (bouton « Modifier » d’un article) : ','قبل الطلب، املأ في الاستوديو (زر « تعديل »): ') + manqA.map(k => trA(CHAMPS[k] || k)).join(', ') + L2('. Nous n’imprimons jamais les textes d’exemple.','. لا نطبع أبداً النصوص النموذجية.'); return; }
    memo.contact = {...memo.contact, nom:v.nom.trim(), email:v.email.trim(), telephone:v.telephone.trim(), ville:v.ville.trim(), adresse:v.adresse.trim(), mf:(v.mf || '').trim()}; sauverMemo();
    envoyer.disabled = true; envoyer.textContent = L2('Préparation de vos fichiers et de votre devis…','جارٍ تحضير ملفاتك وعرض السعر…');
    const quand = new Date().toLocaleString('fr-FR', {dateStyle:'short', timeStyle:'short'});
    const client = {nom:v.nom.trim(), societe:String((memo.champs || {}).societe || '').trim(), email:v.email.trim(), telephone:v.telephone.trim(), adresse:v.adresse.trim(), ville:v.ville.trim(), mf:(v.mf || '').trim().toUpperCase()};
    const lignes = lignesPanier(a, T), F = fiscal(lignes);
    /* Même circuit que la commande d'un seul produit : numéro WEB réservé, fichiers vectoriels, aperçus filigranés et devis PDF */
    let cle = ''; try { cle = sessionStorage.getItem('tc-panier-cle') || Array.from(crypto.getRandomValues(new Uint8Array(24)), n => n.toString(16).padStart(2, '0')).join(''); sessionStorage.setItem('tc-panier-cle', cle); } catch(_) {}
    const numero = cle ? await reserverNumero(cle) : null;
    let resume = resumeTexte(numero, quand, client, v, F), ok = false, erreurs = null;
    if (numero) {
      const fd = new FormData();
      fd.append('form-name', 'conception'); fd.append('bot-field', v['bot-field'] || ''); fd.append('langue', ar ? 'ar' : 'fr'); fd.append('mode', 'commande'); fd.append('origine', 'panier');
      for (const k of ['nom','societe','email','telephone','adresse','ville','mf']) fd.append(k, client[k]);
      fd.append('demande', resume); fd.append('numero', numero); fd.append('total_ttc', f3(F.ttc)); fd.append('cle', cle);
      if (T.promo) { fd.append('code_promo', T.promo.code); fd.append('remise_promo', T.promo.pct + ' %'); }
      try {
        const fi = await fichiersItems(a.map(it => [it.prod, designArticle(it), ctxArticle(it)]), numero);
        fd.append('planches', JSON.stringify(fi.planches)); fi.sources.forEach(x => fd.append('sources[]', x));
        fi.apercus.forEach(x => fd.append('apercus[]', x));
        fd.append('devis', await pdfDevis({numero, date:quand, client, lignes, fiscal:F}));
        await joindreLogo(fd, ctxArticle(a[0]));
        const blobs = () => Array.from(fd.values()).filter(x => x instanceof Blob), taille = () => blobs().reduce((t, x) => t + x.size, 0);
        if (blobs().length > 38) { err.textContent = L2('Votre panier est trop grand pour un seul envoi. Commandez-le en deux fois.','سلتك كبيرة جداً لإرسال واحد. اطلبها على مرتين.'); bouton(); return; }
        if (taille() > 10485760) { err.textContent = L2('Les fichiers dépassent 10 Mo. Commandez le panier en deux fois ou réduisez le logo.','الملفات تتجاوز 10 ميغا. اطلب السلة على مرتين أو صغّر الشعار.'); bouton(); return; }
        const tImp = fi.imprimables.reduce((t, x) => t + x.size, 0);
        let noteImp = '\n\nFICHIERS D’IMPRESSION : ';
        if (fi.imprimables.length && taille() + tImp <= 10485760 && blobs().length + fi.imprimables.length <= 38) { fi.imprimables.forEach(x => fd.append('fichiers[]', x)); noteImp += fi.imprimables.length + ' PDF vectoriel(s) joint(s) — format fini + fond perdu 5 mm (sauf enveloppes), traits de coupe, textes vectorisés.'; }
        else noteImp += !fi.imprimables.length ? 'non générés : à préparer à l’atelier.' : 'trop lourds ou trop nombreux pour le mail : à générer depuis le dossier de la commande.';
        if (fi.alertes.length) noteImp += '\nÀ VÉRIFIER :\n- ' + [...new Set(fi.alertes)].join('\n- ');
        fd.set('demande', resume + noteImp);
        envoyer.textContent = L2('Envoi en cours…','جارٍ الإرسال…');
        const rep = await posterJson(fd); ok = rep.ok; erreurs = rep.erreurs || null;
      } catch(x) { console.error(x); }
    } else resume = resumeTexte(null, quand, client, v, F);
    if (erreurs) { err.textContent = Object.values(erreurs).join(' '); bouton(); return; }
    if (ok) { Panier.vider(); try { sessionStorage.removeItem('tc-panier-cle'); } catch(_) {} }
    /* WhatsApp de secours : la commande complète (référence, coordonnées, articles, couleurs, textes) */
    const wa = 'https://wa.me/21624678721?text=' + encodeURIComponent(ok
      ? L2('Bonjour, je viens de passer commande sur le Design studio (panier), référence ','مرحباً، أرسلت طلبية من استوديو التصميم (السلة)، المرجع ') + numero + '.\n' + client.nom + ' · ' + client.telephone
      : L2('Bonjour, voici ma commande du Design studio (panier). L’envoi par le site n’a pas abouti.\n\n','مرحباً، هذه طلبيتي من استوديو التصميم (السلة). لم يتم الإرسال عبر الموقع.\n\n') + resume);
    corps.replaceChildren(el('div',{class:'pa-fin'},
      el('b',{}, ok ? L2('Commande envoyée, merci !','تم إرسال الطلبية، شكراً!') : L2('L’envoi n’a pas abouti.','لم يتم الإرسال.')),
      el('p',{}, ok ? L2('Commande ' + numero + ' reçue. Vous recevez l’aperçu et le devis par e-mail ; notre atelier vous enverra le BAT pour validation avant impression.','تم استلام الطلبية ' + numero + '. تصلك المعاينة وعرض السعر بالبريد، ثم نسخة الإثبات للموافقة قبل الطباعة.')
        : L2('Envoyez-nous votre panier sur WhatsApp : le message complet est prêt. Votre panier reste enregistré.','أرسل لنا سلتك عبر واتساب: الرسالة كاملة جاهزة. سلتك تبقى محفوظة.')),
      el('a',{class:'btn btn-ligne', href:wa, target:'_blank', rel:'noopener'}, ok ? L2('Prévenir aussi sur WhatsApp','أعلمنا أيضاً عبر واتساب') : L2('Envoyer sur WhatsApp','أرسل عبر واتساب'))));
    pied.replaceChildren(el('button',{type:'button', class:'btn','data-cart-nav':'close', onclick:() => dlg.close()}, L2('Fermer','إغلاق')));
  };
}
/* Lignes du devis d'un panier (même présentation que pour un seul produit) */
function lignesPanier(a, T){
  const lignes = a.map(it => { const p = prixArticle(it); return {qte:it.quantite, pu: p == null ? null : p / it.quantite, total:p, des:quoiArticle(it)}; });
  if (T.pack && T.remise) lignes.push({qte:1, des:'Remise ' + T.packInfo.nom + ' (cartes, en-têtes et enveloppes)', pu:-T.remise, total:-T.remise});
  const rp = window.TCPromo ? TCPromo.remise(T.total) : 0;
  if (rp) lignes.push({qte:1, des:TCPromo.libelle(), pu:-rp, total:-rp, promo:true});
  { const f = fraisLivraison(T.total - rp); lignes.push({qte:1, des: f ? 'Livraison (Grand Tunis)' : 'Livraison offerte (commande à partir de ' + FRANCO + ' DT HT)', pu:f, total:f, livraison:true}); }
  return lignes;
}
function ouvrirPanierDans(dlg){ dlg.close(); ouvrirPanier(); }
window.addEventListener('storage', (ev) => { if (ev.key === Panier.CLE) majBoutonsPanier(); });

/* ============ Studio ============ */
const studio = $('#studio');
let dernierModele = null;
$('#fermerStudio').onclick = fermerStudio;
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && studio.classList.contains('ouvert')) fermerStudio(); });
function fermerStudio(){
  TC26Zoom.cleanup(); TC24.cleanup(); studio.classList.remove('ouvert');
  document.body.style.overflow = '';
  lienPage(); galerie();
  const ouvreurs = [...document.querySelectorAll('.atelier-model-open')];
  (ouvreurs.find(b => b.dataset.modele === dernierModele) || $('#favBtn'))?.focus({preventScroll:true});
}
/* Liens directs : /conception/?produit=entetes&metier=medical&modele=151 ouvre le studio sur ce modèle */
function lienPage(d){ try { const q = new URLSearchParams(); if (produit !== 'cartes' || d) q.set('produit', produit); if (metier !== 'tous') q.set('metier', metier); if(specialite)q.set('specialite',specialite); if(produit==='carnets')q.set('doc',doc); if (d) q.set('modele', produit==='carnets' ? d.id : d.id.slice(1));
  history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + (d ? '' : location.hash)); } catch(err) {} }

const initialPocketFormat=new URLSearchParams(location.search).get('format');
function ouvrirStudio(design, couleur, met, shared, reprise){
  let v24;
  TC26Zoom.cleanup(); TC24.cleanup();
  dernierModele = design.id;
  const prod = produit, P = PRODUITS[prod]; lienPage(design);
  const e = {design, spe28:specialite, metier:met, couleur, verso:'assorti', sens: prod === 'cartes' ? sens : 'h', doc, format:'A5', plis:'2', liasses:'50', pap1:'bleu', pap2:'vert', numerotation:'oui', encreCarnet:'couleur', numero:'', quantite:null, champs:memo.champs, logo:memo.logo, extras:{}};
  if (prod === 'enveloppes') e.fenetre = 'non';
  if (prod === 'chemises') { e.format = 'A4'; e.pellic = 'mat'; e.fond = 'couleur'; }
  if (TC25.canSwitch(prod)) e.encre = 'quadri';
  if (design.style === 'eco') { e.encre = 'mono'; if (!e.couleur.includes('|') || !ECO_COULEURS.includes(e.couleur.split('|')[0])) e.couleur = ECO_COULEURS[1] + '|' + ECO_COULEURS[1]; if (prod === 'cartes') { e.verso = 'blanc'; e.pel1 = 'non'; e.coul2 = 'non'; } }
  if (prod === 'blocs') { e.fmtBloc = 'A5'; e.regle = 'lignes'; e.feuilles = 50; e.encre = 'quadri'; }
  if (P.imp) Object.assign(e, IMPS[prod].defauts || {});
  if(prod==="pochettes" && Object.hasOwn(FMT_POCHETTE,initialPocketFormat))e.format=initialPocketFormat;
  if (prod === 'fiches') { e.papier = 350; e.cols = memo.cols || (memo.cols = COLS_FICHE.map(k => ({...k}))); }
  if (TRIO.includes(prod)) trioDe(prod, met).filter(k => k !== prod).forEach(k => { if (assorti(k, design)) { const qs = PRODUITS[k].quantites({...e}); e.extras[k] = {actif:false, q: qs.includes(1000) ? 1000 : qs[1] || qs[0]}; } });
  if (packVoulu && packVoulu.q[prod] && !Panier.restaurer && !reprise) { e.quantite = packVoulu.q[prod];
    for (const [k, q] of Object.entries(packVoulu.q)) if (e.extras[k]) e.extras[k] = {...e.extras[k], actif:true, q, opts:{...(e.extras[k].opts || {}), ...(k === 'enveloppes' && packVoulu.fenetre ? {fenetre:'oui'} : {})}};
    if (prod === 'enveloppes' && packVoulu.fenetre) e.fenetre = 'oui'; }
  if (!Panier.restaurer && !reprise) reglagesHassan(prod, e);
  if(shared)readDesignLink(e,shared.q,shared.fragment);
  /* 12 déc. 2026 — article du panier rouvert avec « Modifier » : on remet ses réglages et sa quantité */
  { const rest = Panier.restaurer; Panier.restaurer = null;
    if (rest && rest.prod === prod && rest.design === design.id) { const rg = {...(rest.reglages || {})}; if (rg.cert_langue) { e.champs.cert_langue = rg.cert_langue; delete rg.cert_langue; } Object.assign(e, rg); e.quantite = rest.quantite; }
    else Panier.edition = null; }
  if(reprise){Object.assign(e,reprise.values);Panier.edition=reprise.edit||null}
  if(prod==='carnets')CarnetsTC.normalize(e);
  const showInks=shared?.q?.get('encre')==='mono'&&TC25.canSwitch(prod)&&!shared.fragment;
  if(showInks){e.encre='mono';e.encreUnie='#1548BD'}
  TC25.sync(prod,e);
  const couleurModele=e.paletteOrigine||e.couleur;
  if(e.logo&&!estLogoBase(e.logo))TC25.prepare(e.logo).then(()=>{if(studio.classList.contains('ouvert'))window.rerendreStudio?.()});
  let refreshMini=()=>{};
  let face = 'recto', ouvert = 0;
  const scene = $('#scene'), faces = $('#faces'), autres = $('#autres'), panneau = $('#panneau');
  document.querySelector('#studio .tc-share')?.remove();
  document.getElementById('tcSuite')?.remove();
  document.getElementById('tcFamilyDialog')?.remove();
  const familyLabel=localLabel('Voir la famille','عرض المجموعة');
  const thumb=el('img',{alt:''}),full=el('img',{alt:localLabel('Papeterie assortie du modèle','المطبوعات المتناسقة للنموذج')});
  const toggle=el('button',{type:'button',class:'family-thumb','aria-haspopup':'dialog',hidden:true},thumb,el('span',{},familyLabel));
  const box=el('div',{id:'tcSuite',class:'family-row'},toggle,sharePanel(prod,e));
  const suite = el('details',{class:'tc-accord'},
    el('summary',{},L2('Imprimés assortis et partage','مجموعة المطبوعات والمشاركة')),box);
  const close=el('button',{type:'button',class:'btn btn-ligne'},localLabel('Revenir au produit','العودة إلى المنتج'));
  const dialog=el('dialog',{id:'tcFamilyDialog','aria-label':familyLabel},full,close);
  studio.append(dialog);
  toggle.onclick=()=>dialog.showModal();
  close.onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>toggle.focus({preventScroll:true}));
  dialog.addEventListener('keydown',ev=>{if(ev.key==='Escape')ev.stopPropagation();});
  let timer,revision=0;
  const refreshDesk=()=>{
    const version=++revision;clearTimeout(timer);
    timer=setTimeout(async()=>{
      if(!box.isConnected)return;
      try{
        const url=await Bureaux.familyImage(prod,e.design,e);
        if(version!==revision || !box.isConnected)return;
        toggle.hidden=!url;
        if(url){thumb.src=url;full.src=url;}
      }catch{if(version===revision)toggle.hidden=true;}
    },160);
  };
  const coeurStudio = () => { const bt = $('#studioCoeur'), on = estFavori(prod, e.design); bt.innerHTML = COEUR; bt.append(el('span',{}, on ? 'Dans mes favoris' : 'Ajouter aux favoris')); bt.classList.toggle('on', on); bt.setAttribute('aria-pressed', String(on));
    bt.onclick = () => { basculerFavori(prod, e.design); coeurStudio(); }; };
  const titre = () => { $('#studioTitre').textContent = P.nom + ' · ' + e.design.nom + (prod==='carnets' ? ' · ' + DOCS[e.doc] : ''); coeurStudio(); };
  const rendu = () => {
    for(const k of Object.keys(e.extras))if(!assorti(k,e.design))delete e.extras[k];
    champsArEnv.hidden = !(P.ar && (e.design.bilingue || P.bilingue)); scene.classList.toggle('sans-logo', !e.logo); $('#astuceLogo').hidden = !!e.logo; scene.title = e.logo ? '' : 'Cliquez pour ajouter votre logo';
    if (P.faces) scene.replaceChildren(el('div',{class:'faces3'}, ...facesDe(P, e).map(x => { const d = dessin(prod, e.design, e, x); return el('figure',{class:x==='interieur' || d.W > d.H*1.25 ? 'large' : ''}, noeud(d), el('figcaption',{}, (P.legendes || (prod === 'fiches' ? {couverture:'Page 1 · face', dos:'Page 4 · dos', interieur:'Pages 2 et 3 · intérieur'} : {couverture:'Face', dos:'Dos', recto:'Recto', verso:'Verso'}))[x])); })));
    else if (prod === 'cartes') scene.replaceChildren(el('div',{class:'duo'}, ...['recto','verso'].map(x => el('figure',{}, noeud(dessin(prod, e.design, e, x)), el('figcaption',{}, x==='recto'?'Recto':'Verso')))));
    else { const d = dessin(prod, e.design, e, face), n = noeud(d);
      if (d.H > d.W) { n.style.width = 'auto'; n.style.height = window.innerWidth < 960 ? '30vh' : 'min(64vh, 820px)'; }
      scene.replaceChildren(n); }
    titre(); refreshDesk(); refreshMini(); v24?.paint(); };
  let boxSens = null;   // choix du sens dans l'étape « Sens », tenu à jour quand on bascule sous l'aperçu
  const rendreFaces = () => faces.replaceChildren(...(prod === 'cartes' ? [['h','Horizontale'],['v','Verticale']] : []).map(([x, l]) => el('button',{type:'button', class:'sens-'+x, 'aria-pressed':String((e.sens || 'h')===x), 'data-aide': x === 'v' ? 'Voir la carte en vertical (5,5 × 8,5 cm)' : 'Voir la carte en horizontal (8,5 × 5,5 cm)',
    onclick:()=>{ if (e.sens === x) return; e.sens = x; sens = x; face = 'recto'; rendreFaces(); rendu(); majEtapes(); if (boxSens) [...boxSens.children].forEach((b, i) => b.setAttribute('aria-pressed', String(['h','v'][i] === x))); }}, el('i',{}), l)));
  const choixPolice = (liste, cle) => { const box = el('div',{class:'choix polices'}); const r = () => box.replaceChildren(...liste.map(([k,l]) => el('button',{type:'button', 'aria-pressed':String(ECO[cle]===k), style:'font-family:'+POLICES[k],
      onclick:()=>{ ECO[cle] = k; r(); sauverMemo(); rendu(); rendreAutres(); majEtapes(); }}, cle === 'ar' ? 'الياسمين' : l, el('small',{style:'font-family:inherit'}, cle === 'ar' ? l : 'Aa 123')))); r(); return box; };
  window.rerendreStudio = () => { rendu(); rendreAutres(); };
  const texteCertificat = () => {
    /* 6 déc. 2026 : le texte du certificat est dans UNE seule langue — français par défaut, arabe au choix. L'en-tête ne change pas. */
    const box = el('div');
    const r = () => { const libre = e.champs.cert_mode === 'libre', enAr = e.champs.cert_langue === 'ar', cle = enAr ? 'cert_ar' : 'cert_fr';
      const zone = el('textarea',{'data-zoom-key':cle,rows:7, ...(enAr ? {dir:'rtl', lang:'ar'} : {}), oninput:(ev)=>{ e.champs[cle] = ev.target.value; rendu(); majEtapes(); }}); zone.value = e.champs[cle] || '';
      box.replaceChildren(
        el('p',{class:'etiquette'}, 'Langue du texte'),
        el('div',{class:'choix'}, ...[['fr','Français','Le plus courant'],['ar','Arabe','عربية']].map(([v,l,d]) => el('button',{type:'button','aria-pressed':String((enAr ? 'ar' : 'fr') === v), onclick:()=>{ e.champs.cert_langue = v; if (e.champs.cert_mode === 'libre') { const k2 = v === 'ar' ? 'cert_ar' : 'cert_fr'; if (!(e.champs[k2] || '').trim()) e.champs[k2] = v === 'ar' ? CERT_AR_DEF : CERT_FR_DEF; } r(); rendu(); majEtapes(); }}, l, el('small',{}, d)))),
        el('p',{class:'etiquette'}, 'Texte'),
        el('div',{class:'choix'}, ...[['modele','Texte proposé','À compléter à la main'],['libre','Mon texte','Je l’écris moi-même, comme dans Word']].map(([v,l,d]) => el('button',{type:'button','aria-pressed':String((e.champs.cert_mode || 'modele') === v), onclick:()=>{ e.champs.cert_mode = v; if (v === 'libre' && !(e.champs[cle] || '').trim()) e.champs[cle] = enAr ? CERT_AR_DEF : CERT_FR_DEF; r(); rendu(); majEtapes(); }}, l, el('small',{}, d)))),
        libre ? el('div',{class:'champs', style:'margin-top:12px'}, el('label',{class:'champ large'}, el('span',{}, enAr ? 'Texte en arabe' : 'Texte en français'), zone)) : null,
        el('p',{class:'note'}, libre ? 'Le texte occupe toute la largeur de la page. Les points (.....) laissent la place pour écrire à la main. L’en-tête reste celui du modèle.' : 'Le texte habituel, avec les lignes à compléter à la main. L’en-tête reste celui du modèle.')); };
    r(); return box; };
  const memeStyle = () => P.styles ? P.designs.filter(d => d.style===e.design.style) : P.designs;
  const rendreAutres = () => { autres.hidden = true; };
  const choix = (opts, cle, apres) => { const box = el('div',{class:'choix','data-setting':cle}); const r = () => box.replaceChildren(...opts.map(([v,l,d]) => el('button',{type:'button','data-choice':String(v),'aria-pressed':String(e[cle]===v), onclick:()=>{ e[cle]=v; if(cle==='encre'){TC25.sync(prod,e);rendreTeintes();} r(); apres && apres(); rendu(); rendreAutres(); majEtapes(); }}, l, d? el('small',{},d):null))); r(); return box; };

  const reglagesTypo = () => {
    const box = el('div',{class:'typo-reglages'});
    const maj = () => { sauverMemo(); rendu(); rendreAutres(); majEtapes(); r(); };
    const rangee = (L, cle, police) => el('div',{class:'choix' + (police ? ' polices' : ''),'data-typo':cle}, ...L.map(([k,l]) => el('button',{type:'button','aria-pressed':String(TYPO[cle]===k), 'data-style-key':k,style: police && k !== 'auto' ? 'font-family:' + POLICES[k]+'!important' : null, onclick:()=>{ TYPO[cle] = k; maj(); }},
      police === 'ar' && k !== 'auto' ? 'الياسمين' : l, police && k !== 'auto' ? el('small',{style:'font-family:inherit'}, police === 'ar' ? l : 'Aa 123') : null)));
    const bascule = (cle, l, st) => el('button',{type:'button','aria-pressed':String(!!TYPO[cle]), style:st, onclick:()=>{ TYPO[cle] = !TYPO[cle]; maj(); }}, l);
    const eco = estEco(e);
    const r = () => box.replaceChildren(
      TC24.sample(e,prod), ...(eco ? [el('p',{class:'note'}, 'Pack médical éco : la police se choisit dans l’étape « Police ».')] : [el('p',{class:'etiquette'}, 'Police en français'), rangee(TYPO_FR, 'fr', 'fr'), el('p',{class:'etiquette'}, 'Police en arabe'), rangee(TYPO_AR, 'ar', 'ar')]),
      el('p',{class:'etiquette'}, 'Style du nom et des titres'), el('div',{class:'choix'}, bascule('gras', 'Gras', 'font-weight:800'), bascule('ital', 'Italique', 'font-style:italic')),
      el('p',{class:'etiquette'}, 'Taille'), choixTaille(),
      ...(eco ? [] : [el('div',{class:'v25-text-colors'},el('p',{class:'etiquette'}, 'Couleur du texte'), rangee(TYPO_COULEURS, 'couleur'))]),
      el('p',{class:'etiquette'}, 'Espacement des lettres'), rangee(TYPO_LETTRES, 'lettres'),
      el('p',{class:'etiquette'}, 'Interligne'), rangee(TYPO_LIGNES, 'lignes'),
      el('p',{class:'etiquette'}, 'Alignement des blocs de texte'), rangee(TYPO_ALIGN, 'align'),
      el('button',{type:'button', class:'btn btn-ligne petit', style:'margin-top:12px', hidden: !typoActive(), onclick:()=>{ Object.assign(TYPO, TYPO_DEF); maj(); }}, 'Revenir aux réglages du modèle'));
    r(); return box; };
  const choixTaille = () => { const box = el('div',{class:'choix'}); const r = () => box.replaceChildren(...[[1,'Normale'],[1.2,'Grande','+20 %'],[1.4,'Très grande','+40 %']].map(([v,l,d]) => el('button',{type:'button','aria-pressed':String(+memo.taille===v), onclick:()=>{ memo.taille = v; sauverMemo(); r(); rendu(); rendreAutres(); majEtapes(); }}, l, d ? el('small',{},d) : null))); r(); return box; };
  /* Étapes du panneau */
  const teintes = el('div',{class:'teintes'}), inkInline=el('div',{class:'v25-inline'});
  const changeInk=hex=>{
    TC25.setInk(e,hex);rendreTeintes();rendu();rendreAutres();rendreExtras();majEtapes();
    panneau.querySelector('.pas.ouvert button[data-ink="'+hex+'"]')?.focus({preventScroll:true});
  };
  const rendreTeintes = () => {
    const one=TC25.single(prod,e);
    teintes.className=one?'v25-colors':'teintes';
    inkInline.hidden=!one;inkInline.replaceChildren();
    if(one){
      if(prod==='carnets'){
        teintes.replaceChildren(TC25.detail(prod,e),el('p',{class:'note'},L2('Pour changer de couleur, sélectionnez « En couleur » dans Mon carnet.','لتغيير اللون اختر الطباعة بالألوان في دفتري.')));
        return
      }
      teintes.replaceChildren(TC25.palette(prod,e,changeInk));
      if(prod==='cartes'&&e.coul2==='oui')teintes.append(TC25.palette2(e,hex=>{e.encre2=hex;rendreTeintes();rendu();rendreAutres();rendreExtras();majEtapes();}));
      if(TC25.canSwitch(prod))inkInline.append(TC25.palette(prod,e,changeInk));
      return
    }
    /* 23 déc. 2026 : la liste des palettes part de la couleur du modèle (elle ne se réordonne plus à chaque clic) */
    const colors=[...new Set([couleurModele,...TC24.palette({...e,couleur:couleurModele},P),...(estEco(e)?ECO_COULEURS.map(x=>x+'|'+x):P.duo?DUOS:COULEURS)])];
    const choisirTeinte=v=>{e.couleur=v;e.paletteOrigine=v;rendreTeintes();rendu();rendreAutres();rendreExtras();majEtapes();};
    const pastilles=colors.map(v=>{
      const b=el('button',{type:'button','aria-label':L2('Couleurs ','الألوان ')+nomsCouleurs(v),'aria-pressed':String(e.couleur===v),onclick:()=>choisirTeinte(v)});
      b.innerHTML=chip(v);b.title=nomsCouleurs(v);return b;
    });
    if(P.duo&&!estEco(e)&&TC25.duoOk(prod)){
      teintes.className='v25-colors';
      teintes.replaceChildren(TC25.duo(prod,e,choisirTeinte),el('div',{class:'tc-presets'},el('p',{},L2('Ou une palette prête','أو ألوان جاهزة')),el('div',{class:'teintes'},...pastilles)));
      return
    }
    teintes.replaceChildren(...pastilles);
  };
  rendreTeintes();
  const champ = (c, attrs={}) => {
    if (c === 'tel') { const z = TCTel.champ(TC24.get(prod,e,'tel'), (v) => { TC24.set(prod,e,'tel',v); rendu(); majEtapes(); }, {placeholder: TC28.examples(e.design,e).tel || textes(e.metier, {}, null).tel || ''});
      z.dataset.editField = 'tel'; return el('div',{class:'champ champ-tel'}, el('span',{}, CHAMPS.tel), z); }
    const long = CHAMPS_LONGS.includes(c), z = el(long ? 'textarea' : 'input',{'data-edit-field':c,value: long ? null : (TC24.get(prod,e,c) ?? ''), rows: long ? (c === 'carte' ? 10 : 5) : null, placeholder: TC28.examples(e.design,e)[c] || textes(e.metier, {}, null)[c] || '', ...attrs, oninput:(ev)=>{ TC24.set(prod,e,c,ev.target.value); rendu(); majEtapes(); }});
    if (long) z.value = TC24.get(prod,e,c) ?? '';
    return el('label',{class:'champ'+(c==='adresse'||c==='adresse_ar'||long?' large':'')}, el('span',{}, CHAMPS[c]), z); };
  const vg = el('div',{class:'vg'}, e.logo ? vignetteLogo(e.logo, e.couleur) : '＋');
  const inputLogo = el('input',{type:'file', accept:'image/*', 'aria-label':'Ajouter mon logo', onchange:(ev)=>{ const fi = ev.target.files[0]; if (!fi) return; const r = new FileReader();
      r.onload = () => { e.logo = memo.logo = r.result; memo.logoFichier = fi; sauverMemo(); rendreBase(); TC25.prepare(r.result).then(() => { rendu(); rendreAutres(); }); vg.replaceChildren(el('img',{src:r.result, alt:''})); txtLogo.textContent = 'Changer mon logo'; rendu(); rendreAutres(); }; r.readAsDataURL(fi); }});
  const txtLogo = el('b',{}, e.logo ? 'Changer mon logo' : 'Ajouter mon logo');
  const zoneLogoUp = el('div',{class:'logo-zone'}, vg, el('div',{}, txtLogo, el('div',{class:'note', style:'margin:0'}, 'PNG, JPG ou photo de votre logo')), inputLogo);
  /* Logothèque : « Je n'ai pas de logo » */
  const choixLogo = {met: LOGOS.some(l => l.metier === e.metier) ? e.metier : 'conseil', st:'tous', ouvert:false, mono: estLogoBase(e.logo) && lireLogoBase(e.logo).mono};
  const appliquerLogo = (v) => { e.logo = memo.logo = v; memo.logoFichier = null; sauverMemo(); vg.replaceChildren(v ? vignetteLogo(v, e.couleur) : '＋'); txtLogo.textContent = v ? 'Changer mon logo' : 'Ajouter mon logo'; rendu(); rendreAutres(); majEtapes(); rendreBase(); };
  const boiteBase = el('div',{class:'logotheque'});
  const rendreBase = () => {
    const cur = estLogoBase(e.logo) ? lireLogoBase(e.logo) : null, [c, a] = e.couleur.split('|'), f = textes(e.metier, e.champs, null);
    if (!choixLogo.ouvert) { boiteBase.replaceChildren(el('button',{type:'button', class:'btn-base', onclick:()=>{ choixLogo.ouvert = true; rendreBase(); }}, el('b',{}, cur ? 'Logo de base n° ' + cur.id.slice(1) + ' · changer' : 'Je n’ai pas de logo : choisir un logo de base'), el('small',{}, 'Inclus avec votre commande · ' + LOGOS.length + ' logos par métier et par style'))); return; }
    const puce = (lib, actif, fn) => el('button',{type:'button', class:'puce', 'aria-pressed':String(actif), onclick:fn}, lib);
    const liste = LOGOS.filter(l => l.metier === choixLogo.met && (choixLogo.st === 'tous' || l.famille === choixLogo.st));
    const compo = cur ? cur.compo : 'seul', mono = choixLogo.mono;
    boiteBase.replaceChildren(...[
      el('div',{class:'lt-tete'}, el('b',{}, 'Logos de base'), el('button',{type:'button', class:'lt-x', 'aria-label':'Fermer', onclick:()=>{ choixLogo.ouvert = false; rendreBase(); }}, '×')),
      el('div',{class:'lt-puces'}, ...Object.keys(PICTOS_LOGO).map(k => puce(METIERS[k].nom, choixLogo.met === k, () => { choixLogo.met = k; rendreBase(); }))),
      el('div',{class:'lt-puces'}, puce('Tous les styles', choixLogo.st === 'tous', () => { choixLogo.st = 'tous'; rendreBase(); }), ...Object.entries(NOMS_STYLES).map(([k, n]) => puce(n, choixLogo.st === k, () => { choixLogo.st = k; rendreBase(); }))),
      el('div',{class:'choix lt-couleurs'}, ...[[false,'Bicolore','Couleur principale + accent'],[true,'Une couleur','La couleur principale seule']].map(([v, l, s]) => el('button',{type:'button','aria-pressed':String(mono === v), onclick:()=>{ choixLogo.mono = v; if (cur) appliquerLogo(valeurLogo(cur.id, compo, v)); else rendreBase(); }}, l, el('small',{}, s)))),
      el('div',{class:'lt-grille'}, ...liste.map(L => { const d = logoBase(L.id, 'seul', f, c, a || c, mono);
        return el('button',{type:'button', class:'lt-tuile', 'aria-pressed':String(!!cur && cur.id === L.id), title:L.nom + ' · ' + NOMS_STYLES[L.famille], onclick:()=>appliquerLogo(valeurLogo(L.id, compo, mono))}, noeud(d), el('small',{}, 'n° ' + L.id.slice(1))); })),
      cur ? el('div',{class:'lt-fichier'}, el('div',{class:'lt-apercu'}, noeud(logoBase(cur.id, compo, f, c, a || c, mono))), el('small',{}, 'Votre fichier logo, livré avec la commande (enseigne, réseaux, tampon…). Sur les imprimés, le symbole se place à l’emplacement du logo.')) : null,
      cur ? el('div',{class:'choix', style:'margin-top:10px'}, ...Object.entries(COMPOS).map(([k, n]) => el('button',{type:'button', 'aria-pressed':String(compo === k), onclick:()=>appliquerLogo(valeurLogo(cur.id, k, mono))}, n))) : null,
      el('p',{class:'note'}, 'Le logo de base prend votre nom, vos initiales et les couleurs du modèle, sur tous vos imprimés. Inclus avec votre commande ; une création sur mesure se demande à notre designer.'),
      e.logo ? el('button',{type:'button', class:'lien-x', onclick:()=>appliquerLogo(null)}, 'Retirer le logo') : null].filter(Boolean));   // v21 : plus de « null » affiché
  };
  rendreBase();
  const zoneLogo = el('div',{}, zoneLogoUp, boiteBase);
  scene.onclick = ev => { if(v24?.editNode(ev.target))return; if(!e.logo && ev.target.closest('.emplacement-logo')) inputLogo.click(); };
  const champsArEnv = el('div',{class:'champs', style:'margin-top:10px'}, ...(P.ar || []).map(c => champ(c,{dir:'rtl', lang:'ar'})));
  const champsAr = el('div',{class:'champs', style:'margin-top:10px'}, champ('nom_ar',{dir:'rtl', lang:'ar'}), champ('fonction_ar',{dir:'rtl', lang:'ar'}), champ('societe_ar',{dir:'rtl', lang:'ar'}), champ('adresse_ar',{dir:'rtl', lang:'ar'}));
  const tableauCols = el('div');
  const rendreCols = () => {
    if (!e.cols) return;
    const ligne = (k, i) => el('div',{class:'col-fiche'},
      el('b',{}, 'Colonne ' + (i+1) + (i === 0 ? ' · étroite' : i === 1 ? ' · large' : ' · ajoutée')),
      el('div',{class:'champs'},
        el('label',{class:'champ'}, el('span',{}, 'Titre en français'), el('input',{value:k.fr, placeholder:'Vide = pas de français', oninput:(ev)=>{ k.fr = ev.target.value; rendu(); majEtapes(); }})),
        el('label',{class:'champ'}, el('span',{}, 'Titre en arabe'), el('input',{value:k.ar, dir:'rtl', lang:'ar', placeholder:'فارغ = بدون عربية', oninput:(ev)=>{ k.ar = ev.target.value; rendu(); majEtapes(); }}))),
      i === 2 ? el('button',{type:'button', class:'lien', onclick:()=>{ e.cols.splice(2, 1); rendreCols(); rendu(); majEtapes(); }}, 'Retirer cette colonne') : null);
    tableauCols.replaceChildren(...e.cols.map(ligne),
      e.cols.length < 3 ? el('button',{type:'button', class:'ajout-col', onclick:()=>{ e.cols.push({fr:'Traitement', ar:'العلاج'}); rendreCols(); rendu(); majEtapes(); }}, '+ Ajouter une colonne') : el('p',{class:'note'}, '3 colonnes au maximum.'),
      el('p',{class:'note'}, 'Écrivez le titre de chaque colonne en français, en arabe, ou les deux. Le tableau occupe toute la hauteur des pages 2 et 3.'));
  };
  rendreCols();
  const quantites = () => P.quantites(e);
  const prixDe = (q) => P.prix(e, q);
  const qte = el('div',{class:'qte'});
  const rendreQte = () => { if (e.quantite && !quantites().includes(e.quantite)) e.quantite = null;
    qte.replaceChildren(...quantites().map(q => el('button',{type:'button','aria-pressed':String(e.quantite===q), onclick:()=>{ e.quantite=q; rendreQte(); rendreExtras(); majEtapes(); }},
      el('b',{}, nb(q)+' '+P.unite), el('span',{}, prixDe(q) == null ? 'prix confirmé avec le BAT' : dt(prixDe(q)/q)+P.parUnite), el('b',{}, prixDe(q) == null ? 'Sur devis' : dt(prixDe(q)))))); };
  const blocExtras = el('div');
  /* 6 déc. 2026 — « Modifier » un assorti : brouillon séparé, rien ne change tant qu'on n'a pas enregistré, et seul cet assorti change */
  const modifierExtra = (k) => {
    const x = e.extras[k], Pk = PRODUITS[k], d0 = assorti(k, e.design), base = ctxExtra(e, k, x);
    const brouillon = {opts:{...(x.opts || {})}, q:x.q};
    OPTS_EXTRA[k].forEach(([c]) => { if (!(c in brouillon.opts)) brouillon.opts[c] = valOpt(base, c); });
    const apercu = el('div',{class:'fe-apercu'}), note = el('p',{class:'fe-note'}), reglages = el('div'), qteBox = el('div',{class:'qte'});
    const ctxB = () => ctxExtra(e, k, {...x, opts:brouillon.opts});
    const r = () => {
      const c = ctxB();
      apercu.replaceChildren(noeud(dessin(k, d0, c, k === 'chemises' ? 'couverture' : 'recto')));
      note.textContent = noteExtra(k, c);
      reglages.replaceChildren(...OPTS_EXTRA[k].filter(([cle]) => !(cle === 'encre' && estEco(c)) && !(['pel1','coul2'].includes(cle) && !estEco(c))).map(([cle, lib, vals]) => el('div',{},
        el('p',{class:'etiquette'}, L2(...lib)),
        el('div',{class:'choix'}, ...vals.map(([v, l, s]) => el('button',{type:'button', 'aria-pressed':String(valOpt(c, cle) === v), onclick:() => { brouillon.opts[cle] = v; r(); }}, L2(...l), s ? el('small',{}, s) : null))))));
      if(TC25.single(k,c)&&k!=='carnets')reglages.append(TC25.palette(k,c,hex=>{brouillon.opts.encreUnie=hex;r()}));
      const qs = Pk.quantites(c); if (!qs.includes(brouillon.q)) brouillon.q = qs.includes(1000) ? 1000 : qs[0];
      qteBox.replaceChildren(...qs.map(q => { const p = Pk.prix(c, q);
        return el('button',{type:'button', 'aria-pressed':String(brouillon.q === q), onclick:() => { brouillon.q = q; r(); }},
          el('b',{}, nb(q) + ' ' + Pk.unite), el('span',{}, p == null ? L2('prix confirmé avec le BAT','السعر يؤكَّد مع نسخة الإثبات') : dt(p / q) + Pk.parUnite), el('b',{}, p == null ? L2('Sur devis','حسب عرض السعر') : dt(p))); }));
    };
    r();
    const enregistrer = el('button',{type:'button', class:'btn', onclick:() => { x.opts = brouillon.opts; x.q = brouillon.q; x.actif = true; dlg.close(); rendreExtras(); majEtapes(); }}, L2('Enregistrer pour ce produit','حفظ لهذا المنتج'));
    const annuler = el('button',{type:'button', class:'btn btn-ligne', onclick:() => dlg.close()}, L2('Annuler','إلغاء'));
    const remettre = x.opts ? el('button',{type:'button', class:'lien fe-remettre', onclick:() => { delete x.opts; dlg.close(); rendreExtras(); majEtapes(); }}, L2('Revenir aux réglages de ma commande','العودة إلى إعدادات طلبي')) : null;
    const dlg = feuille(L2('Modifier · ','تعديل · ') + trA(NOMS_EXTRAS[k] || Pk.nom), [
      el('p',{class:'fe-intro'}, L2('Ces réglages ne changent que ce produit. Votre commande principale et les autres produits restent tels quels. Les textes, le logo et les couleurs restent ceux de votre commande : c’est ce qui fait l’assortiment.',
        'هذه الإعدادات تغيّر هذا المنتج فقط. طلبيتك الرئيسية والمنتجات الأخرى تبقى كما هي. النصوص والشعار والألوان تبقى نفسها: هذا ما يجعلها متناسقة.')),
      apercu, note, reglages, el('p',{class:'etiquette'}, L2('Quantité','الكمية')), qteBox, remettre], [annuler, enregistrer]);
  };
  const rendreExtras = () => {
    const ks = Object.keys(e.extras);
    if (!ks.length) { blocExtras.replaceChildren(); return; }
    const T = totalCommande(prod, e);
    blocExtras.replaceChildren(el('div',{class:'extras'},
      el('h4',{}, L2('Imprimés assortis','مطبوعات متناسقة')), el('p',{}, L2('Choisissez les supports à ajouter. Le total est recalculé pour toute votre sélection.','اختر المطبوعات الإضافية لاحتساب المجموع.')),
      ...ks.map(k => { const x = e.extras[k], d = assorti(k, e.design), Pk = PRODUITS[k], ctx = ctxExtra(e, k, x), qs = Pk.quantites(ctx);
        if (!qs.includes(x.q)) x.q = qs.includes(1000) ? 1000 : qs[0];
        const sel = el('select',{'aria-label':L2('Quantité','الكمية'), onclick:(ev)=>ev.stopPropagation(), onchange:(ev)=>{ x.q = Number(ev.target.value); x.actif = true; rendreExtras(); majEtapes(); }}, qs.map(q => { const p = Pk.prix(ctx, q); return el('option',{value:q, selected:q===x.q}, nb(q)+' '+Pk.unite+' · '+(p == null ? 'sur devis' : dt(p)+' HT')); }));
        const stop = (fn) => (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); };
        const actions = el('span',{class:'extra-actions'},
          el('button',{type:'button', class:'extra-btn fort', onclick:stop(() => changerProduit(k))}, L2('Modifier dans le studio','تعديل في الاستوديو')),
          el('button',{type:'button', class:'extra-btn', onclick:stop(() => detailsExtra(k, ctx))}, L2('Détails','التفاصيل')),
          OPTS_EXTRA[k] ? el('button',{type:'button', class:'extra-btn', onclick:stop(() => modifierExtra(k))}, L2('Options','الخيارات')) : null,
          x.opts ? el('small',{class:'extra-perso'}, L2('Réglé à part','إعداد خاص')) : null);
        return el('label',{class:'extra'+(x.actif?' on':'')}, el('input',{type:'checkbox', checked:x.actif, onchange:(ev)=>{ x.actif = ev.target.checked; rendreExtras(); majEtapes(); }}),
          el('span',{class:'mini'}, noeud(dessin(k, d, ctx, k==='chemises'?'couverture':'recto'))), el('span',{}, el('b',{}, NOMS_EXTRAS[k] || Pk.nom), el('small',{class:'extra-spec'}, k==='carnets'?CarnetsTC.recap(ctx,x.q):noteExtra(k, ctx)), sel, actions));
      }),
      T.L.length ? el('div',{class:'total'}, ...T.L.map(([k,q,p]) => el('div',{}, el('span',{}, nb(q)+' '+PRODUITS[k].unite), el('span',{}, p == null ? 'sur devis' : dt(p)))),
        T.pack ? el('div',{class:'pack'}, el('span',{}, nomPack(T)), el('span',{}, '− '+dt(T.remise))) : null,
        el('div',{class:'grand'}, el('span',{}, T.devis ? 'Total HT (hors devis)' : 'Total HT'), el('span',{}, dt(T.total)))) : null));
  };
  /* 12 déc. 2026 — Sur ce produit seulement : masquer ou changer une ligne sans toucher aux autres imprimés */
  const blocPropres = () => {
    const box = el('details',{class:'propres'}), corps = el('div',{class:'propres-corps'}), resume = el('small',{});
    const pp = () => (memo.propres[prod] = memo.propres[prod] || {masques:[], textes:{}});
    const nettoyer = () => { const p = memo.propres[prod]; if (p && !(p.masques || []).length && !Object.values(p.textes || {}).some(v => (v || '').trim())) delete memo.propres[prod]; };
    const majResume = () => { const p = memo.propres[prod], n = p ? (p.masques || []).length + Object.values(p.textes || {}).filter(v => (v || '').trim()).length : 0;
      resume.textContent = n ? L2(n + (n > 1 ? ' réglages propres' : ' réglage propre') + ' à ce produit', n + ' إعداد خاص بهذا المنتج') : L2('Masquer ou changer une ligne','إخفاء سطر أو تغييره'); };
    const apres = () => { nettoyer(); sauverMemo(); rendu(); majResume(); majEtapes(); };
    const r = () => { const p = memo.propres[prod] || {masques:[], textes:{}};
      corps.replaceChildren(el('p',{class:'note'}, L2('Ces réglages ne changent que « ' + P.nom + ' ». Vos autres imprimés gardent tous leurs textes.', 'هذه الإعدادات تغيّر هذا المنتج فقط. مطبوعاتك الأخرى تحتفظ بكل نصوصها.')),
        ...TC28.fields(P,e.design).map(c => { const visible = !(p.masques || []).includes(c);
          const inp = el('input',{value:(p.textes || {})[c] || '', placeholder: visible ? L2('Même texte que sur les autres produits','نفس النص كالمنتجات الأخرى') : L2('Ligne masquée sur ce produit','سطر مخفي في هذا المنتج'), disabled: !visible, 'aria-label': (CHAMPS[c] || c) + L2(' — pour ce produit seulement',' — لهذا المنتج فقط'),
            oninput:(ev) => { const q = pp(); q.textes = q.textes || {}; q.textes[c] = ev.target.value; apres(); }});
          const bt = el('button',{type:'button', class:'propre-oeil', 'aria-pressed':String(visible), title: visible ? L2('Masquer cette ligne sur ce produit','إخفاء هذا السطر في هذا المنتج') : L2('Afficher de nouveau cette ligne','إظهار هذا السطر من جديد'),
            onclick:() => { const q = pp(); q.masques = visible ? [...(q.masques || []), c] : (q.masques || []).filter(x => x !== c); apres(); r(); majEtapes(); }}, visible ? L2('Affiché','ظاهر') : L2('Masqué','مخفي'));
          return el('div',{class:'propre-ligne' + (visible ? '' : ' masque'), 'data-champ':c}, el('span',{class:'propre-nom'}, CHAMPS[c] || c), bt, inp); }),
        memo.propres[prod] ? el('button',{type:'button', class:'lien', onclick:() => { delete memo.propres[prod]; apres(); r(); majEtapes(); }}, L2('Tout remettre comme sur les autres produits','إرجاع كل شيء كالمنتجات الأخرى')) : ''); };
    box.append(el('summary',{}, el('b',{}, L2('Sur ce produit seulement','في هذا المنتج فقط')), resume), corps);
    if (memo.propres[prod]) box.open = true;
    box.addEventListener('v24reset',()=>{r();majResume()}); r(); majResume(); return box; };
  /* 13 déc. 2026 — Logo : avec emplacement ou sans logo (choix valable pour tous les imprimés) */
  const modeLogo = () => { const box = el('div',{class:'choix-logo'});
    const r = () => { box.replaceChildren(el('p',{class:'etiquette'}, L2('Logo','الشعار')), el('div',{class:'choix'}, ...[[false, L2('Avec mon logo','مع شعاري'), L2('Un emplacement est prévu sur chaque imprimé','مكان مخصص في كل مطبوع')], [true, L2('Sans logo','بدون شعار'), L2('Le nom seul, sans emplacement','الاسم فقط بدون مكان للشعار')]].map(([v, l, d]) =>
      el('button',{type:'button', 'aria-pressed':String(!!memo.sansLogo === v), onclick:() => { memo.sansLogo = v; sauverMemo(); r(); rendu(); try { rendreAutres(); } catch(_) {} majEtapes(); }}, l, el('small',{}, d)))));
      if (typeof zoneLogo !== 'undefined' && zoneLogo) zoneLogo.hidden = !!memo.sansLogo; };
    r(); return box; };
  /* 12 déc. 2026 — Passer d'un produit à l'autre en un clic, sans quitter le studio (même modèle, mêmes textes, même logo) */
  const changerProduit = k => {
    const d2=assorti(k,e.design);if(!d2)return;
    const x=e.extras[k],c=ctxExtra(e,k,x);
    produit=k;try{rendreSelecteurs()}catch(_){}Panier.edition=null;
    const values=k==='carnets'?{...Panier.reglagesDe(c),quantite:c.quantite}:{};
    for(const a of ['encre','encreUnie','paletteOrigine'])if(c[a]!=null)values[a]=c[a];
    if(k!=='carnets'&&x?.opts)Object.assign(values,x.opts);
    ouvrirStudio(d2,c.couleur,e.metier,null,{values})
  };
  const barreProduits = () => {
    const ks = TRIO.includes(prod) ? trioDe(prod, met).filter(k => k === prod || assorti(k, e.design)) : [];
    const box = el('div',{class:'barre-produits', role:'navigation', 'aria-label':L2('Vos imprimés assortis','مطبوعاتك المتناسقة')});
    if (ks.length < 2) { box.hidden = true; return box; }
    box.append(el('p',{class:'bp-titre'}, el('b',{}, L2('Vos imprimés assortis','مطبوعاتك المتناسقة')), el('small',{}, L2('Touchez un produit pour le modifier','المس منتجاً لتعديله'))),
      el('div',{class:'bp-liste'}, ...ks.map(k => { const dans = Panier.contient(k, assorti(k, e.design) || e.design);
        const b = el('button',{type:'button', class:'bp-produit', 'aria-current': k === prod ? 'true' : null, onclick:() => { if (k !== prod) changerProduit(k); }});
        const ic = el('span',{class:'bp-ico'}); ic.innerHTML = PRODUITS[k].icone || ''; b.append(ic, el('span',{class:'bp-nom'}, trA(NOMS_COURTS[k] || PRODUITS[k].nom))); if (dans) b.append(el('i',{class:'bp-ok', title:L2('Dans le panier','في السلة')}, '✓')); return b; })));
    return box; };
  const msgPanier = el('p',{class:'pa-msg', role:'status'});
  const btnPanier = el('button',{type:'button', class:'btn btn-panier-ajout'});
  const majBtnPanier = () => { btnPanier.textContent = Panier.edition ? L2('Mettre à jour le panier','تحديث السلة') : L2('Ajouter au panier','أضف إلى السلة'); };
  let averti = '';
  const ajouter = () => {
    if (!e.quantite) { allerPas('Quantité'); msgPanier.textContent = L2('Choisissez d’abord la quantité, juste au-dessus.','اختر الكمية أولاً، في الأعلى.'); return; }
    /* 23 déc. 2026 : les textes d'exemple ne s'impriment pas — on le dit dès l'ajout au panier, pas seulement à la commande */
    const vides = champsManquants(prod, memo.champs);
    if (vides.length && averti !== prod) { averti = prod; allerPas('Quantité');
      msgPanier.replaceChildren(L2('À remplir : ','يجب ملء: ') + vides.map(k => trA(CHAMPS[k] || k)).join(', ') + L2('. Les textes d’exemple ne sont jamais imprimés. ','. لا نطبع أبداً النصوص النموذجية. '),
        el('button',{type:'button', class:'lien', onclick:() => { allerPas('Vos textes et logo'); setTimeout(() => panneau.querySelector('[data-edit-field="' + vides[0] + '"]')?.focus(), 350); }}, L2('Remplir mes textes','ملء نصوصي')), ' ',
        el('button',{type:'button', class:'lien', onclick:ajouter}, L2('Ajouter et remplir plus tard','أضف واملأ لاحقاً')));
      msgPanier.scrollIntoView?.({block:'center', behavior:'smooth'}); return; }
    const n = Panier.mettre({prod, design:e.design.id, couleur:e.couleur, metier:e.metier, quantite:e.quantite, reglages:Panier.reglagesDe(e)}, Panier.edition);
    Object.entries(e.extras || {}).forEach(([k, x]) => { if (!x.actif) return; const c = ctxExtra(e, k, x); Panier.mettre({prod:k, design:c.design.id, couleur:c.couleur, metier:e.metier, quantite:x.q, reglages:Panier.reglagesDe(c)}); });
    if(!Panier.lire().some(x=>x.id===n.id)){
      msgPanier.textContent=L2('Panier indisponible. Autorisez le stockage dans votre navigateur.','تعذّر حفظ السلة. اسمح بالتخزين في المتصفّح.');allerPas('Quantité');return;
    }
    Panier.edition = n.id; majBtnPanier();
    panneau.querySelector('.barre-produits')?.replaceWith(barreProduits());
    msgPanier.replaceChildren(L2('Ajouté au panier. ','أضيف إلى السلة. '), el('button',{type:'button', class:'lien', onclick:() => ouvrirPanier()}, L2('Voir ma commande','عرض طلبي')),
      L2(' — ou touchez un autre produit en haut pour le modifier.',' — أو المس منتجاً آخر في الأعلى لتعديله.'));
    ouvrirPanier();
  };
  btnPanier.onclick=ajouter;
  window.TCStudioCourant={prod,e,ajouter,quantite:()=>allerPas('Quantité')};   // pour les relances de Hassan
  const goCart=el('button',{type:'button',class:'v25-go',onclick:ajouter});
  const reviewActions=el('div',{class:'v25-actions'},goCart,
    el('button',{type:'button',class:'v25-edit-qty',onclick:()=>allerPas('Quantité')},L2('Modifier la quantité','تعديل الكمية')));
  const designer=el('details',{class:'v25-designer'},el('summary',{},L2('Faire améliorer par le designer','طلب تحسين التصميم')));
  designer.addEventListener('toggle',()=>{if(designer.open&&designer.childElementCount===1)designer.append(formulaireDesigner(prod,e))});
  majBtnPanier();
  const blocPanier = el('div',{class:'ajout-panier'}, btnPanier, el('small',{}, L2('Ajoutez plusieurs imprimés, puis commandez le tout en une fois.','أضف عدة مطبوعات ثم اطلبها كلها مرة واحدة.')), msgPanier);
  const ncrLine=prod==='carnets'?el('p',{class:'ncr-recap'}):null;
  const etapes = [
    {t:'Design', resume:()=> e.design.nom, corps:()=>{ const grille = el('div',{class:'choix-designs'});
      const vue = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach(x => { if (!x.isIntersecting) return; const b = x.target; vue.unobserve(b); b.querySelector('.mini').replaceChildren(noeud(dessin(prod, b._d, e, 'recto'))); }), {rootMargin:'200px'}) : null;
      grille.append(...memeStyle().map(d => { const b = el('button',{type:'button','aria-pressed':String(d===e.design), title:d.nom, onclick:(ev)=>{ e.design=d;lienPage(d); grille.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed', String(x===ev.currentTarget))); face='recto'; rendreFaces(); rendu(); rendreAutres(); majEtapes(); }}, el('span',{class:'mini'}), el('span',{class:'nm'}, d.nom));
        b._d = d; if (vue) vue.observe(b); else b.querySelector('.mini').append(noeud(dessin(prod, d, e, 'recto'))); return b; }));
      let key='';
      refreshMini=()=>{
        const token=[e.encre,e.encreCarnet,e.couleur,e.format,e.doc,e.fmtBloc,e.sens].join(':');if(token===key)return;key=token;
        for(const b of grille.querySelectorAll('button')){
          const mini=b.querySelector('.mini');if(!mini.firstChild)continue;
          if(vue){mini.replaceChildren();vue.observe(b)}else mini.replaceChildren(noeud(dessin(prod,b._d,e,'recto')))
        }
      };
      return [grille]; }},
    ...(prod === 'cartes' ? [{t:'Sens', resume:()=> e.sens === 'v' ? 'Verticale' : 'Horizontale', corps:()=>[ boxSens = choix([['h','Horizontale','8,5 × 5,5 cm'],['v','Verticale','5,5 × 8,5 cm']], 'sens', () => { sens = e.sens; face = 'recto'; rendreFaces(); }) ]}] : []),
    ...(prod === 'blocs' ? [{t:'Format et impression', resume:()=> e.fmtBloc + ' · ' + REGLES[e.regle] + ' · ' + e.feuilles + ' feuilles · ' + (e.encre === 'mono' ? '1 couleur' : 'quadri'), corps:()=>[
      choix([['A4','A4','21 × 29,7 cm'],['A5','A5','14,8 × 21 cm'],['A6','A6','10,5 × 14,8 cm']], 'fmtBloc', () => { rendreQte(); rendreExtras(); }),
      el('div',{style:'height:10px'}), choix([['lignes','Lignes','Pour les notes'],['pointilles','Pointillés','Plus discret'],['blanc','Sans lignes','Page libre, pour une lettre']], 'regle'),
      el('div',{style:'height:10px'}), choix([[50,'50 feuilles par bloc'],[100,'100 feuilles par bloc']], 'feuilles', () => { rendreQte(); rendreExtras(); }),
      el('div',{style:'height:10px'}), (estEco(e) ? el('p',{class:'note'}, 'Pack médical éco : impression 1 couleur, dans l’encre choisie.') : choix([['quadri','Quadri',localLabel('Palette du modèle','ألوان النموذج')],['mono','1 couleur',localLabel('10 encres au choix','١٠ ألوان حبر')]], 'encre', () => { rendreQte(); rendreExtras(); })),inkInline,
      el('p',{class:'note'}, 'Offset 80 g, collé en tête avec un carton au dos. En A4 sans lignes, le bloc sert aussi de papier à lettre.')]}] : []),
    ...(prod === 'fiches' ? [{t:'Papier et impression', resume:()=> e.papier + ' g · ' + (e.encre === 'mono' ? '1 couleur' : 'quadri'), corps:()=>[
      choix([[350,'Couché mat 350 g','Rainée et pliée'],[170,'Couché mat 170 g','Pliée']], 'papier', () => { rendreQte(); rendreExtras(); }),
      el('div',{style:'height:10px'}), (estEco(e) ? el('p',{class:'note'}, 'Pack médical éco : impression 1 couleur, dans l’encre choisie.') : choix([['quadri','Quadri',localLabel('Palette du modèle','ألوان النموذج')],['mono','1 couleur',localLabel('10 encres au choix','١٠ ألوان حبر')]], 'encre', () => { rendreQte(); rendreExtras(); })),inkInline,
      el('p',{class:'note'}, 'Format ouvert 44 × 31 cm, plié en 22 × 31 cm, sans rabat. 4 pages imprimées : la face (page 1), le grand tableau à l’intérieur (pages 2 et 3) et le dos (page 4).')]}] : []),
    ...(prod === 'certificats' ? [{t:'Texte du certificat', resume:()=> (e.champs.cert_langue === 'ar' ? 'Arabe' : 'Français') + ' · ' + (e.champs.cert_mode === 'libre' ? 'Mon texte' : 'Texte proposé'), corps:()=>[ texteCertificat() ]}] : []),
    ...(prod === 'fiches' ? [{t:'Tableau des pages 2 et 3', resume:()=> e.cols.map(k => k.fr || k.ar || '…').join(' · '), corps:()=>[ tableauCols ]}] : []),
    ...(MEDICAL.includes(prod) && prod !== 'fiches' ? [{t:'Impression', resume:()=> 'A5 · ' + (e.encre === 'mono' ? '1 couleur' : 'quadri'), corps:()=>[
      (estEco(e) ? el('p',{class:'note'}, 'Pack médical éco : impression 1 couleur, dans l’encre choisie.') : choix([['quadri','Quadri',localLabel('Palette du modèle','ألوان النموذج')],['mono','1 couleur',localLabel('10 encres au choix','١٠ ألوان حبر')]], 'encre', () => { rendreQte(); rendreExtras(); })),inkInline,
      el('p',{class:'note'}, 'Format A5 (14,8 × 21 cm), offset 80 g, blocs de 100 feuilles collés en tête. Français à gauche, arabe à droite : remplissez les deux dans « Vos textes et logo ».')]}] : []),
    ...(prod === 'chemises' ? [{t:'Finition', resume:()=> 'A4 · ' + (e.fond === 'blanc' ? 'fond blanc' : 'couleur') + ' · ' + (e.pellic === 'brillant' ? 'pelliculage brillant' : 'pelliculage mat'), corps:()=>[
      choix([['couleur','Couverture en couleur'],['blanc','Couverture sur fond blanc']], 'fond'),
      el('div',{style:'height:10px'}), choix([['mat','Pelliculage mat'],['brillant','Pelliculage brillant']], 'pellic', () => { rendreQte(); rendreExtras(); }),
      el('p',{class:'note'}, 'Format A4 : fermée 22 × 32 cm. Carton 300 g, impression quadri, pelliculage compris, découpe, pliage et collage compris. Seuls la face et le dos sont imprimés, l\'intérieur et le rabat restent blancs.')]}] : []),
    ...(prod==='carnets' ? [{t:'Mon carnet',
      resume:()=>e.format+' · '+e.plis+L2(' feuillets',' أوراق'),
      corps:()=>[CarnetsTC.panel(e,tousProduits?Object.keys(DOCS):TC28.optionsDoc(e.metier),
        tariff=>{if(tariff){rendreQte();rendreTeintes()} rendu(); majEtapes();},
        ()=>allerPas('Vos textes et logo'))]}] : []),
    ...(P.imp && (IMPS[prod].options || P.numerote) ? [{t:'Format et options', resume:()=> [...(IMPS[prod].options || []).map(o => ((o.choix.find(x => x[0] === e[o.cle]) || [])[1] || '')), P.numerote && e.numero ? 'dès n° ' + e.numero : ''].filter(Boolean).join(' · '), corps:()=>[
      ...(IMPS[prod].options || []).flatMap((o, i) => [i ? el('div',{style:'height:10px'}) : null, el('p',{class:'etiquette'}, o.titre), choix(o.choix, o.cle, () => { rendreQte(); rendreExtras(); })]),
      TC25.canSwitch(prod)?inkInline:null, P.numerote ? el('label',{class:'champ', style:'margin-top:10px'}, el('span',{},'N° de départ'), el('input',{inputmode:'numeric', placeholder:'0001', value:e.numero, oninput:(ev)=>{ e.numero = ev.target.value.replace(/\D/g, '').slice(0, 6); rendu(); majEtapes(); }})) : null,
      el('p',{class:'note v25-qty-note'}, P.note(e))]}] : []),
    ...(e.design.gabarit && window.FLYERS_PHOTO ? [{t:'Photo', resume:()=> window.FLYERS_PHOTO.resume(e), corps:()=>[window.FLYERS_PHOTO.panneau(e, () => { rendu(); majEtapes(); })]}] : []),
    ...(prod === 'enveloppes' ? [{t:'Fenêtre', resume:() => e.fenetre === 'oui' ? L2('À fenêtre','بنافذة') : L2('Sans fenêtre','دون نافذة'),
      corps:() => [choix([['non', L2('Sans fenêtre','دون نافذة')], ['oui', L2('À fenêtre','بنافذة')]], 'fenetre', () => { rendreQte(); rendreExtras(); }),
        el('p',{class:'note'}, L2('L’adresse du client se lit à travers la fenêtre transparente. Son emplacement est confirmé sur le BAT.','يُقرأ عنوان الحريف من النافذة الشفافة. يُؤكَّد موضعها في نسخة الإثبات.'))]}] : []),
    ...(['entetes','enveloppes'].includes(prod)&&!estEco(e)?[{t:'Impression',resume:()=>e.encre==='mono'?'1 couleur':prod==='enveloppes'?L2('2 couleurs','لونان'):'Quadri',corps:()=>[
      choix([['quadri',prod==='enveloppes'?L2('2 couleurs','لونان'):'Quadri'],['mono','1 couleur']], 'encre',()=>{rendreQte();rendreExtras()}),inkInline]}]:[]),
    ...(prod === 'cartes' && estEco(e) ? [{t:L2('Impression et finition','الطباعة والتشطيب'), resume:() => (e.coul2 === 'oui' ? L2('2 couleurs','لونان') : L2('1 couleur','لون واحد')) + ' · ' + L2(PEL_FR[e.pel1] || 'sans pelliculage', PEL_AR[e.pel1] || 'دون تغليف'), corps:()=>[
      el('p',{class:'etiquette'}, L2('Impression','الطباعة')), choix([['non',L2('1 couleur','لون واحد')],['oui',L2('2 couleurs','لونان'),L2('+ 10 DT / 1 000','+ 10 د.ت / 1000')]], 'coul2', () => { rendreTeintes(); rendreQte(); rendreExtras(); }),
      el('p',{class:'etiquette'}, L2('Pelliculage','التغليف')), choix([['non',L2('Sans pelliculage','دون تغليف')],['mat',L2('Mat','مطفي'),L2('+ 20 DT / 1 000','+ 20 د.ت / 1000')],['brillant',L2('Brillant','لامع'),L2('+ 20 DT / 1 000','+ 20 د.ت / 1000')]], 'pel1', () => { rendreQte(); rendreExtras(); }),
      el('p',{class:'note'}, L2('Papier couché 350 g. En 2 couleurs, la deuxième se choisit dans l’étape « Couleur ».','ورق مطلي 350 غ. عند الطباعة بلونين، اختر اللون الثاني في مرحلة « اللون ».'))]}] : []),
    {t:'Couleur', resume:()=> TC25.single(prod,e)?TC25.name(prod,e):'', pastille:true, corps:()=>[teintes, estEco(e) && !(prod === 'cartes') ? el('p',{class:'note'}, 'Pack médical éco : tout le modèle, logo compris, est imprimé dans cette seule encre, en aplat.') : null]},
    ...(estEco(e) ? [{t:'Police', resume:()=> nomPolice(ECO.fr, ECO_FR) + ' · ' + nomPolice(ECO.ar, ECO_AR), corps:()=>[
      el('p',{class:'etiquette'}, 'Français'), choixPolice(ECO_FR, 'fr'), el('p',{class:'etiquette'}, 'Arabe'), choixPolice(ECO_AR, 'ar'),
      el('p',{class:'note'}, 'La police choisie passe sur tous vos imprimés du pack médical éco : carte, en-tête, enveloppe, ordonnance…')]}] : []),
    {t:'Vos textes et logo', resume:()=> (e.champs[P.principal]||'').trim() || 'Exemple', corps:()=>[ el('p',{class:'partout'}, el('b',{},'Écrit une fois, repris partout.'), ' Vos textes et votre logo passent automatiquement sur la carte, l’en-tête, l’enveloppe et tous les autres imprimés.'), el('div',{class:'champs'}, TC28.fields(P,e.design).map(c => champ(c))), blocPropres(), champsArEnv, ...(e.design.arabe ? [champsAr] : []), modeLogo(), zoneLogo ]},
    {t:'Police et écriture', resume:()=> [TYPO.fr !== 'auto' ? nomPolice(TYPO.fr, TYPO_FR) : '', TYPO.ar !== 'auto' ? nomPolice(TYPO.ar, TYPO_AR) : '', ({1:'', 1.2:'Grande', 1.4:'Très grande'})[memo.taille] || '', TYPO.gras ? 'Gras' : '', TYPO.ital ? 'Italique' : ''].filter(Boolean).join(' · ') || 'Celle du modèle', corps:()=>[ reglagesTypo(),
      el('p',{class:'note'}, 'Vos réglages passent sur tous vos imprimés. Un texte trop long est resserré pour rester dans le cadre.')]},
    ...(prod === 'cartes' ? [{t:'Verso', resume:()=> VERSOS[e.verso].nom, corps:()=>[ choix(Object.entries(VERSOS).map(([v,x]) => [v, x.nom]), 'verso', () => { champsAr.hidden = e.verso!=='arabe' && !e.design.arabe; }), e.design.arabe ? null : champsAr ]}] : []),
    {t:'Quantité', resume:()=> { const T = totalCommande(prod, e); return e.quantite ? (T.L.length > 1 ? T.L.length+' produits · ' : nb(e.quantite)+' · ')+dt(T.total)+' HT' : ''; }, corps:()=>[ ncrLine, qte, prod==='carnets'?null:el('p',{class:'note v25-qty-note'}, P.note(e)), blocExtras, blocPanier ]},
    {t:'Panier', resume:()=> '', corps:()=>[reviewActions,designer]},
  ];
  champsAr.hidden = !e.design.arabe;
  const AIDES = {'Design':['Changez la mise en page du modèle'], 'Couleur':['Choisissez vos couleurs : elles passent sur tous vos imprimés'],
    'Vos textes et logo':['Tapez vos textes et ajoutez votre logo une seule fois : ils passent partout', 2], 'Quantité':['Choisissez la quantité : le prix s’affiche tout de suite', 4],
    'Panier':[L2('Vérifiez votre commande puis passez au panier.','راجع طلبك ثم انتقل إلى السلة.'), 5]};
  const textIndex = etapes.findIndex(x => x.t === 'Vos textes et logo');
  if (textIndex > 0) etapes.unshift(...etapes.splice(textIndex,1));
  if(prod==='carnets')etapes.unshift(...etapes.splice(etapes.findIndex(x=>x.t==='Mon carnet'),1));
  const blocs = etapes.map((x,i) => { const corps = el('div',{class:'corps'}, ...x.corps()); const a = AIDES[x.t] || [];
    const tete = el('button',{type:'button', onclick:()=>ouvrirPas(ouvert===i?-1:i), 'data-aide':a[0], 'data-aide-etape':a[1]}); return {x, el: el('div',{class:x.t==='Mon carnet'?'pas ncr-step':'pas'}, tete, corps), tete}; });
  let majEtapes = function(){ sauverMemo(); blocs.forEach((b,i) => {
    const r = b.x.resume(); b.el.classList.toggle('ouvert', i===ouvert); b.tete.setAttribute('aria-expanded',String(i===ouvert)); b.el.classList.toggle('fait', !!r || (b.x.pastille));
    b.tete.replaceChildren(el('span',{class:'n'}, String(i+1)), el('b',{}, b.x.t==='Panier'?L2('Voir ma commande','عرض طلبي'):b.x.t==='Mon carnet'?L2('Mon carnet','دفتري'):b.x.t), b.x.pastille && TC25.single(prod,e)?TC25.detail(prod,e):b.x.pastille ? el('span',{style:`width:18px;height:18px;border-radius:50%;background:${fondPastille(e.couleur)}`}) : el('small',{}, r)); }); }
  function ouvrirPas(i){ ouvert = i; majEtapes(); }
  const iPas = (t) => etapes.findIndex(x => x.t === t);
  const allerPas = (t) => {
    const i=iPas(t); if(i<0)return;
    ouvrirPas(i);
    requestAnimationFrame(()=>{
      const col = studio.querySelector('.scene-col');
      const reserved = getComputedStyle(col).position === 'sticky' && window.innerWidth < 960 ? col.offsetHeight : 0;
      const top = blocs[i].el.getBoundingClientRect().top + studio.scrollTop - studio.querySelector('.barre-h').offsetHeight - reserved - 10;
      studio.scrollTo({top:Math.max(0,top),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
    });
  };
  // Navigation directe et agrandissement à partir du dessin courant. Le document d'impression reste intact.
  const tools = $('#tc-tools');
  const zoom = () => {
    const figures = [...scene.querySelectorAll('figure')];
    const pages = (figures.length ? figures : [scene]).map((item,i) => ({
      art: item.querySelector('svg') || item.firstElementChild,
      label: item.querySelector('figcaption')?.textContent || L2('Aperçu','معاينة')
    })).filter(x => x.art);
    if (!pages.length) return;
    const canvas = el('div',{class:'tc-art'});
    const tabs = el('div',{class:'tc-sides'});
    const modal = el('dialog',{class:'tc-zoom','aria-label':L2('Aperçu avant impression','معاينة قبل الطباعة')},
      el('div',{class:'tc-zoom-nav'}, el('strong',{},e.design.nom), el('button',{type:'button',onclick:()=>modal.close()}, L2('Fermer ×','إغلاق ×'))),
      canvas, tabs, el('p',{},L2('Aperçu indicatif · Bon à tirer à valider avant impression','معاينة أولية · تتم الموافقة على النسخة النهائية قبل الطباعة')));
    const draw = n => {
      const art = pages[n].art.cloneNode(true);
      art.removeAttribute('style');
      canvas.replaceChildren(art);
      [...tabs.children].forEach((t,i)=>t.setAttribute('aria-pressed', String(i === n)));
    };
    if (pages.length>1) pages.forEach((p,i)=>tabs.append(el('button',{type:'button',onclick:()=>draw(i)},p.label)));
    modal.addEventListener('keydown',ev=>{ if(ev.key==='Escape')ev.stopPropagation(); });
    modal.addEventListener('close',()=>modal.remove(),{once:true});
    studio.append(modal); draw(0); modal.showModal();
  };
  const enlarge = el('button',{type:'button',onclick:zoom}, L2('Agrandir ↗','تكبير ↗'));
  const modelTitle = el('b',{});
  tools.replaceChildren(modelTitle,enlarge);
  const totalBarre = el('small',{'aria-live':'polite'});
  const actionLabel = el('b',{});
  const next = el('button',{type:'button', class:'fort', onclick:()=>{
    if(ouvert===iPas('Panier') && e.quantite) {ajouter();return;}
    allerPas(e.quantite ? 'Panier' : 'Quantité');
  }}, actionLabel);
  const barreStudio = el('div',{class:'studio-barre',role:'navigation','aria-label':L2('Actions du studio','أدوات الاستوديو')},
    prod==='carnets' ? el('button',{type:'button',onclick:()=>allerPas('Mon carnet')},L2('Mon carnet','دفتري')) : el('button',{type:'button', onclick:zoom}, L2('Aperçu','معاينة')),
    el('button',{type:'button', onclick:()=>allerPas('Vos textes et logo')}, L2('Mes textes','نصوصي')),
    totalBarre, next);
  const review = el('div',{class:'tc-review'});
  blocs[iPas('Panier')].el.querySelector('.corps').prepend(review);
  const majBarre = () => {
    if(ncrLine)ncrLine.textContent=CarnetsTC.recap(e,e.quantite);
    modelTitle.textContent = e.design.nom + (prod==='cartes' ? (e.sens === 'v' ? ' · 55 × 85 mm' : ' · 85 × 55 mm') : '');
    const T = totalCommande(prod,e);
    const step = ouvert===iPas('Panier') ? 5 : ouvert===iPas('Quantité') ? 4 : 3;
    studio.querySelectorAll('.tc-steps li').forEach((node,i)=>{
      node.classList.toggle('tc-done', i+1<step);
      if(i+1===step) node.setAttribute('aria-current','step'); else node.removeAttribute('aria-current');
    });
    studio.classList.toggle('v25-single',TC25.single(prod,e));
    const toCart=L2('Aller au panier','الانتقال إلى السلة'),select=L2('Choisir la quantité','اختر الكمية');
    goCart.textContent=e.quantite?toCart+' →':select;
    reviewActions.lastElementChild.hidden=!e.quantite;
    actionLabel.textContent = !e.quantite?select:step===5?toCart:L2('Voir ma commande','عرض طلبي');
    panneau.querySelectorAll('.v25-qty-note').forEach(n=>n.textContent=trA(P.note(e)));
    if (!e.quantite || T.devis) {
      review.replaceChildren(el('strong',{},trA(P.nom)+' · '+e.design.nom),TC25.detail(prod,e)||'',
        el('p',{},e.quantite?nb(e.quantite)+' · '+L2('Prix sur devis','السعر حسب الطلب'):L2('Choisissez une quantité pour voir le total.','اختر الكمية لعرض المجموع.')));
      totalBarre.textContent = e.quantite ? L2('Prix sur devis','السعر حسب الطلب') : L2('Prix selon la quantité','السعر حسب الكمية');
    } else {
      const F = fiscal(lignesDevis(prod,e).filter(l=>!l.livraison));
      const delivery = fraisLivraison(T.total - (F.remise || 0));
      const detail = delivery ? L2('+ livraison ','+ التوصيل ') + dt(delivery).replace(' DT',' د.ت') + L2(' HT (offerte dès 400 DT HT)',' دون أداء (مجاني ابتداءً من 400 د.ت)') : L2('Livraison offerte','التوصيل مجاني');
      const rows = [[L2('Impression HT','الطباعة دون أداء'),T.total],...(F.remise?[[F.remiseLabel,-F.remise]]:[]),[L2('FODEC','فوديك'),F.fodec],[L2('TVA','الأداء على القيمة المضافة'),F.tva],[L2('Timbre fiscal','الطابع الجبائي'),F.timbre],[L2('Total TTC','المجموع شامل الأداء'),F.ttc]];
      review.replaceChildren(el('strong',{},L2('Ma commande','طلبي')),el('p',{},trA(P.nom)+' · '+nb(e.quantite)+' · '+e.design.nom),
        TC25.detail(prod,e)||'',prod==='carnets'?el('p',{class:'ncr-recap'},CarnetsTC.recap(e,e.quantite)):'',
        ...T.L.slice(1).map(([k,q])=>el('p',{},trA(PRODUITS[k].nom)+' · '+nb(q),TC25.detail(k,ctxExtra(e,k,e.extras[k])))),
        ...rows.map(([label,amount])=>el('div',{},label,el('b',{dir:'ltr'},dt(amount).replace(' DT',' د.ت')))),el('p',{class:'tc-livraison-note'},detail));
      const price = el('b',{dir:'ltr'},dt(F.ttc).replace(' DT',' د.ت')+L2(' TTC',' شامل الأداء'));
      const net = el('span',{dir:'ltr'},dt(F.ht).replace(' DT',' د.ت')+L2(' HT',' دون أداء'));
      totalBarre.replaceChildren(net,price,el('span',{class:'tc-delivery'},detail));
    }
  };
  studio.querySelector('.studio-barre')?.remove(); studio.append(barreStudio);

  const _maj = majEtapes; majEtapes = function(){ _maj(); majBarre(); v24?.record(); };
  window.__tcPromoMaj = () => { try { if (studio.classList.contains('ouvert')) majEtapes(); } catch(_) {} };
  if (!window.__tcPromoEcoute) { window.__tcPromoEcoute = true; window.addEventListener('tc-promo', () => window.__tcPromoMaj?.()); }
  // fiche du produit en tête du panneau : résumé d'une ligne, détail en un geste
  const FP = FICHES_PRODUIT[prod], ficheDet = FP ? el('details',{class:'fiche-studio'}, el('summary',{}, el('b',{}, 'Le produit'), el('span',{}, FP.l.slice(0, 3).map(x => x[1]).join(' · '))), ficheProduit(prod, true)) : null;

  suite.append(barreProduits());
  panneau.replaceChildren(...blocs.map(b => b.el), ...(ficheDet ? [ficheDet] : []), suite); poserBoutonsPanier();
  // sur téléphone, « La même identité » descend dans le panneau : la colonne d'aperçu, collée en haut, reste basse et laisse voir les étapes

  ouvert = prod==='carnets' ? iPas('Mon carnet') : Math.max(0, etapes.findIndex(x => x.t === 'Vos textes et logo'));
  if(reprise?.tab && iPas(reprise.tab)>=0)ouvert=iPas(reprise.tab);
  v24=TC24.mount({prod,e,P,scene,studio,panneau,tools,modelTitle,enlarge,reprise,tab:()=>etapes[ouvert]?.t,
    go:allerPas,paint:()=>{rendu();majEtapes()},refresh:()=>{rendreQte();rendreExtras();rendu();majEtapes()},
    extras:rendreExtras,fields:()=>{panneau.querySelector('.propres')?.dispatchEvent(new Event('v24reset'))}});
  rendreQte(); rendreExtras(); majEtapes(); rendreFaces(); rendreAutres(); rendu(); v24.start(); TC26Zoom.bind({prod,e,studio,scene,panneau});
  studio.classList.add('ouvert'); studio.scrollTop = 0; document.body.style.overflow = 'hidden';
  $('#fermerStudio').focus({preventScroll:true}); if(reprise?.scroll)studio.scrollTop=reprise.scroll;
  if(showInks){
    const inkStep=blocs.find(b=>b.el.contains(inkInline))||blocs.find(b=>b.x.t==='Couleur');
    if(inkStep)allerPas(inkStep.x.t)
  }
  
}

/* ============ Envoi ============ */
/* Les polices du site, intégrées dans le dessin exporté (sinon le navigateur les remplace par des polices par défaut) */
const CACHE_POLICES = {};
async function policesIntegrees(svg){return TC24.embed(svg);}
async function enPng(d, nom){
  const st = await policesIntegrees(d.svg);
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(enSvg({...d, svg: st + (window.photosIntegrees ? await window.photosIntegrees(d.svg) : d.svg)}, 1)); await im.decode();
  const dpi = Math.max(d.W, d.H) < 100 ? 600 : 300, ech = dpi / 25.4, cv = document.createElement('canvas'); cv.width = Math.round(d.W*ech); cv.height = Math.round(d.H*ech);
  const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,cv.width,cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height);
  return new File([await new Promise(r => cv.toBlob(r, 'image/png'))], nom, {type:'image/png'});
}
async function poster(fd){ try { const r = await fetch('/envoi.php', {method:'POST', body:fd, headers:{Accept:'application/json'}}); return r.ok && (await r.json()).ok; } catch(err) { return false; } }
async function posterJson(fd){ try { const r = await fetch('/envoi.php', {method:'POST', body:fd, headers:{Accept:'application/json'}}); const j = await r.json().catch(() => ({})); return {ok: r.ok && !!j.ok, numero: j.numero, erreurs: j.erreurs}; } catch(err) { return {ok:false}; } }
function merci(ok, texte, avecFichiers, numero){
  const lien = 'mailto:'+EMAIL+'?subject='+encodeURIComponent('Demande — page Conception')+'&body='+encodeURIComponent(texte);
  return el('div',{class:'ok'}, el('b',{}, ok ? 'Merci, c’est envoyé.' : 'L’envoi n’a pas abouti.'),
    el('p',{}, ok ? (numero ? `Commande ${numero} reçue. Le dossier a été enregistré pour vérification par l’atelier. Notre atelier vous enverra le BAT par e-mail pour validation avant impression.` : 'Notre designer vous répond par e-mail avec sa proposition.') : 'Envoyez-nous la demande par e-mail : le message est prêt'+(avecFichiers?' (joignez vos fichiers)':'')+'.'),
    ok ? null : el('a',{class:'gros', href:lien}, 'Envoyer par e-mail'));
}
/* ============ Commande : fichiers de production (PDF), aperçus filigranés et devis ============ */
const SOCIETE = {nom:'TECHNIC COMPO', activite:'Imprimerie offset · Tunis', adresse:'Coin Sidi Abdeljalil et Bkira, Bab Jedid, Tunis 1008',
  tel:'24 678 721 / 21 730 367', mf:'1968566V/A/M/000', rib:'BIAT 08064 0210810004015'};
const LIVRAISON = 20, FRANCO = 400;   // 6 déc. 2026 : livraison offerte à partir de 400 DT HT, 20 DT en dessous
const fraisLivraison = (ht) => ht >= FRANCO ? 0 : LIVRAISON;
const texteLivraison = (ht) => ht >= FRANCO ? L2('Livraison offerte pour cette commande (à partir de 400 DT HT).','التوصيل مجاني لهذه الطلبية (ابتداءً من 400 د.ت دون احتساب الأداءات).')
  : L2('Livraison : 20 DT HT en plus. Elle est offerte à partir de 400 DT HT de commande.','التوصيل: 20 د.ت دون احتساب الأداءات، ويصبح مجانياً ابتداءً من 400 د.ت.');

const FONDPERDU = 5;   // mm

/* Dessin -> canvas à la résolution voulue, polices intégrées */
async function enCanvas(d, dpi){
  const st = await policesIntegrees(d.svg);
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(enSvg({...d, svg: st + (window.photosIntegrees ? await window.photosIntegrees(d.svg) : d.svg)}, 1)); await im.decode();
  const ech = dpi / 25.4, cv = document.createElement('canvas'); cv.width = Math.round(d.W*ech); cv.height = Math.round(d.H*ech);
  const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0,0,cv.width,cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height);
  return cv;
}
/* Fond perdu : on prolonge les bords du dessin sur b pixels (ou on laisse blanc, pour les enveloppes déjà fabriquées) */
function avecFondPerdu(cv, b, prolonger){
  const W = cv.width, H = cv.height, o = document.createElement('canvas'); o.width = W + 2*b; o.height = H + 2*b;
  const x = o.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, o.width, o.height); x.drawImage(cv, b, b);
  if (prolonger && b > 0) { x.imageSmoothingEnabled = false;
    x.drawImage(cv, 0,0,1,H, 0,b,b,H); x.drawImage(cv, W-1,0,1,H, W+b,b,b,H);
    x.drawImage(cv, 0,0,W,1, b,0,W,b); x.drawImage(cv, 0,H-1,W,1, b,H+b,W,b);
    x.drawImage(cv, 0,0,1,1, 0,0,b,b); x.drawImage(cv, W-1,0,1,1, W+b,0,b,b);
    x.drawImage(cv, 0,H-1,1,1, 0,H+b,b,b); x.drawImage(cv, W-1,H-1,1,1, W+b,H+b,b,b); }
  return o;
}
async function jpegOctets(cv, q){ const bl = await new Promise(r => cv.toBlob(r, 'image/jpeg', q)); return new Uint8Array(await bl.arrayBuffer()); }

/* ---- Petit générateur PDF : pages avec images JPEG, traits et texte Helvetica ---- */
const PDF_WIN = {'’':'\\222','‘':'\\221','“':'\\223','”':'\\224','—':'\\227','–':'\\226','…':'\\205','œ':'\\234','Œ':'\\214','€':'\\200','•':'\\225',' ':' ',' ':' '};
function pdfTxt(s){ let o = ''; for (const ch of String(s)) { const c = ch.charCodeAt(0);
  if (ch === '(' || ch === ')' || ch === '\\') o += '\\' + ch; else if (c < 128) o += ch; else if (c < 256) o += '\\' + c.toString(8).padStart(3, '0'); else o += PDF_WIN[ch] || '?'; } return o; }
function fairePdf(pages, titre){
  const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const add = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
  const objets = []; const nouvel = () => objets.push(null);
  const CAT = nouvel(), PAGES = nouvel(), FONT = nouvel(), FONTB = nouvel(), INFO = nouvel();
  const kids = [];
  const plan = pages.map(p => { const page = nouvel(), cont = nouvel(), imgs = p.images.map(() => nouvel()); kids.push(page); return {p, page, cont, imgs}; });
  const ecrire = (n, corps, flux) => { offs[n] = len; add(`${n} 0 obj\n`); add(corps); if (flux) { add('\nstream\n'); add(flux); add('\nendstream'); } add('\nendobj\n'); };
  add('%PDF-1.4\n'); add(new Uint8Array([37,226,227,207,211,10]));
  ecrire(CAT, `<< /Type /Catalog /Pages ${PAGES} 0 R >>`);
  ecrire(PAGES, `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`);
  ecrire(FONT, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  ecrire(FONTB, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  ecrire(INFO, `<< /Title (${pdfTxt(titre || 'Technic Compo')}) /Producer (Technic Compo Design studio) /Creator (techniccompo.tn) >>`);
  for (const {p, page, cont, imgs} of plan) {
    const xo = imgs.map((n, i) => `/Im${i} ${n} 0 R`).join(' ');
    const boites = (p.trim ? ` /TrimBox [${p.trim.map(v => v.toFixed(2)).join(' ')}]` : '') + (p.bleed ? ` /BleedBox [${p.bleed.map(v => v.toFixed(2)).join(' ')}]` : '');
    ecrire(page, `<< /Type /Page /Parent ${PAGES} 0 R /MediaBox [0 0 ${p.w.toFixed(2)} ${p.h.toFixed(2)}]${boites} /Resources << /Font << /F1 ${FONT} 0 R /F2 ${FONTB} 0 R >> /XObject << ${xo} >> >> /Contents ${cont} 0 R >>`);
    let ops = ''; p.images.forEach((im, i) => { ops += `q ${im.w.toFixed(3)} 0 0 ${im.h.toFixed(3)} ${im.x.toFixed(3)} ${im.y.toFixed(3)} cm /Im${i} Do Q\n`; });
    ops += p.ops || '';
    const flux = enc.encode(ops);
    ecrire(cont, `<< /Length ${flux.length} >>`, flux);
    p.images.forEach((im, i) => ecrire(imgs[i], `<< /Type /XObject /Subtype /Image /Width ${im.px} /Height ${im.py} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.jpeg.length} >>`, im.jpeg));
  }
  const xref = len; let t = `xref\n0 ${objets.length + 1}\n0000000000 65535 f \n`;
  for (let n = 1; n <= objets.length; n++) t += String(offs[n]).padStart(10, '0') + ' 00000 n \n';
  add(t + `trailer\n<< /Size ${objets.length + 1} /Root ${CAT} 0 R /Info ${INFO} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, {type:'application/pdf'});
}
const MMPT = 72 / 25.4;
const NOM_FACE = {recto:'recto', verso:'verso', couverture:'page 1 (face)', interieur:'pages 2 et 3 (intérieur)', dos:'page 4 (dos)'};

/* Ce qui sera imprimé : sans le cadre « VOTRE LOGO ICI » quand le client n'a pas mis de logo */
const pourImpression = (d) => ({...d, svg: d.svg.replace(/<g class="emplacement-logo">[\s\S]*?<\/g>/g, '').replace(/<g class="repere">[\s\S]*?<\/g>/g, '')});
const pourPlaques = (d) => ({...d, svg: d.svg.replace(/<g class="numero">[\s\S]*?<\/g>/g, '')});   // les numéros sont posés par le numéroteur
/* Faces imprimées d'un produit */
function facesImprimees(prod, e){
  const P = PRODUITS[prod];
  if (prod === 'cartes') return ['recto'].concat(e.verso !== 'blanc' ? ['verso'] : []);
  if (P.faces) return facesDe(P, e);
  return [undefined];
}

/* Aperçu pour le client : basse définition + filigrane « Technic Compo Design » sur toute la surface */
async function apercuClient(prod, design, e, fc, numero){
  const d = pourImpression(dessin(prod, design, e, fc)), dpi = Math.min(200, 1150 / (Math.max(d.W, d.H) / 25.4));
  const cv = await enCanvas(d, dpi), x = cv.getContext('2d'), W = cv.width, H = cv.height, t = Math.max(13, Math.round(Math.max(W, H) / 26));
  x.save(); x.translate(W/2, H/2); x.rotate(-Math.PI/6);
  x.font = `700 ${t}px "Instrument Sans", Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  const D = Math.hypot(W, H), pasX = t * 13, pasY = t * 3.6;
  for (let j = -D; j < D; j += pasY) for (let i = -D; i < D; i += pasX) {
    const dx = i + ((j / pasY) % 2 ? pasX/2 : 0);
    x.fillStyle = 'rgba(255,255,255,.34)'; x.fillText('Technic Compo Design', dx + 1, j + 1);
    x.fillStyle = 'rgba(18,21,26,.20)'; x.fillText('Technic Compo Design', dx, j); }
  x.restore();
  /* bandeau sous le dessin (sans rien cacher de la conception) */
  const hb = Math.max(22, Math.round(t * 1.6)), o = document.createElement('canvas'); o.width = W; o.height = H + hb;
  const y = o.getContext('2d'); y.drawImage(cv, 0, 0); y.fillStyle = '#12151A'; y.fillRect(0, H, W, hb);
  y.fillStyle = '#fff'; y.font = `600 ${Math.round(hb * 0.38)}px "Instrument Sans", Arial, sans-serif`; y.textAlign = 'center'; y.textBaseline = 'middle';
  y.fillText(`Aperçu ${numero} · Technic Compo Design · ne pas imprimer`, W/2, H + hb/2, W - 12);
  const bl = await new Promise(r => o.toBlob(r, 'image/jpeg', 0.8));
  return new File([bl], `${numero}-apercu-${prod}-${design.id}${fc ? '-' + fc : ''}.jpg`, {type:'image/jpeg'});
}

/* ---- Montant en lettres (repris de l'outil Devis de Technic Compo App) ---- */
const L_U = ['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
const L_D = ['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt'];
function l99(n){ if (n < 20) return L_U[n]; const d = n/10|0, u = n%10;
  if (d === 7 || d === 9) { const r = n - (d === 7 ? 60 : 80); return (d === 7 ? 'soixante' : 'quatre-vingt') + (r === 11 && d === 7 ? '-et-' : '-') + L_U[r]; }
  const s = L_D[d]; if (u === 0) return s + (d === 8 ? 's' : ''); if (u === 1 && d >= 2 && d <= 6) return s + '-et-un'; return s + '-' + L_U[u]; }
function l999(n){ const c = n/100|0, r = n%100; let s = ''; if (c) s = (c === 1 ? 'cent' : L_U[c] + ' cent') + (c > 1 && r === 0 ? 's' : ''); if (r) s = (s ? s + ' ' : '') + l99(r); return s || 'zéro'; }
function enLettres(x){ let ent = Math.floor(x), mil = Math.round((x - ent) * 1000); if (mil === 1000) { ent++; mil = 0; }
  const parts = []; if (ent === 0) parts.push('zéro'); else { const m = ent/1e6|0, k = (ent%1e6)/1000|0, u = ent%1000;
    if (m) parts.push(l999(m) + (m === 1 ? ' million' : ' millions')); if (k) parts.push(k === 1 ? 'mille' : l999(k) + ' mille'); if (u) parts.push(l999(u)); }
  let s = parts.join(' ') + (ent === 1 ? ' dinar' : ' dinars'); if (mil) s += ' ' + l999(mil) + (mil === 1 ? ' millime' : ' millimes');
  return s.charAt(0).toUpperCase() + s.slice(1); }
const f3 = (n) => n.toLocaleString('fr-FR', {minimumFractionDigits:3, maximumFractionDigits:3}).replace(/[  ]/g, ' ');
function fiscal(lignes){ const r3 = (n) => Math.round(n * 1000) / 1000;
  const ht = r3(lignes.reduce((t, l) => t + (l.total || 0), 0));
  /* FODEC 1 % sur les imprimés seulement, pas sur la livraison (20 déc. 2026) */
  const baseFodec = r3(lignes.filter(l => !l.livraison).reduce((t, l) => t + (l.total || 0), 0));
  const fodec = r3(baseFodec * 0.01), tva = r3((ht + fodec) * 0.19);
  const promo = lignes.find(l => l.promo);
  return {ht, fodec, tva, timbre:1, ttc: r3(ht + fodec + tva + 1), remise: promo ? -promo.total : 0, remiseLabel: promo ? promo.des : ''}; }

/* ---- Le devis : même feuille que l'outil Devis de Technic Compo App (A4, charte papier / encre / CMJN) ---- */
function devisDessin(o){
  const INK = '#12151A', INK2 = '#3D434D', INK3 = '#71767F', PAPER = '#F7F5EF', PAPER2 = '#EFECE3', LINE = '#E1DDD1', LINE2 = '#D2CDBF';
  const UNB = "'Unbounded', 'Instrument Sans', Arial, sans-serif", SANS = "'Instrument Sans', Arial, sans-serif", MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";
  const pt = 0.3528, X0 = 14, X1 = 196;
  const T = (x, y, s, taille, opt = {}) => `<text x="${x}" y="${y}" font-family="${opt.ff || SANS}" font-size="${(taille*pt).toFixed(2)}" font-weight="${opt.w || 400}" fill="${opt.fill || INK}"${opt.anchor ? ` text-anchor="${opt.anchor}"` : ''}${opt.ls ? ` letter-spacing="${opt.ls}"` : ''}>${ESC(s)}</text>`;
  const cmjn = (x, y, w, h) => ['#00AEEF','#EC008C','#FFD400',INK].map((c, i) => `<rect x="${(x + i*w/4).toFixed(2)}" y="${y}" width="${(w/4).toFixed(2)}" height="${h}" fill="${c}"/>`).join('');
  let s = `<rect width="210" height="297" fill="#fff"/>`;
  s += `<rect x="${X0}" y="14" width="15" height="15" rx="3.5" fill="${INK}"/>` + T(X0 + 7.5, 23.2, 'TC', 14, {ff:UNB, w:700, fill:'#fff', anchor:'middle'}) + cmjn(X0 + 2.2, 25.2, 10.6, 1.2);
  s += T(X0 + 20, 21.2, SOCIETE.nom, 13, {ff:UNB, w:700}) + T(X0 + 20, 25.6, SOCIETE.activite, 8, {fill:INK3});
  s += `<rect x="${X1 - 56}" y="14" width="56" height="15" rx="4" fill="${INK}"/>` + T(X1 - 28, 23.9, 'DEVIS', 16, {ff:UNB, w:700, fill:'#fff', anchor:'middle', ls:1.6});
  const panneau = (x, y, w, h, lignes, blanc) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${blanc ? '#fff' : PAPER}" stroke="${blanc ? LINE2 : LINE}" stroke-width="0.26"/>`
    + lignes.map(([lab, val, mono], i) => T(x + 4, y + 6.4 + i*5.2, lab, 6.6, {w:700, fill:INK3, ls:0.18}) + T(x + 23, y + 6.6 + i*5.2, val, 9, {ff: mono ? MONO : SANS})).join('');
  const cl = o.client;
  const lignesCl = [['CLIENT', (cl.societe ? cl.societe + ' — ' : '') + cl.nom], ['ADRESSE', [cl.adresse, cl.ville].filter(Boolean).join(', ') || '—'], ['MF', cl.mf || '—'], ['CONTACT', [cl.telephone, cl.email].filter(Boolean).join(' · ')]];
  const hP = 8 + lignesCl.length * 5.2;
  s += panneau(X0, 35, 87.5, hP, [['DEVIS N°', o.numero, true], ['DATE', o.date, true], ['VALIDITÉ', '30 jours', true]]);
  s += panneau(X0 + 94.5, 35, 87.5, hP, lignesCl.map(l => [l[0], l[1].length > 46 ? l[1].slice(0, 45) + '…' : l[1]]), true);
  /* tableau */
  let y = 35 + hP + 7; const cQ = 21, cPU = 31, cT = 31, cD = X1 - X0 - cQ - cPU - cT, hH = 8;
  const xs = [X0, X0 + cQ, X0 + cQ + cD, X0 + cQ + cD + cPU, X1];
  s += `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="${hH}" fill="${PAPER2}" stroke="${LINE2}" stroke-width="0.26"/>`;
  [['QUANTITÉ', 0], ['DÉSIGNATION', 1], ['PRIX UNITAIRE HT', 2], ['TOTAL HT', 3]].forEach(([t, i]) => s += T((xs[i] + xs[i+1]) / 2, y + 5.1, t, 6.8, {w:700, fill:INK2, anchor:'middle', ls:0.2}));
  for (let i = 1; i < 4; i++) s += `<line x1="${xs[i]}" y1="${y}" x2="${xs[i]}" y2="${y + hH}" stroke="${LINE2}" stroke-width="0.26"/>`;
  y += hH;
  const rangs = o.lignes.slice(); while (rangs.length < 4) rangs.push(null);
  for (const l of rangs) {
    const des = l ? coupeLignes(l.des, Math.floor(cD / 1.45)) : [''], h = Math.max(9, 3.2 + des.length * 3.3);
    s += `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="${h}" fill="#fff" stroke="${LINE2}" stroke-width="0.26"/>`;
    for (let i = 1; i < 4; i++) s += `<line x1="${xs[i]}" y1="${y}" x2="${xs[i]}" y2="${y + h}" stroke="${LINE2}" stroke-width="0.26"/>`;
    if (l) {
      const ym = y + h/2 + 1.2;
      s += T(xs[0] + cQ/2, ym, nb(l.qte), 9, {ff:MONO, w:700, anchor:'middle'});
      des.forEach((t, i) => s += T(xs[1] + 3, y + 5.2 + i*3.3, t, 7.6, {fill:INK2}));
      s += T(xs[3] - 3, ym, l.pu == null ? 'sur devis' : f3(l.pu), 9, {ff:MONO, anchor:'end'}) + T(xs[4] - 3, ym, l.total == null ? '—' : f3(l.total), 9, {ff:MONO, w:700, anchor:'end'});
    }
    y += h;
  }
  /* totaux et somme en lettres */
  const F = o.fiscal; y += 7;
  const xT = X1 - 78; let yT = y;
  for (const [lab, v] of [['Total HT', F.ht], ['FODEC 1%', F.fodec], ['T.V.A 19%', F.tva], ['Timbre', F.timbre]]) {
    s += `<rect x="${xT}" y="${yT}" width="78" height="7.4" fill="${PAPER}" stroke="${LINE}" stroke-width="0.26"/>` + T(xT + 4, yT + 4.9, lab, 9, {fill:INK2}) + T(X1 - 4, yT + 4.9, f3(v) + ' TND', 9, {ff:MONO, anchor:'end'});
    yT += 7.4; }
  yT += 2; s += `<rect x="${xT}" y="${yT}" width="78" height="10.5" rx="2.5" fill="${INK}"/>` + cmjn(xT + 4, yT + 8.2, 16, 1.1)
    + T(xT + 4, yT + 5.6, 'TOTAL TTC', 9, {w:700, fill:'#fff'}) + T(X1 - 4, yT + 6.3, f3(F.ttc) + ' TND', 10.5, {ff:MONO, w:700, fill:'#fff', anchor:'end'});
  s += T(X0, y + 3, 'ARRÊTÉ LE PRÉSENT DEVIS À LA SOMME DE', 6.6, {w:700, fill:INK3, ls:0.18});
  coupeLignes(enLettres(F.ttc), 52).forEach((t, i) => s += T(X0, y + 9 + i*5, t, 10, {w:700}));
  const yN = y + 9 + coupeLignes(enLettres(F.ttc), 52).length * 5 + 4;
  s += T(X0, yN, 'Devis valable 30 jours · Prix en dinars tunisiens (TND).', 7.6, {fill:INK3});
  coupeLignes('Demande reçue le ' + o.date + '. BAT à envoyer par e-mail pour accord avant impression.', 62)
    .forEach((t, i) => s += T(X0, yN + 4.6 + i*3.6, t, 7.6, {fill:INK2}));
  /* pied */
  const yF = 297 - 12 - 13;
  s += ['#00AEEF','#EC008C','#FFD400',INK].map((c, i) => `<rect x="${X0 + i*3.7}" y="${yF}" width="1.7" height="1.7" fill="${c}"/>`).join('') + `<line x1="${X0 + 16}" y1="${yF + 0.85}" x2="${X1}" y2="${yF + 0.85}" stroke="${LINE}" stroke-width="0.26"/>`;
  s += T(X0, yF + 6, SOCIETE.adresse, 7.6, {w:700}) + T(X0, yF + 9.6, `Tél. ${SOCIETE.tel} · ${EMAIL}`, 7.5, {fill:INK3}) + T(X0, yF + 13, `MF ${SOCIETE.mf} · RIB ${SOCIETE.rib}`, 6.6, {ff:MONO, fill:INK3});
  return {W:210, H:297, svg:s};
}
async function pdfDevis(o){
  const d = devisDessin(o), cv = await enCanvas(d, 220), jpeg = await jpegOctets(cv, 0.9);
  const page = {w:210*MMPT, h:297*MMPT, images:[{jpeg, px:cv.width, py:cv.height, x:0, y:0, w:210*MMPT, h:297*MMPT}], ops:''};
  return new File([fairePdf([page], 'Devis ' + o.numero)], `Devis-${o.numero}.pdf`, {type:'application/pdf'});
}
/* Lignes du devis à partir de la commande du studio (+ livraison en ligne séparée) */
function lignesDevis(prod, e){
  const T = totalCommande(prod, e), lignes = T.L.map(([k, q, pt]) => ({qte:q, pu: pt == null ? null : pt / q, total: pt,
    des: (k === prod ? PRODUITS[k].quoi(e) : PRODUITS[k].quoi(ctxExtra(e, k, e.extras[k])))}));
  if (T.pack && T.remise) lignes.push({qte:1, des:'Remise ' + T.packInfo.nom + ' (cartes, en-têtes et enveloppes)', pu:-T.remise, total:-T.remise});
  const rp = window.TCPromo ? TCPromo.remise(T.total) : 0;
  if (rp) lignes.push({qte:1, des:TCPromo.libelle(), pu:-rp, total:-rp, promo:true});
  { const f = fraisLivraison(T.total - rp); lignes.push({qte:1, des: f ? 'Livraison (Grand Tunis)' : 'Livraison offerte (commande à partir de ' + FRANCO + ' DT HT)', pu:f, total:f, livraison:true}); }
  return lignes;
}
async function reserverNumero(cle){
  try { const fd = new FormData(); fd.append('form-name', 'numero');fd.append('cle',cle); fd.append('bot-field', '');
    const r = await fetch('/envoi.php', {method:'POST', body:fd, headers:{Accept:'application/json'}}); const j = await r.json();
    if (j.ok && /^WEB-\d{4}-[0-9A-Z]{4,6}$/.test(j.numero)) return j.numero; } catch(err) {}
  return null;
}
/* Tous les fichiers de la commande, en restant sous 10 Mo (qualité baissée si besoin) */
async function fichiersCommande(prod, e, numero){
  const items = [[prod, e.design, e]].concat(Object.entries(e.extras || {}).filter(([k, x]) => x.actif && assorti(k, e.design)).map(([k, x]) => [k, assorti(k, e.design), ctxExtra(e, k, x)]));
  return fichiersItems(items, numero);
}
/* Tons directs : travaux à une encre (page.encre) et enveloppes à deux encres. Le noir seul reste du noir de quadri. */
function encresDe(k, state, page){
  if (page.encre) return /^#0{3,6}$/.test(page.encre) ? null : [{nom:TC25.pick(k,state)[1], hex:page.encre}];
  if (page.duo) return /<image/.test(page.svg) ? null : page.duo.map(h => ({nom:TC25.pick(k,{couleur:h})[1], hex:h}));
  if (k !== 'enveloppes') return null;
  const vues = new Set(); for (const m of page.svg.matchAll(/\s(?:fill|stroke|stop-color)="(#[0-9a-f]{3,6})"/gi)) { let h = m[1].toUpperCase(); if (h.length === 4) h = '#' + [...h.slice(1)].map(x => x + x).join(''); if (h !== '#FFFFFF') vues.add(h); }
  return vues.size && vues.size <= 2 && !/<image/.test(page.svg) ? [...vues].map(h => ({nom:'Encre ' + h.slice(1), hex:h})) : null;
}
window.encresDe = encresDe;
/* Fichiers d'une liste d'articles [produit, modèle, réglages] : commande seule ou panier (13 déc. 2026).
   Les textes d'exemple ne partent jamais : sansExemples vide les champs que le client n'a pas remplis. */
async function fichiersItems(items0, numero){
  await Promise.all([...new Set(items0.filter(([k,d,e])=>TC25.single(k,e,d)&&e.logo&&!estLogoBase(e.logo)).map(([, ,e])=>e.logo))].map(TC25.prepare));
  const items = items0.map(([k, d, s]) => [k, d, {...s, sansExemples:true}]);
  const sources=[],planches=[],imprimables=[],alertes=[];
  let imp=null; try { imp = await import('/commun/impression/impression.mjs?v=33'); } catch(err) { console.error(err); alertes.push('Module d’impression indisponible : fichiers PDF à préparer à l’atelier.'); }
  for(const [k,design,state] of items){
    const fabrique=k==='enveloppes'||!!PRODUITS[k].fabrique;
    const bleed=fabrique?0:FONDPERDU;
    for(const face of facesImprimees(k,state)){
      const page=pourPlaques(pourImpression(dessin(k,design,state,face))); page.encres=encresDe(k,state,page);
      const source='<svg xmlns="http://www.w3.org/2000/svg" width="'+page.W+'mm" height="'+page.H+'mm" viewBox="0 0 '+page.W+' '+page.H+'">'+page.svg+'</svg>';
      const file='face-'+sources.length+'.svg';
      sources.push(new File([source],file,{type:'image/svg+xml'}));
      planches.push({file,produit:k,modele:design.id,face:face||'recto',w:page.W,h:page.H,bleed,source:"vector",
        ...(page.encre?{encre:page.encre,nomEncre:TC25.pick(k,state)[1]}:{}),separations:k==='enveloppes'||k==='carnets'||design.style==='eco'||state.encre==='mono'||IMPS[k]?.mono?'controle-encres':'quadri'});
      /* Fichier prêt à imprimer : PDF vectoriel, textes vectorisés, fond perdu réel et traits de coupe (6 déc. 2026) */
      if (imp) { try { const fc = face || 'recto', nom = `${numero || 'demande'}-${k}-${fc}`;
        const r = await imp.fichiersImpression(page, {fondPerdu: bleed, nom, legende: `${numero || ''} · ${PRODUITS[k].nom}${page.encres?' · '+page.encres.length+(page.encres.length>1?' encres : ':' encre : ')+page.encres.map(x=>x.nom+(page.encre?' '+x.hex:'')).join(' + '):page.encre?' · 1 encre : Noir':' · CMJN'} · modèle ${design.id} · ${fc} · format fini ${page.W} × ${page.H} mm${bleed ? ' · fond perdu ' + bleed + ' mm' : ' · sans fond perdu'}`});
        imprimables.push(r.pdf); r.alertes.forEach(a => alertes.push(`${PRODUITS[k].nom} (${fc}) : ${a}`));
      } catch(err) { console.error(err); alertes.push(`${PRODUITS[k].nom} (${face || 'recto'}) : PDF d’impression non généré, à préparer à l’atelier.`); } }
    }
  }
  const apercus = []; for (const [k, d, ee] of items) for (const fc of facesImprimees(k, ee)) apercus.push(await apercuClient(k, d, ee, fc, numero));
  return {sources,planches,apercus,imprimables,alertes};
}
/* Logo du client joint à la commande (logo de base en SVG + PNG, ou fichier fourni) */
async function joindreLogo(fd, e){
    if (estLogoBase(e.logo)) { try { const {id, compo, mono} = lireLogoBase(e.logo), [c, a] = e.couleur.split('|'), dl = logoBase(id, compo, viderExemples(textes(e.metier, e.champs, null), e.champs), c, a || c, mono);
        const st = await policesIntegrees(dl.svg); fd.append('logo_svg', new File([`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dl.W} ${dl.H}" width="${f2(dl.W/dl.H*30)}mm" height="30mm">${st}${dl.svg}</svg>`], `logo-base-${id}.svg`, {type:'image/svg+xml'}));
        const cv = await enCanvas({W:dl.W, H:dl.H, svg:dl.svg}, 1200 / (dl.W / 25.4)); fd.append('logo', new File([await new Promise(r => cv.toBlob(r, 'image/png'))], `logo-base-${id}.png`, {type:'image/png'})); } catch(err) { console.error(err); } }
    else if (memo.logoFichier && e.logo===memo.logo) fd.append('logo', memo.logoFichier, 'logo-'+memo.logoFichier.name);
    else if (e.logo) { try { const bl = await (await fetch(e.logo)).blob(); fd.append('logo', bl, 'logo.' + ((bl.type.split('/')[1] || 'png').replace('jpeg','jpg').replace('svg+xml','svg'))); } catch(err) {} }
}
/* Contrôles du formulaire (les mêmes que côté serveur, dans envoi.php) */
const VALIDE = {
  email:(v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()),
  tel:(v) => telTunisien(v),
  mf:(v) => !v.trim() || /^\d{5,8}\s*\/?\s*[A-Z](\s*\/?\s*[A-Z]){0,3}(\s*\/?\s*\d{3})?$/i.test(v.trim()),
};

function formulaireDesigner(prod, e){
  const v = {nom:'',societe:'',email:'',telephone:'',...memo.contact,adresse:'',ville:'',mf:'',remarques:''};
  const msg = el('p',{class:'erreur', role:'alert'}), zone = el('div'), errs = {};
  const champ = (cle, lib, {large, ...attrs}={}, aide) => { const err = el('small',{class:'err-champ', id:'err-'+cle});
    const inp = el(cle==='remarques'?'textarea':'input',{...attrs, name:cle, id:'cmd-'+cle, 'aria-describedby':'err-'+cle, value: v[cle] || '', oninput:(ev)=>{ v[cle]=ev.target.value; err.textContent=''; inp.classList.remove('invalide'); if (cle !== 'remarques') { memo.contact[cle] = ev.target.value; sauverMemo(); } }});
    errs[cle] = (t) => { err.textContent = t; inp.classList.toggle('invalide', !!t); };
    return el('label',{class:'champ'+(large || cle==='remarques' ? ' large' : ''), for:'cmd-'+cle}, el('span',{},lib), inp, aide ? el('small',{class:'aide'}, aide) : null, err); };
  const controler = () => {
    const pb = {};
    if (!v.nom.trim()) pb.nom = 'Votre nom et prénom.';
    if (!VALIDE.email(v.email)) pb.email = 'Une adresse e-mail valide, par exemple nom@domaine.tn.';

    Object.keys(errs).forEach(k => errs[k](pb[k] || ''));
    const premier = Object.keys(pb)[0]; if (premier) { const i = zone.querySelector('#cmd-'+premier); if (i) { i.focus(); i.scrollIntoView({block:'center'}); } }
    return !premier;
  };
  const envoyer = async () => {
    msg.textContent = '';
    if (!controler()) { msg.textContent = 'Vérifiez les champs signalés.'; return; }

    const P = PRODUITS[prod], f = textes(e.metier, e.champs, null);
    const T = totalCommande(prod, e), prix = e.quantite ? T.total : null;
    const devisTxt = T.devis ? ' (+ articles sur devis)' : '';
    const quoi = [P.quoi(e) + typoResume() + (e.quantite ? ' · ' + nb(e.quantite) + ' ' + P.unite : '')].concat(Object.entries(e.extras).filter(([,x]) => x.actif).map(([k,x]) => PRODUITS[k].quoi(ctxExtra(e, k, x)) + ' · ' + nb(x.q) + ' ' + PRODUITS[k].unite)).join('\n') + (T.pack ? '\n' + T.packInfo.nom + ' appliqué' : '');
    const lesTextes = P.champs.concat(prod==='cartes' && e.verso==='arabe' ? ['nom_ar','fonction_ar','societe_ar','adresse_ar'] : []).concat(P.ar && (e.design.bilingue || P.bilingue) ? P.ar : []).map(c => `${CHAMPS[c]} : ${(e.champs[c]||'').trim() || '(vide : rien d’imprimé)'}`).join('\n');
    const certOn = prod === 'certificats' || e.extras.certificats?.actif, enArC = (prod === 'certificats' ? e.champs.cert_langue : (e.extras.certificats?.opts?.cert_langue || e.champs.cert_langue)) === 'ar';
    const texteCert = certOn ? `\n\nCERTIFICAT MÉDICAL — texte en ${enArC ? 'ARABE' : 'FRANÇAIS'} (une seule langue ; en-tête du modèle inchangé)` + (e.champs.cert_mode === 'libre' ? `\nTexte écrit par le client :\n${((enArC ? e.champs.cert_ar : e.champs.cert_fr) || '').trim() || '(aucun)'}` : '\nTexte proposé, à compléter à la main') : '';
    zone.querySelectorAll('button').forEach(b => b.disabled = true);
    msg.classList.add('attente'); msg.textContent = 'Envoi en cours…';
    const retry=message=>{zone.querySelectorAll('button').forEach(b=>b.disabled=false);msg.classList.remove('attente');msg.textContent=message;};

    const client = {nom:v.nom.trim(), societe:v.societe.trim(), email:v.email.trim(), telephone:v.telephone.trim(), adresse:v.adresse.trim(), ville:v.ville.trim(), mf:v.mf.trim().toUpperCase()};

    const coord = `Client : ${client.nom}${client.societe ? ' (' + client.societe + ')' : ''}\nE-mail : ${client.email}\nTéléphone : ${client.telephone || '—'}\nAdresse de livraison : ${[client.adresse, client.ville].filter(Boolean).join(', ') || '—'}\nMatricule fiscal : ${client.mf || '—'}`;
    const resume = `À AMÉLIORER PAR LE DESIGNER\n\n${coord}\n\n${quoi}\nMétier : ${METIERS[e.metier].nom} · Couleur : ${nomsCouleurs(e.couleur)}\n${e.quantite ? 'Total : '+dt(prix)+' HT'+devisTxt : 'Quantité : à définir'}\n\n${lesTextes}${textePropres(prod)}${texteCert}${v.remarques.trim() ? '\n\nRemarques : '+v.remarques.trim() : ''}${estLogoBase(e.logo) ? (() => { const {id, compo, mono} = lireLogoBase(e.logo), L = LOGO_PAR_ID[id]; return `\n\nLogo : logo de base n° ${id.slice(1)} (${L ? NOMS_STYLES[L.famille] + ', ' + L.nom : ''} · ${COMPOS[compo]}), ${mono ? 'en une seule couleur (couleur principale du modèle)' : 'bicolore, aux couleurs du modèle'} ; fichiers SVG et PNG joints.`; })() : e.logo ? '\n\nLogo : fourni par le client (fichier joint).' : '\n\nLogo : aucun, l’emplacement reste vide sur les fichiers.'}`;
    const fd = new FormData();
    fd.append('form-name','conception'); fd.append('bot-field',''); fd.append('langue', document.documentElement.lang || 'fr'); fd.append('mode', 'designer');
    for (const k of ['nom','societe','email','telephone','adresse','ville','mf']) fd.append(k, client[k]);
    fd.append('demande', resume);

      try {
        if (prod === 'cartes') { fd.append('fichiers[]', await enPng(dessin(prod, e.design, e, 'recto'), 'carte-recto.png')); if (e.verso !== 'blanc') fd.append('fichiers[]', await enPng(dessin(prod, e.design, e, 'verso'), 'carte-verso.png')); }
        else if (P.faces) { for (const x of facesDe(P, e)) fd.append('fichiers[]', await enPng(dessin(prod, e.design, e, x), prod+'-'+e.design.id+'-'+x+'.png')); }
        else fd.append('fichiers[]', await enPng(dessin(prod, e.design, e), prod+'-'+e.design.id+'.png'));
      } catch(err) {}

    await joindreLogo(fd, e);
    if(Array.from(fd.values()).reduce((n,v)=>n+(v instanceof Blob?v.size:0),0)>10485760)return retry('Les pièces dépassent 10 Mo. Réduisez le logo ou séparez les supports.');
    msg.textContent = 'Envoi en cours…';
    const rep = await posterJson(fd);
    msg.classList.remove('attente'); msg.textContent = '';
    if (rep.erreurs) { zone.querySelectorAll('button').forEach(b => b.disabled = false); Object.entries(rep.erreurs).forEach(([k, t]) => errs[k] && errs[k](t)); msg.textContent = 'Vérifiez les champs signalés.'; return; }
    if(!rep.ok)return retry('Réception non confirmée. Réessayez avec la même référence.');

    zone.replaceChildren(merci(rep.ok, 'Bonjour, voici ma création (Design studio) :\n\n'+resume, !!e.logo, null));
  };
  zone.append(el('div',{class:'champs'},
      champ('nom','Nom et prénom *',{autocomplete:'name', required:true, maxlength:120}),
      champ('societe','Société ou cabinet',{autocomplete:'organization', maxlength:120}),
      champ('email','E-mail *',{type:'email', autocomplete:'email', inputmode:'email', required:true, maxlength:160}),
      champ('telephone','Téléphone (facultatif)',{type:'tel', autocomplete:'tel', inputmode:'tel', maxlength:60, placeholder:L2('8 chiffres','8 أرقام')}),
      champ('remarques','Remarque (facultatif)',{rows:2})),
    el('div',{class:'actions'},el('button',{class:'gros contour',type:'button',onclick:envoyer},L2('Envoyer au designer','أرسل للمصمّم'))),msg);

  return zone;
}

/* ============ Demande au designer ============ */
$('#formDesigner').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const f = ev.target, msg = f.querySelector('.erreur'); msg.textContent = '';
  if (!f.nom.value.trim() || !/^\S+@\S+\.\S+$/.test(f.email.value.trim())) { msg.textContent = 'Nom et e-mail, s’il vous plaît.'; return; }
  const fd = new FormData(f); fd.append('form-name','demande-designer');
  f.querySelector('button').disabled = true;
  const ok = await poster(fd);
  f.replaceChildren(merci(ok, `Bonjour, je voudrais une création.\nProduit : ${f.produit.value}\n${f.message.value}\n\n${f.nom.value} · ${f.email.value}${f.telephone.value?' · '+f.telephone.value:''}`, true));
});

/* Vitrine de l'ouverture : la même identité sur trois supports, avec les textes du client s'il en a tapé */
function vitrine(){
  const v=$('#vitrine'), key=produit, options=PRODUITS[key], d=options.designs.find(x=>x.id.slice(1)==='074')||options.designs[0];
  if(!d)return;
  Bureaux.single(v,key,d,{metier:metierDe(d),couleur:teinteDe(d),verso:'assorti',sens,doc,format:'A5',champs:memo.champs,logo:memo.logo});
}
(function lienDirect(){
  const q = new URLSearchParams(location.search), pr = q.get('produit'), me = q.get('metier'), st = q.get('style'), mo = (q.get('modele') || '').replace(/\D/g, '');
  if (pr && PRODUITS[pr]) produit = pr;
  if (me && METIERS[me]) metier = me;
  const sp = q.get('specialite'), dc = q.get('doc');
  if (sp && PERTINENCE.specialites[sp]) specialite = sp;
  if (dc && DOCS[dc]) { doc = dc; docChoisi = true; }
  if (st && PRODUITS[produit].styles && PRODUITS[produit].styles[GROUPE_DE[st] || st]) style = GROUPE_DE[st] || st;
  /* Depuis une page métier : activité et fonction pré-remplies (sans écraser ce que le client a déjà tapé) */
  let rempli = false;
  for (const k of ['activite', 'fonction', 'activite_ar', 'fonction_ar']) { const v = (q.get(k) || '').trim().slice(0, 80); if (v && !(memo.champs[k] || '').trim()) { memo.champs[k] = v; rempli = true; } }
  if(pr && PRODUITS[pr] && !(metier !== 'tous' ? produitsUtiles(metier) : POPULAIRES).includes(pr))tousProduits=true;
  if (CMD_H && CMD_H.produit === produit && CMD_H.neuf && textesHassan()) rempli = true;
  if (rempli) sauverMemo();
  const modelCount = Object.values(PRODUITS).reduce((n,p) => n+p.designs.length,0).toLocaleString('fr-FR');
  const productCount = Object.keys(PRODUITS).length;
  $('#tc-facts').textContent = L2(modelCount + ' modèles et variantes · ' + productCount + ' produits · Français et arabe', modelCount + ' نموذجاً وتنويعة · ' + productCount + ' منتجاً · العربية والفرنسية');
  galerie(); majRappel(); TC24.resume();
  const d = /^[QP][0-9]{2,3}$/i.test(q.get('modele')||'')?PRODUITS[produit].designs.find(x=>x.id.slice(1)===q.get('modele').toUpperCase()):produit==='carnets' ? PRODUITS.carnets.designs.find(x=>x.id===q.get('modele') || x.id.slice(1)===q.get('modele')) : mo && PRODUITS[produit].designs.find(x => x.id.slice(1) === mo.padStart(3, '0'));
  if (d) ouvrirStudio(d, teinteDe(d), metierDe(d),{q,fragment:location.hash});
  else if (CMD_H && CMD_H.neuf && CMD_H.produit === produit && galerie.premier) {   // Hassan ouvre directement le premier modèle conseillé, déjà rempli
    CMD_H.neuf = false; try { sessionStorage.setItem('tc-commande', JSON.stringify(CMD_H)); } catch(_) {}
    ouvrirStudio(galerie.premier, teinteDe(galerie.premier), metierDe(galerie.premier));
  }
  else if (pr || me || st) requestAnimationFrame(() => $('#catalogue').scrollIntoView());
})();
if (memo.logo) TC25.prepare(memo.logo).then(() => { if (studio.classList.contains('ouvert') && window.rerendreStudio) window.rerendreStudio(); else galerie(); });

/* 12 déc. 2026 : boutons du panier dans l'en-tête */
try { poserBoutonsPanier(); } catch(_) {}
