/* ============ 13 déc. 2026 — Flyers avec photo : 10 modèles professionnels ============
   Photos de métier (lots ChatGPT 1, 2, 3 et 9), mises en page par Claude.
   Chaque modèle s'adapte au métier (photos de la famille ou de la spécialité) et aux couleurs du client.
   Le client change la photo, le cadrage, ou met sa propre photo, dans l'étape « Photo » du studio.
   Dessin sur la page virtuelle 210 × 297,9 des imprimés de métier, réduite ensuite au format A5. */
(function(){
let V = {W:210, H:297.9}; const M = 14;
const FICHIERS_EXT = ["accroche-bougainvilliers.jpg", "accroche-dunes.jpg", "accroche-femme-de-chambre.jpg", "accroche-geometrie-or.jpg", "accroche-jasmin.jpg", "accroche-lune-etoiles.jpg", "accroche-oreiller-drap.jpg", "accroche-palmier-coucher-soleil.jpg", "accroche-porte-sidi-bou-said.jpg", "accroche-vagues.jpg", "agence-web-lieu.jpg", "agence-web-outil.jpg", "agence-web-resultat.jpg", "architecte-lieu.jpg", "architecte-outil.jpg", "architecte-resultat.jpg", "association-lieu.jpg", "association-outil.jpg", "association-resultat.jpg", "assurance-lieu.jpg", "assurance-outil.jpg", "assurance-resultat.jpg", "attestation-arabesques-tunisiennes-fines.jpg", "attestation-bandeau-sarcelle.jpg", "attestation-bordure-classique-or.jpg", "attestation-coins-art-deco.jpg", "attestation-guilloche-bleu.jpg", "attestation-lauriers-verts.jpg", "attestation-motif-geometrique-discret.jpg", "attestation-papier-parchemin.jpg", "attestation-sceau-or-coin.jpg", "attestation-vagues-douces-bleues.jpg", "auto-ecole-lieu.jpg", "auto-ecole-outil.jpg", "auto-ecole-resultat.jpg", "avocat-lieu.jpg", "avocat-outil.jpg", "avocat-resultat.jpg", "batiment-lieu.jpg", "batiment-outil.jpg", "batiment-resultat.jpg", "bijouterie-lieu.jpg", "bijouterie-produit.jpg", "bijouterie-service.jpg", "bureau-etudes-lieu.jpg", "bureau-etudes-outil.jpg", "bureau-etudes-resultat.jpg", "cadeau-art-deco.jpg", "cadeau-beaute.jpg", "cadeau-confettis-dores.jpg", "cadeau-eucalyptus.jpg", "cadeau-feuilles-or.jpg", "cadeau-fleurs-pastel.jpg", "cadeau-kraft-ficelle.jpg", "cadeau-marbre-rose.jpg", "cadeau-petales-rose.jpg", "cadeau-ruban-dore.jpg", "cal-01-sidi-bou-said.jpg", "cal-02-medina-tunis.jpg", "cal-03-dougga.jpg", "cal-04-kairouan.jpg", "cal-05-carthage.jpg", "cal-06-hammamet.jpg", "cal-07-djerba.jpg", "cal-08-tabarka.jpg", "cal-09-el-jem.jpg", "cal-10-tozeur-oasis.jpg", "cal-11-douz-dunes.jpg", "cal-12-chenini.jpg", "cardiologue-lieu.jpg", "cardiologue-outil.jpg", "cardiologue-resultat.jpg", "carrosserie-lieu.jpg", "carrosserie-outil.jpg", "carrosserie-resultat.jpg", "clinique-lieu.jpg", "clinique-outil.jpg", "clinique-resultat.jpg", "coiffure-lieu.jpg", "coiffure-outil.jpg", "coiffure-resultat.jpg", "comptable-lieu.jpg", "comptable-outil.jpg", "comptable-resultat.jpg", "dattes-lieu.jpg", "dattes-produit.jpg", "dattes-resultat.jpg", "demenagement-lieu.jpg", "demenagement-outil.jpg", "demenagement-resultat.jpg", "dentiste-lieu.jpg", "dentiste-outil.jpg", "dentiste-resultat.jpg", "dermatologue-lieu.jpg", "dermatologue-outil.jpg", "dermatologue-resultat.jpg", "electricien-lieu.jpg", "electricien-outil.jpg", "electricien-service.jpg", "elevage-lieu.jpg", "elevage-outil.jpg", "elevage-resultat.jpg", "epicerie-lieu.jpg", "epicerie-produit.jpg", "epicerie-service.jpg", "etiquette-abeille-alveoles.jpg", "etiquette-dattes.jpg", "etiquette-epis-ble.jpg", "etiquette-figue-barbarie.jpg", "etiquette-flacon-parfum.jpg", "etiquette-fleurs-oranger.jpg", "etiquette-gateau-cuillere.jpg", "etiquette-harissa-piments.jpg", "etiquette-olivier.jpg", "etiquette-plants-pot.jpg", "fete-aid.jpg", "fete-ete.jpg", "fete-nouvel-an.jpg", "fete-ramadan.jpg", "fete-rentree-scolaire.jpg", "fete-saint-valentin.jpg", "fleuriste-lieu.jpg", "fleuriste-outil.jpg", "fleuriste-resultat.jpg", "fond-ardoise.jpg", "fond-beton-clair.jpg", "fond-bois-clair.jpg", "fond-bois-fonce.jpg", "fond-marbre-blanc.jpg", "fond-marbre-noir.jpg", "fond-nappe-lin.jpg", "fond-papier-kraft.jpg", "fond-terre-cuite.jpg", "fond-zellige-tunisien.jpg", "formation-lieu.jpg", "formation-outil.jpg", "formation-service.jpg", "garage-mecanique-lieu.jpg", "garage-mecanique-outil.jpg", "garage-mecanique-service.jpg", "garantie-canape.jpg", "garantie-climatiseur.jpg", "garantie-machine-a-laver.jpg", "garantie-montre.jpg", "garantie-ordinateur-portable.jpg", "garantie-outillage-electrique.jpg", "garantie-refrigerateur.jpg", "garantie-roue-et-pneu.jpg", "garantie-smartphone.jpg", "garantie-televiseur.jpg", "grossiste-lieu.jpg", "grossiste-outil.jpg", "grossiste-resultat.jpg", "gynecologue-lieu.jpg", "gynecologue-outil.jpg", "gynecologue-resultat.jpg", "hotel-buffet-petit-dejeuner.jpg", "hotel-chambre.jpg", "hotel-piscine.jpg", "hotel-plage.jpg", "hotel-reception.jpg", "hotel-restaurant.jpg", "hotel-spa.jpg", "hotel-terrasse-vue-mer.jpg", "huileolive-lieu.jpg", "huileolive-produit.jpg", "huileolive-resultat.jpg", "huissier-lieu.jpg", "huissier-outil.jpg", "huissier-resultat.jpg", "immobilier-facade.jpg", "immobilier-interieur.jpg", "immobilier-produit.jpg", "infirmier-lieu.jpg", "infirmier-outil.jpg", "infirmier-resultat.jpg", "informatique-telephonie-lieu.jpg", "informatique-telephonie-produit.jpg", "informatique-telephonie-resultat.jpg", "institut-beaute-lieu.jpg", "institut-beaute-outil.jpg", "institut-beaute-resultat.jpg", "kine-lieu.jpg", "kine-outil.jpg", "kine-resultat.jpg", "laboratoire-lieu.jpg", "laboratoire-outil.jpg", "laboratoire-resultat.jpg", "lavage-auto-lieu.jpg", "lavage-auto-outil.jpg", "lavage-auto-service.jpg", "librairie-lieu.jpg", "librairie-outil.jpg", "librairie-resultat.jpg", "livraison-lieu.jpg", "livraison-outil.jpg", "livraison-resultat.jpg", "location-voiture-lieu.jpg", "location-voiture-outil.jpg", "location-voiture-resultat.jpg", "materiaux-lieu.jpg", "materiaux-outil.jpg", "materiaux-resultat.jpg", "medecin-lieu.jpg", "medecin-outil.jpg", "medecin-resultat.jpg", "menuiserie-aluminium-lieu.jpg", "menuiserie-aluminium-produit.jpg", "menuiserie-aluminium-resultat.jpg", "miel-lieu.jpg", "miel-produit.jpg", "miel-resultat.jpg", "notaire-lieu.jpg", "notaire-outil.jpg", "notaire-resultat.jpg", "opticien-lieu.jpg", "opticien-produit.jpg", "opticien-service.jpg", "orl-lieu.jpg", "orl-outil.jpg", "orl-resultat.jpg", "parfumerie-lieu.jpg", "parfumerie-outil.jpg", "parfumerie-resultat.jpg", "pediatre-lieu.jpg", "pediatre-outil.jpg", "pediatre-resultat.jpg", "peinture-decoration-lieu.jpg", "peinture-decoration-outil.jpg", "peinture-decoration-resultat.jpg", "pepiniere-jardinage-lieu.jpg", "pepiniere-jardinage-produit.jpg", "pepiniere-jardinage-resultat.jpg", "pharmacie-lieu.jpg", "pharmacie-produit.jpg", "pharmacie-service.jpg", "photographe-lieu.jpg", "photographe-produit.jpg", "photographe-resultat.jpg", "pieces-auto-pneus-lieu.jpg", "pieces-auto-pneus-produit.jpg", "pieces-auto-pneus-service.jpg", "plat-bowl-salade-composee.webp", "plat-brik-oeuf.webp", "plat-brochettes-agneau.webp", "plat-burger-double-cheddar.webp", "plat-cappuccino-dessin-mousse.webp", "plat-casse-croute-thon-harissa.webp", "plat-cheesecake-fruits-rouges.webp", "plat-chorba-frik.webp", "plat-cornet-frites-maison.webp", "plat-coupe-glace.webp", "plat-couscous-agneau.webp", "plat-couscous-poisson.webp", "plat-crepes.webp", "plat-croissant-cafe.webp", "plat-daurade-grillee-citron.webp", "plat-entrecote-pommes-de-terre.webp", "plat-fondant-chocolat-glace.webp", "plat-grillades-mixtes.webp", "plat-jus-orange-et-smoothie.webp", "plat-kafteji.webp", "plat-lablabi.webp", "plat-lasagnes.webp", "plat-mloukhia.webp", "plat-ojja-merguez.webp", "plat-pates-fruits-de-mer.webp", "plat-pates-tomate-basilic.webp", "plat-patisseries-tunisiennes.webp", "plat-pizza-margherita.webp", "plat-pizza-quatre-fromages.webp", "plat-plateau-petit-dejeuner.webp", "plat-plateau-sushis.webp", "plat-poulet-roti.webp", "plat-salade-mechouia.webp", "plat-tacos-grille.webp", "plat-tarte-citron-meringuee.webp", "plat-tenders-poulet-frites.webp", "plat-the-menthe-pignons.webp", "plat-toast-avocat-oeuf-poche.webp", "plat-veloute-legumes.webp", "plat-wrap-chawarma.webp", "plombier-lieu.jpg", "plombier-outil.jpg", "plombier-resultat.jpg", "pochette-croix-medicale-motif.jpg", "pochette-degrade-bleu-ciel.jpg", "pochette-lignes-ecg-douces.jpg", "pochette-molecules-pastel.jpg", "pochette-radio-stylisee-bleue.jpg", "psychiatre-lieu.jpg", "psychiatre-outil.jpg", "psychiatre-resultat.jpg", "qr-arches-mauresques.jpg", "qr-grains-cafe.jpg", "qr-palmiers.jpg", "radiologie-lieu.jpg", "radiologie-outil.jpg", "radiologie-resultat.jpg", "resto-buffet-traiteur.jpg", "resto-burger-double-cheddar.jpg", "resto-cappuccino-dessin-mousse.jpg", "resto-cheesecake-fruits-rouges.jpg", "resto-comptoir-expresso.jpg", "resto-couscous-agneau.jpg", "resto-couscous-poisson.jpg", "resto-croissant-cafe.jpg", "resto-cuisine-en-action.jpg", "resto-daurade-grillee-citron.jpg", "resto-grillades-mixtes.jpg", "resto-jus-orange-et-smoothie.jpg", "resto-livreur-scooter-tunis.jpg", "resto-ojja-merguez.jpg", "resto-pates-fruits-de-mer.jpg", "resto-patisseries-tunisiennes.jpg", "resto-pizza-margherita.jpg", "resto-plateau-petit-dejeuner.jpg", "resto-salle-restaurant-chic.jpg", "resto-table-de-fete.jpg", "resto-tacos-grille.jpg", "resto-terrasse-cafe.jpg", "resto-vitrine-patisserie.jpg", "resto-wrap-chawarma.jpg", "sage-femme-lieu.jpg", "sage-femme-outil.jpg", "sage-femme-resultat.jpg", "salle-sport-lieu.jpg", "salle-sport-outil.jpg", "salle-sport-service.jpg", "set-agrumes-illustration.jpg", "set-cafe-croissants-photo.jpg", "set-ceramique-nabeul-illustration.jpg", "set-couscous-tabouna-olives-photo.jpg", "set-epices-photo.jpg", "set-olivier-trait.jpg", "set-pizza-burger-frites-trait.jpg", "set-theiere-trait.jpg", "set-ustensiles-trait.jpg", "set-zellige-trait.jpg", "taxi-louage-lieu.jpg", "taxi-louage-outil.jpg", "taxi-louage-resultat.jpg", "tombola-ballons-confettis.jpg", "tombola-coffre-cadeau.jpg", "tombola-etoiles-serpentins.jpg", "tombola-feux-artifice.jpg", "tombola-lanternes-ramadan.jpg", "tombola-panier-garni.jpg", "tombola-roue-fortune.jpg", "tombola-tickets-envol.jpg", "tombola-trophee.jpg", "tombola-voiture-noeud.jpg", "transit-lieu.jpg", "transit-outil.jpg", "transit-resultat.jpg", "transport-lieu.jpg", "transport-outil.jpg", "transport-resultat.jpg", "vetements-lieu.jpg", "vetements-produit.jpg", "vetements-service.jpg", "veterinaire-lieu.jpg", "veterinaire-outil.jpg", "veterinaire-resultat.jpg", "voyages-medina.jpg", "voyages-plage.jpg", "voyages-sahara.jpg"];
const BASES = FICHIERS_EXT.map(n => n.replace(/\.(jpg|webp)$/, '')), FICHIERS = BASES;
const EXT = Object.fromEntries(FICHIERS_EXT.map(n => [n.replace(/\.(jpg|webp)$/, ''), n.slice(n.lastIndexOf('.'))]));
const de = (...pref) => pref.flatMap(p => BASES.filter(n => n === p || n.startsWith(p + '-')));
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
  'medecin-generaliste':['medecin'], dentiste:['dentiste'], cardiologue:['cardiologue'], pediatre:['pediatre'], gynecologue:['gynecologue'], ophtalmologue:['opticien','medecin'],
  dermatologue:['dermatologue'], orl:['orl'], kinesitherapeute:['kine'], psychiatre:['psychiatre'], laboratoire:['laboratoire'], radiologie:['radiologie'],
  pharmacie:['pharmacie'], infirmier:['infirmier'], 'sage-femme':['sage-femme'], clinique:['clinique'], opticien:['opticien'], veterinaire:['veterinaire'],
  avocat:['avocat'], notaire:['notaire'], huissier:['huissier'], 'conseil-juridique':['avocat','assurance'],
  'expert-comptable':['comptable'], assurance:['assurance'], immobilier:['immobilier'], 'agence-voyage':['voyages','hotel-plage','hotel-piscine'], formation:['formation'],
  association:['association'], 'bureau-etudes':['bureau-etudes'],
  'transport-marchandises':['transport'], transit:['transit'], 'taxi-louage':['taxi-louage'], demenagement:['demenagement'], livraison:['livraison','resto-livreur-scooter-tunis'],
  'entreprise-batiment':['batiment'], architecte:['architecte'], electricien:['electricien'], plombier:['plombier'], menuiserie:['menuiserie-aluminium'],
  'peinture-decoration':['peinture-decoration'], materiaux:['materiaux'],
  restaurant:['resto-couscous-agneau','resto-grillades-mixtes','resto-daurade-grillee-citron','resto-salle-restaurant-chic','resto-ojja-merguez','resto-couscous-poisson','resto-pates-fruits-de-mer','resto-cuisine-en-action'],
  cafe:['resto-cappuccino-dessin-mousse','resto-croissant-cafe','resto-comptoir-expresso','resto-terrasse-cafe','resto-jus-orange-et-smoothie','resto-plateau-petit-dejeuner'],
  patisserie:['resto-patisseries-tunisiennes','resto-cheesecake-fruits-rouges','resto-vitrine-patisserie','resto-croissant-cafe'],
  traiteur:['resto-buffet-traiteur','resto-table-de-fete','resto-couscous-agneau','resto-grillades-mixtes'],
  'fast-food':['resto-burger-double-cheddar','resto-tacos-grille','resto-wrap-chawarma','resto-pizza-margherita','resto-livreur-scooter-tunis'],
  hotel:['hotel'],
  alimentation:['epicerie'], boutique:['vetements'], bijouterie:['bijouterie'], grossiste:['grossiste'], librairie:['librairie'], fleuriste:['fleuriste'],
  'garage-mecanique':['garage-mecanique'], carrosserie:['carrosserie'], 'pieces-auto':['pieces-auto-pneus'], 'location-voiture':['location-voiture'],
  'auto-ecole':['auto-ecole'], 'lavage-auto':['lavage-auto'],
  coiffure:['coiffure'], esthetique:['institut-beaute'], parfumerie:['parfumerie'], 'salle-sport':['salle-sport'],
  'services-informatiques':['informatique-telephonie'], 'agence-web':['agence-web'], telephonie:['informatique-telephonie'], photographe:['photographe'],
  'exploitation-agricole':['pepiniere-jardinage','huileolive-lieu','dattes-lieu'], huilerie:['huileolive'], dattes:['dattes'], elevage:['elevage'],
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
  const preferred=window.TC28?.pick(e,rang);
  if(preferred)return preferred;
  const prod = (e.design && e.design.pp) || 'flyers', L = poolDe(prod, e), d0 = e.design && e.design.defaut;
  const g = d0 && L.includes(d0) ? L.indexOf(d0) : ((e.design && e.design.gabarit) || 1) - 1;
  if (rang === 0 && e.photo === 'perso' && memoire().photoPerso) return 'perso';
  if (rang === 0 && e.photo && FICHIERS.includes(e.photo)) return e.photo;
  const i = e.photo && L.includes(e.photo) ? L.indexOf(e.photo) : g;
  return L[(i + rang) % L.length];
}
const urlDe = (n) => n === 'perso' ? memoire().photoPerso : '/commun/flyers/' + n + (EXT[n] || '.jpg');
let N = 0; const uid = (p) => 'fp' + p + (++N) + Math.random().toString(36).slice(2, 5);
/* Photo découpée dans une forme (rectangle arrondi, arche, cercle, polygone) ; cadrage choisi par le client */
function photo(e, x, y, w, h, o = {}){
  const cl = uid('c'), par = o.par || {haut:'xMidYMin', centre:'xMidYMid', bas:'xMidYMax'}[e.cadrage || 'centre'] || 'xMidYMid';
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
      + logo(f, M, M, 24, c, c) + tc(M + dl(f, 31), M + 11, nom(f, cfg), 7.2, {ff, w:700, fill:'#fff', max:150}) + tc(M + dl(f, 31), M + 19, f.activite, 4.2, {fill:'#ffffffd9', max:150})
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
      + logo(f, M, M, 18, c) + tc(M + dl(f, 23), M + 8.5, nom(f, cfg), 6, {ff, w:700, fill:c, max:150}) + tc(M + dl(f, 23), M + 14.5, f.activite, 3.5, {fill:lisible(a), max:150})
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
    return `<rect width="${V.W}" height="56" fill="${c}"/>` + logo(f, M, 14, 26, c, c) + tc(M + dl(f, 34), 27, nom(f, cfg), 8, {ff, w:700, fill:tx, max:140}) + tc(M + dl(f, 34), 35.5, f.activite, 4.2, {fill:tx, max:140})
      + photo(e, 0, 56, V.W, 128) + `<rect y="184" width="${V.W}" height="3" fill="${a}"/>`
      + paragraphe(M, 206, V.W - 2*M, f.slogan, 12.5, {ff, w:800, fill:c, lignes:2, interligne:1.1}).svg
      + paragraphe(M, 238, V.W - 2*M, intro(f), 4.8, {fill:'#333', lignes:3}).svg
      + `<rect y="${V.H - 30}" width="${V.W}" height="30" fill="${c}"/>` + appel(f, M, V.H - 26, 80, 22, a, surFond(a), ff)
      + paragraphe(M + 90, V.H - 17, V.W - 2*M - 90, coord(f), 3.6, {fill:tx, lignes:3}).svg; },
  /* 10 · Pastille : photo, titre en carte blanche, pastille ronde d'appel */
  10:(f, c, a, cfg, e, ff) => { const cx = V.W - 44, cy = 196;
    return `<rect width="${V.W}" height="${V.H}" fill="${pale(c, .94)}"/>` + photo(e, 0, 0, V.W, 210)
      + voile(0, 0, V.W, 46, '#000000', .42, 0) + logo(f, M, 11, 20, c, c) + tc(M + dl(f, 26), 20, nom(f, cfg), 7, {ff, w:700, fill:'#fff', max:120}) + tc(M + dl(f, 26), 27, f.activite, 4, {fill:'#ffffffd9', max:120})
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
    + logo(f, M, 14, 20, c, c) + tc(M + dl(f, 26), 23, nom(f, cfg), 7, {ff, w:700, fill:'#fff', max:150}) + tc(M + dl(f, 26), 30, f.activite, 4, {fill:'#ffffffd9', max:150})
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
  const ff = POLICES[cfg.ff] || MS, g = (e.design && e.design.gabarit) || 1, prod = (e.design && e.design.pp) || 'flyers';
  if(e.design?.v28)return TC28.draw(f,c,a,cfg,e,face);
  return RENDUS[prod](f, c, a, cfg, e, face, ff, g) || DESSINS_IMP[prod](f, c, a, {}, e, face);
}

/* ---------- Étape « Photo » du studio ---------- */
const LIBELLES = {lieu:'Le lieu', outil:'Le métier', resultat:'Le résultat', produit:'Le produit', service:'Le service', facade:'La façade', interieur:'L’intérieur'};
const LIB_AR = {lieu:'المكان', outil:'المهنة', resultat:'النتيجة', produit:'المنتج', service:'الخدمة', facade:'الواجهة', interieur:'الداخل'};
/* 13 déc. 2026 : en arabe, un libellé arabe (et non l'identifiant français du fichier) pour les lecteurs d'écran */
const libelle = (n) => n === 'perso' ? T('Ma photo', 'صورتي') : ar() ? 'صورة' + ((m) => m ? ' · ' + LIB_AR[m[1]] : '')(/-(lieu|outil|resultat|produit|service|facade|interieur)$/.exec(n)) : n.replace(/-(lieu|outil|resultat|produit|service|facade|interieur)$/, ' · $1').replace(/^resto-/, '').replace(/-/g, ' ');
function resume(e){ const n = nomPhoto(e, 0), prod = (e.design && e.design.pp) || 'flyers'; return n === 'perso' ? T('Ma photo', 'صورتي') : METIER.includes(prod) ? T('Photo du métier', 'صورة المهنة') : joli(n); }
function reduire(fichier, max = 3600){
  return new Promise((ok, ko) => { const r = new FileReader(); r.onerror = ko; r.onload = () => { const im = new Image(); im.onerror = ko; im.onload = () => {
    const k = Math.min(1, max / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
    const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0, cv.width, cv.height); ok({url:cv.toDataURL('image/jpeg', 0.86), w:im.width, h:im.height}); }; im.src = r.result; }; r.readAsDataURL(fichier); });
}
function panneau(e, apres){
  const box = el('div', {class:'fp-panneau'}), msg = el('p', {class:'note fp-msg', role:'status'}); let tout = false;
  const vign = (n, actuel) => { const b = el('button', {type:'button', class:'fp-vign', 'aria-pressed':String(actuel === n), title:libelle(n), 'aria-label':libelle(n), onclick:() => { e.photo = n; r(); apres(); }});
    b.append(el('img', {src: n === 'perso' ? memoire().photoPerso : `/commun/flyers/mini/${n}.jpg`, alt:'', loading:'lazy', decoding:'async'})); return b; };
  const r = () => {
    const prod = (e.design && e.design.pp) || 'flyers', actuel = nomPhoto(e, 0), L = poolDe(prod, e), TT = toutesDe(prod).filter(n => !L.includes(n)), metierP = METIER.includes(prod);
    const grille = el('div', {class:'fp-grille'}, ...(memoire().photoPerso ? [vign('perso', actuel)] : []), ...L.map(n => vign(n, actuel)));
    const autres = tout && TT.length ? el('div', {class:'fp-grille fp-toutes'}, ...TT.map(n => vign(n, actuel))) : null;
    const fichier = el('input', {type:'file', accept:'image/jpeg,image/png,image/webp', hidden:true, onchange:async (ev) => { const fi = ev.target.files && ev.target.files[0]; if (!fi) return;
      msg.textContent = T('Préparation de votre photo…', 'جارٍ تحضير صورتك…');
      try { const p = await reduire(fi, prod==='affiches'?5000:3600); const m = memoire(); m.photoPerso = p.url; try { sauverMemo(); } catch(_) {} e.photo = 'perso';
        msg.textContent = (prod==='affiches'?Math.min(p.w/3508,p.h/4961)<1:prod==='flyers'?Math.min(p.w/1749,p.h/2481)<1:Math.max(p.w,p.h)<1500) ? T('Photo ajoutée. Vérifiez la définition si elle occupe une grande partie du document.', 'أضيفت الصورة. حجمها صغير قليلاً: لطباعة واضحة أرسل صورة لا تقل عن 1500 بكسل.') : T('Photo ajoutée.', 'أضيفت الصورة.');
        r(); apres(); } catch(_) { msg.textContent = T('Cette photo n’a pas pu être lue. Essayez une photo JPG ou PNG.', 'تعذّرت قراءة الصورة. جرّب صورة JPG أو PNG.'); } }});
    const cadrage = el('div', {class:'choix'}, ...[['haut', T('Haut', 'أعلى')], ['centre', T('Centre', 'وسط')], ['bas', T('Bas', 'أسفل')]].map(([v, l]) =>
      el('button', {type:'button', 'aria-pressed':String((e.cadrage || 'centre') === v), onclick:() => { e.cadrage = v; r(); apres(); }}, l)));
    box.replaceChildren(
      el('p', {class:'etiquette'}, metierP ? T('Photos de votre métier', 'صور مهنتك') : T('Images de ce produit', 'صور هذا المنتج')), grille,
      TT.length ? el('button', {type:'button', class:'lien fp-plus', onclick:() => { tout = !tout; r(); }}, tout ? T('Masquer les autres photos', 'إخفاء الصور الأخرى') : T('Voir toutes les photos (' + (TT.length + L.length) + ')', 'عرض كل الصور (' + (TT.length + L.length) + ')')) : '',
      autres || '',
      el('div', {class:'fp-perso'}, el('button', {type:'button', class:'btn btn-ligne', onclick:() => fichier.click()}, T('Mettre ma propre photo', 'ضع صورتي الخاصة')), fichier,
        el('small', {}, T('JPG ou PNG, le plus grand possible. Elle reste sur votre appareil jusqu’à la commande.', 'JPG أو PNG بأكبر حجم ممكن. تبقى على جهازك حتى الطلب.'))), msg,
      el('p', {class:'etiquette'}, T('Cadrage de la photo', 'تأطير الصورة')), cadrage,
      el('p', {class:'note'}, T('Le recto et le verso reprennent des photos voisines. Tous les textes se modifient à l’étape « Vos textes et logo ».', 'الوجه والظهر يأخذان صوراً متقاربة. كل النصوص تُعدّل في خطوة « نصوصك وشعارك ».')));
  };
  r(); return box;
}


/* =====================================================================
   13 déc. 2026 (suite) — les autres imprimés avec images
   Chaque produit a sa réserve d'images (POOLS), ses modèles et son dessin.
   ===================================================================== */
const grp = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const TONS = {"accroche-bougainvilliers": "678999999", "accroche-dunes": "777888888", "accroche-femme-de-chambre": "667999999", "accroche-geometrie-or": "010000000", "accroche-jasmin": "889999999", "accroche-lune-etoiles": "110000000", "accroche-oreiller-drap": "899999999", "accroche-palmier-coucher-soleil": "777888888", "accroche-porte-sidi-bou-said": "548999999", "accroche-vagues": "888888888", "agence-web-lieu": "888677556", "agence-web-outil": "888877666", "agence-web-resultat": "888685566", "architecte-lieu": "877766654", "architecte-outil": "888676776", "architecte-resultat": "888677362", "association-lieu": "888777555", "association-outil": "888676656", "association-resultat": "988786445", "assurance-lieu": "888665466", "assurance-outil": "888675576", "assurance-resultat": "888667545", "attestation-arabesques-tunisiennes-fines": "999999999", "attestation-bandeau-sarcelle": "899899899", "attestation-bordure-classique-or": "999999999", "attestation-coins-art-deco": "999999999", "attestation-guilloche-bleu": "999999999", "attestation-lauriers-verts": "999999999", "attestation-motif-geometrique-discret": "999999999", "attestation-papier-parchemin": "999999999", "attestation-sceau-or-coin": "999999999", "attestation-vagues-douces-bleues": "999999999", "auto-ecole-lieu": "998787555", "auto-ecole-outil": "999666323", "auto-ecole-resultat": "999576221", "avocat-lieu": "888666554", "avocat-outil": "987676554", "avocat-resultat": "887677345", "batiment-lieu": "988876666", "batiment-outil": "888776555", "batiment-resultat": "888887444", "bijouterie-lieu": "765765754", "bijouterie-produit": "766766765", "bijouterie-service": "888746456", "bureau-etudes-lieu": "888776665", "bureau-etudes-outil": "888788776", "bureau-etudes-resultat": "988688346", "cadeau-art-deco": "000000000", "cadeau-beaute": "788788688", "cadeau-confettis-dores": "999999999", "cadeau-eucalyptus": "799999997", "cadeau-feuilles-or": "001000000", "cadeau-fleurs-pastel": "999999899", "cadeau-kraft-ficelle": "676777777", "cadeau-marbre-rose": "899999899", "cadeau-petales-rose": "899999998", "cadeau-ruban-dore": "688788788", "cal-01-sidi-bou-said": "864854544", "cal-02-medina-tunis": "776865654", "cal-03-dougga": "775565455", "cal-04-kairouan": "776886676", "cal-05-carthage": "776666455", "cal-06-hammamet": "776665555", "cal-07-djerba": "664676566", "cal-08-tabarka": "664544445", "cal-09-el-jem": "655655555", "cal-10-tozeur-oasis": "875444334", "cal-11-douz-dunes": "778666555", "cal-12-chenini": "765555454", "cardiologue-lieu": "888677556", "cardiologue-outil": "888777556", "cardiologue-resultat": "888767676", "carrosserie-lieu": "888777565", "carrosserie-outil": "888887764", "carrosserie-resultat": "888887754", "clinique-lieu": "888887776", "clinique-outil": "888778455", "clinique-resultat": "888777647", "coiffure-lieu": "766766765", "coiffure-outil": "776766766", "coiffure-resultat": "767626436", "comptable-lieu": "888875655", "comptable-outil": "788775577", "comptable-resultat": "888565333", "dattes-lieu": "765554565", "dattes-produit": "888535567", "dattes-resultat": "877544456", "demenagement-lieu": "899666335", "demenagement-outil": "888775533", "demenagement-resultat": "998566354", "dentiste-lieu": "888777667", "dentiste-outil": "888687777", "dentiste-resultat": "778777657", "dermatologue-lieu": "888777666", "dermatologue-outil": "888777666", "dermatologue-resultat": "888777667", "electricien-lieu": "777776666", "electricien-outil": "787777665", "electricien-service": "666766665", "elevage-lieu": "888765654", "elevage-outil": "888775565", "elevage-resultat": "999577555", "epicerie-lieu": "676644555", "epicerie-produit": "999888778", "epicerie-service": "877866765", "etiquette-abeille-alveoles": "989848979", "etiquette-dattes": "979848969", "etiquette-epis-ble": "989878989", "etiquette-figue-barbarie": "997799989", "etiquette-flacon-parfum": "989986989", "etiquette-fleurs-oranger": "989878989", "etiquette-gateau-cuillere": "989989999", "etiquette-harissa-piments": "879638957", "etiquette-olivier": "988978889", "etiquette-plants-pot": "998878989", "fete-aid": "665655755", "fete-ete": "887876777", "fete-nouvel-an": "777777666", "fete-ramadan": "776766766", "fete-rentree-scolaire": "887765866", "fete-saint-valentin": "777567666", "fleuriste-lieu": "677666545", "fleuriste-outil": "666666555", "fleuriste-resultat": "888767546", "fond-ardoise": "444444444", "fond-beton-clair": "777777777", "fond-bois-clair": "777777777", "fond-bois-fonce": "333333233", "fond-marbre-blanc": "999999988", "fond-marbre-noir": "222222222", "fond-nappe-lin": "777777777", "fond-papier-kraft": "777777777", "fond-terre-cuite": "555555555", "fond-zellige-tunisien": "888888888", "formation-lieu": "787676565", "formation-outil": "777875876", "formation-service": "788776443", "garage-mecanique-lieu": "556355454", "garage-mecanique-outil": "333333332", "garage-mecanique-service": "554543222", "garantie-canape": "999899999", "garantie-climatiseur": "999899999", "garantie-machine-a-laver": "999789899", "garantie-montre": "899899799", "garantie-ordinateur-portable": "999399999", "garantie-outillage-electrique": "899789889", "garantie-refrigerateur": "899899899", "garantie-roue-et-pneu": "899579789", "garantie-smartphone": "689479689", "garantie-televiseur": "999369999", "grossiste-lieu": "988677575", "grossiste-outil": "888677556", "grossiste-resultat": "888675656", "gynecologue-lieu": "888777565", "gynecologue-outil": "887866755", "gynecologue-resultat": "888777666", "hotel-buffet-petit-dejeuner": "776666467", "hotel-chambre": "666676575", "hotel-piscine": "765666656", "hotel-plage": "666676666", "hotel-reception": "764865775", "hotel-restaurant": "766665556", "hotel-spa": "666677666", "hotel-terrasse-vue-mer": "655655565", "huileolive-lieu": "777654554", "huileolive-produit": "888778667", "huileolive-resultat": "777766654", "huissier-lieu": "888677666", "huissier-outil": "999677356", "huissier-resultat": "999657645", "immobilier-facade": "666567655", "immobilier-interieur": "666666655", "immobilier-produit": "888878866", "infirmier-lieu": "888778675", "infirmier-outil": "888687576", "infirmier-resultat": "888777576", "informatique-telephonie-lieu": "875774556", "informatique-telephonie-produit": "766434645", "informatique-telephonie-resultat": "888778777", "institut-beaute-lieu": "656567556", "institut-beaute-outil": "776656666", "institut-beaute-resultat": "666756656", "kine-lieu": "888687565", "kine-outil": "788664444", "kine-resultat": "888768666", "laboratoire-lieu": "888887778", "laboratoire-outil": "889677677", "laboratoire-resultat": "778767677", "lavage-auto-lieu": "766555454", "lavage-auto-outil": "667455456", "lavage-auto-service": "555554444", "librairie-lieu": "888876665", "librairie-outil": "888777567", "librairie-resultat": "888787666", "livraison-lieu": "898535557", "livraison-outil": "898775344", "livraison-resultat": "898754323", "location-voiture-lieu": "888877444", "location-voiture-outil": "889787777", "location-voiture-resultat": "888577234", "materiaux-lieu": "899577664", "materiaux-outil": "888686464", "materiaux-resultat": "999777554", "medecin-lieu": "787567455", "medecin-outil": "888788567", "medecin-resultat": "888677545", "menuiserie-aluminium-lieu": "676555565", "menuiserie-aluminium-produit": "666656545", "menuiserie-aluminium-resultat": "756767767", "miel-lieu": "666555443", "miel-produit": "999978767", "miel-resultat": "887876865", "notaire-lieu": "887766654", "notaire-outil": "888787675", "notaire-resultat": "888787676", "opticien-lieu": "766766666", "opticien-produit": "888888888", "opticien-service": "777777677", "orl-lieu": "888677666", "orl-outil": "888788655", "orl-resultat": "999567776", "parfumerie-lieu": "888767656", "parfumerie-outil": "888787777", "parfumerie-resultat": "888787766", "pediatre-lieu": "788677567", "pediatre-outil": "788676667", "pediatre-resultat": "888685645", "peinture-decoration-lieu": "777777666", "peinture-decoration-outil": "777677667", "peinture-decoration-resultat": "544554665", "pepiniere-jardinage-lieu": "998664664", "pepiniere-jardinage-produit": "788446655", "pepiniere-jardinage-resultat": "875555476", "pharmacie-lieu": "776776765", "pharmacie-produit": "888788777", "pharmacie-service": "886877776", "photographe-lieu": "887787788", "photographe-produit": "777434544", "photographe-resultat": "667666556", "pieces-auto-pneus-lieu": "634744544", "pieces-auto-pneus-produit": "666223556", "pieces-auto-pneus-service": "445334246", "plat-bowl-salade-composee": "999767778", "plat-brik-oeuf": "999878878", "plat-brochettes-agneau": "999867768", "plat-burger-double-cheddar": "999878867", "plat-cappuccino-dessin-mousse": "999878757", "plat-casse-croute-thon-harissa": "999877778", "plat-cheesecake-fruits-rouges": "999757766", "plat-chorba-frik": "999767878", "plat-cornet-frites-maison": "999888768", "plat-coupe-glace": "999867878", "plat-couscous-agneau": "999767867", "plat-couscous-poisson": "999767768", "plat-crepes": "999878767", "plat-croissant-cafe": "999767768", "plat-daurade-grillee-citron": "999878778", "plat-entrecote-pommes-de-terre": "999757768", "plat-fondant-chocolat-glace": "999878868", "plat-grillades-mixtes": "999767868", "plat-jus-orange-et-smoothie": "999877777", "plat-kafteji": "999878767", "plat-lablabi": "999767768", "plat-lasagnes": "999878878", "plat-mloukhia": "999657868", "plat-ojja-merguez": "999767656", "plat-pates-fruits-de-mer": "999778878", "plat-pates-tomate-basilic": "999757878", "plat-patisseries-tunisiennes": "999777878", "plat-pizza-margherita": "999767878", "plat-pizza-quatre-fromages": "999878878", "plat-plateau-petit-dejeuner": "999888777", "plat-plateau-sushis": "999878878", "plat-poulet-roti": "999757757", "plat-salade-mechouia": "999878757", "plat-tacos-grille": "999878888", "plat-tarte-citron-meringuee": "999888877", "plat-tenders-poulet-frites": "999767767", "plat-the-menthe-pignons": "999768767", "plat-toast-avocat-oeuf-poche": "999778867", "plat-veloute-legumes": "999778878", "plat-wrap-chawarma": "999887778", "plombier-lieu": "666556333", "plombier-outil": "776656655", "plombier-resultat": "777776665", "pochette-croix-medicale-motif": "999999999", "pochette-degrade-bleu-ciel": "999999999", "pochette-lignes-ecg-douces": "999999999", "pochette-molecules-pastel": "999999999", "pochette-radio-stylisee-bleue": "999999999", "psychiatre-lieu": "888777755", "psychiatre-outil": "998777666", "psychiatre-resultat": "888786565", "qr-arches-mauresques": "999999999", "qr-grains-cafe": "898999898", "qr-palmiers": "999999999", "radiologie-lieu": "787677677", "radiologie-outil": "887777776", "radiologie-resultat": "887767665", "resto-buffet-traiteur": "765655567", "resto-burger-double-cheddar": "777767755", "resto-cappuccino-dessin-mousse": "877777645", "resto-cheesecake-fruits-rouges": "777646644", "resto-comptoir-expresso": "655634444", "resto-couscous-agneau": "887756755", "resto-couscous-poisson": "888767557", "resto-croissant-cafe": "888766656", "resto-cuisine-en-action": "455444543", "resto-daurade-grillee-citron": "888767557", "resto-grillades-mixtes": "888757767", "resto-jus-orange-et-smoothie": "888876766", "resto-livreur-scooter-tunis": "755754753", "resto-ojja-merguez": "887656446", "resto-pates-fruits-de-mer": "888767766", "resto-patisseries-tunisiennes": "777666567", "resto-pizza-margherita": "888766766", "resto-plateau-petit-dejeuner": "788777667", "resto-salle-restaurant-chic": "746755755", "resto-table-de-fete": "777666457", "resto-tacos-grille": "777767777", "resto-terrasse-cafe": "963874555", "resto-vitrine-patisserie": "666655445", "resto-wrap-chawarma": "888877657", "sage-femme-lieu": "888687566", "sage-femme-outil": "888787566", "sage-femme-resultat": "888777456", "salle-sport-lieu": "644655333", "salle-sport-outil": "444434432", "salle-sport-service": "767756645", "set-agrumes-illustration": "898999898", "set-cafe-croissants-photo": "688888886", "set-ceramique-nabeul-illustration": "888999888", "set-couscous-tabouna-olives-photo": "996995995", "set-epices-photo": "595798686", "set-olivier-trait": "999999889", "set-pizza-burger-frites-trait": "898999998", "set-theiere-trait": "999999799", "set-ustensiles-trait": "899999998", "set-zellige-trait": "888999888", "taxi-louage-lieu": "888577455", "taxi-louage-outil": "888476331", "taxi-louage-resultat": "888667545", "tombola-ballons-confettis": "899799999", "tombola-coffre-cadeau": "799799799", "tombola-etoiles-serpentins": "899899899", "tombola-feux-artifice": "899899999", "tombola-lanternes-ramadan": "899899799", "tombola-panier-garni": "899699699", "tombola-roue-fortune": "799799799", "tombola-tickets-envol": "899899899", "tombola-trophee": "999899899", "tombola-voiture-noeud": "899399699", "transit-lieu": "887985544", "transit-outil": "998777656", "transit-resultat": "888888446", "transport-lieu": "887875543", "transport-outil": "998765544", "transport-resultat": "998564543", "vetements-lieu": "776764555", "vetements-produit": "777756534", "vetements-service": "777776665", "veterinaire-lieu": "887667555", "veterinaire-outil": "788677555", "veterinaire-resultat": "888768426", "voyages-medina": "754765766", "voyages-plage": "777677788", "voyages-sahara": "776766555"};
/* clarté d'une zone de l'image (grille 3 × 3, de 0 sombre à 9 clair) : h = haut, m = milieu, b = bas, g = gauche, d = droite, c = centre */
function clarte(n, zone){ const t = TONS[n]; if (!t) return 7; const v = (i) => +t[i];
  const Z = {h:[0,1,2], m:[3,4,5], b:[6,7,8], g:[0,3,6], d:[2,5,8], c:[4], hg:[0], hd:[2], bg:[6], bd:[8]}[zone] || [4];
  return Z.reduce((s, i) => s + v(i), 0) / Z.length; }
const texteSur = (n, zone, c) => n === 'perso' ? null : clarte(n, zone) < 5 ? '#FFFFFF' : c;
const POOLS = {
  sets: de('set'), accroches: de('accroche'), boncadeaux: de('cadeau'), tombola: de('tombola'), etiquettes: de('etiquette'),
  minimenus: [...de('fond'), ...de('qr')], chevalets: [...de('qr'), ...de('fond')], sousmain: de('cal'), calpoche: de('cal'),
  menus: [...de('resto'), ...de('hotel-restaurant', 'hotel-buffet-petit-dejeuner')], portecartes: de('hotel'),
  garanties: de('garantie'), attestations: de('attestation'), pochettes: de('pochette'),
};
const METIER = ['flyers', 'affiches', 'depliants'];
const toutesMetier = () => BASES.filter(n => !/^(fond|plat|cal|set|accroche|cadeau|tombola|etiquette|qr|garantie|attestation|pochette)-/.test(n));
function poolDe(prod, e){ if (METIER.includes(prod)){
const exact=window.TC28?.selection(e);
if(exact?.length)return exact;
if(e.design?.v28){const base=e.design.defaut,seq=photosPour(e.design.metiers[0],e.design.v28.sp);
return [...new Set([base,...seq])]}
return photosPour(e.metier, e.spe28===undefined?speActuelle():e.spe28);} return POOLS[prod] || photosPour(e.metier, speActuelle()); }
function toutesDe(prod){ if (METIER.includes(prod)) return toutesMetier(); if (prod === 'menus') return [...toutesMetier().filter(n => /^(resto|hotel)/.test(n))]; return POOLS[prod] || []; }
/* Teinte d'un dessin au trait (noir sur blanc) dans la couleur du client : le blanc devient transparent */
function teinte(col){ const [r, g, b] = rgb(col), id = uid('t');
  return {id, def:`<defs><filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 ${r.toFixed(3)} 0 0 0 0 ${g.toFixed(3)} 0 0 0 0 ${b.toFixed(3)} -0.2126 -0.7152 -0.0722 0 1"/></filter></defs>`}; }
function image(e, x, y, w, h, o = {}){
  const s = photo(e, x, y, w, h, o);
  if (!o.teinte) return s;
  const t = teinte(o.teinte); return t.def + s.replace('<image ', `<image filter="url(#${t.id})" `);
}
const dl = (f, d) => f.sansLogo ? 0 : d;
const sousTitre = (x, y, fr, a, size, col, o = {}) => lab(x, y, fr, a, size, {w:600, fill:col, ...o});

/* ---------- Affiches A3 : les 10 mises en page des flyers, au format A3 ---------- */

/* ---------- Dépliants 3 volets (extérieur : rabat | dos | couverture ; intérieur : 3 colonnes) ---------- */
const DP = {W:209.3, H:148}, PV = 69.8;
function depliant(f, c, a, cfg, e, face, ff, g){
  const tx = surFond(c), B = blocs(f), m = PV/2, p = (x, inner) => grp(x, 0, inner);
  if (face === 'verso') {
    const col = (i) => { const b = B[i] || {t:'', r:''}, x0 = 7, w = PV - 14;
      let s = image(e, 0, 0, PV, 62, {rang:i + 1}) + `<rect y="62" width="${PV}" height="1.4" fill="${i % 2 ? a : c}"/>`
        + tc(x0, 75, b.t, 5.2, {ff, w:700, fill:c, max:w}) + `<rect x="${x0}" y="77.5" width="9" height="0.7" fill="${a}"/>` + paragraphe(x0, 86, w, b.r, 3.4, {fill:'#333', lignes:i === 2 ? 5 : 14}).svg;
      if (i === 2) s += `<rect x="${x0}" y="${DP.H - 34}" width="${w}" height="24" rx="3" fill="${c}"/>` + lab(x0 + 5, DP.H - 26, 'Appelez-nous', 'اتصلوا بنا', 3.2, {w:600, fill:tx}) + icTel(x0 + 5, DP.H - 23, 5.5, a) + tc(x0 + 12.5, DP.H - 17.6, f.tel, 5, {ff, w:800, fill:tx, max:w - 15});
      return s; };
    return {Z:DP, svg: p(0, col(0)) + p(PV, col(1)) + p(2*PV, col(2)) + pliV(PV, DP.H) + pliV(2*PV, DP.H)};
  }
  /* rabat intérieur : photo et premier paragraphe */
  const rabat = image(e, 0, 0, PV, 76, {rang:4}) + `<rect y="76" width="${PV}" height="1.4" fill="${a}"/>` + lab(7, 90, 'L’essentiel', 'باختصار', 5.2, {ff, w:700, fill:c}) + puces(f, 7, 102, PV - 14, '#222', c, 3.6, 4, 2.4)
    + paragraphe(7, DP.H - 22, PV - 14, f.slogan, 3.6, {ff, w:700, fill:lisible(a), lignes:3}).svg;
  /* dos : identité, contacts, appel */
  const dos = `<rect width="${PV}" height="${DP.H}" fill="${pale(c, .93)}"/>` + logo(f, m - 9, 22, 18, c) + tc(m, f.sansLogo ? 34 : 50, nom(f, cfg), 5.2, {ff, w:700, fill:c, anchor:'middle', max:PV - 12}) + tc(m, f.sansLogo ? 40 : 56, f.activite, 3, {fill:lisible(a), anchor:'middle', max:PV - 12})
    + `<rect x="${m - 6}" y="${f.sansLogo ? 45 : 61}" width="12" height="0.8" fill="${a}"/>`
    + paragraphe(8, 78, PV - 16, [f.adresse, f.email, f.site].filter(Boolean).join('\n'), 3, {fill:'#444', anchor:'middle', lignes:6}).svg
    + `<rect x="8" y="${DP.H - 34}" width="${PV - 16}" height="22" rx="11" fill="${c}"/>` + tc(m, DP.H - 25.5, T('Appelez-nous', 'اتصلوا بنا'), 3, {w:600, fill:tx, anchor:'middle'}) + tc(m, DP.H - 18, f.tel, 4.6, {ff, w:800, fill:tx, anchor:'middle', max:PV - 22});
  let couv;
  if(e.design.id==='VP05'||e.design.id==='VP06'){
   const classic=e.design.id==='VP05',start=classic?29:48;
   couv='<rect width="'+PV+'" height="148" fill="'+pale(c,.94)+'"/>'
   +image(e,5,start,PV-10,classic?63:69,{r:classic?0:5})+logo(f,7,7,13,c)
   +tc(7+dl(f,16),12,nom(f,cfg),4,{ff,w:700,fill:c,max:PV-31})
   +tc(7+dl(f,16),19,f.activite,2.7,{fill:c,max:PV-31})
   +paragraphe(6,classic?108:30,PV-12,f.slogan,classic?6.2:5,{ff,w:700,fill:c,anchor:classic?'middle':'start',lignes:3,interligne:1.13}).svg
   +tc(m,138,f.tel,4.4,{fill:c,w:700,anchor:'middle',max:PV-12});
  }else if (g === 1) couv = image(e, 0, 0, PV, DP.H) + voile(0, 60, PV, 88, fonce(c, .3), 0, .95) + voile(0, 0, PV, 30, '#000000', .45, 0)
    + logo(f, 7, 7, 14, c, c) + tc(7 + dl(f, 18), 13, nom(f, cfg), 4.4, {ff, w:700, fill:'#fff', max:PV - 25}) + tc(7 + dl(f, 18), 18, f.activite, 2.6, {fill:'#ffffffd9', max:PV - 25})
    + `<rect x="7" y="100" width="12" height="1.2" fill="${a}"/>` + paragraphe(7, 110, PV - 14, f.slogan, 7.4, {ff, w:800, fill:'#fff', lignes:3, interligne:1.1}).svg;
  else if (g === 2) couv = image(e, 0, 0, PV, 90) + `<rect y="90" width="${PV}" height="58" fill="${c}"/>` + `<rect y="88.6" width="${PV}" height="1.4" fill="${a}"/>`
    + logo(f, 7, 7, 14, c, c) + paragraphe(7, 104, PV - 14, f.slogan, 6.4, {ff, w:800, fill:tx, lignes:3, interligne:1.1}).svg + tc(7, DP.H - 14, nom(f, cfg), 4.2, {ff, w:700, fill:tx, max:PV - 14}) + tc(7, DP.H - 9, f.activite, 2.6, {fill:tx, max:PV - 14});
  else if (g === 3) { const x = 9, w = PV - 18, y = 26, h = 66, arche = `<path d="M${x} ${y + h} V${y + w/2} A${w/2} ${w/2} 0 0 1 ${x + w} ${y + w/2} V${y + h} Z"/>`;
    couv = `<rect width="${PV}" height="${DP.H}" fill="${pale(c, .9)}"/>` + `<path d="M${x - 2.5} ${y + h + 2.5} V${y + w/2} A${w/2 + 2.5} ${w/2 + 2.5} 0 0 1 ${x + w + 2.5} ${y + w/2} V${y + h + 2.5} Z" fill="none" stroke="${a}" stroke-width="0.6"/>` + image(e, x, y, w, h, {forme:arche})
      + logo(f, m - 6, 6, 12, c) + tc(m, f.sansLogo ? 14 : 23, nom(f, cfg), 3.8, {ff, w:700, fill:c, anchor:'middle', max:PV - 12})
      + paragraphe(7, 106, PV - 14, f.slogan, 6, {ff, w:800, fill:c, anchor:'middle', lignes:3, interligne:1.1}).svg + tc(m, DP.H - 9, f.activite, 2.8, {fill:lisible(a), anchor:'middle', max:PV - 14}); }
  else { const cx = m, cy = 62, r = 27;
    couv = `<rect width="${PV}" height="${DP.H}" fill="${c}"/>` + `<circle cx="${cx}" cy="${cy}" r="${r + 2.2}" fill="${a}"/>` + image(e, cx - r, cy - r, 2*r, 2*r, {forme:`<circle cx="${cx}" cy="${cy}" r="${r}"/>`})
      + logo(f, 7, 7, 13, c, c) + tc(7 + dl(f, 16), 12.5, nom(f, cfg), 3.8, {ff, w:700, fill:tx, max:PV - 24}) + tc(7 + dl(f, 16), 17, f.activite, 2.4, {fill:tx, max:PV - 24})
      + paragraphe(7, 104, PV - 14, f.slogan, 6.2, {ff, w:800, fill:tx, anchor:'middle', lignes:3, interligne:1.1}).svg; }
  return {Z:DP, svg: p(0, rabat) + p(PV, dos) + p(2*PV, couv) + pliV(PV, DP.H) + pliV(2*PV, DP.H)};
}

/* ---------- Sets de table A3 : image du lot 6 en fond, identité au centre ---------- */
function setTable(f, c, a, cfg, e, face, ff, g){
  const Z = {W:209.3, H:148}, n = nomPhoto(e, 0), trait = /-trait$/.test(n) || (e.encre === 'mono'), mono = e.encre === 'mono';
  const droite = n === 'set-couscous-tabouna-olives-photo', cx = droite ? 66 : Z.W/2, w = 96;
  const fondImg = image(e, 0, 0, Z.W, Z.H, {teinte: trait ? c : null});
  const carte = g % 2 ? `<rect x="${cx - w/2}" y="34" width="${w}" height="${f.sansLogo ? 62 : 80}" rx="5" fill="#fff" fill-opacity=".9"/>` : `<circle cx="${cx}" cy="70" r="46" fill="#fff" fill-opacity=".88"/><circle cx="${cx}" cy="70" r="43" fill="none" stroke="${mono ? c : a}" stroke-width="0.5"/>`;
  const y0 = f.sansLogo ? 48 : 40;
  return {Z, svg: fondImg + carte + logo(f, cx - 9, y0, 18, c) + tc(cx, y0 + dl(f, 28) + 0, nom(f, cfg), 7.4, {ff, w:700, fill:c, anchor:'middle', max:w - 12})
    + tc(cx, y0 + dl(f, 28) + 6.5, f.activite, 3.4, {fill:mono ? c : lisible(a), anchor:'middle', max:w - 12})
    + paragraphe(cx - w/2 + 8, y0 + dl(f, 28) + 17, w - 16, f.slogan, 4.6, {ff, w:600, fill:c, anchor:'middle', lignes:2}).svg
    + lab(cx, y0 + dl(f, 28) + 32, 'Bon appétit', 'شهية طيبة', 4.2, {w:700, fill:mono ? c : lisible(a), anchor:'middle'})
    + `<rect x="${Z.W/2 - 70}" y="${Z.H - 15}" width="140" height="9" rx="4.5" fill="#fff" fill-opacity=".9"/>` + tc(Z.W/2, Z.H - 9.2, [f.tel, f.adresse, f.site].filter(Boolean).join('   ·   '), 3, {fill:c, anchor:'middle', max:132})}; }

/* ---------- Accroche-portes : illustration du lot 7 en fond ; recto « Ne pas déranger », verso « Chambre à faire » ---------- */
function accroche(f, c, a, cfg, e, face, ff){
  const Z = {W:210, H:513}, n = nomPhoto(e, 0), ver = face === 'verso', tx = texteSur(n, 'b', c) || c;
  const trou = repere(`<circle cx="105" cy="78" r="40" fill="#fff" stroke="#9AA0A8" stroke-width="0.6" stroke-dasharray="3 2"/><path d="M137 54L196 0" stroke="#9AA0A8" stroke-width="0.6" stroke-dasharray="3 2"/>`);
  const [l1, l2, en, arb] = ver ? ['CHAMBRE', 'À FAIRE', 'Please make up the room', 'الرجاء تنظيف الغرفة'] : ['NE PAS', 'DÉRANGER', 'Do not disturb', 'الرجاء عدم الإزعاج'];
  const bandeau = tx === '#FFFFFF' ? '' : `<rect x="14" y="262" width="182" height="210" rx="10" fill="#fff" fill-opacity=".78"/>`;
  return {Z, svg: image(e, 0, 0, Z.W, Z.H) + trou + bandeau
    + tc(105, 312, l1, 26, {ff, w:700, fill:tx, anchor:'middle', ls:2, max:176}) + tc(105, 344, l2, 26, {ff, w:700, fill:tx, anchor:'middle', ls:2, max:176})
    + `<rect x="80" y="358" width="50" height="1.2" fill="${tx === '#FFFFFF' ? '#fff' : a}"/>` + tc(105, 380, en, 11, {fill:tx, anchor:'middle', max:176}) + txtAr(105, 406, arb, 15, {bold:true, fill:tx, anchor:'middle', max:176})
    + logo(f, 92, 424, 26, c, tx === '#FFFFFF' ? c : null) + tc(105, f.sansLogo ? 440 : 462, nom(f, cfg), 9, {ff, w:700, fill:tx, anchor:'middle', max:176})}; }

/* ---------- Bons cadeaux : fond du lot 7 ; le verso reste celui des modèles classiques ---------- */
function bonCadeau(f, c, a, cfg, e, face, ff, g){
  if (face === 'verso') return null;
  const Z = {W:310.8, H:148}, n = nomPhoto(e, 0), sombre = clarte(n, 'c') < 5, tx = sombre ? '#fff' : c, ac = sombre ? a : lisible(a);
  const x0 = g % 2 ? 40 : Z.W/2 - 115, w = 230, carte = sombre ? '' : `<rect x="${x0}" y="22" width="${w}" height="104" rx="6" fill="#fff" fill-opacity=".86"/>`;
  return {Z, svg: image(e, 0, 0, Z.W, Z.H) + carte + logo(f, x0 + 14, 34, 20, c, sombre ? c : null)
    + tc(x0 + 14 + dl(f, 26), 44, nom(f, cfg), 7, {ff, w:700, fill:tx, max:w - 50}) + tc(x0 + 14 + dl(f, 26), 51, f.activite, 3.6, {fill:sombre ? '#ffffffcc' : ac, max:w - 50})
    + tc(x0 + 14, 84, T('BON CADEAU', ''), 20, {ff, w:700, fill:tx, ls:2, max:w - 28}) + txtAr(x0 + w - 14, ar() ? 84 : 62, 'قسيمة هدية', ar() ? 20 : 9, {bold:true, fill:ac, max:90})
    + `<rect x="${x0 + 14}" y="91" width="28" height="1.4" fill="${a}"/>`
    + lab(x0 + 14, 110, 'Valeur', 'القيمة', 6, {w:600, fill:ac}) + tc(x0 + 44, 112, f.valeur, 15, {ff, w:800, fill:tx, max:w - 120})
    + numeroImp(txt(x0 + w - 14, 112, 'N° ' + String(e.numero || '0001').padStart(4, '0'), 6.4, {bold:true, anchor:'end', fill:'#C0392B'}))}; }

/* ---------- Tombola : illustration du lot 8 dans le billet ; la souche reste la même ---------- */
function tombola(f, c, a, cfg, e, face, ff){
  const base = DESSINS_IMP.tombola(f, c, a, cfg, e, face), Z = base.Z, B = {W:301, H:148}, num = String(e.numero || '0001').padStart(4, '0');
  const billet = image(e, 0, 0, B.W, B.H, {par:'xMinYMid'}) + voile(110, 0, 191, 148, '#ffffff', 0, .92, false)
    + logo(f, 186, 14, 16, c) + tc(186 + dl(f, 20), 22, nom(f, cfg), 5.4, {ff, w:700, fill:c, max:96}) + tc(186 + dl(f, 20), 27.5, f.activite, 2.8, {fill:lisible(a), max:96})
    + paragraphe(150, 52, 140, maj(f.evenement || 'Tombola'), 13, {ff, w:800, fill:c, anchor:'end', lignes:2, interligne:1.05}).svg
    + tc(290, 82, f.tirage, 4.6, {fill:'#333', anchor:'end', max:140}) + paragraphe(170, 92, 120, f.lots, 3.8, {fill:'#444', anchor:'end', lignes:3}).svg
    + `<rect x="230" y="${B.H - 32}" width="60" height="20" rx="3" fill="${c}"/>` + tc(260, B.H - 18.5, f.prix_billet, 8, {w:700, fill:surFond(c), anchor:'middle', max:54})
    + numeroImp(txt(222, B.H - 18, 'N° ' + num, 7, {bold:true, anchor:'end', fill:'#C0392B'}));
  const cache = `<rect x="110" y="0" width="${B.W}" height="${B.H}" fill="#fff"/>`;
  return {Z, svg: base.svg + cache + grp(110, 0, billet) + pliV(110, 148)}; }

/* ---------- Étiquettes produit 10 × 7 cm : dessin au trait du lot 8 ---------- */
function etiquette(f, c, a, cfg, e, face, ff, g){
  const Z = {W:211, H:148};
  if (g % 2) return {Z, svg: `<rect width="${Z.W}" height="${Z.H}" fill="${pale(c, .95)}"/>` + `<rect x="6" y="6" width="${Z.W - 12}" height="${Z.H - 12}" rx="6" fill="none" stroke="${c}" stroke-width="0.8"/>`
    + image(e, 12, 16, 92, 92, {r:46, forme:`<circle cx="58" cy="62" r="46"/>`}) + `<circle cx="58" cy="62" r="46" fill="none" stroke="${a}" stroke-width="1"/>`
    + paragraphe(114, 46, 86, f.produit_nom, 11, {ff, w:800, fill:c, lignes:3, interligne:1.08}).svg + tc(114, 98, f.contenance, 8, {w:600, fill:lisible(a), max:86})
    + logo(f, 114, 106, 14, c) + tc(114 + dl(f, 18), 113, nom(f, cfg), 4.6, {ff, w:700, fill:c, max:68}) + tc(114 + dl(f, 18), 118, f.activite, 3.5, {fill:'#444', max:68})
    + tc(Z.W/2, Z.H - 12, [f.adresse, f.tel].filter(Boolean).join('   ·   '), 3.4, {fill:'#555', anchor:'middle', max:Z.W - 24})};
  return {Z, svg: image(e, Z.W/2 - 40, 6, 80, 80) + `<rect x="14" y="86" width="${Z.W - 28}" height="0.6" fill="${a}"/>`
    + paragraphe(16, 100, Z.W - 32, f.produit_nom, 10, {ff, w:800, fill:c, anchor:'middle', lignes:1}).svg + tc(Z.W/2, 112, f.contenance, 6.4, {w:600, fill:lisible(a), anchor:'middle'})
    + tc(Z.W/2, 124, [nom(f, cfg), f.activite].filter(Boolean).join('  ·  '), 4.2, {ff, w:700, fill:c, anchor:'middle', max:Z.W - 30}) + tc(Z.W/2, 134, [f.adresse, f.tel].filter(Boolean).join('   ·   '), 3.2, {fill:'#555', anchor:'middle', max:Z.W - 30})}; }

/* ---------- Mini-menus et chevalets QR : texture du lot 1 / 8 en fond, carte blanche au centre ---------- */
function carteQR(f, c, a, cfg, ff, P, cx, y0, q){
  return `<rect x="${cx - q/2 - 10}" y="${y0}" width="${q + 20}" height="${q + 56}" rx="6" fill="#fff" fill-opacity=".94"/>`
    + tc(cx, y0 + 12, T('Scannez notre menu', 'امسح رمز القائمة'), q * 0.09, {ff, w:700, fill:c, anchor:'middle', max:q + 12}) + tc(cx, y0 + 17.5, 'Scan for our menu · Scannen Sie unser Menü', q * 0.04, {fill:lisible(a), anchor:'middle', max:q + 12})
    + qrFactice(cx - q/2, y0 + 22, q, '#16181D') + txtAr(cx, y0 + q + 33, 'امسح الرمز لمشاهدة القائمة', q * 0.06, {bold:true, fill:c, anchor:'middle', max:q + 12})
    + tc(cx, y0 + q + 46, nom(f, cfg), q * 0.08, {ff, w:700, fill:c, anchor:'middle', max:q + 12}); }
function miniMenu(f, c, a, cfg, e, face, ff){
  if (face === 'verso') return null;
  const Z = {W:210, H:148}, n = nomPhoto(e, 0), clair = clarte(n, 'c') >= 5, tx = clair ? c : '#fff';
  const couv = image(e, 0, 0, 105, 148) + `<rect x="16" y="22" width="73" height="104" rx="5" fill="#fff" fill-opacity=".92"/>` + logo(f, 43, 32, 19, c)
    + tc(52.5, f.sansLogo ? 50 : 64, nom(f, cfg), 6, {ff, w:700, fill:c, anchor:'middle', max:64}) + tc(52.5, f.sansLogo ? 56 : 70, f.activite, 3, {fill:lisible(a), anchor:'middle', max:64})
    + tc(52.5, 94, 'MENU', 14, {ff, w:700, fill:c, anchor:'middle', ls:3}) + txtAr(52.5, 108, 'قائمة الطعام', 6, {bold:true, fill:lisible(a), anchor:'middle'});
  const dos = image(e, 0, 0, 105, 148, {rang:0}) + `<rect width="105" height="148" fill="${clair ? '#ffffff' : '#000000'}" fill-opacity=".55"/>`
    + paragraphe(14, 64, 77, [f.adresse, f.tel, f.email, f.site].filter(Boolean).join('\n'), 3.6, {anchor:'middle', fill:tx, lignes:6}).svg
    + lab(52.5, 120, 'Merci de votre visite', 'شكراً لزيارتكم', 4.6, {w:700, fill:tx, anchor:'middle'});
  return {Z, svg: grp(0, 0, dos) + grp(105, 0, couv) + pliV(105, 148)}; }
function chevalet(f, c, a, cfg, e, face, ff){
  const Z = {W:210, H:651}, P = {W:210, H:294};
  const faceQ = () => image(e, 0, 0, P.W, P.H) + logo(f, 92, 16, 26, c, c) + carteQR(f, c, a, cfg, ff, P, 105, f.sansLogo ? 40 : 56, 120);
  return {Z, svg: tourne(210, 294, faceQ()) + grp(0, 294, faceQ()) + `<rect y="588" width="210" height="63" fill="#fff"/>` + pliH(294, 210) + pliH(588, 210)}; }

/* ---------- Calendriers 2027 : sous-main et calendrier de poche avec les paysages de Tunisie (lot 3) ---------- */
function sousMain(f, c, a, cfg, e, face, ff){
  const Z = {W:197.33, H:148}, cx = Z.W/2;
  let svg = `<rect width="${Z.W}" height="3" fill="${c}"/><rect y="${Z.H - 3}" width="${Z.W}" height="3" fill="${c}"/>`
    + `<line x1="48.5" y1="8" x2="48.5" y2="${Z.H - 8}" stroke="${c}" stroke-opacity=".35" stroke-width=".3"/><line x1="148.8" y1="8" x2="148.8" y2="${Z.H - 8}" stroke="${c}" stroke-opacity=".35" stroke-width=".3"/>`;
  for (let m = 0; m < 6; m++) svg += moisCal(6, 11 + m*22.3, 38, m, 1.85, c, a, cfg, ff) + moisCal(153.3, 11 + m*22.3, 38, m + 6, 1.85, c, a, cfg, ff);
  svg += image(e, 53, 7, 91.3, 46, {r:2}) + voile(53, 33, 91.3, 20, '#000000', 0, .6)
    + logo(f, 56, 10, 10, c, c) + tc(56 + dl(f, 13), 46, nom(f, cfg), 4.4, {ff, w:700, fill:'#fff', max:80}) + tc(56 + dl(f, 13), 50.5, f.activite, 2.2, {fill:'#ffffffd9', max:80})
    + tc(141, 13, String(CAL_AN), 6, {ff, w:800, fill:'#fff', anchor:'end'})
    + tc(cx, 62, 'NOTES  ·  RENDEZ-VOUS', 2.8, {w:700, ls:.8, fill:c, anchor:'middle'}) + txtAr(cx, 67, 'ملاحظات · مواعيد', 2.8, {bold:true, fill:c, anchor:'middle'});
  for (let y = 75; y <= 131; y += 5.8) svg += `<line x1="55" y1="${y}" x2="142.3" y2="${y}" stroke="${c}" stroke-opacity=".3" stroke-width=".25"/>`;
  svg += tc(cx, Z.H - 8, [f.tel, f.adresse, f.site || f.email].filter(Boolean).join('   ·   '), 2.4, {fill:'#555', anchor:'middle', max:88});
  return {Z, svg}; }
function calPoche(f, c, a, cfg, e, face, ff, g){
  if (face === 'verso') return null;
  const Z = {W:228.73, H:148}, tx = surFond(c);
  if (g % 2) return {Z, svg: image(e, 0, 0, Z.W, Z.H) + voile(0, 60, Z.W, 88, fonce(c, .25), 0, .95)
    + `<rect x="${Z.W - 66}" y="10" width="56" height="22" rx="11" fill="${a}"/>` + tc(Z.W - 38, 25.5, String(CAL_AN), 12, {ff, w:800, fill:surFond(a), anchor:'middle'})
    + logo(f, 12, 100, 30, c, c) + tc(12 + dl(f, 38), 114, nom(f, cfg), 11, {ff, w:700, fill:'#fff', max:170}) + tc(12 + dl(f, 38), 124, f.activite, 6, {fill:'#ffffffd9', max:170})
    + tc(12 + dl(f, 38), 137, [f.tel, f.site || f.email].filter(Boolean).join('   ·   '), 5, {fill:'#fff', max:170})};
  return {Z, svg: image(e, 0, 0, Z.W, 96) + `<rect y="96" width="${Z.W}" height="52" fill="${c}"/>` + `<rect y="94.5" width="${Z.W}" height="1.5" fill="${a}"/>`
    + tc(Z.W - 12, 24, String(CAL_AN), 16, {ff, w:800, fill:'#fff', anchor:'end'}) + logo(f, 12, 104, 34, c, c)
    + tc(12 + dl(f, 42), 116, nom(f, cfg), 10, {ff, w:700, fill:tx, max:180}) + tc(12 + dl(f, 42), 125, f.activite, 5.4, {fill:tx, max:180}) + tc(12 + dl(f, 42), 137, [f.tel, f.site || f.email].filter(Boolean).join('   ·   '), 4.8, {fill:tx, max:180})}; }

/* ---------- 13 déc. 2026 — Menus à emporter : A4 plié en 3 volets (comme le dépliant), photo + carte du client ----------
   Extérieur : rabat (commande) | dos (identité, contacts) | couverture photo ; intérieur : la carte sur 3 colonnes. */
function carte3(f, c, a, ff){
  const L = String(f.carte || '').split('\n').map(l => l.trim()).filter(Boolean), x0 = 7, w = PV - 14, haut = 44, out = ['', '', ''];
  const fin = (k) => k === 2 ? DP.H - 36 : DP.H - 8, estTitre = (l) => /^#/.test(l) || /:\s*$/.test(l), pas = (l) => estTitre(l) ? 10 : 5.8;
  /* rubriques entières réparties sur les 3 colonnes, à hauteur à peu près égale */
  const G = []; for (const l of L) { if (estTitre(l) || !G.length) G.push([]); G[G.length - 1].push(l); }
  const hG = G.map(g => g.reduce((t, l) => t + pas(l), 0)), cible = hG.reduce((t, h) => t + h, 0) / 3;
  const C = [[], [], []]; let col = 0, acc = 0;
  G.forEach((g, i) => { if (col < 2 && acc > 0 && (acc + hG[i] > cible * 1.12 || acc + hG[i] > fin(col) - haut)) { col++; acc = 0; } C[col].push(...g); acc += hG[i]; });
  C.forEach((lignes, k) => { let y = haut;
    for (const l of lignes) {
      if (y + pas(l) > fin(k)) break;
      if (estTitre(l)) { out[k] += tc(x0, y + 5, l.replace(/^#\s*/, '').replace(/:\s*$/, ''), 4.6, {ff, w:700, fill:c, max:w}) + `<rect x="${x0}" y="${y + 6.8}" width="10" height="0.6" fill="${a}"/>`; }
      else { const m = l.match(/^(.*?)\s*[-;–|]\s*([\d.,]+\s*(DT|TND|د\.?ت)?)\s*$/), n = m ? m[1] : l, prix = m ? m[2] : '';
        out[k] += tc(x0, y + 3.8, n, 3.3, {fill:'#222', max:w - (prix ? 15 : 0)}) + (prix ? tc(x0 + w, y + 3.8, prix, 3.3, {w:700, fill:c, anchor:'end'}) : ''); }
      y += pas(l); } });
  return out;
}
function menuEmporter(f, c, a, cfg, e, face, ff, g){
  const tx = surFond(c), m = PV/2, p = (x, inner) => grp(x, 0, inner);
  if (face === 'verso') {
    const C = carte3(f, c, a, ff);
    const col = (i) => { let s = `<rect width="${PV}" height="${DP.H}" fill="${i === 1 ? pale(c, .95) : '#fff'}"/>`;
      s += g === 2 && i ? `<rect width="${PV}" height="34" fill="${i === 1 ? c : pale(c, .85)}"/>` + tc(m, 21, i === 1 ? 'NOTRE CARTE' : nom(f, cfg), 4.4, {ff, w:700, ls:1, fill:i === 1 ? tx : c, anchor:'middle', max:PV - 12})
        : image(e, 0, 0, PV, 34, {rang:i + 1}) + `<rect y="34" width="${PV}" height="1.2" fill="${i % 2 ? a : c}"/>`;
      s += C[i];
      if (i === 2) s += `<rect x="7" y="${DP.H - 30}" width="${PV - 14}" height="22" rx="3" fill="${c}"/>` + lab(12, DP.H - 22.5, 'Commandez au', 'اطلبوا على', 3.1, {w:600, fill:tx}) + icTel(12, DP.H - 20, 5.4, a) + tc(19.5, DP.H - 14.6, f.tel, 5, {ff, w:800, fill:tx, max:PV - 28});
      return s; };
    return {Z:DP, svg: p(0, col(0)) + p(PV, col(1)) + p(2*PV, col(2)) + pliV(PV, DP.H) + pliV(2*PV, DP.H)};
  }
  /* rabat : commande et livraison */
  const rabat = image(e, 0, 0, PV, 70, {rang:4}) + `<rect y="70" width="${PV}" height="1.4" fill="${a}"/>`
    + lab(7, 84, 'Sur place · À emporter', 'في المحل · للأخذ', 4.4, {ff, w:700, fill:c}) + lab(7, 91, 'Livraison', 'توصيل', 4.4, {ff, w:700, fill:lisible(a)})
    + paragraphe(7, 101, PV - 14, f.slogan, 3.6, {fill:'#333', lignes:3}).svg
    + `<rect x="7" y="${DP.H - 32}" width="${PV - 14}" height="22" rx="11" fill="${c}"/>` + tc(m, DP.H - 23.5, T('Commandez par téléphone', 'اطلبوا بالهاتف'), 3, {w:600, fill:tx, anchor:'middle'}) + tc(m, DP.H - 16, f.tel, 4.8, {ff, w:800, fill:tx, anchor:'middle', max:PV - 22});
  /* dos : identité, contacts */
  const dos = `<rect width="${PV}" height="${DP.H}" fill="${pale(c, .93)}"/>` + logo(f, m - 9, 22, 18, c) + tc(m, f.sansLogo ? 34 : 50, nom(f, cfg), 5.2, {ff, w:700, fill:c, anchor:'middle', max:PV - 12}) + tc(m, f.sansLogo ? 40 : 56, f.activite, 3, {fill:lisible(a), anchor:'middle', max:PV - 12})
    + `<rect x="${m - 6}" y="${f.sansLogo ? 45 : 61}" width="12" height="0.8" fill="${a}"/>`
    + paragraphe(8, 78, PV - 16, [f.adresse, f.email, f.site].filter(Boolean).join('\n'), 3, {fill:'#444', anchor:'middle', lignes:6}).svg
    + tc(m, DP.H - 20, 'Bon appétit', 4.2, {ff, w:700, fill:c, anchor:'middle'}) + txtAr(m, DP.H - 12, 'شهية طيبة', 4, {bold:true, fill:lisible(a), anchor:'middle'});
  const titre = (y, col, colA, k = 1) => tc(m, y, 'MENU', 13 * k, {ff, w:700, fill:col, anchor:'middle', ls:3}) + tc(m, y + 8 * k, 'À EMPORTER', 4.2 * k, {w:700, ls:1.2, fill:colA, anchor:'middle'}) + txtAr(m, y + 15 * k, 'قائمة الطعام للأخذ', 3.8 * k, {bold:true, fill:colA, anchor:'middle'});
  let couv;
  if (g === 1) couv = image(e, 0, 0, PV, DP.H) + voile(0, 62, PV, 86, fonce(c, .3), 0, .95) + voile(0, 0, PV, 30, '#000000', .45, 0)
    + logo(f, 7, 7, 14, c, c) + tc(7 + dl(f, 18), 13, nom(f, cfg), 4.4, {ff, w:700, fill:'#fff', max:PV - 25}) + tc(7 + dl(f, 18), 18, f.activite, 2.6, {fill:'#ffffffd9', max:PV - 25})
    + titre(106, '#fff', a) + tc(m, DP.H - 8, f.tel, 4, {ff, w:700, fill:'#fff', anchor:'middle', max:PV - 14});
  else if (g === 2) couv = image(e, 0, 0, PV, 84) + `<rect y="84" width="${PV}" height="64" fill="${c}"/>` + `<rect y="82.6" width="${PV}" height="1.4" fill="${a}"/>`
    + logo(f, 7, 7, 14, c, c) + titre(102, tx, tx === '#FFFFFF' ? pale(a, .2) : lisible(a)) + tc(m, DP.H - 13, nom(f, cfg), 4.2, {ff, w:700, fill:tx, anchor:'middle', max:PV - 14}) + tc(m, DP.H - 8, f.tel, 3, {fill:tx, anchor:'middle', max:PV - 14});
  else { const cx = m, cy = 58, r = 27;
    couv = `<rect width="${PV}" height="${DP.H}" fill="${c}"/>` + `<circle cx="${cx}" cy="${cy}" r="${r + 2.2}" fill="${a}"/>` + image(e, cx - r, cy - r, 2*r, 2*r, {forme:`<circle cx="${cx}" cy="${cy}" r="${r}"/>`})
      + logo(f, m - 6, 6, 12, c, c) + tc(m, f.sansLogo ? 14 : 24, nom(f, cfg), 3.8, {ff, w:700, fill:tx, anchor:'middle', max:PV - 12})
      + titre(104, tx, tx === '#FFFFFF' ? pale(a, .2) : lisible(a)) + tc(m, DP.H - 8, f.tel, 3.6, {ff, w:700, fill:tx, anchor:'middle', max:PV - 14}); }
  return {Z:DP, svg: p(0, rabat) + p(PV, dos) + p(2*PV, couv) + pliV(PV, DP.H) + pliV(2*PV, DP.H)};
}
/* ---------- Lot 12 (ChatGPT) — certificats de garantie, attestations A4, pochettes d'imagerie avec image ----------
   Les modèles n'apparaissent que si les images sont présentes dans commun/flyers/ (garantie-*, attestation-*, pochette-*). */
function garantie(f, c, a, cfg, e, face, ff, g){
  const Z = {W:210, H:296}, x0 = 14, x1 = 196, num = String(e.numero || '0001').padStart(4, '0'), haut = g === 2 ? 30 : 0, bas = 128;
  let svg = image(e, 0, haut, Z.W, bas - haut) + voile(92, haut, 118, bas - haut, '#ffffff', 0, .82, false) + `<rect y="${bas}" width="${Z.W}" height="1.6" fill="${a}"/>`;
  const titre = (y) => tc(x1, y, 'CERTIFICAT', 11, {ff, w:700, fill:c, anchor:'end', ls:1}) + tc(x1, y + 13, 'DE GARANTIE', 11, {ff, w:700, fill:c, anchor:'end', ls:1}) + txtAr(x1, y + 27, 'شهادة ضمان', 8, {bold:true, fill:lisible(a), anchor:'end'});
  if (g === 2) svg += `<rect width="${Z.W}" height="${haut}" fill="${c}"/>` + logo(f, x0, 6, 18, c, c) + tc(x0 + dl(f, 23), 15, nom(f, cfg), 6, {ff, w:700, fill:surFond(c), max:150}) + tc(x0 + dl(f, 23), 22, f.activite, 3.2, {fill:surFond(c), max:150}) + titre(64);
  else svg += titre(48) + logo(f, x0, bas + 8, 18, c) + tc(x0 + dl(f, 23), bas + 17, nom(f, cfg), 6, {ff, w:700, fill:c, max:120}) + tc(x0 + dl(f, 23), bas + 23.5, f.activite, 3.2, {fill:lisible(a), max:120});
  const y = g === 2 ? bas + 22 : bas + 38;
  svg += numeroImp(txt(x1, g === 2 ? bas + 11 : bas + 17, 'N° ' + num, 6, {bold:true, anchor:'end', fill:'#C0392B'}));
  svg += [['Client', 'الحريف'], ['Produit', 'المنتوج'], ['Marque et modèle', 'العلامة'], ['N° de série', 'الرقم التسلسلي'], ['Date d’achat', 'تاريخ الشراء'], ['Durée de garantie', 'مدة الضمان']].map(([fr, arb], i) => ligneRemplir(x0, x1, y + i*13, fr, arb, cfg, c, 1)).join('');
  const p = piedImp(f, c, a, cfg, Z, x0, x1, {s:1.35}), yc = Math.min(y + 6*13 + 2, p.haut - 32);
  svg += `<rect x="${x1 - 62}" y="${yc}" width="62" height="28" rx="3" fill="none" stroke="#9AA0A8" stroke-width="0.5" stroke-dasharray="2 1.5"/>` + tc(x1 - 31, yc + 7, 'Cachet et signature', 3.4, {fill:'#777', anchor:'middle'}) + p.svg;
  return {Z, svg};
}
function attestationP(f, c, a, cfg, e, face, ff, g){
  const Z = {W:209.3, H:148}, m = Z.W/2, x0 = 38, x1 = Z.W - 38;
  let svg = image(e, 0, 0, Z.W, Z.H), y = 22;
  if (!f.sansLogo) { svg += logo(f, m - 7, y - 4, 14, c); y += 14; }
  svg += tc(m, y + 2, nom(f, cfg), 5, {ff, w:700, fill:c, anchor:'middle', max:x1 - x0}) + tc(m, y + 7.5, f.activite, 2.8, {fill:lisible(a), anchor:'middle', max:x1 - x0});
  y += 22;
  svg += tc(m, y, maj(f.titre_doc), 10, {ff, w:700, fill:c, anchor:'middle', ls:1.2, max:x1 - x0}) + `<rect x="${m - 12}" y="${y + 4}" width="24" height="0.8" fill="${a}"/>`
    + tc(m, y + 14, 'est décernée à', 4, {fill:'#555', anchor:'middle'}) + `<line x1="${m - 50}" y1="${y + 27}" x2="${m + 50}" y2="${y + 27}" stroke="#9AA0A8" stroke-width="0.35" stroke-dasharray="0.8 1.2"/>`
    + ligneRemplir(x0, x1, y + 39, 'Pour', '', cfg, c, 1) + ligneRemplir(x0, m - 6, y + 52, 'Fait à', '', cfg, c, 1) + ligneRemplir(m + 6, x1, y + 52, 'Le', '', cfg, c, 1)
    + tc(x1, y + 64, 'Signature', 3.4, {fill:'#777', anchor:'end'});
  return {Z, svg};
}
function pochetteP(f, c, a, cfg, e, face, ff, g){
  const base = DESSINS_IMP.pochettes(f, c, a, cfg, e), Z = base.Z, M = 12;   // pochette déjà fabriquée : rien au bord, l'image reste à 12 mm du bord
  const fond = g === 2 ? image(e, M, M, Z.W - 2*M, Z.H*0.46 - M, {r:4}) + voile(M, Z.H*0.30, Z.W - 2*M, Z.H*0.16, '#ffffff', 0, .9)
    : image(e, M, M, Z.W - 2*M, Z.H - 2*M, {r:4});
  return {Z, svg: fond + (g === 2 ? `<rect x="${M}" y="${Z.H - M - 3}" width="${Z.W - 2*M}" height="3" rx="1.5" fill="${c}"/>` : '') + base.svg};
}
/* Traductions des nouveaux libellés (page arabe) */
window.TC_AR = Object.assign(window.TC_AR || {}, {'Menus à emporter':'قوائم الطعام للأخذ', 'Votre carte':'قائمتكم', 'Extérieur':'الواجهة الخارجية', 'Intérieur':'الواجهة الداخلية',
  'A4 plié en 3 volets, couché mat 170 g, quadri recto-verso, pliage compris. 525 DT HT les 1 000.':'A4 مطوي على 3 صفحات، ورق مطلي مطفي 170 غ، رباعي الألوان على الوجهين، الطيّ مشمول. 525 د.ت دون الأداءات للألف.',
  'Le menu que vos clients emportent à la maison : votre carte, vos prix et votre numéro de téléphone.':'القائمة التي يأخذها حرفاؤكم إلى المنزل: أطباقكم وأسعاركم ورقم هاتفكم.',
  'A4 plié en 3 volets (environ 10 × 21 cm fermé)':'A4 مطوي على 3 صفحات (حوالي 10 × 21 سم مغلقًا)', 'Couché mat 170 g':'ورق مطلي مطفي 170 غ', 'Quadri recto-verso':'رباعي الألوان على الوجهين', 'Pliage compris':'الطيّ مشمول', 'À partir de 1 000':'ابتداءً من 1000'});

/* ---------- Porte-cartes clés d'hôtel : photo de l'hôtel sur la face ---------- */
function porteCarte(f, c, a, cfg, e, face, ff){
  const base = DESSINS_IMP.portecartes(f, c, a, cfg, e, face), P = {W:222, H:148}, m = P.W/2;
  const faceP = image(e, 0, 0, P.W, 78) + voile(0, 40, P.W, 38, '#000000', 0, .55) + logo(f, 12, 10, 18, c, c)
    + tc(14, 66, nom(f, cfg), 9, {ff, w:700, fill:'#fff', max:190}) + tc(14, 73.5, f.activite, 5.6, {fill:'#fff', max:190})
    + tc(m, 92, 'VOTRE CHAMBRE  ·  YOUR ROOM', 4.4, {w:700, ls:1, fill:lisible(a), anchor:'middle'}) + txtAr(m, 102, 'غرفتكم', 6, {bold:true, fill:c, anchor:'middle'})
    + `<rect x="${m - 38}" y="108" width="76" height="20" rx="3" fill="none" stroke="${c}" stroke-width="0.8"/>` + tc(m - 32, 121, 'N°', 6, {w:700, fill:c});
  return {Z:base.Z, svg: base.svg + `<rect x="222" y="0" width="222" height="148" fill="#fff"/>` + grp(222, 0, faceP)}; }

const ACC = [['machine a laver','machine à laver'],['refrigerateur','réfrigérateur'],['televiseur','téléviseur'],['canape','canapé'],['outillage electrique','outillage électrique'],['guilloche bleu','guilloché bleu'],['sceau or coin','sceau or en coin'],['motif geometrique discret','motif géométrique discret'],['radio stylisee bleue','radio stylisée bleue'],['croix medicale motif','croix médicale'],['degrade bleu ciel','dégradé bleu ciel'],['lignes ecg douces','lignes ECG douces'],['molecules pastel','molécules pastel'],['coins art deco','coins art déco'],
  ['couscous tabouna olives','couscous, tabouna et olives'],['pizza burger frites','pizza, burger et frites'],['cafe croissants','café et croissants'],['ceramique nabeul','céramique de Nabeul'],['epices','épices'],['theiere','théière'],
  ['sidi bou said','Sidi Bou Saïd'],['medina tunis','médina de Tunis'],['tozeur oasis','oasis de Tozeur'],['douz dunes','dunes de Douz'],['el jem','El Jem'],['art deco','art déco'],['confettis dores','confettis dorés'],
  ['geometrie or','géométrie or'],['petit dejeuner','petit-déjeuner'],['reception','réception'],['beton clair','béton clair'],['bois fonce','bois foncé'],['epis ble','épis de blé'],['gateau cuillere','gâteau'],
  ['fleurs oranger','fleurs d’oranger'],['figue barbarie','figue de Barbarie'],['grains cafe','grains de café'],['feux artifice','feux d’artifice'],['roue fortune','roue de la fortune'],['voiture noeud','voiture et nœud'],
  ['tickets envol','tickets envolés'],['trophee','trophée'],['lanternes ramadan','lanternes du ramadan'],['coucher soleil','coucher de soleil'],['porte sidi bou said','porte de Sidi Bou Saïd'],['oreiller drap','oreiller et drap'],
  ['petales rose','pétales de rose'],['kraft ficelle','kraft et ficelle'],['abeille alveoles','abeille et alvéoles'],['harissa piments','harissa et piments'],['flacon parfum','flacon de parfum'],['plants pot','plants en pot'],
  ['arches mauresques','arches mauresques'],['zellige tunisien','zellige tunisien'],['ballons confettis','ballons et confettis'],['etoiles serpentins','étoiles et serpentins'],['lune etoiles','lune et étoiles'],['fleurs pastel','fleurs pastel'],
  ['nappe lin','nappe en lin'],['terre cuite','terre cuite'],['marbre blanc','marbre blanc'],['marbre noir','marbre noir'],['feuilles or','feuilles d’or'],['ruban dore','ruban doré'],['coffre cadeau','coffre-cadeau'],['panier garni','panier garni'],
  ['beaute','beauté'],['terrasse vue mer','terrasse vue mer']];
const joli = (n) => { let t = n.replace(/^(set|accroche|cadeau|tombola|etiquette|fond|qr|hotel|garantie|attestation|pochette)-/, '').replace(/^cal-\d+-/, '').replace(/-(trait|photo|illustration)$/, '').replace(/-/g, ' ');
  for (const [x, y] of ACC) if (t === x || t.includes(x)) { t = t.replace(x, y); break; }
  return t.charAt(0).toUpperCase() + t.slice(1); };
/* ---------- Catalogue des modèles ---------- */
const deux = (n) => String(n).padStart(2, '0');
const tous = Object.keys(FAMILLES);
const MODELES = {
  affiches: NOMS.map((n, i) => [n, i + 1, POLICE[i]]),
  depliants: [['Couverture photo', 1, 'montserrat'], ['Bandeau photo', 2, 'poppins'], ['Arche', 3, 'dmserif'], ['Cercle', 4, 'raleway'],
              ['Couverture photo · serif', 1, 'playfair'], ['Bandeau · moderne', 2, 'josefin']],
  sets: POOLS.sets.map((n, i) => [joli(n), i + 1, ['playfair', 'montserrat', 'dmserif', 'raleway', 'poppins'][i % 5], n]),
  accroches: POOLS.accroches.map((n, i) => [joli(n), i + 1, ['montserrat', 'playfair', 'raleway', 'dmserif', 'josefin'][i % 5], n]),
  boncadeaux: POOLS.boncadeaux.map((n, i) => [joli(n), i + 1, ['playfair', 'dmserif', 'cormorant', 'montserrat', 'raleway'][i % 5], n]),
  tombola: POOLS.tombola.map((n, i) => [joli(n), i + 1, ['poppins', 'oswald', 'montserrat'][i % 3], n]),
  etiquettes: POOLS.etiquettes.map((n, i) => [joli(n), i + 1, ['playfair', 'montserrat', 'dmserif', 'raleway'][i % 4], n]),
  chevalets: POOLS.chevalets.slice(0, 10).map((n, i) => [joli(n), i + 1, ['montserrat', 'playfair', 'poppins', 'dmserif'][i % 4], n]),
  sousmain: POOLS.sousmain.slice(0, 6).map((n, i) => [joli(n), i + 1, ['montserrat', 'playfair', 'raleway'][i % 3], n]),
  calpoche: POOLS.calpoche.slice(0, 8).map((n, i) => [joli(n), i + 1, ['montserrat', 'playfair', 'poppins', 'raleway'][i % 4], n]),
  menus: [['Menu à emporter · plein cadre', 1, 'playfair'], ['Menu à emporter · bandeau photo', 2, 'montserrat'], ['Menu à emporter · médaillon', 3, 'dmserif']],
  portecartes: POOLS.portecartes.slice(0, 4).map((n, i) => [joli(n), i + 1, ['playfair', 'montserrat', 'dmserif', 'raleway'][i % 4], n]),
  garanties: POOLS.garanties.map((n, i) => [joli(n), i % 2 + 1, ['montserrat', 'poppins', 'raleway', 'oswald'][i % 4], n]),
  attestations: POOLS.attestations.map((n, i) => [joli(n), 1, ['playfair', 'dmserif', 'cormorant', 'montserrat', 'raleway'][i % 5], n]),
  pochettes: [1, 2].flatMap(gb => POOLS.pochettes.map((n, i) => [joli(n) + (gb === 2 ? ' · en tête' : ''), gb, ['montserrat', 'raleway', 'poppins'][i % 3], n])),
};
const LETTRES = {affiches:'A', depliants:'V', sets:'S', accroches:'D', boncadeaux:'B', tombola:'T', etiquettes:'E', minimenus:'N', chevalets:'Q', sousmain:'X', calpoche:'Y', menus:'M', portecartes:'K', garanties:'G', attestations:'J', pochettes:'P'};
const METIERS_DE = {sets:['restaurant'], accroches:['restaurant'], minimenus:['restaurant'], chevalets:['restaurant'], menus:['restaurant'], portecartes:['restaurant'], tombola:tous, boncadeaux:tous, etiquettes:tous, sousmain:tous, calpoche:tous, affiches:tous, depliants:tous, garanties:tous, attestations:tous, pochettes:['medical']};
const parProduit = {flyers: designs};
for (const [k, L] of Object.entries(MODELES)) parProduit[k] = L.map(([n, g, pol, ph], i) => ({id:LETTRES[k] + 'P' + deux(i + 1), nom:n.charAt(0).toUpperCase() + n.slice(1), style:'metier', metiers:METIERS_DE[k] || tous, gabarit:g, photo:true, pp:k, defaut:ph || null, cfg:{ff:pol}}));
designs.forEach(d => { d.pp = 'flyers'; });
const RENDUS = {
  flyers:(f, c, a, cfg, e, face, ff, g) => ({Z:V, svg: face === 'verso' ? verso(f, c, a, cfg, e, ff) : RECTOS[g](f, c, a, cfg, e, ff)}),
  affiches:(f, c, a, cfg, e, face, ff, g) => { const v0 = V; V = {W:210, H:297}; try { return {Z:V, svg: RECTOS[g](f, c, a, cfg, e, ff)}; } finally { V = v0; } },
  depliants:depliant, sets:setTable, accroches:accroche, boncadeaux:bonCadeau, tombola, etiquettes:etiquette, minimenus:miniMenu, chevalets:chevalet,
  sousmain:sousMain, calpoche:calPoche, menus:menuEmporter, portecartes:porteCarte, garanties:garantie, attestations:attestationP, pochettes:pochetteP,
};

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
window.FLYERS_PHOTO = {designs, parProduit, dessin, panneau, resume, photosPour, nomPhoto, FICHIERS:BASES, POOLS,outils:{SPE,de,photo,image,blocs,surFond,fonce,pale}};
})();
