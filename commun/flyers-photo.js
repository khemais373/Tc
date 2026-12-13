/* ============ 13 déc. 2026 — Flyers avec photo : 10 modèles professionnels ============
   Photos de métier (lots ChatGPT 1, 2, 3 et 9), mises en page par Claude.
   Chaque modèle s'adapte au métier (photos de la famille ou de la spécialité) et aux couleurs du client.
   Le client change la photo, le cadrage, ou met sa propre photo, dans l'étape « Photo » du studio.
   Dessin sur la page virtuelle 210 × 297,9 des imprimés de métier, réduite ensuite au format A5. */
(function(){
const V = {W:210, H:297.9}, M = 14;
const FICHIERS = ["architecte-lieu", "architecte-outil", "architecte-resultat", "assurance-lieu", "assurance-outil", "assurance-resultat", "avocat-lieu", "avocat-outil", "avocat-resultat", "batiment-lieu", "batiment-outil", "batiment-resultat", "bijouterie-lieu", "bijouterie-produit", "bijouterie-service", "coiffure-lieu", "coiffure-outil", "coiffure-resultat", "comptable-lieu", "comptable-outil", "comptable-resultat", "dattes-lieu", "dattes-produit", "dattes-resultat", "demenagement-lieu", "demenagement-outil", "demenagement-resultat", "dentiste-lieu", "dentiste-outil", "dentiste-resultat", "electricien-lieu", "electricien-outil", "electricien-service", "epicerie-lieu", "epicerie-produit", "epicerie-service", "fleuriste-lieu", "fleuriste-outil", "fleuriste-resultat", "formation-lieu", "formation-outil", "formation-service", "garage-mecanique-lieu", "garage-mecanique-outil", "garage-mecanique-service", "hotel-buffet-petit-dejeuner", "hotel-chambre", "hotel-piscine", "hotel-plage", "hotel-reception", "hotel-restaurant", "hotel-spa", "hotel-terrasse-vue-mer", "huileolive-lieu", "huileolive-produit", "huileolive-resultat", "immobilier-facade", "immobilier-interieur", "immobilier-produit", "informatique-telephonie-lieu", "informatique-telephonie-produit", "informatique-telephonie-resultat", "institut-beaute-lieu", "institut-beaute-outil", "institut-beaute-resultat", "kine-lieu", "kine-outil", "kine-resultat", "laboratoire-lieu", "laboratoire-outil", "laboratoire-resultat", "lavage-auto-lieu", "lavage-auto-outil", "lavage-auto-service", "livraison-lieu", "livraison-outil", "livraison-resultat", "medecin-lieu", "medecin-outil", "medecin-resultat", "menuiserie-aluminium-lieu", "menuiserie-aluminium-produit", "menuiserie-aluminium-resultat", "miel-lieu", "miel-produit", "miel-resultat", "opticien-lieu", "opticien-produit", "opticien-service", "pediatre-lieu", "pediatre-outil", "pediatre-resultat", "peinture-decoration-lieu", "peinture-decoration-outil", "peinture-decoration-resultat", "pepiniere-jardinage-lieu", "pepiniere-jardinage-produit", "pepiniere-jardinage-resultat", "pharmacie-lieu", "pharmacie-produit", "pharmacie-service", "photographe-lieu", "photographe-produit", "photographe-resultat", "pieces-auto-pneus-lieu", "pieces-auto-pneus-produit", "pieces-auto-pneus-service", "plombier-lieu", "plombier-outil", "plombier-resultat", "radiologie-lieu", "radiologie-outil", "radiologie-resultat", "resto-buffet-traiteur", "resto-burger-double-cheddar", "resto-cappuccino-dessin-mousse", "resto-cheesecake-fruits-rouges", "resto-comptoir-expresso", "resto-couscous-agneau", "resto-couscous-poisson", "resto-croissant-cafe", "resto-cuisine-en-action", "resto-daurade-grillee-citron", "resto-grillades-mixtes", "resto-jus-orange-et-smoothie", "resto-livreur-scooter-tunis", "resto-ojja-merguez", "resto-pates-fruits-de-mer", "resto-patisseries-tunisiennes", "resto-pizza-margherita", "resto-plateau-petit-dejeuner", "resto-salle-restaurant-chic", "resto-table-de-fete", "resto-tacos-grille", "resto-terrasse-cafe", "resto-vitrine-patisserie", "resto-wrap-chawarma", "salle-sport-lieu", "salle-sport-outil", "salle-sport-service", "transit-lieu", "transit-outil", "transit-resultat", "transport-lieu", "transport-outil", "transport-resultat", "vetements-lieu", "vetements-produit", "vetements-service", "veterinaire-lieu", "veterinaire-outil", "veterinaire-resultat", "voyages-medina", "voyages-plage", "voyages-sahara"];
const de = (...pref) => pref.flatMap(p => FICHIERS.filter(n => n === p || n.startsWith(p + '-')));
const FAMILLES = {
  medical: de('medecin','dentiste','kine','laboratoire','pediatre','radiologie','pharmacie','opticien','veterinaire'),
  restaurant: de('resto','hotel'),
  transport: de('transport','transit','livraison','demenagement'),
  btp: de('batiment','architecte','electricien','plombier','menuiserie-aluminium','peinture-decoration'),
  commerce: de('epicerie','vetements','bijouterie','fleuriste','informatique-telephonie'),
  auto: de('garage-mecanique','pieces-auto-pneus','lavage-auto'),
  beaute: de('coiffure','institut-beaute','salle-sport'),
  conseil: de('comptable','assurance','immobilier','formation','voyages','architecte-outil'),
  informatique: de('informatique-telephonie','photographe','formation'),
  avocat: de('avocat','comptable','assurance'),
  agriculture: de('huileolive','dattes','miel','pepiniere-jardinage'),
};
const SPE = {
  'medecin-generaliste':['medecin'], dentiste:['dentiste'], cardiologue:['medecin'], pediatre:['pediatre'], gynecologue:['medecin'], ophtalmologue:['opticien','medecin'],
  dermatologue:['medecin'], orl:['medecin'], kinesitherapeute:['kine'], psychiatre:['medecin-lieu','avocat-lieu'], laboratoire:['laboratoire'], radiologie:['radiologie'],
  pharmacie:['pharmacie'], infirmier:['medecin'], 'sage-femme':['pediatre','medecin'], clinique:['radiologie','medecin'], opticien:['opticien'], veterinaire:['veterinaire'],
  avocat:['avocat'], notaire:['avocat','comptable'], huissier:['avocat'], 'conseil-juridique':['avocat','assurance'],
  'expert-comptable':['comptable'], assurance:['assurance'], immobilier:['immobilier'], 'agence-voyage':['voyages','hotel-plage','hotel-piscine'], formation:['formation'],
  association:['formation'], 'bureau-etudes':['architecte'],
  'transport-marchandises':['transport'], transit:['transit'], 'taxi-louage':['transport','livraison'], demenagement:['demenagement'], livraison:['livraison','resto-livreur-scooter-tunis'],
  'entreprise-batiment':['batiment'], architecte:['architecte'], electricien:['electricien'], plombier:['plombier'], menuiserie:['menuiserie-aluminium'],
  'peinture-decoration':['peinture-decoration'], materiaux:['batiment','menuiserie-aluminium'],
  restaurant:['resto-couscous-agneau','resto-grillades-mixtes','resto-daurade-grillee-citron','resto-salle-restaurant-chic','resto-ojja-merguez','resto-couscous-poisson','resto-pates-fruits-de-mer','resto-cuisine-en-action'],
  cafe:['resto-cappuccino-dessin-mousse','resto-croissant-cafe','resto-comptoir-expresso','resto-terrasse-cafe','resto-jus-orange-et-smoothie','resto-plateau-petit-dejeuner'],
  patisserie:['resto-patisseries-tunisiennes','resto-cheesecake-fruits-rouges','resto-vitrine-patisserie','resto-croissant-cafe'],
  traiteur:['resto-buffet-traiteur','resto-table-de-fete','resto-couscous-agneau','resto-grillades-mixtes'],
  'fast-food':['resto-burger-double-cheddar','resto-tacos-grille','resto-wrap-chawarma','resto-pizza-margherita','resto-livreur-scooter-tunis'],
  hotel:['hotel'],
  alimentation:['epicerie'], boutique:['vetements'], bijouterie:['bijouterie'], grossiste:['epicerie','transport-outil'], librairie:['formation-outil','formation'], fleuriste:['fleuriste'],
  'garage-mecanique':['garage-mecanique'], carrosserie:['garage-mecanique','lavage-auto'], 'pieces-auto':['pieces-auto-pneus'], 'location-voiture':['lavage-auto','pieces-auto-pneus-service'],
  'auto-ecole':['garage-mecanique-lieu','formation'], 'lavage-auto':['lavage-auto'],
  coiffure:['coiffure'], esthetique:['institut-beaute'], parfumerie:['institut-beaute'], 'salle-sport':['salle-sport'],
  'services-informatiques':['informatique-telephonie'], 'agence-web':['informatique-telephonie','photographe-lieu'], telephonie:['informatique-telephonie'], photographe:['photographe'],
  'exploitation-agricole':['pepiniere-jardinage','huileolive-lieu','dattes-lieu'], huilerie:['huileolive'], dattes:['dattes'], elevage:['pepiniere-jardinage','huileolive-lieu'],
  pepiniere:['pepiniere-jardinage'], apiculture:['miel'],
};
const speActuelle = () => { try { return specialite || null; } catch(_) { return null; } };
function photosPour(metier, spe){
  const s = spe && SPE[spe] ? de(...SPE[spe]) : [], f = FAMILLES[metier] || [];
  const L = [...new Set([...s, ...f])];
  return L.length ? L : de('formation','assurance','immobilier','voyages');
}
const ar = () => document.documentElement.lang === 'ar';
const T = (fr, a) => ar() ? a : fr;
const memoire = () => { try { return memo; } catch(_) { return {}; } };
function nomPhoto(e, rang){
  const L = photosPour(e.metier, speActuelle()), g = ((e.design && e.design.gabarit) || 1) - 1;
  if (rang === 0 && e.photo === 'perso' && memoire().photoPerso) return 'perso';
  if (rang === 0 && e.photo && FICHIERS.includes(e.photo)) return e.photo;
  const i = e.photo && L.includes(e.photo) ? L.indexOf(e.photo) : g;
  return L[(i + rang) % L.length];
}
const urlDe = (n) => n === 'perso' ? memoire().photoPerso : '/commun/flyers/' + n + '.jpg';
let N = 0; const uid = (p) => 'fp' + p + (++N) + Math.random().toString(36).slice(2, 5);
/* Photo découpée dans une forme (rectangle arrondi, arche, cercle, polygone) ; cadrage choisi par le client */
function photo(e, x, y, w, h, o = {}){
  const cl = uid('c'), par = {haut:'xMidYMin', centre:'xMidYMid', bas:'xMidYMax'}[e.cadrage || 'centre'] || 'xMidYMid';
  const forme = o.forme || `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r || 0}"/>`;
  return `<defs><clipPath id="${cl}">${forme}</clipPath></defs><image href="${urlDe(nomPhoto(e, o.rang || 0))}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${par} slice" clip-path="url(#${cl})"/>`;
}
const voile = (x, y, w, h, col, o0, o1, vertical = true) => { const g = uid('g');
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}"><stop offset="0" stop-color="${col}" stop-opacity="${o0}"/><stop offset="1" stop-color="${col}" stop-opacity="${o1}"/></linearGradient></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g})"/>`; };
const rgb = (h) => { const x = String(h || '#000').replace('#', ''); return [0, 2, 4].map(i => parseInt(x.substr(i, 2), 16) / 255); };
const lumi = (h) => { const [r, g, b] = rgb(h).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126*r + .7152*g + .0722*b; };
const surFond = (fond) => lumi(fond) > .45 ? '#16181D' : '#FFFFFF';
const fonce = (c, t) => melange(c, '#000000', t), pale = (c, t) => melange(c, '#ffffff', t);
const blocs = (f) => String(f.texte || '').split(/\n\s*\n/).map(x => x.trim()).filter(Boolean).map(x => { const [t, ...r] = x.split('\n'); return {t:(t || '').trim(), r:r.join(' ').trim()}; });
const intro = (f) => (blocs(f)[0] || {}).r || '';
const coord = (f, quoi = ['adresse', 'email', 'site']) => quoi.map(k => f[k]).filter(Boolean).join('   ·   ');
/* Libellé fixe : français sur la page française, arabe sur la page arabe */
function lab(x, y, fr, a, size, o = {}){
  if (!ar()) return tc(x, y, fr, size, o);
  return txtAr(x, y, a, size * 1.05, {bold:(o.w || 400) >= 600, fill:o.fill, anchor:o.anchor || 'start', max:o.max});
}
/* Pictogrammes simples (téléphone, lieu, e-mail) */
const icTel = (x, y, s, col) => `<path transform="translate(${x} ${y}) scale(${s / 24})" fill="${col}" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/>`;
const icLieu = (x, y, s, col) => `<path transform="translate(${x} ${y}) scale(${s / 24})" fill="${col}" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>`;
const icMail = (x, y, s, col) => `<path transform="translate(${x} ${y}) scale(${s / 24})" fill="${col}" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3z"/>`;
/* Ligne de contacts avec pictogrammes */
function contacts(f, x0, y, w, col, ic, size = 4.4){
  const L = [[icLieu, f.adresse], [icMail, [f.email, f.site].filter(Boolean).join('   ·   ')]].filter(l => l[1]);
  return L.map(([i, t], k) => i(x0, y + k*size*2 - size*0.95, size*1.15, ic) + tc(x0 + size*1.7, y + k*size*2, t, size, {fill:col, max:w - size*1.7})).join('');
}
/* Bouton d'appel : pastille de couleur, « Appelez-nous » et le numéro */
function appel(f, x, y, w, h, fond, texte, ff, r = 3){
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fond}"/>` + icTel(x + 5, y + h/2 - 4.2, 8.4, texte)
    + lab(x + 17, y + h*0.42, 'Appelez-nous', 'اتصلوا بنا', h*0.2, {w:600, fill:texte, max:w - 22})
    + tc(x + 17, y + h*0.8, f.tel, h*0.34, {ff, w:800, fill:texte, max:w - 22});
}
/* Liste à puces des services (titres des paragraphes du texte) */
function puces(f, x, y, w, col, puce, size = 5.6, n = 4, pas = 2.1){
  return blocs(f).slice(0, n).map((b, i) => `<circle cx="${x + size*0.45}" cy="${y + i*size*pas - size*0.34}" r="${size*0.42}" fill="${puce}"/>` + `<path d="M${x + size*0.24} ${y + i*size*pas - size*0.34} l${size*0.16} ${size*0.17} l${size*0.3} ${-size*0.34}" stroke="${surFond(puce)}" stroke-width="${size*0.12}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + tc(x + size*1.4, y + i*size*pas, b.t, size, {w:600, fill:col, max:w - size*1.4})).join('');
}
const nom = (f, cfg) => cfg.maj ? maj(f.societe) : f.societe;

/* ---------- Les 10 rectos ---------- */
const RECTOS = {
  /* 1 · Plein cadre : photo pleine page, voile de couleur en bas */
  1:(f, c, a, cfg, e, ff) => { const tx = '#fff';
    const t = paragraphe(M, 186, V.W - 2*M, f.slogan, 15, {ff, w:800, fill:tx, lignes:3, interligne:1.12});
    return photo(e, 0, 0, V.W, V.H) + voile(0, 92, V.W, V.H - 92, fonce(c, .35), 0, .96) + voile(0, 0, V.W, 56, '#000000', .5, 0)
      + logo(f, M, M, 24, c, c) + tc(M + 31, M + 11, nom(f, cfg), 7.2, {ff, w:700, fill:'#fff', max:150}) + tc(M + 31, M + 19, f.activite, 4.2, {fill:'#ffffffd9', max:150})
      + `<rect x="${M}" y="${176}" width="26" height="2.2" fill="${a}"/>` + t.svg
      + paragraphe(M, t.y + 3, V.W - 2*M, intro(f), 5, {fill:'#ffffffe6', lignes:3}).svg
      + appel(f, M, 258, 104, 26, a, surFond(a), ff) + tc(V.W - M, 268, f.site || f.email, 4.2, {fill:'#ffffffcc', anchor:'end', max:70}) + tc(V.W - M, 277, f.adresse, 3.8, {fill:'#ffffffb3', anchor:'end', max:70}); },
  /* 2 · Bandeau photo et carte de couleur qui chevauche */
  2:(f, c, a, cfg, e, ff) => { const tx = surFond(c);
    const t = paragraphe(M + 10, 176, V.W - 2*M - 20, f.slogan, 12.5, {ff, w:800, fill:tx, lignes:2, interligne:1.12});
    return photo(e, 0, 0, V.W, 182) + voile(0, 0, V.W, 50, '#000000', .35, 0) + `<rect x="${M}" y="150" width="${V.W - 2*M}" height="${Math.max(54, t.y - 150 + 10)}" rx="4" fill="${c}"/>` + `<rect x="${M + 10}" y="160" width="20" height="2" fill="${a}"/>` + t.svg
      + logo(f, M, M, 22, c, c)
      + tc(M, 230, nom(f, cfg), 8, {ff, w:700, fill:c, max:180}) + tc(M, 238, f.activite, 4.4, {fill:lisible(a), max:180})
      + puces(f, M, 252, 100, '#222', a, 5, 3)
      + `<rect y="${V.H - 22}" width="${V.W}" height="22" fill="${c}"/>` + icTel(M, V.H - 15.5, 9, a) + tc(M + 12, V.H - 8.4, f.tel, 8, {ff, w:800, fill:tx, max:80})
      + tc(V.W - M, V.H - 12.5, f.site || f.email, 4, {fill:tx, anchor:'end', max:90}) + tc(V.W - M, V.H - 6, f.adresse, 3.6, {fill:tx, anchor:'end', max:90}); },
  /* 3 · Diagonale */
  3:(f, c, a, cfg, e, ff) => { const tx = surFond(c);
    const t = paragraphe(M, 214, V.W - 2*M, f.slogan, 13, {ff, w:800, fill:c, lignes:2, interligne:1.1});
    return photo(e, 0, 0, V.W, 196, {forme:`<polygon points="0,0 ${V.W},0 ${V.W},150 0,196"/>`})
      + `<polygon points="0,196 ${V.W},150 ${V.W},162 0,208" fill="${a}"/>` + `<polygon points="${V.W - 74},0 ${V.W},0 ${V.W},44" fill="${c}"/>`
      + logo(f, V.W - M - 22, 8, 20, c, c)
      + tc(M, 18, nom(f, cfg), 7.6, {ff, w:700, fill:'#fff', max:120}) + voile(0, 0, 130, 34, '#000000', .35, 0, false).replace('<rect', '<rect style="mix-blend-mode:normal"') + tc(M, 18, nom(f, cfg), 7.6, {ff, w:700, fill:'#fff', max:120}) + tc(M, 25.5, f.activite, 4, {fill:'#fff', max:120})
      + t.svg + (() => { const q = paragraphe(M, t.y + 2, 112, intro(f), 4.6, {fill:'#333', lignes:2}); return q.svg + puces(f, M, Math.min(q.y + 8, V.H - 20 - 2*4.4*2.1), 112, '#222', c, 4.4, 3); })()
      + appel(f, V.W - M - 66, t.y - 2, 66, 24, c, tx, ff) + tc(M, V.H - 11, coord(f), 3.6, {fill:'#555', max:V.W - 2*M}); },
  /* 4 · Cadre crème, typographie éditoriale */
  4:(f, c, a, cfg, e, ff) => { const fond = '#F6F1E8', m = V.W/2;
    return `<rect width="${V.W}" height="${V.H}" fill="${fond}"/>` + `<rect x="7" y="7" width="${V.W - 14}" height="${V.H - 14}" fill="none" stroke="${a}" stroke-width="0.6"/>`
      + logo(f, m - 11, 16, 22, c) + tc(m, 49, nom(f, cfg), 8, {ff, w:700, fill:c, anchor:'middle', max:170}) + tc(m, 56, f.activite, 4, {fill:lisible(a), anchor:'middle', max:170, ls:0.6})
      + `<rect x="${M + 6}" y="64" width="${V.W - 2*M - 12}" height="124" rx="3" fill="#fff"/>` + photo(e, M + 9, 67, V.W - 2*M - 18, 118, {r:2})
      + paragraphe(M + 8, 206, V.W - 2*M - 16, f.slogan, 12, {ff, w:700, fill:c, anchor:'middle', lignes:2, interligne:1.12}).svg
      + `<rect x="${m - 12}" y="226" width="24" height="1.4" fill="${a}"/>`
      + paragraphe(M + 14, 236, V.W - 2*M - 28, intro(f), 4.6, {fill:'#444', anchor:'middle', lignes:3}).svg
      + tc(m, 266, f.tel, 10, {ff, w:800, fill:c, anchor:'middle', max:170}) + icTel(m - String(f.tel || '').length*3.2 - 10, 258, 8, a)
      + tc(m, 277, coord(f, ['adresse']), 3.8, {fill:'#555', anchor:'middle', max:170}) + tc(m, 283.5, coord(f, ['email', 'site']), 3.8, {fill:'#555', anchor:'middle', max:170}); },
  /* 5 · Moitié couleur, moitié photo */
  5:(f, c, a, cfg, e, ff) => { const tx = surFond(c), w = 96;
    const t = paragraphe(M, 94, w - M - 8, f.slogan, 11, {ff, w:800, fill:tx, lignes:4, interligne:1.12});
    return `<rect width="${w}" height="${V.H}" fill="${c}"/>` + photo(e, w, 0, V.W - w, V.H) + `<rect x="${w}" y="0" width="2.4" height="${V.H}" fill="${a}"/>`
      + logo(f, M, M + 4, 22, c, c) + tc(M, 52, nom(f, cfg), 7, {ff, w:700, fill:tx, max:w - M - 8}) + tc(M, 59, f.activite, 3.8, {fill:tx, max:w - M - 8})
      + `<rect x="${M}" y="76" width="18" height="2" fill="${a}"/>` + t.svg
      + puces(f, M, t.y + 12, w - M - 8, tx, a, 4.4, 4, 2.2)
      + icTel(M, V.H - 44, 8, a) + lab(M + 11, V.H - 38, 'Appelez-nous', 'اتصلوا بنا', 3.8, {w:600, fill:tx}) + tc(M, V.H - 27, f.tel, 8.4, {ff, w:800, fill:tx, max:w - M - 8})
      + paragraphe(M, V.H - 17, w - M - 8, coord(f, ['adresse']), 3.4, {fill:tx, lignes:2}).svg; },
  /* 6 · Arche */
  6:(f, c, a, cfg, e, ff) => { const fond = pale(c, .9), m = V.W/2, x = 30, w = V.W - 60, y = 36, h = 160;
    const arche = `<path d="M${x} ${y + h} V${y + w/2} A${w/2} ${w/2} 0 0 1 ${x + w} ${y + w/2} V${y + h} Z"/>`;
    return `<rect width="${V.W}" height="${V.H}" fill="${fond}"/>` + `<path d="M${x - 5} ${y + h + 5} V${y + w/2} A${w/2 + 5} ${w/2 + 5} 0 0 1 ${x + w + 5} ${y + w/2} V${y + h + 5} Z" fill="none" stroke="${a}" stroke-width="1.2"/>`
      + photo(e, x, y, w, h, {forme:arche})
      + logo(f, M, M, 18, c) + tc(M + 23, M + 8.5, nom(f, cfg), 6, {ff, w:700, fill:c, max:150}) + tc(M + 23, M + 14.5, f.activite, 3.5, {fill:lisible(a), max:150})
      + paragraphe(M + 4, 216, V.W - 2*M - 8, f.slogan, 12.5, {ff, w:800, fill:c, anchor:'middle', lignes:2, interligne:1.1}).svg
      + tc(m, 244, blocs(f).slice(0, 3).map(b => b.t).join('   •   '), 4.6, {w:600, fill:fonce(c, .1), anchor:'middle', max:180})
      + appel(f, m - 46, 254, 92, 24, c, surFond(c), ff, 12) + tc(m, 288, coord(f), 3.6, {fill:'#555', anchor:'middle', max:180}); },
  /* 7 · Cercle */
  7:(f, c, a, cfg, e, ff) => { const tx = surFond(c), cx = 128, cy = 100, r = 78;
    const t = paragraphe(M, 214, V.W - 2*M, f.slogan, 13, {ff, w:800, fill:c, lignes:2, interligne:1.1});
    return `<rect width="${V.W}" height="150" fill="${c}"/>` + `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#fff"/>` + `<circle cx="${cx}" cy="${cy}" r="${r + 7}" fill="none" stroke="${a}" stroke-width="1.4"/>`
      + photo(e, cx - r, cy - r, 2*r, 2*r, {forme:`<circle cx="${cx}" cy="${cy}" r="${r}"/>`})
      + logo(f, M, M, 20, c, c) + paragraphe(M, 48, 40, nom(f, cfg), 6.4, {ff, w:700, fill:tx, lignes:3}).svg + paragraphe(M, 72, 34, f.activite, 3.6, {fill:tx, lignes:3}).svg
      + t.svg + `<rect x="${M}" y="${t.y - 3}" width="22" height="1.8" fill="${a}"/>` + paragraphe(M, t.y + 6, V.W - 2*M, intro(f), 4.6, {fill:'#333', lignes:2}).svg
      + puces(f, M, V.H - 28 - 2*4.4*2.1, 150, '#222', a, 4.4, 3)
      + `<rect y="${V.H - 20}" width="${V.W}" height="20" fill="${a}"/>` + icTel(M, V.H - 14, 8, surFond(a)) + tc(M + 11, V.H - 7.5, f.tel, 7.6, {ff, w:800, fill:surFond(a), max:80})
      + tc(V.W - M, V.H - 8, f.site || f.email, 4, {fill:surFond(a), anchor:'end', max:90}); },
  /* 8 · Magazine : grand titre sur le haut calme de la photo */
  8:(f, c, a, cfg, e, ff) => {
    const t = paragraphe(M, 44, V.W - 2*M, f.slogan, 17, {ff, w:800, fill:c, lignes:3, interligne:1.05});
    return photo(e, 0, 0, V.W, V.H) + voile(0, 0, V.W, 130, '#ffffff', .94, 0)
      + tc(M, 20, nom(f, cfg), 6, {ff, w:700, fill:c, max:130, ls:0.4}) + tc(M, 27, f.activite, 3.6, {fill:fonce(c, .1), max:130}) + logo(f, V.W - M - 18, 11, 18, c)
      + t.svg + `<rect x="${M}" y="${t.y - 4}" width="30" height="2.2" fill="${a}"/>`
      + `<rect x="${M}" y="${V.H - 78}" width="${V.W - 2*M}" height="66" rx="4" fill="#fff" fill-opacity=".95"/>`
      + puces(f, M + 8, V.H - 64, 100, '#222', a, 4.6, 3)
      + appel(f, V.W - M - 72, V.H - 70, 64, 24, c, surFond(c), ff) + contacts(f, M + 8, V.H - 26, V.W - 2*M - 16, '#444', lisible(a), 3.6); },
  /* 9 · Bandes : identité, photo, message */
  9:(f, c, a, cfg, e, ff) => { const tx = surFond(c);
    return `<rect width="${V.W}" height="56" fill="${c}"/>` + logo(f, M, 14, 26, c, c) + tc(M + 34, 27, nom(f, cfg), 8, {ff, w:700, fill:tx, max:140}) + tc(M + 34, 35.5, f.activite, 4.2, {fill:tx, max:140})
      + photo(e, 0, 56, V.W, 128) + `<rect y="184" width="${V.W}" height="3" fill="${a}"/>`
      + paragraphe(M, 206, V.W - 2*M, f.slogan, 12.5, {ff, w:800, fill:c, lignes:2, interligne:1.1}).svg
      + paragraphe(M, 238, V.W - 2*M, intro(f), 4.8, {fill:'#333', lignes:3}).svg
      + `<rect y="${V.H - 30}" width="${V.W}" height="30" fill="${c}"/>` + appel(f, M, V.H - 26, 80, 22, a, surFond(a), ff)
      + paragraphe(M + 90, V.H - 17, V.W - 2*M - 90, coord(f), 3.6, {fill:tx, lignes:3}).svg; },
  /* 10 · Pastille : photo, titre en carte blanche, pastille ronde d'appel */
  10:(f, c, a, cfg, e, ff) => { const cx = V.W - 44, cy = 196;
    return `<rect width="${V.W}" height="${V.H}" fill="${pale(c, .94)}"/>` + photo(e, 0, 0, V.W, 210)
      + voile(0, 0, V.W, 46, '#000000', .42, 0) + logo(f, M, 11, 20, c, c) + tc(M + 26, 20, nom(f, cfg), 7, {ff, w:700, fill:'#fff', max:120}) + tc(M + 26, 27, f.activite, 4, {fill:'#ffffffd9', max:120})
      + (() => { const t = paragraphe(M + 9, 188, 100, f.slogan, 9.6, {ff, w:800, fill:c, lignes:3, interligne:1.1}), h = Math.max(30, t.y - 172 + 4), q = paragraphe(M + 9, t.y + 1, 98, intro(f), 4, {fill:'#444', lignes:Math.max(0, Math.floor((236 - t.y) / 5.7))});
          return `<rect x="${M}" y="172" width="116" height="${Math.max(h, q.y - 172 + 3)}" rx="4" fill="#fff"/>` + `<rect x="${M}" y="172" width="3" height="${Math.max(h, q.y - 172 + 3)}" fill="${c}"/>` + t.svg + q.svg; })()
      + `<circle cx="${cx}" cy="${cy}" r="31" fill="${a}"/>` + `<circle cx="${cx}" cy="${cy}" r="27" fill="none" stroke="${surFond(a)}" stroke-width="0.6" stroke-dasharray="1.4 1.2"/>`
      + icTel(cx - 4.5, cy - 18, 9, surFond(a)) + lab(cx, cy - 1, 'Appelez', 'اتصلوا', 4.2, {w:600, fill:surFond(a), anchor:'middle'}) + tc(cx, cy + 9, f.tel, 5.2, {ff, w:800, fill:surFond(a), anchor:'middle', max:50})
      + puces(f, M, 254, 120, '#222', c, 4.6, 3) + tc(V.W - M, 270, f.site || f.email, 4, {fill:c, anchor:'end', max:60}) + paragraphe(V.W - M - 58, 278, 58, f.adresse, 3.5, {fill:'#555', anchor:'end', lignes:2}).svg; },
};

/* ---------- Verso commun : services détaillés, appel, contacts (même photo voisine) ---------- */
function verso(f, c, a, cfg, e, ff){
  const tx = surFond(c), g = (e.design && e.design.gabarit) || 1, B = blocs(f).slice(0, 4);
  let svg = (g % 2 ? `<rect width="${V.W}" height="${V.H}" fill="#fff"/>` : `<rect width="${V.W}" height="${V.H}" fill="${pale(c, .95)}"/>`)
    + photo(e, 0, 0, V.W, 78, {rang:1}) + voile(0, 0, V.W, 78, fonce(c, .3), .25, .85)
    + logo(f, M, 14, 20, c, c) + tc(M + 26, 23, nom(f, cfg), 7, {ff, w:700, fill:'#fff', max:150}) + tc(M + 26, 30, f.activite, 4, {fill:'#ffffffd9', max:150})
    + lab(M, 66, 'Nos services', 'خدماتنا', 11, {ff, w:800, fill:'#fff'}) + `<rect x="${M}" y="70" width="24" height="2" fill="${a}"/>`;
  let y = 98;
  B.forEach((b, i) => { const n = String(i + 1).padStart(2, '0');
    svg += `<circle cx="${M + 7}" cy="${y - 2}" r="7" fill="${i % 2 ? a : c}"/>` + tc(M + 7, y + 0.2, n, 5, {w:700, fill:surFond(i % 2 ? a : c), anchor:'middle'})
      + tc(M + 19, y, b.t, 6.2, {ff, w:700, fill:c, max:V.W - 2*M - 19});
    const p = paragraphe(M + 19, y + 8, V.W - 2*M - 19, b.r, 4.5, {fill:'#3A3D44', lignes:4}); svg += p.svg; y = p.y + 9; });
  const yb = Math.max(y + 4, V.H - 66), place = yb - y - 6;
  if (place > 40) { const h = Math.min(place, 92), w = (V.W - 2*M - 6) / 2, y0 = y + (place - h) / 2;   // deux photos voisines pour remplir la page
    svg += photo(e, M, y0, w, h, {rang:2, r:3}) + photo(e, M + w + 6, y0, w, h, {rang:3, r:3}); }
  svg += `<rect x="${M}" y="${yb}" width="${V.W - 2*M}" height="34" rx="4" fill="${c}"/>`
    + lab(M + 10, yb + 13, 'Une question ? Un devis ?', 'سؤال؟ عرض سعر؟', 5, {w:600, fill:tx, max:100})
    + icTel(M + 10, yb + 17.5, 9, a) + tc(M + 22, yb + 26, f.tel, 9, {ff, w:800, fill:tx, max:90})
    + paragraphe(V.W - M - 70, yb + 13, 62, f.slogan, 4.2, {fill:tx, anchor:'end', lignes:3}).svg
    + contacts(f, M, V.H - 20, V.W - 2*M, '#444', lisible(a), 3.8);
  return svg;
}

const NOMS = ['Plein cadre', 'Bandeau photo', 'Diagonale', 'Cadre crème', 'Moitié couleur', 'Arche', 'Cercle', 'Magazine', 'Bandes', 'Pastille'];
const POLICE = ['montserrat', 'poppins', 'oswald', 'playfair', 'raleway', 'dmserif', 'josefin', 'montserrat', 'poppins', 'raleway'];
const FAMS = Object.keys(FAMILLES);
const designs = NOMS.map((n, i) => ({id:'FP' + String(i + 1).padStart(2, '0'), nom:n, style:'metier', metiers:FAMS, gabarit:i + 1, photo:true, cfg:{ff:POLICE[i]}}));

function dessin(f, c, a, cfg, e, face){
  const ff = POLICES[cfg.ff] || MS, g = (e.design && e.design.gabarit) || 1;
  const svg = face === 'verso' ? verso(f, c, a, cfg, e, ff) : RECTOS[g](f, c, a, cfg, e, ff);
  return {Z:V, svg};
}

/* ---------- Étape « Photo » du studio ---------- */
const LIBELLES = {lieu:'Le lieu', outil:'Le métier', resultat:'Le résultat', produit:'Le produit', service:'Le service', facade:'La façade', interieur:'L’intérieur'};
const libelle = (n) => n === 'perso' ? T('Ma photo', 'صورتي') : n.replace(/-(lieu|outil|resultat|produit|service|facade|interieur)$/, ' · $1').replace(/^resto-/, '').replace(/-/g, ' ');
function resume(e){ const n = nomPhoto(e, 0); return n === 'perso' ? T('Ma photo', 'صورتي') : T('Photo du métier', 'صورة المهنة'); }
function reduire(fichier, max = 1800){
  return new Promise((ok, ko) => { const r = new FileReader(); r.onerror = ko; r.onload = () => { const im = new Image(); im.onerror = ko; im.onload = () => {
    const k = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
    const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); ok({url:cv.toDataURL('image/jpeg', 0.86), w:im.width, h:im.height}); }; im.src = r.result; }; r.readAsDataURL(fichier); });
}
function panneau(e, apres){
  const box = el('div', {class:'fp-panneau'}), msg = el('p', {class:'note fp-msg', role:'status'}); let tout = false;
  const vign = (n, actuel) => { const b = el('button', {type:'button', class:'fp-vign', 'aria-pressed':String(actuel === n), title:libelle(n), 'aria-label':libelle(n), onclick:() => { e.photo = n; r(); apres(); }});
    b.append(el('img', {src: n === 'perso' ? memoire().photoPerso : `/commun/flyers/mini/${n}.jpg`, alt:'', loading:'lazy', decoding:'async'})); return b; };
  const r = () => {
    const actuel = nomPhoto(e, 0), L = photosPour(e.metier, speActuelle());
    const grille = el('div', {class:'fp-grille'}, ...(memoire().photoPerso ? [vign('perso', actuel)] : []), ...L.map(n => vign(n, actuel)));
    const autres = tout ? el('div', {class:'fp-grille fp-toutes'}, ...FICHIERS.filter(n => !L.includes(n)).map(n => vign(n, actuel))) : null;
    const fichier = el('input', {type:'file', accept:'image/jpeg,image/png,image/webp', hidden:true, onchange:async (ev) => { const fi = ev.target.files && ev.target.files[0]; if (!fi) return;
      msg.textContent = T('Préparation de votre photo…', 'جارٍ تحضير صورتك…');
      try { const p = await reduire(fi); const m = memoire(); m.photoPerso = p.url; try { sauverMemo(); } catch(_) {} e.photo = 'perso';
        msg.textContent = Math.max(p.w, p.h) < 1500 ? T('Photo ajoutée. Elle est un peu petite : pour une impression nette, envoyez une photo d’au moins 1 500 pixels de côté.', 'أضيفت الصورة. حجمها صغير قليلاً: لطباعة واضحة أرسل صورة لا تقل عن 1500 بكسل.') : T('Photo ajoutée.', 'أضيفت الصورة.');
        r(); apres(); } catch(_) { msg.textContent = T('Cette photo n’a pas pu être lue. Essayez une photo JPG ou PNG.', 'تعذّرت قراءة الصورة. جرّب صورة JPG أو PNG.'); } }});
    const cadrage = el('div', {class:'choix'}, ...[['haut', T('Haut', 'أعلى')], ['centre', T('Centre', 'وسط')], ['bas', T('Bas', 'أسفل')]].map(([v, l]) =>
      el('button', {type:'button', 'aria-pressed':String((e.cadrage || 'centre') === v), onclick:() => { e.cadrage = v; r(); apres(); }}, l)));
    box.replaceChildren(
      el('p', {class:'etiquette'}, T('Photos de votre métier', 'صور مهنتك')), grille,
      el('button', {type:'button', class:'lien fp-plus', onclick:() => { tout = !tout; r(); }}, tout ? T('Masquer les autres photos', 'إخفاء الصور الأخرى') : T('Voir toutes les photos (' + FICHIERS.length + ')', 'عرض كل الصور (' + FICHIERS.length + ')')),
      autres || '',
      el('div', {class:'fp-perso'}, el('button', {type:'button', class:'btn btn-ligne', onclick:() => fichier.click()}, T('Mettre ma propre photo', 'ضع صورتي الخاصة')), fichier,
        el('small', {}, T('JPG ou PNG, le plus grand possible. Elle reste sur votre appareil jusqu’à la commande.', 'JPG أو PNG بأكبر حجم ممكن. تبقى على جهازك حتى الطلب.'))), msg,
      el('p', {class:'etiquette'}, T('Cadrage de la photo', 'تأطير الصورة')), cadrage,
      el('p', {class:'note'}, T('Le recto et le verso reprennent des photos voisines. Tous les textes se modifient à l’étape « Vos textes et logo ».', 'الوجه والظهر يأخذان صوراً متقاربة. كل النصوص تُعدّل في خطوة « نصوصك وشعارك ».')));
  };
  r(); return box;
}

/* ---------- Photos intégrées dans les fichiers (PNG, PDF, aperçus envoyés) ---------- */
const CACHE = new Map();
async function enDataUrl(url){
  if (CACHE.has(url)) return CACHE.get(url);
  const p = fetch(url).then(r => r.blob()).then(b => new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); })).catch(() => url);
  CACHE.set(url, p); return p;
}
window.photosIntegrees = async function(svg){
  const urls = [...new Set([...String(svg).matchAll(/href="(\/commun\/flyers\/[^"]+)"/g)].map(m => m[1]))];
  if (!urls.length) return svg;
  const D = Object.fromEntries(await Promise.all(urls.map(async u => [u, await enDataUrl(u)])));
  return svg.replace(/href="(\/commun\/flyers\/[^"]+)"/g, (z, u) => `href="${D[u] || u}"`);
};
window.FLYERS_PHOTO = {designs, dessin, panneau, resume, photosPour, nomPhoto, FICHIERS};
})();
