/* Déclinaison des nouveaux styles de cartes (c220–c869) sur les imprimés de leur métier.
   Chaque style reçoit un « cfg » d'en-tête, comme les 219 modèles d'origine : décor (orn), zone réservée,
   position du nom (tete), pied et police. Tous les imprimés (en-tête, enveloppe, ordonnance, certificat,
   fiche, bloc, chemise, pochette, dépliant, flyer, affiche, étiquette, garantie, bon cadeau…) se dessinent
   à partir de ce cfg : ils reprennent la couleur, la police, la matière (tuiles, dorure, motif du métier,
   formes) et l'emblème de la carte.
   Un style n'est décliné que sur les produits de son métier (DECLINES : métiers déjà faits). */
(function(){
const DECLINES = ["medical", "transport", "btp", "restaurant", "commerce", "auto", "beaute", "conseil", "informatique", "avocat", "agriculture"];
/* produits de chaque métier (mêmes listes que PERTINENCE.familles, définie plus bas dans la page) ; jamais de carnets : ils ont leurs propres modèles */
const PRODUITS_METIER = {
  medical:["ordonnances", "certificats", "entetes", "enveloppes", "fiches", "blocs", "chemises", "depliants", "pochettes", "etiquettes", "flyers", "affiches", "garanties", "boncadeaux"],
  transport:["entetes", "enveloppes", "chemises", "colis", "depliants", "flyers", "affiches"],
  btp:["entetes", "enveloppes", "chemises", "blocs", "flyers", "depliants", "autocollants", "affiches"],
  restaurant:["blocs", "entetes", "enveloppes", "menus", "depliants", "flyers", "chevalets", "sets", "minimenus", "boncadeaux", "etiquettes", "chemises", "bandes", "portecartes", "accroches", "tombola"],
  commerce:["entetes", "enveloppes", "blocs", "flyers", "affiches", "etiquettes", "boncadeaux", "garanties", "colis", "depliants", "chemises"],
  auto:["entetes", "enveloppes", "chemises", "flyers", "autocollants", "etiqcles", "garanties", "depliants", "attestations", "affiches"],
  beaute:["blocs", "entetes", "enveloppes", "boncadeaux", "flyers", "depliants", "etiquettes", "affiches"],
  conseil:["entetes", "enveloppes", "chemises", "blocs", "depliants", "flyers", "affiches", "attestations"],
  informatique:["entetes", "enveloppes", "chemises", "blocs", "depliants", "flyers", "garanties", "autocollants", "affiches", "boncadeaux"],
  avocat:["entetes", "enveloppes", "chemises", "blocs"],
  agriculture:["entetes", "enveloppes", "etiquettes", "flyers", "depliants", "colis"]};
const r2 = (v) => +(+v).toFixed(2);
let n = 0; const uid = (p) => p + 'dc' + (++n);
const CLE_POLICE = (fam) => Object.keys(POLICES).find(k => POLICES[k] === fam) || 'montserrat';
/* la mise en page verticale de la carte donne le décor des imprimés : même famille de forme */
const DECOR_DE = {tete:'bandeau', demi:'bandeau', fenetre:'bandeau', pied:'pied', lettrine:'pied', colonne:'colonne', filigrane:'colonne', colonne_d:'colonne_d',
  cadre:'cadre', nuit:'cadre', medaillon:'coin', diagonale:'coin', coin:'coin', pastille:'coin', arche:'coin_bas', bandes:'bandes'};
function filet(x1, y1, x2, y2, col, e) { return `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${col}" stroke-width="${e}"/>`; }
function orDe(a, Z) { const g = uid('or'); return {url:`url(#${g})`, defs:`<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${r2(Z.W)}" y2="${r2(Z.H)}"><stop offset="0" stop-color="${melange(a,'#000000',.22)}"/><stop offset=".38" stop-color="${melange(a,'#ffffff',.42)}"/><stop offset=".62" stop-color="${a}"/><stop offset="1" stop-color="${melange(a,'#000000',.28)}"/></linearGradient></defs>`}; }
/* décors : dessinés pour n'importe quel format Z = {W, H, M} (A4, A5 réduit, enveloppe, chemise, dépliant…) */
const DECORS = {
  bandeau:{zone:(Z) => ({h:Math.min(26, Z.H*0.09) - 4}), d:(S, Z, g) => { const h = Math.min(26, Z.H*0.09); return MOTEUR_VERTICAL.habillage(S, 0, 0, Z.W, h) + filet(0, h + 0.8, Z.W, h + 0.8, g, 0.6); }},
  pied:{zone:(Z) => ({b:Math.min(18, Z.H*0.06)}), d:(S, Z, g) => { const h = Math.min(18, Z.H*0.06); return MOTEUR_VERTICAL.habillage(S, 0, Z.H - h, Z.W, h) + filet(0, Z.H - h - 0.8, Z.W, Z.H - h - 0.8, g, 0.6); }},
  colonne:{zone:(Z) => ({g:Math.min(14, Z.W*0.07)}), d:(S, Z, g) => { const w = Math.min(14, Z.W*0.07); return MOTEUR_VERTICAL.habillage(S, 0, 0, w, Z.H) + filet(w + 0.8, 0, w + 0.8, Z.H, g, 0.6); }},
  colonne_d:{zone:(Z) => ({d:Math.min(14, Z.W*0.07) + 2}), d:(S, Z, g) => { const w = Math.min(14, Z.W*0.07); return MOTEUR_VERTICAL.habillage(S, Z.W - w, 0, w, Z.H) + filet(Z.W - w - 0.8, 0, Z.W - w - 0.8, Z.H, g, 0.6); }},
  cadre:{zone:() => ({h:3, b:4, g:3, d:3}), d:(S, Z, g) => { const m = 6, k = Math.min(12, Z.W*0.06, Z.H*0.06);
    return `<rect x="${m}" y="${m}" width="${r2(Z.W-2*m)}" height="${r2(Z.H-2*m)}" fill="none" stroke="${S.c}" stroke-width="0.5"/><rect x="${m+1.6}" y="${m+1.6}" width="${r2(Z.W-2*m-3.2)}" height="${r2(Z.H-2*m-3.2)}" fill="none" stroke="${g}" stroke-width="0.3"/>`
      + [[m, m], [Z.W-m-k, m], [m, Z.H-m-k], [Z.W-m-k, Z.H-m-k]].map(([x, y]) => MOTEUR_VERTICAL.habillage(S, x, y, k, k)).join(''); }},
  coin:{zone:(Z) => ({d:Math.min(Z.W, Z.H)*0.17}), d:(S, Z, g) => { const R = Math.min(Z.W, Z.H)*0.22;
    return MOTEUR_VERTICAL.decoupe(S, `<circle cx="${r2(Z.W)}" cy="0" r="${r2(R)}"/>`, Z.W - R, 0, R, R) + `<circle cx="${r2(Z.W)}" cy="0" r="${r2(R + 2.2)}" fill="none" stroke="${g}" stroke-width="0.5"/>`; }},
  coin_bas:{zone:(Z) => ({b:Math.min(Z.W, Z.H)*0.17}), d:(S, Z, g) => { const R = Math.min(Z.W, Z.H)*0.22;
    return MOTEUR_VERTICAL.decoupe(S, `<circle cx="0" cy="${r2(Z.H)}" r="${r2(R)}"/>`, 0, Z.H - R, R, R) + `<circle cx="0" cy="${r2(Z.H)}" r="${r2(R + 2.2)}" fill="none" stroke="${g}" stroke-width="0.5"/>`; }},
  bandes:{zone:() => ({h:3, b:7}), d:(S, Z, g) => { const h = Math.min(7, Z.H*0.025);
    return MOTEUR_VERTICAL.habillage(S, 0, 0, Z.W, h) + MOTEUR_VERTICAL.habillage(S, 0, Z.H - h, Z.W, h) + filet(0, h + 0.7, Z.W, h + 0.7, g, 0.5) + filet(0, Z.H - h - 0.7, Z.W, Z.H - h - 0.7, g, 0.5); }},
};
/* la tête (nom et logo) se place à l'opposé du décor */
const TETES = {bandeau:['gauche','centre'], pied:['gauche','centre','droite'], colonne:['gauche'], colonne_d:['gauche'], cadre:['centre','gauche'], coin:['gauche'], coin_bas:['gauche','droite','centre'], bandes:['centre','gauche','droite']};
function cfgNouveau(d) {
  const num = parseInt(d.id.slice(1), 10), cle = DECOR_DE[MOTEUR_VERTICAL.miseDe(d).id] || 'bandeau', D = DECORS[cle], T = TETES[cle];
  const S0 = MOTEUR_VERTICAL.identite(d, '#000000', '#000000');
  return {
    tete:T[num % T.length], pied: num % 2 ? 'colonnes' : 'ligne', ff:CLE_POLICE(S0.ff), maj:['luxe','identite'].includes(d.style), decor:cle,
    get zone() { return D.zone({W:210, H:297}); },
    orn:(c, a, f, Z) => {
      const S = MOTEUR_VERTICAL.identite(d, c, a), dor = ['or','motif'].includes(S.hab) ? orDe(a, Z) : null, g = dor ? dor.url : a;
      /* enveloppe : rien en bas (adresse du destinataire) ; les décors du bas deviennent un liseré en haut */
      const bas = ['pied','coin_bas','bandes'].includes(cle);
      let s = (dor ? dor.defs : '') + (Z.env && bas ? MOTEUR_VERTICAL.habillage(S, 0, 0, Z.W, 5) + filet(0, 5.8, Z.W, 5.8, g, 0.5) : D.d(S, Z, g));
      /* emblème du sous-métier en filigrane, en bas, du côté libre */
      if (S.sm && !Z.env && Z.W >= 60 && Z.H >= 60 && cle !== 'pied' && cle !== 'coin_bas' && cle !== 'bandes') { const t = Math.min(Z.W, Z.H)*0.42;
        s += `<g opacity=".06">${MOTEUR_METIERS.motif(S.sm, Z.W - t - Z.W*0.04, Z.H - t - Z.H*0.05, t, c, 1.4)}</g>`; }
      return s;
    }};
}
function produitsDe(d) {
  const ps = new Set();
  d.metiers.filter(m => DECLINES.includes(m)).forEach(m => (PRODUITS_METIER[m] || []).forEach(k => ps.add(k)));
  return [...ps];
}
window.DECLINAISONS = {DECLINES, cfgNouveau, produitsDe};
})();
