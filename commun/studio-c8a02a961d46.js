
const EMAIL = 'hello@techniccompo.tn';
/* ============ Prix HT (grille sociétés Technic Compo) ============ */
const PRIX_CARTES = {1000:168, 2000:309, 3000:428, 5000:665};   // quadri pelliculées, même prix en recto seul ou recto-verso (décision du 29/11/2026)
/* Carnets autocopiants — prix HT d'un carnet (6 déc. 2026).
   [format][feuillets][liasses][couleur|noir][quantité]. Avec ou sans numéro : même prix. Grille complète : outils/carnets/grille_B.json */
const GRILLE_CARNETS = {"A6":{"2":{"25":{"couleur":{"50":3.236,"100":2.167,"200":1.594,"500":1.252},"noir":{"50":1.759,"100":1.349,"200":1.119,"500":0.978}},"50":{"couleur":{"50":4.333,"100":3.258,"200":2.667,"500":2.303},"noir":{"50":2.697,"100":2.286,"200":2.041,"500":1.881}}},"3":{"25":{"couleur":{"50":3.847,"100":2.659,"200":2.019,"500":1.635},"noir":{"50":2.37,"100":1.842,"200":1.543,"500":1.361}},"50":{"couleur":{"50":5.319,"100":4.126,"200":3.461,"500":3.047},"noir":{"50":3.683,"100":3.154,"200":2.835,"500":2.625}}},"4":{"25":{"couleur":{"50":4.457,"100":3.152,"200":2.443,"500":2.017},"noir":{"50":2.981,"100":2.334,"200":1.968,"500":1.743}},"50":{"couleur":{"50":6.305,"100":4.994,"200":4.255,"500":3.791},"noir":{"50":4.669,"100":4.022,"200":3.629,"500":3.369}}}},"A5":{"2":{"25":{"couleur":{"50":4.132,"100":3.057,"200":2.47,"500":2.111},"noir":{"50":2.496,"100":2.085,"200":1.844,"500":1.688}},"50":{"couleur":{"50":6.113,"100":5.049,"200":4.414,"500":4.016},"noir":{"50":4.17,"100":3.769,"200":3.487,"500":3.298}}},"3":{"25":{"couleur":{"50":5.118,"100":3.924,"200":3.264,"500":2.854},"noir":{"50":3.482,"100":2.953,"200":2.638,"500":2.432}},"50":{"couleur":{"50":7.849,"100":6.671,"200":5.944,"500":5.482},"noir":{"50":5.906,"100":5.391,"200":5.017,"500":4.763}}},"4":{"25":{"couleur":{"50":6.103,"100":4.792,"200":4.058,"500":3.598},"noir":{"50":4.467,"100":3.821,"200":3.432,"500":3.176}},"50":{"couleur":{"50":9.585,"100":8.294,"200":7.474,"500":6.947},"noir":{"50":7.642,"100":7.014,"200":6.547,"500":6.229}}}},"A4":{"2":{"25":{"couleur":{"50":5.912,"100":4.847,"200":4.217,"500":3.823},"noir":{"50":3.969,"100":3.567,"200":3.29,"500":3.105}},"50":{"couleur":{"50":9.694,"100":8.619,"200":7.919,"500":7.442},"noir":{"50":7.135,"100":6.724,"200":6.388,"500":6.134}}},"3":{"25":{"couleur":{"50":7.647,"100":6.47,"200":5.747,"500":5.289},"noir":{"50":5.705,"100":5.19,"200":4.82,"500":4.571}},"50":{"couleur":{"50":12.939,"100":11.746,"200":10.926,"500":10.351},"noir":{"50":10.38,"100":9.851,"200":9.395,"500":9.043}}},"4":{"25":{"couleur":{"50":9.383,"100":8.092,"200":7.277,"500":6.754},"noir":{"50":7.44,"100":6.812,"200":6.35,"500":6.036}},"50":{"couleur":{"50":16.184,"100":14.873,"200":13.933,"500":13.26},"noir":{"50":13.625,"100":12.978,"200":12.402,"500":11.952}}}}};
const QTE_CARNETS = [50, 100, 200, 500];
const COULEURS_FEUILLETS = {blanc:'#FFFFFF', jaune:'#F6E27C', vert:'#BFE3B4', bleu:'#AECDEF', rose:'#F5C2D4'};
const NOMS_FEUILLETS = {blanc:'blanc', jaune:'jaune', vert:'vert', bleu:'bleu', rose:'rose'};
/* Le blanc est toujours le 1er feuillet (original), le jaune toujours le dernier ; au milieu : vert, bleu ou rose au choix */
const papiersCarnet = (e) => { const n = +e.plis || 2, mil = [e.pap1 || 'bleu', e.pap2 || 'vert'].slice(0, Math.max(0, n - 2)); return ['blanc', ...mil, 'jaune']; };
const prixCarnet = (e, q) => { const L = ((((GRILLE_CARNETS[e.format] || {})[e.plis] || {})[e.liasses || '50'] || {})[e.encreCarnet === 'noir' ? 'noir' : 'couleur'] || {}); return L[q] == null ? null : Math.round(L[q] * q * 1000) / 1000; };

/* ============ Base de données : métiers (thèmes) ============
   couleur : teinte conseillée · picto : logo provisoire · exemple : textes d'exemple du métier */
const METIERS = {
  tous:        {nom:'Tous', duo:'#102A43|#C9A45C', couleur:'#1B3A8A', picto:null},
  transport:   {nom:'Transport', duo:'#102A43|#C9A45C', couleur:'#1B3A8A', picto:'camion', exemple:{activite_ar:'نقل البضائع', societe_ar:'ترانس الساحل', nom_ar:'كريم الجزيري', fonction_ar:'المسير', societe:'Trans Sahel', activite:'Transport de marchandises', nom:'Karim Jaziri', fonction:'Gérant', site:'www.transsahel.tn'}},
  btp:         {nom:'BTP', duo:'#1F1F1F|#D9A441', couleur:'#C46A1B', picto:'maison', exemple:{activite_ar:'البناء والأشغال العمومية', societe_ar:'باتي بلوس', nom_ar:'نزار الطرابلسي', fonction_ar:'رئيس حضيرة', societe:'Bâti Plus', activite:'Bâtiment et travaux publics', nom:'Nizar Trabelsi', fonction:'Chef de chantier', site:'www.batiplus.tn'}},
  medical:     {nom:'Santé', duo:'#0E4D5A|#B79A62', couleur:'#0B7F71', picto:'croix', exemple:{activite_ar:'طب عام', societe_ar:'عيادة الياسمين', nom_ar:'د. أمل بن صالح', fonction_ar:'طبيبة عامة', societe:'Cabinet Les Jasmins', activite:'Médecine générale', nom:'Dr Amel Ben Salah', fonction:'Médecin généraliste', site:'Sur rendez-vous'}},
  restaurant:  {nom:'Restauration', duo:'#3B1F1A|#C9A063', couleur:'#B3261E', picto:'couverts', exemple:{activite_ar:'مطعم تقليدي', societe_ar:'دار الزيتونة', nom_ar:'سنية المجري', fonction_ar:'المسيرة', societe:'Dar Zitouna', activite:'Restaurant traditionnel', nom:'Sonia Mejri', fonction:'Gérante', site:'@darzitouna'}},
  commerce:    {nom:'Commerce', duo:'#14213D|#D98E5B', couleur:'#2F6FD0', picto:'sac', exemple:{activite_ar:'مواد غذائية عامة', societe_ar:'البركة', nom_ar:'الهادي الغربي', fonction_ar:'صاحب المحل', societe:'El Baraka', activite:'Alimentation générale', nom:'Hédi Gharbi', fonction:'Propriétaire', site:'Livraison à domicile'}},
  auto:        {nom:'Garage', duo:'#141414|#B9312F', couleur:'#16181D', picto:'voiture', exemple:{activite_ar:'ميكانيك وهيكلة السيارات', societe_ar:'أوتو إكسبير', nom_ar:'وليد منصور', fonction_ar:'رئيس الورشة', societe:'Auto Expert', activite:'Mécanique et carrosserie', nom:'Walid Mansour', fonction:'Chef d’atelier', site:'www.autoexpert.tn'}},
  beaute:      {nom:'Beauté', duo:'#3A2433|#C08A7E', couleur:'#7A3E9D', picto:'ciseaux', exemple:{activite_ar:'حلاقة وتجميل', societe_ar:'صالون ياسمين', nom_ar:'ياسمين العياري', fonction_ar:'المسيرة', societe:'Salon Yasmine', activite:'Coiffure et esthétique', nom:'Yasmine Ayari', fonction:'Gérante', site:'@salonyasmine'}},
  conseil:     {nom:'Bureau, conseil', duo:'#0B1F33|#B8955A', couleur:'#8A6D2E', picto:'mallette', exemple:{activite_ar:'خبرة محاسبية', societe_ar:'كونساي بلوس', nom_ar:'مهدي بن يوسف', fonction_ar:'خبير محاسب', societe:'Conseil Plus', activite:'Expertise comptable', nom:'Mehdi Ben Youssef', fonction:'Expert-comptable', site:'www.conseilplus.tn'}},
  informatique:{nom:'Informatique', duo:'#111827|#4FB3D9', couleur:'#0F6E8C', picto:'ecran', exemple:{activite_ar:'خدمات إعلامية', societe_ar:'نت سوفت', nom_ar:'أمين كشاو', fonction_ar:'مدير تقني', societe:'NetSoft', activite:'Services informatiques', nom:'Amine Kchaou', fonction:'Directeur technique', site:'www.netsoft.tn'}},
  avocat:      {nom:'Avocat', duo:'#1A2238|#B08D57', couleur:'#5A1F2B', picto:'balance', exemple:{activite_ar:'قانون الأعمال', societe_ar:'مكتب الطرابلسي وشركاؤه', nom_ar:'الأستاذ سامي الطرابلسي', fonction_ar:'محامٍ لدى التعقيب', societe:'Cabinet Trabelsi & Associés', activite:'Droit des affaires', nom:'Maître Sami Trabelsi', fonction:'Avocat à la Cour', site:'www.cabinet-trabelsi.tn'}},
  agriculture: {nom:'Agriculture', duo:'#1E3A2B|#B5A46A', couleur:'#4F7A28', picto:'feuille', exemple:{activite_ar:'زيت الزيتون والقوارص', societe_ar:'ضيعة الورد', nom_ar:'فوزي الحامدي', fonction_ar:'فلاح', societe:'Domaine El Ward', activite:'Huile d’olive et agrumes', nom:'Faouzi Hamdi', fonction:'Exploitant', site:'www.domaineelward.tn'}},
};
const DUOS = Object.values(METIERS).slice(1).map(x=>x.duo);
const COULEURS = ['#1B3A8A','#2F6FD0','#0F6E8C','#0B7F71','#4F7A28','#B3261E','#C46A1B','#8A6D2E','#7A3E9D','#16181D'];
const COMMUN = {tel:'+216 71 000 000', email:'contact@exemple.tn', adresse:'12 rue de Marseille, 1000 Tunis', mf:'1234567/A/M/000', adresse_ar:'12 نهج مرسيليا، 1000 تونس'};

/* Pictogrammes (grille 24 × 24, tracés blancs) */
const PICTOS = {
  camion:'<rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  maison:'<path d="M3 11.5 12 4l9 7.5V20H3z"/><rect x="10" y="14" width="4" height="6" style="fill:var(--fond)"/>',
  croix:'<rect x="9" y="3.5" width="6" height="17" rx="1"/><rect x="3.5" y="9" width="17" height="6" rx="1"/>',
  couverts:'<rect x="6" y="3" width="1.6" height="8"/><rect x="9" y="3" width="1.6" height="8"/><rect x="12" y="3" width="1.6" height="8"/><rect x="6" y="10" width="7.6" height="2.4" rx="1"/><rect x="8.9" y="11" width="1.8" height="10" rx=".9"/><path d="M17 3c2 1.5 2.6 5 2.4 8.5H17z"/><rect x="17" y="11" width="1.8" height="10" rx=".9"/>',
  sac:'<path d="M4 8h16l-1.3 13H5.3z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#fff" stroke-width="1.8"/>',
  voiture:'<path d="M3 13.5 5 8.5h14l2 5V18H3z"/><path d="M6.6 9.8h10.8l1.1 3H5.5z" style="fill:var(--fond)"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  ciseaux:'<circle cx="6.5" cy="17" r="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="17.5" cy="17" r="3" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M8.3 14.6 17 3.5M15.7 14.6 7 3.5" stroke="#fff" stroke-width="1.8"/>',
  mallette:'<rect x="3" y="7.5" width="18" height="12" rx="1.5"/><path d="M9 7.5V5.5h6v2" fill="none" stroke="#fff" stroke-width="1.8"/><rect x="3" y="12" width="18" height="1.2" style="fill:var(--fond)"/>',
  ecran:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><rect x="5" y="6" width="14" height="8" style="fill:var(--fond)"/><rect x="10.5" y="16" width="3" height="3"/><rect x="7" y="19" width="10" height="1.6" rx=".8"/>',
  balance:'<rect x="11.2" y="4" width="1.6" height="15"/><rect x="7" y="19" width="10" height="1.8" rx=".9"/><rect x="4" y="6.2" width="16" height="1.4" rx=".7"/><path d="M2.5 14h6l-3-6zM15.5 14h6l-3-6z"/>',
  feuille:'<path d="M5 19C4 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19 14 10" style="stroke:var(--fond)" stroke-width="1.5"/>',
};
const pictoSvg = (nom, fond) => `<svg viewBox="0 0 24 24" fill="#fff" style="--fond:${fond}">${PICTOS[nom]||''}</svg>`;

/* ============ Outils de dessin ============ */
const $ = (s, r=document) => r.querySelector(s);
function el(tag, attrs={}, ...enfants){
  const n = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'class') n.className = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const e of enfants.flat()) if (e != null && e !== false) n.append(e.nodeType ? e : document.createTextNode(e));
  return n;
}
const dt = (v) => v.toLocaleString('fr-FR', {minimumFractionDigits:3, maximumFractionDigits:3}) + ' DT';
const nb = (v) => Number(v).toLocaleString('fr-FR');
const ESC = (t) => String(t ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
/* Taille de l'écriture choisie par le client (1 = normale) : appliquée à tous les textes des modèles */
let ECH_TEXTE = 1;
let ECH_REEL = 1;
const DY_TX = () => (ECH_TEXTE - 1) * 3;   // interligne ajouté sous un nom quand l'écriture grossit   // mm réels par unité de dessin (pages virtuelles des imprimés métier)
/* Les petits textes (≤ 3,2 mm réels, coordonnées, mentions) grossissent pleinement ; les titres (≥ 6 mm) à peine, pour garder les interlignes.
   1-2 signes = ornement ou monogramme : inchangé. */
const tx = (size, t) => { if (ECH_TEXTE === 1 || (t != null && String(t).replace(/\s/g, '').length <= 2)) return size;
  const r = size * ECH_REEL, p = r <= 3.2 ? 1 : r >= 6 ? 0.25 : 1 - 0.75 * (r - 3.2) / 2.8;
  return +(size * (1 + (ECH_TEXTE - 1) * p)).toFixed(3); };
const SANS = 'Arial, Helvetica, sans-serif', SERIF = 'Georgia, Times New Roman, serif';
/* Texte ; `max` = largeur maximale en mm : au-delà, le texte est resserré pour tenir */
function txt(x, y, t, size, o={}) {
  if (!t) return ''; size = tx(size, t);
  const largeur = String(t).length * size * (o.bold ? 0.58 : 0.52) * (o.serif ? 1.05 : 1);
  const serre = o.max && largeur > o.max ? ` textLength="${o.max}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<text x="${x}" y="${y}" font-family="${o.serif?SERIF:SANS}" font-size="${size}"${o.bold?' font-weight="700"':''}${o.italic?' font-style="italic"':''}${o.anchor?` text-anchor="${o.anchor}"`:''} fill="${o.fill||'#16181D'}"${o.ls?` letter-spacing="${o.ls}"`:''}${serre}>${ESC(t)}</text>`;
}
/* Texte arabe : x = bord droit (ou centre). Le sens de lecture est géré par le navigateur. */
function txtAr(x, y, t, size, o={}) {
  if (!t) return ''; size = tx(size, t);
  const largeur = String(t).length * size * 0.5;
  const serre = o.max && largeur > o.max ? ` textLength="${o.max}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<text x="${x}" y="${y}" font-family="${o.ff || "Tahoma, Arial, 'Noto Sans Arabic', sans-serif"}" font-size="${size}"${o.bold?' font-weight="700"':''} text-anchor="${o.anchor||'end'}" fill="${o.fill||'#16181D'}"${serre}>&#x202B;${ESC(t)}&#x202C;</text>`;
}
const initiales = (f) => (f.societe || f.nom || 'TC').replace(/^(Dr|Cabinet|Salon|Domaine)\.?\s+/,'').split(/\s+/).map(m=>m[0]||'').join('').slice(0,2).toUpperCase();
/* Logo du client, sinon pictogramme du métier, sinon initiales. `sur` = couleur du fond s'il est coloré */
/* Emplacement vide : cadre pointillé « VOTRE LOGO ICI », pour montrer au client où va son logo */
function emplacementLogo(x, y, w, h, col, rond) {
  const t = Math.min(w, h), r = rond ? t/2 : t*0.16;
  return `<g class="emplacement-logo"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col}" fill-opacity=".06" stroke="${col}" stroke-width="${t*0.035}" stroke-dasharray="${t*0.09} ${t*0.07}"/>`
    + `<text x="${x+w/2}" y="${y+h/2-t*0.04}" font-family="Arial, sans-serif" font-size="${t*0.17}" font-weight="700" text-anchor="middle" fill="${col}" letter-spacing="${t*0.01}">VOTRE</text>`
    + `<text x="${x+w/2}" y="${y+h/2+t*0.16}" font-family="Arial, sans-serif" font-size="${t*0.17}" font-weight="700" text-anchor="middle" fill="${col}" letter-spacing="${t*0.01}">LOGO ICI</text></g>`;
}
function logo(f, x, y, s, c, sur) {
  if (f.sansLogo) return '';   // 13 déc. 2026 : le client a choisi « Sans logo »
  const inv = !!sur;
  if (estLogoBase(f.logo)) return (inv ? `<rect x="${x-s*0.08}" y="${y-s*0.08}" width="${s*1.16}" height="${s*1.16}" rx="${s*0.16}" fill="#fff"/>` : '') + logoBaseDans(f, x, y, s, s);
  if (f.logo) return (inv ? `<rect x="${x-s*0.08}" y="${y-s*0.08}" width="${s*1.16}" height="${s*1.16}" rx="${s*0.16}" fill="#fff"/>` : '') + `<image href="${f.logo}" x="${x}" y="${y}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid meet"/>`;
  return emplacementLogo(x, y, s, s, inv ? '#ffffff' : c);
  const fond = inv ? '#fff' : c, trait = inv ? c : '#fff';
  let o = `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s*0.2}" fill="${fond}"/>`;
  if (f.picto && PICTOS[f.picto]) o += `<g transform="translate(${x+s*0.18} ${y+s*0.18}) scale(${s*0.64/24})" fill="${trait}" style="--fond:${fond}">${PICTOS[f.picto].replace(/#fff/g, trait)}</g>`;
  else o += txt(x+s/2, y+s*0.64, initiales(f), s*0.42, {bold:true, anchor:'middle', fill:trait});
  return o;
}
const lignes = (x1, x2, y0, y1, pas, c) => { let s=''; for (let y=y0; y<=y1+0.01; y+=pas) s += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="0.2"/>`; return s; };
function qrFactice(x, y, s, c) {
  const n = 21, p = s/n; let out = `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff"/>`, g = 7;
  for (let i=0;i<n;i++) for (let j=0;j<n;j++) {
    if ((i<7&&j<7)||(i<7&&j>n-8)||(i>n-8&&j<7)) continue;
    g = (g*9301 + 49297) % 233280; if (g/233280 > 0.52) out += `<rect x="${x+j*p}" y="${y+i*p}" width="${p}" height="${p}" fill="${c}"/>`;
  }
  [[0,0],[0,n-7],[n-7,0]].forEach(([i,j]) => { out += `<rect x="${x+j*p+p/2}" y="${y+i*p+p/2}" width="${p*6}" height="${p*6}" fill="none" stroke="${c}" stroke-width="${p}"/><rect x="${x+(j+2)*p}" y="${y+(i+2)*p}" width="${p*3}" height="${p*3}" fill="${c}"/>`; });
  return out;
}
const clair = (c, a) => `<rect width="100%" height="100%" fill="${c}" fill-opacity="${a}"/>`;

/* ============ Bibliothèque de 100 cartes de visite (8,5 × 5,5 cm, quadri, marges égales de 5 mm) ============
   Typographie : Playfair Display (noms), Montserrat (textes). c = couleur profonde, a = accent (or, cuivre…).
   Le logo du client remplace le monogramme quand il est fourni. */
const CW = 85, CH = 55, M = 5, LU = CW - 2*M;
const PF = "'Playfair Display', Georgia, 'Times New Roman', serif", MS = "'Montserrat', 'Helvetica Neue', Arial, sans-serif";
let UID = 0; const uid = () => 'g' + (++UID);
const degrade = (id, c1, c2, x2=1, y2=1) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
function melange(hex, vers, t){ const h = (x) => parseInt(x,16), a = hex.replace('#',''), b = vers.replace('#','');
  return '#' + [0,2,4].map(i => Math.round(h(a.substr(i,2))*(1-t) + h(b.substr(i,2))*t).toString(16).padStart(2,'0')).join(''); }
/* Effet dorure : dégradé métallique à partir de la couleur d'accent */
const dorure = (id, a) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${melange(a,'#000000',.15)}"/><stop offset=".45" stop-color="${melange(a,'#ffffff',.55)}"/><stop offset=".6" stop-color="${a}"/><stop offset="1" stop-color="${melange(a,'#000000',.25)}"/></linearGradient></defs>`;
const PAPIER = '#F8F5EF';
/* Texte de carte : o.f = 'pf' (serif) ou 'ms' ; o.w = graisse ; o.ls = interlettrage ; o.max = largeur maxi en mm */
function tc(x, y, t, size, o={}) {
  if (!t) return ''; size = tx(size, t);
  const serif = o.f === 'pf', ls = o.ls || 0;
  const largeur = String(t).length * (size * (serif ? 0.5 : (o.w >= 600 ? 0.62 : 0.56)) + ls);
  const serre = o.max && largeur > o.max ? ` textLength="${o.max}" lengthAdjust="spacingAndGlyphs"` : '';
  return `<text x="${x}" y="${y}" font-family="${o.ff || (serif?PF:MS)}" font-size="${size}" font-weight="${o.w||400}"${o.it?' font-style="italic"':''}${o.anchor?` text-anchor="${o.anchor}"`:''} fill="${o.fill||'#1A1A1A'}"${ls?` letter-spacing="${ls}"`:''}${serre}>${ESC(t)}</text>`;
}
const maj = (t) => (t||'').toUpperCase();
/* Monogramme : initiales de la société dans un cercle fin ; ou le logo du client */
const lumHex = (h) => { h = String(h || '').trim(); if (!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(h)) return 0; if (h.length === 4) h = '#' + [...h.slice(1)].map(x => x + x).join('');
  const v = [1,3,5].map(i => parseInt(h.substr(i, 2), 16)); return 0.2126*v[0] + 0.7152*v[1] + 0.0722*v[2]; };
function monogramme(f, cx, cy, r, col, o={}) {
  if (estLogoBase(f.logo)) {   // v21 : sur fond sombre (trait clair ou doré), le logo de base prend la couleur du trait pour rester visible
    const clair = !o.fond && (String(col).startsWith('url') || lumHex(col) > Math.max(110, lumHex(String(f.teinte || '').split('|')[0]) + 50)), acc = String(f.teinte || '').split('|')[1] || '#C9A45C';
    const fl = clair ? {...f, teinte: (String(col).startsWith('url') ? acc : col) + '|' + (String(col).startsWith('url') ? '#ffffff' : acc)} : f;
    return (o.fond ? `<circle cx="${cx}" cy="${cy}" r="${r*1.05}" fill="#fff"/>` : '') + logoBaseDans(fl, cx-r*0.8, cy-r*0.8, r*1.6, r*1.6); }
  if (f.logo) return (o.fond ? `<circle cx="${cx}" cy="${cy}" r="${r*1.05}" fill="#fff"/>` : '') + `<image href="${f.logo}" x="${cx-r*0.8}" y="${cy-r*0.8}" width="${r*1.6}" height="${r*1.6}" preserveAspectRatio="xMidYMid meet"/>`;
  if (!o.initiales) return emplacementLogo(cx-r, cy-r, 2*r, 2*r, String(col).startsWith('url') ? '#ffffffd9' : col, true);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="${r*0.045}"/>` + (o.double ? `<circle cx="${cx}" cy="${cy}" r="${r*0.86}" fill="none" stroke="${col}" stroke-width="${r*0.02}"/>` : '')
    + tc(cx, cy + r*0.33, initiales(f), r*0.88, {f:'pf', w:600, anchor:'middle', fill:col, ls:r*0.02});
}
/* Coordonnées : petite lettre (T, E, W, A) puis la valeur */
function coord(f, x, y, o={}) {
  const L = {tel:'T', email:'E', site:'W', adresse:'A'};
  const quoi = (o.quoi || ['tel','email','site','adresse']).filter(k => f[k]);
  const pas = o.pas || 4.4, ta = o.taille || 2.15;
  return quoi.map((k,i) => {
    const yy = y + i*pas;
    if (o.anchor === 'end') return tc(x, yy, f[k], ta, {fill:o.fill||'#3A3A3A', anchor:'end', max:o.max}) + tc(x - Math.min(o.max||99, f[k].length*tx(ta)*0.56) - 2.2, yy, L[k], ta*0.85, {w:600, fill:o.lettre, anchor:'end'});
    return tc(x, yy, L[k], ta*0.85, {w:600, fill:o.lettre}) + tc(x + 3.4, yy, f[k], ta, {fill:o.fill||'#3A3A3A', max:o.max});
  }).join('');
}
const fond = (col) => `<rect width="${CW}" height="${CH}" fill="${col}"/>`;

const GLYPHES = {
  tel:'M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
  email:'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zm1.8.3 7.2 5.4 7.2-5.4z',
  site:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2c.9 1.2 1.6 2.6 2 4h-4c.4-1.4 1.1-2.8 2-4zM4.3 14a8 8 0 0 1 0-4h3.5a16 16 0 0 0 0 4zm5.5 0a14 14 0 0 1 0-4h4.4a14 14 0 0 1 0 4zm6.4 0a16 16 0 0 0 0-4h3.5a8 8 0 0 1 0 4zM12 20c-.9-1.2-1.6-2.6-2-4h4c-.4 1.4-1.1 2.8-2 4z',
  adresse:'M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z',
};
/* Pastille ronde avec pictogramme blanc (téléphone, e-mail, site, adresse) */
const icone = (type, x, y, r, fond, trait='#fff') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fond}"/><path d="${GLYPHES[type]}" fill="${trait}" fill-rule="evenodd" transform="translate(${x-r*0.62} ${y-r*0.62}) scale(${r*1.24/24})"/>`;
/* Lignes de contact avec pictogrammes */
function contacts(f, x, y, o={}){
  const quoi = (o.quoi || ['tel','email','site','adresse']).filter(k => f[k]);
  return quoi.map((k,i) => icone(k, x+1.6, y + i*(o.pas||5.2) - 0.9, 1.6, o.fond, o.trait) + txt(x+4.6, y + i*(o.pas||5.2), f[k], o.taille||2.45, {fill:o.fill||'#333', max:o.max||40})).join('');
}
const hexagone = (cx, cy, r, attrs) => `<polygon points="${[0,1,2,3,4,5].map(i => { const t = Math.PI/180*(60*i-30); return (cx+r*Math.cos(t)).toFixed(2)+','+(cy+r*Math.sin(t)).toFixed(2); }).join(' ')}" ${attrs}/>`;
/* Verso commun : fond dégradé, logo, nom de la société */
const versoLogo = (f, c, a, extra='') => { const g = uid(); return degrade(g, c, a) + `<rect width="${CW}" height="${CH}" fill="url(#${g})"/>` + extra + logo(f, CW/2-8, CH/2-13, 16, c, c) + txt(CW/2, CH/2+11, f.societe, 3.6, {bold:true, anchor:'middle', fill:'#fff', ls:0.3, max:LU}) + txt(CW/2, CH/2+16, f.site, 2.4, {anchor:'middle', fill:'#ffffffcc', max:LU}); };


/* ---------- Simples (1re série) ---------- */
const SIMPLES = [
  {id:'classique', nom:'Classique', metiers:['conseil','medical','commerce'], recto(f,c){
    return logo(f, CW/2-7.5, M+1, 15, c) + txt(CW/2, 29.5, f.nom, 4.8, {bold:true, anchor:'middle', max:LU})
      + txt(CW/2, 34.3, [f.fonction, f.societe].filter(Boolean).join(' · '), 2.7, {anchor:'middle', fill:'#555', max:LU})
      + `<rect x="${CW/2-14}" y="37.8" width="28" height="0.45" fill="${c}"/>`
      + txt(CW/2, 43, [f.tel, f.email].filter(Boolean).join('   ·   '), 2.6, {anchor:'middle', max:LU}) + txt(CW/2, CH-M-1.2, f.adresse, 2.4, {anchor:'middle', fill:'#555', max:LU}); }},
  {id:'bandeau', nom:'Bandeau', metiers:['transport','btp','commerce'], recto(f,c){
    return `<rect width="${CW}" height="12" fill="${c}"/>` + txt(M, 7.8, f.societe, 3.6, {bold:true, fill:'#fff', ls:0.2, max:LU})
      + logo(f, M, 17, 14, c) + txt(M+18, 22.5, f.nom, 4.4, {bold:true, max:LU-18}) + txt(M+18, 27.3, f.fonction, 2.8, {fill:'#555', max:LU-18})
      + txt(M, 41, f.tel, 2.7) + txt(M, 45.3, f.email, 2.7, {max:LU}) + txt(M, CH-M, f.adresse, 2.5, {fill:'#555', max:LU}); }},
  {id:'colonnes', nom:'Deux colonnes', metiers:['informatique','conseil','auto'], recto(f,c){
    const L = 30, x = L + M, l = CW - x - M;
    return `<rect width="${L}" height="${CH}" fill="${c}"/>` + logo(f, L/2-8, CH/2-12, 16, c, c) + txt(L/2, CH/2+11, f.societe, 2.6, {bold:true, anchor:'middle', fill:'#fff', max:L-2*M})
      + txt(x, M+8, f.nom, 4.4, {bold:true, max:l}) + txt(x, M+12.8, f.fonction, 2.7, {fill:c, max:l})
      + txt(x, 33, f.tel, 2.6, {max:l}) + txt(x, 37.6, f.email, 2.6, {max:l}) + txt(x, 42.2, f.site, 2.6, {max:l}) + txt(x, CH-M, f.adresse, 2.3, {fill:'#555', max:l}); }},
  {id:'epure', nom:'Épurée', metiers:['conseil','informatique','beaute'], recto(f,c){
    return logo(f, CW-M-12, M, 12, c) + txt(M, M+6, f.nom, 5, {bold:true, max:LU-15}) + txt(M, M+11, f.fonction, 2.8, {fill:'#555', max:LU-15})
      + `<rect x="${M}" y="${M+14}" width="10" height="0.9" fill="${c}"/>`
      + txt(M, 38.5, f.tel, 2.6) + txt(M, 42.8, f.email, 2.6, {max:LU}) + txt(M, CH-M, f.adresse, 2.4, {fill:'#555', max:LU/2+6}) + txt(CW-M, CH-M, f.societe, 2.6, {bold:true, anchor:'end', fill:c, max:30}); }},
  {id:'angle', nom:'Angle', metiers:['btp','transport','auto'], recto(f,c){
    return `<path d="M${CW} ${CH-26}V${CH}H${CW-40}Z" fill="${c}"/><path d="M${CW} ${CH-34}V${CH-27}L${CW-48} ${CH}H${CW-55}Z" fill="${c}" fill-opacity=".25"/>`
      + logo(f, M, M, 13, c) + txt(M+17, M+6, f.societe, 3.2, {bold:true, fill:c, max:LU-17}) + txt(M+17, M+10.5, f.site, 2.4, {fill:'#555', max:LU-17})
      + txt(M, 30, f.nom, 4.4, {bold:true, max:LU}) + txt(M, 34.6, f.fonction, 2.7, {fill:'#555', max:LU}) + txt(M, 42.3, f.tel, 2.5) + txt(M, CH-M, f.email, 2.5, {max:40}); }},
  {id:'plein', nom:'Fond plein', metiers:['restaurant','beaute','informatique'], recto(f,c){
    return `<rect width="${CW}" height="${CH}" fill="${c}"/>` + logo(f, CW/2-7, M+1, 14, c, c) + txt(CW/2, 29, f.nom, 4.8, {bold:true, anchor:'middle', fill:'#fff', max:LU})
      + txt(CW/2, 33.8, [f.fonction, f.societe].filter(Boolean).join(' · '), 2.7, {anchor:'middle', fill:'#ffffffcc', max:LU})
      + txt(CW/2, 43, [f.tel, f.email].filter(Boolean).join('   ·   '), 2.6, {anchor:'middle', fill:'#fff', max:LU}) + txt(CW/2, CH-M-1.2, f.adresse, 2.4, {anchor:'middle', fill:'#ffffffcc', max:LU}); }},
  {id:'filet', nom:'Filet vertical', metiers:['medical','conseil','agriculture'], recto(f,c){
    const xl = 30;
    return logo(f, (xl-16)/2, CH/2-8, 16, c) + `<rect x="${xl}" y="${M+3}" width="0.7" height="${CH-2*M-6}" fill="${c}"/>`
      + txt(xl+5, 17, f.nom, 4.4, {bold:true, max:CW-xl-5-M}) + txt(xl+5, 21.8, f.fonction, 2.7, {fill:c, max:CW-xl-5-M})
      + txt(xl+5, 32, f.tel, 2.6) + txt(xl+5, 36.4, f.email, 2.6, {max:CW-xl-5-M}) + txt(xl+5, 40.8, f.adresse, 2.3, {fill:'#555', max:CW-xl-5-M}); }},
  {id:'cadre', nom:'Cadre élégant', metiers:['medical','agriculture','restaurant'], recto(f,c){
    return `<rect x="${M-1.5}" y="${M-1.5}" width="${CW-2*M+3}" height="${CH-2*M+3}" fill="none" stroke="${c}" stroke-width="0.35"/><rect x="${M-0.5}" y="${M-0.5}" width="${CW-2*M+1}" height="${CH-2*M+1}" fill="none" stroke="${c}" stroke-width="0.15"/>`
      + txt(CW/2, 15, f.societe, 3, {anchor:'middle', fill:c, ls:0.6, serif:true, max:LU-6})
      + txt(CW/2, 26.5, f.nom, 5.2, {anchor:'middle', serif:true, bold:true, max:LU-6}) + txt(CW/2, 31.5, f.fonction, 2.8, {anchor:'middle', serif:true, italic:true, fill:'#555', max:LU-6})
      + txt(CW/2, 40.5, [f.tel, f.email].filter(Boolean).join('  ·  '), 2.5, {anchor:'middle', max:LU-6}) + txt(CW/2, 44.8, f.adresse, 2.3, {anchor:'middle', fill:'#555', max:LU-6}); }},
  {id:'pied', nom:'Pied de couleur', metiers:['transport','commerce','restaurant'], recto(f,c){
    const h = 15;
    return logo(f, M, M, 13, c) + txt(M+17, M+5.5, f.nom, 4.4, {bold:true, max:LU-17}) + txt(M+17, M+10.3, f.fonction, 2.7, {fill:'#555', max:LU-17})
      + txt(M, 32, f.societe, 3.2, {bold:true, fill:c, max:LU})
      + `<rect y="${CH-h}" width="${CW}" height="${h}" fill="${c}"/>` + txt(M, CH-h+6, f.tel, 2.6, {fill:'#fff'}) + txt(CW-M, CH-h+6, f.email, 2.6, {fill:'#fff', anchor:'end', max:LU/2})
      + txt(M, CH-M+0.4, f.adresse, 2.3, {fill:'#ffffffcc', max:LU}); }},
  {id:'cercle', nom:'Cercle', metiers:['beaute','informatique','agriculture'], recto(f,c){
    const x = 36;
    return `<circle cx="10" cy="${CH/2}" r="25" fill="${c}"/><circle cx="10" cy="${CH/2}" r="29" fill="none" stroke="${c}" stroke-opacity=".3" stroke-width="1.2"/>` + logo(f, 7.5, CH/2-7, 14, c, c)
      + txt(x+3, 18, f.nom, 4.4, {bold:true, max:CW-x-3-M}) + txt(x+3, 22.8, f.fonction, 2.7, {fill:c, max:CW-x-3-M})
      + txt(x+3, 31.5, f.societe, 2.8, {bold:true, max:CW-x-3-M}) + txt(x+3, 38, f.tel, 2.5) + txt(x+3, 42.2, f.email, 2.5, {max:CW-x-3-M}) + txt(x+3, CH-M, f.adresse, 2.2, {fill:'#555', max:CW-x-3-M}); }},
];

/* ---------- Couleur (2e série) ---------- */
const COULEUR = [
  {id:'vagues', nom:'Vagues', metiers:['transport','commerce','informatique'],
   recto(f,c,a){ const g = uid();
     return degrade(g, c, a, 1, 0) + `<path d="M0 ${CH-6}C22 ${CH-17} 52 ${CH+3} ${CW} ${CH-14}V${CH}H0Z" fill="${a}" fill-opacity=".35"/><path d="M0 ${CH-3}C26 ${CH-12} 54 ${CH+4} ${CW} ${CH-9}V${CH}H0Z" fill="url(#${g})"/>`
       + logo(f, M, M, 11, c) + txt(M+14, M+4.6, f.societe, 3.3, {bold:true, fill:c, max:30}) + txt(M+14, M+8.4, f.activite, 2.1, {fill:'#777', max:30})
       + txt(M, 27, f.nom, 4.5, {bold:true, max:38}) + txt(M, 31.2, f.fonction, 2.6, {fill:a, bold:true, max:38})
       + contacts(f, 47, M+4, {fond:c, quoi:['tel','email','site','adresse'], max:CW-M-51.6, taille:2.3, pas:5}); },
   verso(f,c,a){ return versoLogo(f, c, a, `<path d="M0 ${CH-10}C22 ${CH-22} 52 ${CH} ${CW} ${CH-16}V${CH}H0Z" fill="#fff" fill-opacity=".1"/><path d="M0 12C25 2 55 20 ${CW} 6V0H0Z" fill="#fff" fill-opacity=".08"/>`); }},
  {id:'diagonales', nom:'Diagonales', metiers:['btp','transport','auto'],
   recto(f,c,a){ const g = uid();
     return degrade(g, c, a, 1, 1) + `<path d="M58 0H${CW}V${CH}H44Z" fill="${c}"/><path d="M53 0H57L43 ${CH}H39Z" fill="${a}"/><path d="M${CW} 0V20L66 0Z" fill="url(#${g})" fill-opacity=".9"/>`
       + logo(f, CW-M-13, 16, 13, c, c) + txt(CW-M-6.5, 36, f.societe, 2.7, {bold:true, anchor:'middle', fill:'#fff', max:20})
       + txt(M, M+8, f.nom, 4.5, {bold:true, max:40}) + txt(M, M+12.4, f.fonction, 2.6, {fill:a, bold:true, max:40}) + `<rect x="${M}" y="${M+15}" width="9" height="0.8" fill="${a}"/>`
       + contacts(f, M, 30, {fond:c, quoi:['tel','email','site'], max:28, taille:2.35, pas:5}) + txt(M, CH-M, f.adresse, 2.1, {fill:'#666', max:31}); },
   verso(f,c,a){ return `<rect width="${CW}" height="${CH}" fill="${c}"/><path d="M60 0H66L42 ${CH}H36Z" fill="${a}"/><path d="M68 0H${CW}V${CH}H44Z" fill="#fff" fill-opacity=".06"/>` + logo(f, 14, CH/2-10, 15, c, c) + txt(21.5, CH/2+12, f.societe, 2.8, {bold:true, anchor:'middle', fill:'#fff', max:26}); }},
  {id:'prestige', nom:'Prestige', metiers:['conseil','auto','beaute'],
   recto(f,c,a){ const coin = (x,y,dx,dy) => `<path d="M${x} ${y+dy*7}V${y}H${x+dx*7}" fill="none" stroke="${a}" stroke-width="0.5"/>`;
     return `<rect width="${CW}" height="${CH}" fill="${c}"/><rect width="${CW}" height="${CH}" fill="#000" fill-opacity=".25"/>` + coin(M-1.5,M-1.5,1,1) + coin(CW-M+1.5,M-1.5,-1,1) + coin(M-1.5,CH-M+1.5,1,-1) + coin(CW-M+1.5,CH-M+1.5,-1,-1)
       + logo(f, CW/2-6, M+2, 12, a)
       + txt(CW/2, 27.5, f.nom, 4.8, {bold:true, anchor:'middle', fill:'#fff', max:LU-8}) + txt(CW/2, 32, (f.fonction||'').toUpperCase(), 2.2, {anchor:'middle', fill:a, ls:0.5, max:LU-8})
       + `<rect x="${CW/2-10}" y="35.3" width="20" height="0.35" fill="${a}"/>`
       + txt(CW/2, 41.5, [f.tel, f.email].filter(Boolean).join('   |   '), 2.4, {anchor:'middle', fill:'#fff', max:LU-8}) + txt(CW/2, 45.8, f.adresse, 2.2, {anchor:'middle', fill:'#ffffffb3', max:LU-8}); },
   verso(f,c,a){ return `<rect width="${CW}" height="${CH}" fill="${c}"/><rect width="${CW}" height="${CH}" fill="#000" fill-opacity=".25"/><rect x="${M}" y="${M}" width="${LU}" height="${CH-2*M}" fill="none" stroke="${a}" stroke-width="0.35"/>` + logo(f, CW/2-8, CH/2-12, 16, a) + txt(CW/2, CH/2+11, (f.societe||'').toUpperCase(), 3.2, {bold:true, anchor:'middle', fill:a, ls:0.8, max:LU-10}); }},
  {id:'cercle', nom:'Demi-cercle', metiers:['informatique','medical','beaute'],
   recto(f,c,a){ const g = uid();
     return degrade(g, a, c, 1, 1) + `<circle cx="${CW+6}" cy="${CH/2}" r="33" fill="${a}" fill-opacity=".18"/><circle cx="${CW+6}" cy="${CH/2}" r="28" fill="url(#${g})"/>`
       + logo(f, CW-M-15, CH/2-7.5, 15, c, c)
       + txt(M, M+3.8, (f.societe||'').toUpperCase(), 2.5, {bold:true, fill:c, ls:0.4, max:42})
       + txt(M, 21, f.nom, 4.6, {bold:true, max:44}) + txt(M, 25.4, f.fonction, 2.6, {fill:a, bold:true, max:44})
       + contacts(f, M, 33, {fond:c, quoi:['tel','email','site','adresse'], max:40, taille:2.3, pas:4.8}); },
   verso(f,c,a){ return versoLogo(f, c, a, `<circle cx="${CW}" cy="0" r="30" fill="#fff" fill-opacity=".07"/><circle cx="0" cy="${CH}" r="24" fill="#fff" fill-opacity=".07"/>`); }},
  {id:'courbe', nom:'Volet courbe', metiers:['medical','restaurant','agriculture'],
   recto(f,c,a){ const g = uid();
     return degrade(g, c, a, 0, 1) + `<path d="M0 0H31C40 16 40 39 31 ${CH}H0Z" fill="${a}" fill-opacity=".35"/><path d="M0 0H28C36 16 36 39 28 ${CH}H0Z" fill="url(#${g})"/>`
       + logo(f, 7, 12, 15, c, c) + txt(14.5, 36, f.societe, 2.6, {bold:true, anchor:'middle', fill:'#fff', max:22}) + txt(14.5, 40, f.activite, 1.9, {anchor:'middle', fill:'#ffffffcc', max:22})
       + txt(42, 15, f.nom, 4.4, {bold:true, max:CW-42-M}) + txt(42, 19.4, f.fonction, 2.6, {fill:a, bold:true, max:CW-42-M})
       + contacts(f, 42, 28, {fond:c, quoi:['tel','email','site','adresse'], max:CW-42-M-4.6, taille:2.3, pas:5}); },
   verso(f,c,a){ const g = uid(); return degrade(g, c, a, 1, 0) + `<rect width="${CW}" height="${CH}" fill="#fff"/><path d="M0 ${CH-14}C25 ${CH-22} 60 ${CH-6} ${CW} ${CH-15}V${CH}H0Z" fill="url(#${g})"/>` + logo(f, CW/2-8, 9, 16, c) + txt(CW/2, 32, f.societe, 3.6, {bold:true, anchor:'middle', fill:c, max:LU}) + txt(CW/2, 36.4, f.site, 2.3, {anchor:'middle', fill:'#666', max:LU}); }},
  {id:'hexagones', nom:'Hexagones', metiers:['informatique','btp','medical'],
   recto(f,c,a){ let h = '';
     [[72,6,c,1],[82.4,12,a,.9],[72,18,c,.25],[61.6,12,a,.25],[82.4,0,c,.6],[61.6,0,c,.12],[82.4,24,a,.2]].forEach(([x,y,col,o]) => h += hexagone(x, y, 6, `fill="${col}" fill-opacity="${o}"`));
     return h + logo(f, M, M, 11, c) + txt(M+14, M+4.6, f.societe, 3.3, {bold:true, fill:c, max:34}) + txt(M+14, M+8.4, f.activite, 2.1, {fill:'#777', max:34})
       + txt(M, 28, f.nom, 4.5, {bold:true, max:LU}) + txt(M, 32.4, f.fonction, 2.6, {fill:a, bold:true, max:LU})
       + contacts(f, M, 41, {fond:c, quoi:['tel','email'], max:32, taille:2.3, pas:5}) + contacts(f, 45, 41, {fond:a, quoi:['site','adresse'], max:CW-45-M-4.6, taille:2.3, pas:5}); },
   verso(f,c,a){ let h = `<rect width="${CW}" height="${CH}" fill="${c}"/>`;
     for (let i=0;i<9;i++) for (let j=0;j<6;j++) h += hexagone(i*10.4 + (j%2)*5.2, j*9, 5.6, `fill="none" stroke="${a}" stroke-opacity=".22" stroke-width="0.3"`);
     return h + logo(f, CW/2-8, CH/2-13, 16, c, c) + txt(CW/2, CH/2+11, f.societe, 3.6, {bold:true, anchor:'middle', fill:'#fff', max:LU}) + txt(CW/2, CH/2+16, f.site, 2.3, {anchor:'middle', fill:a, max:LU}); }},
  {id:'fleche', nom:'Bandeau flèche', metiers:['transport','commerce','btp'],
   recto(f,c,a){ const g = uid();
     return degrade(g, c, a, 1, 0) + `<rect width="${CW}" height="18" fill="${c}"/><path d="M${CW-30} 0H${CW}V18H${CW-30}L${CW-24} 9Z" fill="${a}"/><path d="M${CW-36} 0H${CW-33}L${CW-27} 9L${CW-33} 18H${CW-36}L${CW-30} 9Z" fill="${a}" fill-opacity=".5"/>`
       + logo(f, M, 3, 12, c, c) + txt(M+15.5, 8.8, f.societe, 3.4, {bold:true, fill:'#fff', max:CW-M-15.5-38}) + txt(M+15.5, 12.8, f.site, 2.1, {fill:'#ffffffcc', max:CW-M-15.5-38})
       + txt(M, 28.5, f.nom, 4.5, {bold:true, max:LU}) + txt(M, 32.9, f.fonction, 2.6, {fill:a, bold:true, max:LU})
       + contacts(f, M, 41, {fond:c, quoi:['tel','email'], max:32, taille:2.3, pas:5}) + contacts(f, 45, 41, {fond:c, quoi:['adresse'], max:CW-45-M-4.6, taille:2.2, pas:5})
       + `<rect y="${CH-2}" width="${CW}" height="2" fill="url(#${g})"/>`; },
   verso(f,c,a){ return `<rect width="${CW}" height="${CH}" fill="${c}"/><path d="M${CW-26} 0H${CW}V${CH}H${CW-26}L${CW-14} ${CH/2}Z" fill="${a}"/><path d="M${CW-34} 0H${CW-30}L${CW-18} ${CH/2}L${CW-30} ${CH}H${CW-34}L${CW-22} ${CH/2}Z" fill="${a}" fill-opacity=".5"/>` + logo(f, 26-8, CH/2-12, 16, c, c) + txt(26, CH/2+11, f.societe, 3.2, {bold:true, anchor:'middle', fill:'#fff', max:40}); }},
  {id:'moitie', nom:'Deux tons', metiers:['conseil','informatique','commerce'],
   recto(f,c,a){ const g = uid(), y = 31;
     return degrade(g, c, a, 1, 1) + `<rect y="${y}" width="${CW}" height="${CH-y}" fill="url(#${g})"/><rect y="${y}" width="${CW}" height="0.9" fill="${a}"/>`
       + logo(f, CW-M-12, M, 12, c) + txt(M, M+7, f.nom, 4.8, {bold:true, max:LU-15}) + txt(M, M+11.6, f.fonction, 2.6, {fill:a, bold:true, max:LU-15}) + txt(M, M+18.5, f.societe, 2.8, {bold:true, fill:c, max:LU})
       + contacts(f, M, y+8.5, {fond:'#ffffff33', fill:'#fff', quoi:['tel','email'], max:32, taille:2.3, pas:5.2}) + contacts(f, 45, y+8.5, {fond:'#ffffff33', fill:'#fff', quoi:['site','adresse'], max:CW-45-M-4.6, taille:2.3, pas:5.2}); },
   verso(f,c,a){ return versoLogo(f, c, a, `<rect y="${CH-6}" width="${CW}" height="0.9" fill="#fff" fill-opacity=".5"/>`); }},
  {id:'coins', nom:'Coins', metiers:['restaurant','agriculture','beaute'],
   recto(f,c,a){
     return `<path d="M0 0H30L0 20Z" fill="${a}" fill-opacity=".35"/><path d="M0 0H24L0 15Z" fill="${c}"/><path d="M${CW} ${CH}H${CW-30}L${CW} ${CH-20}Z" fill="${c}" fill-opacity=".35"/><path d="M${CW} ${CH}H${CW-24}L${CW} ${CH-15}Z" fill="${a}"/>`
       + logo(f, CW/2-6, 6, 12, c) + txt(CW/2, 25, f.nom, 4.6, {bold:true, anchor:'middle', max:56}) + txt(CW/2, 29.4, f.fonction, 2.6, {anchor:'middle', fill:a, bold:true, max:56})
       + `<rect x="${CW/2-8}" y="32" width="16" height="0.4" fill="${c}"/>`
       + txt(CW/2, 38, [f.tel, f.email].filter(Boolean).join('   ·   '), 2.4, {anchor:'middle', max:58}) + txt(CW/2, 42.4, f.adresse, 2.2, {anchor:'middle', fill:'#555', max:54}) + txt(CW/2, 46.6, f.societe, 2.4, {bold:true, anchor:'middle', fill:c, max:50}); },
   verso(f,c,a){ return `<rect width="${CW}" height="${CH}" fill="${c}"/><path d="M0 0H30L0 20Z" fill="${a}"/><path d="M${CW} ${CH}H${CW-30}L${CW} ${CH-20}Z" fill="${a}"/>` + logo(f, CW/2-8, CH/2-12, 16, c, c) + txt(CW/2, CH/2+11, f.societe, 3.4, {bold:true, anchor:'middle', fill:'#fff', max:56}); }},
  {id:'ruban', nom:'Ruban', metiers:['medical','conseil','restaurant'],
   recto(f,c,a){ const g = uid();
     return degrade(g, c, a, 0, 1) + `<path d="M${M+2} 0H${M+15}V27L${M+8.5} 22.5L${M+2} 27Z" fill="url(#${g})"/>`
       + logo(f, M+3.5, 7, 10, c, c)
       + txt(27, 12, f.nom, 4.5, {bold:true, max:CW-27-M}) + txt(27, 16.4, f.fonction, 2.6, {fill:a, bold:true, max:CW-27-M}) + txt(27, 22, f.societe, 2.6, {bold:true, fill:c, max:CW-27-M})
       + contacts(f, 27, 31, {fond:c, quoi:['tel','email','site','adresse'], max:CW-27-M-4.6, taille:2.3, pas:4.8}); },
   verso(f,c,a){ const g = uid(); return degrade(g, a, c, 0, 1) + `<rect width="${CW}" height="${CH}" fill="${c}"/><path d="M${CW/2-9} 0H${CW/2+9}V30L${CW/2} 25L${CW/2-9} 30Z" fill="url(#${g})"/>` + logo(f, CW/2-6, 8, 12, c, c) + txt(CW/2, 40, f.societe, 3.4, {bold:true, anchor:'middle', fill:'#fff', max:LU}) + txt(CW/2, 44.5, f.site, 2.3, {anchor:'middle', fill:a, max:LU}); }},
];

/* ---------- Prestige (3e série) ---------- */
const PRESTIGE = [
  {id:'monogramme', nom:'Monogramme', metiers:['conseil','medical','beaute'],
   recto(f,c,a){ return fond(PAPIER) + monogramme(f, CW/2, 12.5, 5.2, c)
     + tc(CW/2, 27, f.nom, 4.6, {f:'pf', w:600, anchor:'middle', fill:c, max:LU-6}) + tc(CW/2, 31.6, maj(f.fonction), 1.85, {anchor:'middle', fill:a, w:600, ls:0.55, max:LU-10})
     + `<rect x="${CW/2-6}" y="35.2" width="12" height="0.25" fill="${a}"/>`
     + tc(CW/2, 41.5, [f.tel, f.email].filter(Boolean).join('    ·    '), 2.1, {anchor:'middle', fill:'#444', max:LU-6}) + tc(CW/2, 45.6, [f.site, f.adresse].filter(Boolean).join('    ·    '), 2, {anchor:'middle', fill:'#777', max:LU-6}); },
   verso(f,c,a){ const g = uid(); return dorure(g, a) + fond(c) + monogramme(f, CW/2, 22, 9, `url(#${g})`, {double:true}) + tc(CW/2, 40, maj(f.societe), 2.6, {anchor:'middle', fill:`url(#${g})`, w:500, ls:1.1, max:LU-10}); }},
  {id:'noir-or', nom:'Noir & or', metiers:['conseil','auto','restaurant'],
   recto(f,c,a){ const g = uid(), sombre = melange(c,'#000000',.45);
     return dorure(g, a) + fond(sombre) + `<rect x="${M}" y="${M}" width="0.45" height="${CH-2*M}" fill="url(#${g})"/>`
     + tc(M+4.5, 15.5, f.nom, 5, {f:'pf', w:600, fill:'#fff', max:LU-6}) + tc(M+4.5, 20.3, maj(f.fonction), 1.85, {fill:`url(#${g})`, w:600, ls:0.55, max:LU-8})
     + coord(f, M+4.5, 33, {lettre:a, fill:'#E8E4DC', quoi:['tel','email','site','adresse'], max:LU-10}) ; },
   verso(f,c,a){ const g = uid(), sombre = melange(c,'#000000',.45);
     return dorure(g, a) + fond(sombre) + monogramme(f, CW/2, 21, 8, `url(#${g})`) + tc(CW/2, 37.5, maj(f.societe), 2.8, {anchor:'middle', fill:`url(#${g})`, w:500, ls:1.2, max:LU-8})
     + tc(CW/2, 42, f.activite, 2, {f:'pf', it:true, anchor:'middle', fill:'#bdb6a8', max:LU-8}); }},
  {id:'editorial', nom:'Éditorial', metiers:['informatique','conseil','commerce'],
   recto(f,c,a){ const [p, ...r] = (f.nom||'').split(' '), nomFam = r.join(' ');
     return fond('#fff') + `<rect x="${M}" y="${M}" width="8" height="0.9" fill="${a}"/>`
     + tc(M, 18, p, 6.2, {w:300, fill:c, max:LU-25}) + tc(M, 24.6, nomFam || ' ', 6.2, {w:700, fill:c, max:LU-25}) + tc(M, 29.6, maj(f.fonction), 1.85, {w:600, fill:a, ls:0.55, max:LU-25})
     + `<rect x="${M}" y="${CH-M-10.6}" width="${LU}" height="0.2" fill="#d6d2ca"/>`
     + tc(M, CH-M-5.5, f.tel, 2.1, {fill:'#333'}) + tc(M, CH-M-1.4, f.email, 2.1, {fill:'#333', max:LU/2})
     + tc(CW-M, CH-M-5.5, f.site, 2.1, {fill:'#333', anchor:'end', max:LU/2-2}) + tc(CW-M, CH-M-1.4, f.adresse, 1.95, {fill:'#777', anchor:'end', max:LU/2-2})
     + tc(CW-M, M+3.4, maj(f.societe), 2, {w:600, ls:0.5, fill:c, anchor:'end', max:30}); },
   verso(f,c,a){ return fond(c) + `<rect x="${M}" y="${CH-M-0.9}" width="8" height="0.9" fill="${a}"/>` + tc(M, CH-M-5, maj(f.societe), 4.4, {w:700, fill:'#fff', ls:0.6, max:LU}) + tc(M, CH-M-10.5, f.activite, 2.2, {fill:melange(c,'#ffffff',.6), max:LU}) + monogramme(f, CW-M-5, M+5, 5, a); }},
  {id:'filet', nom:'Filet d’or', metiers:['medical','agriculture','conseil'],
   recto(f,c,a){ const g = uid();
     return dorure(g, a) + fond('#fff') + `<rect x="2.6" y="2.6" width="${CW-5.2}" height="${CH-5.2}" fill="none" stroke="url(#${g})" stroke-width="0.35"/>`
     + tc(CW/2, 13, maj(f.societe), 2, {anchor:'middle', w:600, ls:0.9, fill:c, max:LU-10})
     + tc(CW/2, 26, f.nom, 5, {f:'pf', w:400, anchor:'middle', fill:'#1A1A1A', max:LU-8}) + tc(CW/2, 30.8, f.fonction, 2.5, {f:'pf', it:true, anchor:'middle', fill:a, max:LU-8})
     + tc(CW/2, 40.5, [f.tel, f.email].filter(Boolean).join('   |   '), 2.05, {anchor:'middle', fill:'#444', max:LU-8}) + tc(CW/2, 44.5, f.adresse, 1.95, {anchor:'middle', fill:'#777', max:LU-8}); },
   verso(f,c,a){ const g = uid(); return dorure(g, a) + fond(c) + `<rect x="2.6" y="2.6" width="${CW-5.2}" height="${CH-5.2}" fill="none" stroke="url(#${g})" stroke-width="0.35"/>` + monogramme(f, CW/2, CH/2-3, 7.5, `url(#${g})`, {double:true}) + tc(CW/2, CH/2+11, f.site, 2.1, {anchor:'middle', fill:'#e9e2d2', ls:0.3, max:LU-10}); }},
  {id:'volet', nom:'Volet', metiers:['transport','btp','informatique'],
   recto(f,c,a){ const g = uid(), L = 25;
     return dorure(g, a) + fond('#fff') + `<rect width="${L}" height="${CH}" fill="${c}"/><rect x="${L}" width="0.6" height="${CH}" fill="url(#${g})"/>`
     + monogramme(f, L/2, CH/2-4, 6.2, `url(#${g})`) + tc(L/2, CH/2+9, maj(f.societe), 1.7, {anchor:'middle', w:600, ls:0.4, fill:'#fff', max:L-6})
     + tc(L+6, 16, f.nom, 4.6, {f:'pf', w:600, fill:c, max:CW-L-6-M}) + tc(L+6, 20.6, maj(f.fonction), 1.8, {w:600, ls:0.5, fill:a, max:CW-L-6-M})
     + coord(f, L+6, 31, {lettre:c, quoi:['tel','email','site','adresse'], max:CW-L-6-M-3.4}); },
   verso(f,c,a){ const g = uid(); let l = ''; for (let i=-60;i<CW;i+=3.2) l += `<line x1="${i}" y1="${CH}" x2="${i+CH}" y2="0" stroke="${a}" stroke-opacity=".12" stroke-width="0.2"/>`;
     return dorure(g, a) + fond(c) + l + monogramme(f, CW/2, CH/2-4, 8, `url(#${g})`) + tc(CW/2, CH/2+10, maj(f.societe), 2.6, {anchor:'middle', w:500, ls:1, fill:'#fff', max:LU-10}); }},
  {id:'suisse', nom:'Minimal', metiers:['informatique','btp','commerce'],
   recto(f,c,a){ return fond('#fff') + `<rect x="${CW-M-3.2}" y="${M}" width="3.2" height="3.2" fill="${a}"/>`
     + tc(M, M+5.4, f.nom, 4.4, {w:700, fill:'#111', max:LU-8}) + tc(M, M+9.6, f.fonction, 2.3, {fill:'#666', max:LU-8})
     + coord(f, M, CH-M-13.2, {lettre:a, quoi:['tel','email','site','adresse'], pas:4.1, taille:2.05, max:LU/2+8})
     + tc(CW-M, CH-M, maj(f.societe), 2, {w:700, ls:0.5, anchor:'end', fill:c, max:26}); },
   verso(f,c,a){ return fond(a) + tc(M, CH-M, maj(f.societe), 3.6, {w:700, ls:0.5, fill:'#fff', max:LU}) + tc(M, CH-M-5, f.site, 2.1, {fill:'#ffffffcc', max:LU}) + `<rect x="${M}" y="${M}" width="3.2" height="3.2" fill="#fff"/>`; }},
  {id:'nocturne', nom:'Nocturne', metiers:['informatique','beaute','auto'],
   recto(f,c,a){ const g = uid(), r = uid();
     return `<defs><radialGradient id="${r}" cx=".85" cy=".1" r=".9"><stop offset="0" stop-color="${melange(c,a,.35)}"/><stop offset="1" stop-color="${melange(c,'#000000',.35)}"/></radialGradient></defs>` + dorure(g, a)
     + `<rect width="${CW}" height="${CH}" fill="url(#${r})"/>`
     + tc(M, M+8.5, f.nom, 5, {w:600, fill:'#fff', max:LU-14}) + tc(M, M+13, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:`url(#${g})`, max:LU-14})
     + monogramme(f, CW-M-5.5, M+5.5, 5.5, '#ffffffd9')
     + coord(f, M, CH-M-9, {lettre:a, fill:'#e6e8ee', quoi:['tel','email','site'], pas:4.3, max:LU-6}); },
   verso(f,c,a){ const g = uid(), r = uid();
     return `<defs><radialGradient id="${r}" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="${melange(c,a,.3)}"/><stop offset="1" stop-color="${melange(c,'#000000',.4)}"/></radialGradient></defs>` + dorure(g, a)
     + `<rect width="${CW}" height="${CH}" fill="url(#${r})"/>` + monogramme(f, CW/2, CH/2-4, 8.5, `url(#${g})`) + tc(CW/2, CH/2+11, maj(f.societe), 2.6, {anchor:'middle', w:500, ls:1.1, fill:'#fff', max:LU-10}); }},
  {id:'hachures', nom:'Lignes fines', metiers:['btp','transport','agriculture'],
   recto(f,c,a){ let l = ''; for (let i=0;i<14;i++) l += `<line x1="${CW-30+i*2.6}" y1="0" x2="${CW+i*2.6}" y2="30" stroke="${a}" stroke-width="0.22"/>`;
     return fond('#fff') + `<g clip-path="none">${l}</g>`
     + tc(M, 22, f.nom, 4.8, {f:'pf', w:600, fill:c, max:LU-20}) + tc(M, 26.6, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:a, max:LU-20})
     + tc(M, M+3.4, maj(f.societe), 2, {w:600, ls:0.6, fill:c, max:LU-30})
     + coord(f, M, CH-M-8.8, {lettre:c, quoi:['tel','email','adresse'], max:LU-6}); },
   verso(f,c,a){ let l = ''; for (let i=-60;i<CW+10;i+=2.6) l += `<line x1="${i}" y1="0" x2="${i+CH}" y2="${CH}" stroke="${a}" stroke-opacity=".28" stroke-width="0.2"/>`;
     return fond(c) + l + `<rect x="${CW/2-24}" y="${CH/2-9}" width="48" height="18" fill="${c}"/>` + tc(CW/2, CH/2+1.2, maj(f.societe), 3.4, {anchor:'middle', w:600, ls:1, fill:'#fff', max:44}) + tc(CW/2, CH/2+5.6, f.site, 2, {anchor:'middle', fill:a, max:44}); }},
  {id:'diptyque', nom:'Diptyque', metiers:['restaurant','commerce','medical'],
   recto(f,c,a){ const g = uid(), X = CW*0.42;
     return dorure(g, a) + fond('#fff') + `<rect width="${X}" height="${CH}" fill="${c}"/>`
     + monogramme(f, X/2, 21, 7, `url(#${g})`) + tc(X/2, 36, maj(f.societe), 2, {anchor:'middle', w:600, ls:0.6, fill:'#fff', max:X-8}) + tc(X/2, 40.2, f.activite, 1.9, {f:'pf', it:true, anchor:'middle', fill:melange(c,'#ffffff',.65), max:X-8})
     + tc(X+5, 16, f.nom, 4.4, {f:'pf', w:600, fill:'#1A1A1A', max:CW-X-5-M}) + tc(X+5, 20.4, maj(f.fonction), 1.75, {w:600, ls:0.5, fill:a, max:CW-X-5-M})
     + coord(f, X+5, 31, {lettre:c, quoi:['tel','email','site','adresse'], taille:2, pas:4.2, max:CW-X-5-M-3.4}); },
   verso(f,c,a){ const g = uid(); return dorure(g, a) + fond(PAPIER) + monogramme(f, CW/2, CH/2-4, 8, c, {double:true}) + tc(CW/2, CH/2+10.5, maj(f.societe), 2.6, {anchor:'middle', w:600, ls:1, fill:c, max:LU-10}) + `<rect x="${CW/2-5}" y="${CH/2+13.5}" width="10" height="0.35" fill="url(#${g})"/>`; }},
  {id:'arche', nom:'Arche', metiers:['beaute','restaurant','agriculture'],
   recto(f,c,a){ const g = uid(), x = CW-M-22, w = 22, y = M, h = CH-2*M;
     return dorure(g, a) + fond(PAPIER) + `<path d="M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z" fill="${c}"/>`
     + monogramme(f, x+w/2, y+w/2+4, 6, `url(#${g})`) + tc(x+w/2, y+h-6, maj(f.societe), 1.6, {anchor:'middle', w:600, ls:0.4, fill:'#fff', max:w-5})
     + tc(M, 17, f.nom, 4.6, {f:'pf', w:600, fill:c, max:x-M-4}) + tc(M, 21.4, f.fonction, 2.4, {f:'pf', it:true, fill:a, max:x-M-4})
     + coord(f, M, 31.5, {lettre:a, quoi:['tel','email','site','adresse'], taille:2, pas:4.2, max:x-M-7.5}); },
   verso(f,c,a){ const g = uid(), w = 30, x = CW/2-w/2, y = 9;
     return dorure(g, a) + fond(c) + `<path d="M${x} ${CH}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${CH}" fill="none" stroke="url(#${g})" stroke-width="0.4"/>`
     + monogramme(f, CW/2, y+w/2+3, 7, `url(#${g})`) + tc(CW/2, 42, maj(f.societe), 2.4, {anchor:'middle', w:500, ls:1, fill:'#fff', max:w-3}); }},
];

/* ---------- Créatifs : 20 designs graphiques, tous différents ---------- */
const prenomNom = (f) => { const p = (f.nom||'').replace(/^Dr\.?\s+/,'').split(' '); return [p[0]||'', p.slice(1).join(' ')]; };
const CREATIFS = [
  {nom:'Grande initiale', metiers:['conseil','beaute','informatique'],
   recto(f,c,a){ const ini = (prenomNom(f)[0][0]||'A').toUpperCase();
     return fond('#fff') + tc(CW+4, CH+12, ini, 78, {f:'pf', w:700, anchor:'end', fill:a}).replace('<text','<text fill-opacity=".16"')
     + tc(M, 20, f.nom, 5, {f:'pf', w:600, fill:c, max:52}) + tc(M, 24.6, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:a, max:52})
     + coord(f, M, 35, {lettre:a, quoi:['tel','email','site','adresse'], taille:2, pas:4.1, max:46}); },
   verso(f,c,a){ const ini = (initiales(f)[0]||'A'); return fond(c) + tc(CW/2, CH/2+15, ini, 46, {f:'pf', w:700, anchor:'middle', fill:a}) + tc(CW/2, CH-M, maj(f.societe), 2.2, {anchor:'middle', w:600, ls:1, fill:'#fff', max:LU}); }},
  {nom:'Bauhaus', metiers:['informatique','commerce','btp'],
   recto(f,c,a){ const X = 52;
     return fond('#F4F1EA') + `<rect x="${X}" y="0" width="${CW-X}" height="${CH}" fill="${c}"/><circle cx="${X+16}" cy="17" r="10" fill="${a}"/><path d="M${X} ${CH}A16.5 16.5 0 0 1 ${CW} ${CH}Z" fill="#F4F1EA"/><rect x="${CW-12}" y="31" width="7" height="7" fill="${a}"/>`
     + tc(M, 15, maj(prenomNom(f)[0]), 4.6, {w:700, fill:'#111', max:X-2*M}) + tc(M, 20.5, maj(prenomNom(f)[1]), 4.6, {w:700, fill:c, max:X-2*M}) + tc(M, 25, f.fonction, 2.2, {fill:'#555', max:X-2*M})
     + coord(f, M, 36, {lettre:a, quoi:['tel','email','site'], taille:2, pas:4.2, max:X-M-9}) + tc(M, CH-M, maj(f.societe), 1.9, {w:700, ls:0.5, fill:'#111', max:X-2*M}); },
   verso(f,c,a){ return fond(c) + `<circle cx="22" cy="${CH/2}" r="13" fill="${a}"/><rect x="40" y="${CH/2-13}" width="26" height="26" fill="#F4F1EA"/><path d="M66 ${CH/2+13}L80 ${CH/2+13}L66 ${CH/2-13}Z" fill="${a}"/>` + tc(53, CH/2+1, maj(initiales(f)), 6, {w:700, anchor:'middle', fill:c}); }},
  {nom:'Confettis', metiers:['restaurant','commerce','beaute'],
   recto(f,c,a){ const formes = [[70,8,'t',a],[78,20,'c',c],[62,16,'r',c],[74,33,'s',a],[82,44,'c',a],[64,42,'t',c],[56,6,'c',a],[80,4,'r',a]];
     const d = (x,y,t,col) => t==='c' ? `<circle cx="${x}" cy="${y}" r="2.2" fill="${col}"/>` : t==='t' ? `<path d="M${x} ${y-2.6}L${x+2.6} ${y+2}L${x-2.6} ${y+2}Z" fill="${col}"/>` : t==='r' ? `<rect x="${x-1.8}" y="${y-1.8}" width="3.6" height="3.6" fill="none" stroke="${col}" stroke-width="0.7" transform="rotate(20 ${x} ${y})"/>` : `<path d="M${x-4} ${y}q1 -2 2 0t2 0t2 0t2 0" fill="none" stroke="${col}" stroke-width="0.7"/>`;
     return fond('#fff') + formes.map(z => d(...z)).join('') + tc(M, 17, f.nom, 5, {w:700, fill:c, max:48}) + tc(M, 21.8, f.fonction, 2.5, {fill:a, w:600, max:48})
     + coord(f, M, 33, {lettre:c, quoi:['tel','email','site','adresse'], taille:2, pas:4.2, max:46}); },
   verso(f,c,a){ let s = fond(a); for (let i=0;i<26;i++){ const x=(i*37)%85, y=(i*23)%55; s += i%3 ? `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" fill-opacity=".35"/>` : `<rect x="${x}" y="${y}" width="2.6" height="2.6" fill="${c}" fill-opacity=".5" transform="rotate(${i*17} ${x} ${y})"/>`; }
     return s + `<circle cx="${CW/2}" cy="${CH/2}" r="15" fill="#fff"/>` + tc(CW/2, CH/2+2, maj(f.societe), 2.4, {anchor:'middle', w:700, fill:c, max:26}); }},
  {nom:'Ticket', metiers:['restaurant','transport','commerce'],
   recto(f,c,a){ const X = 60;
     return fond(c) + `<rect x="2" y="2" width="${CW-4}" height="${CH-4}" rx="2" fill="#FBF8F2"/><circle cx="${X}" cy="2" r="3" fill="${c}"/><circle cx="${X}" cy="${CH-2}" r="3" fill="${c}"/><line x1="${X}" y1="6" x2="${X}" y2="${CH-6}" stroke="${c}" stroke-width="0.35" stroke-dasharray="1.2 1"/>`
     + tc(M+2, 15, f.nom, 4.6, {w:700, fill:c, max:X-M-6}) + tc(M+2, 19.5, maj(f.fonction), 1.8, {w:600, ls:0.5, fill:a, max:X-M-6})
     + coord(f, M+2, 31, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.95, pas:4.1, max:X-M-10})
     + `<g transform="rotate(-90 ${(X+CW)/2} ${CH/2})">` + tc((X+CW)/2, CH/2+1.5, maj(f.societe), 3.2, {anchor:'middle', w:700, ls:0.6, fill:c, max:CH-12}) + `</g>`; },
   verso(f,c,a){ return fond(c) + `<rect x="2" y="2" width="${CW-4}" height="${CH-4}" rx="2" fill="none" stroke="${a}" stroke-width="0.4" stroke-dasharray="1.5 1"/>` + tc(CW/2, CH/2-2, maj(f.societe), 4.6, {anchor:'middle', w:700, ls:0.8, fill:'#fff', max:LU-8}) + tc(CW/2, CH/2+4, f.activite, 2.3, {anchor:'middle', fill:a, max:LU-8}); }},
  {nom:'Vertical', metiers:['informatique','beaute','conseil'],
   recto(f,c,a){ return fond('#fff') + `<rect width="16" height="${CH}" fill="${c}"/>` + `<g transform="rotate(-90 8 ${CH/2})">` + tc(8, CH/2+1.8, maj(f.nom), 3.4, {anchor:'middle', w:700, ls:0.6, fill:'#fff', max:CH-8}) + `</g>`
     + tc(22, M+4, maj(f.societe), 2.1, {w:700, ls:0.6, fill:c, max:CW-22-M}) + tc(22, M+8.4, f.fonction, 2.4, {f:'pf', it:true, fill:a, max:CW-22-M})
     + coord(f, 22, 30, {lettre:a, quoi:['tel','email','site','adresse'], taille:2.1, pas:4.6, max:CW-22-M-3.4}); },
   verso(f,c,a){ return fond(a) + `<rect x="${CW-16}" width="16" height="${CH}" fill="${c}"/>` + monogramme(f, 34, CH/2, 9, '#fff'); }},
  {nom:'Trame de points', metiers:['informatique','commerce','auto'],
   recto(f,c,a){ let d = ''; for (let i=0;i<14;i++) for (let j=0;j<10;j++){ const x = CW-2-i*3, y = 2+j*3, r = Math.max(0, 1.2 - (i*0.1 + j*0.08)); if (r>0.1) d += `<circle cx="${x}" cy="${y}" r="${r.toFixed(2)}" fill="${i%2?a:c}"/>`; }
     return fond('#fff') + d + tc(M, 26, f.nom, 5, {w:700, fill:'#111', max:LU-10}) + tc(M, 30.6, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:a, max:LU})
     + coord(f, M, 40, {lettre:c, quoi:['tel','email','site'], taille:2, pas:4.2, max:40}) + tc(M, M+3.4, maj(f.societe), 2, {w:700, ls:0.5, fill:c, max:40}); },
   verso(f,c,a){ let d = fond(c); for (let i=0;i<29;i++) for (let j=0;j<19;j++){ const r = 0.15 + 0.9*Math.max(0, 1 - Math.hypot(i-14, j-9)/14); d += `<circle cx="${1.5+i*2.95}" cy="${1.5+j*2.9}" r="${r.toFixed(2)}" fill="${a}" fill-opacity=".55"/>`; }
     return d + `<rect x="${CW/2-22}" y="${CH/2-6}" width="44" height="12" fill="${c}"/>` + tc(CW/2, CH/2+1.4, maj(f.societe), 3.4, {anchor:'middle', w:700, ls:0.8, fill:'#fff', max:40}); }},
  {nom:'Rayures', metiers:['btp','transport','restaurant'],
   recto(f,c,a){ let r = ''; for (let i=-4;i<30;i++) r += `<path d="M${i*4} 0h2l-12 12h-2z" fill="${i%2?a:c}"/>`;
     return fond('#fff') + `<g clip-path="url(#none)">${r}</g><rect y="12" width="${CW}" height="0.4" fill="${c}"/>`
     + tc(M, 24, f.nom, 4.8, {w:700, fill:c, max:LU}) + tc(M, 28.6, f.fonction, 2.4, {fill:'#555', max:LU})
     + coord(f, M, 38, {lettre:a, quoi:['tel','email'], taille:2.05, pas:4.4, max:36}) + coord(f, 45, 38, {lettre:a, quoi:['site','adresse'], taille:2.05, pas:4.4, max:CW-45-M-3.4}); },
   verso(f,c,a){ let r = ''; for (let i=-10;i<40;i++) r += `<path d="M${i*4} 0h2l-${CH} ${CH}h-2z" fill="${a}" fill-opacity=".9"/>`;
     return fond(c) + r + `<rect x="${M+4}" y="${CH/2-8}" width="${LU-8}" height="16" fill="#fff"/>` + tc(CW/2, CH/2+1.5, maj(f.societe), 3.8, {anchor:'middle', w:700, ls:0.6, fill:c, max:LU-14}); }},
  {nom:'Cible', metiers:['commerce','informatique','auto'],
   recto(f,c,a){ let s = fond('#fff'); [26,21,16,11,6].forEach((r,i) => s += `<circle cx="${CW}" cy="${CH}" r="${r}" fill="${i%2?'#fff':(i===4?a:c)}"/>`);
     return s + tc(M, 15, f.nom, 4.8, {w:700, fill:'#111', max:LU-6}) + tc(M, 19.6, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:a, max:LU-6})
     + coord(f, M, 30, {lettre:c, quoi:['tel','email','site','adresse'], taille:2, pas:4.3, max:44}); },
   verso(f,c,a){ let s = fond(c); [30,25,20,15,10].forEach((r,i) => s += `<circle cx="${CW/2}" cy="${CH/2}" r="${r}" fill="none" stroke="${i%2?a:'#fff'}" stroke-opacity="${i%2?1:.25}" stroke-width="0.4"/>`);
     return s + monogramme(f, CW/2, CH/2, 6.5, a); }},
  {nom:'Mosaïque', metiers:['btp','informatique','agriculture'],
   recto(f,c,a){ let m = ''; const cols = [c, a, melange(c,'#ffffff',.35), melange(a,'#ffffff',.45), '#ffffff'];
     for (let i=0;i<5;i++) for (let j=0;j<8;j++){ const k = (i*7 + j*3 + i*j) % 5; m += `<rect x="${CW-25+i*5}" y="${j*7}" width="5" height="7" fill="${cols[k]}"/>`; }
     return fond('#fff') + m + tc(M, 16, f.nom, 4.6, {w:700, fill:c, max:52}) + tc(M, 20.6, f.fonction, 2.4, {fill:'#555', max:52}) + `<rect x="${M}" y="23.5" width="8" height="0.8" fill="${a}"/>`
     + coord(f, M, 33, {lettre:a, quoi:['tel','email','site','adresse'], taille:2, pas:4.3, max:48}); },
   verso(f,c,a){ let m = ''; const cols = [c, a, melange(c,'#ffffff',.25), melange(a,'#000000',.2)];
     for (let i=0;i<17;i++) for (let j=0;j<11;j++) m += `<rect x="${i*5}" y="${j*5}" width="5" height="5" fill="${cols[(i*5 + j*3 + (i*j)%4) % 4]}"/>`;
     return m + `<rect x="${CW/2-20}" y="${CH/2-7}" width="40" height="14" fill="#fff"/>` + tc(CW/2, CH/2+1.4, maj(f.societe), 3, {anchor:'middle', w:700, ls:0.6, fill:c, max:36}); }},
  {nom:'Tache d’encre', metiers:['beaute','restaurant','agriculture'],
   recto(f,c,a){ return fond('#FBF9F5') + `<path d="M58 6C70 -2 88 4 86 20C85 32 92 40 82 50C72 60 56 52 52 42C47 31 44 15 58 6Z" fill="${a}" fill-opacity=".85"/><path d="M62 12C72 6 84 12 82 24C80 34 84 40 76 46C68 52 58 46 56 38C53 29 52 18 62 12Z" fill="${c}"/>`
     + monogramme(f, 69, 29, 7, '#fff') + tc(M, 18, f.nom, 4.8, {f:'pf', w:600, fill:c, max:44}) + tc(M, 22.6, f.fonction, 2.5, {f:'pf', it:true, fill:a, max:44})
     + coord(f, M, 33, {lettre:c, quoi:['tel','email','site','adresse'], taille:2, pas:4.2, max:42}); },
   verso(f,c,a){ return fond(c) + `<path d="M30 10C45 0 62 8 64 22C66 34 72 44 58 50C44 56 26 48 22 36C18 24 18 18 30 10Z" fill="${a}"/>` + tc(43, 31, maj(f.societe), 2.8, {anchor:'middle', w:700, ls:0.6, fill:'#fff', max:34}); }},
  {nom:'Passe-partout', metiers:['conseil','medical','agriculture'],
   recto(f,c,a){ return fond(c) + `<rect x="4" y="4" width="${CW-8}" height="${CH-8}" fill="#fff"/>`
     + tc(CW/2, 15, maj(f.societe), 2, {anchor:'middle', w:700, ls:0.9, fill:c, max:LU-8}) + tc(CW/2, 26.5, f.nom, 5, {f:'pf', w:600, anchor:'middle', fill:'#111', max:LU-8}) + tc(CW/2, 31, f.fonction, 2.5, {anchor:'middle', fill:a, w:600, max:LU-8})
     + tc(CW/2, 40, [f.tel, f.email].filter(Boolean).join('   ·   '), 2.05, {anchor:'middle', fill:'#444', max:LU-8}) + tc(CW/2, 44.2, f.adresse, 1.95, {anchor:'middle', fill:'#777', max:LU-8}); },
   verso(f,c,a){ return fond('#fff') + `<rect x="4" y="4" width="${CW-8}" height="${CH-8}" fill="${c}"/>` + monogramme(f, CW/2, CH/2-3, 7.5, a) + tc(CW/2, CH/2+10, f.site, 2.2, {anchor:'middle', fill:'#fff', max:LU-10}); }},
  {nom:'Néon', metiers:['informatique','restaurant','beaute'],
   recto(f,c,a){ const g = uid();
     return `<defs><filter id="${g}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="0.7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`
     + fond('#0B0B12') + `<g filter="url(#${g})">` + tc(M, 20, f.nom, 5.4, {w:700, fill:'none', max:LU}).replace('fill="none"', `fill="none" stroke="${a}" stroke-width="0.3"`) + `<rect x="${M}" y="23.4" width="18" height="0.5" fill="${a}"/></g>`
     + tc(M, 29, maj(f.fonction), 1.9, {w:600, ls:0.6, fill:'#fff', max:LU})
     + coord(f, M, 38, {lettre:a, fill:'#d9dbe5', quoi:['tel','email','site'], taille:2.05, pas:4.3, max:LU-8}); },
   verso(f,c,a){ const g = uid();
     return `<defs><filter id="${g}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="0.9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` + fond('#0B0B12')
     + `<g filter="url(#${g})"><rect x="${M+4}" y="${M+4}" width="${LU-8}" height="${CH-2*M-8}" rx="3" fill="none" stroke="${a}" stroke-width="0.4"/>` + tc(CW/2, CH/2+2, maj(f.societe), 4.4, {anchor:'middle', w:700, ls:0.8, fill:'none', max:LU-16}).replace('fill="none"', `fill="none" stroke="${a}" stroke-width="0.25"`) + `</g>`; }},
  {nom:'Diagonale pleine', metiers:['btp','transport','auto'],
   recto(f,c,a){ return fond('#fff') + `<path d="M${CW} 0V${CH}H22Z" fill="${c}"/><path d="M${CW} ${CH*0.55}V${CH}H50Z" fill="${a}"/>`
     + tc(M, 14, f.nom, 4.8, {w:700, fill:c, max:46}) + tc(M, 18.6, maj(f.fonction), 1.85, {w:600, ls:0.5, fill:a, max:46})
     + coord(f, M, 28, {lettre:a, quoi:['tel','email','site'], taille:2, pas:4.2, max:30}) + logo(f, CW-M-11, M, 11, c, c) + tc(CW-M, CH-M, maj(f.societe), 2, {w:700, ls:0.5, anchor:'end', fill:'#fff', max:30}); },
   verso(f,c,a){ return fond(c) + `<path d="M0 ${CH}L${CW} 0V${CH}Z" fill="${a}"/>` + logo(f, CW/2-8, CH/2-12, 16, c, c) + tc(CW/2, CH/2+10, maj(f.societe), 3, {anchor:'middle', w:700, ls:0.6, fill:'#fff', max:LU-10}); }},
  {nom:'Ondes', metiers:['medical','informatique','transport'],
   recto(f,c,a){ let o = ''; for (let i=0;i<9;i++){ const y = 36 + i*2.4; o += `<path d="M0 ${y}C20 ${y-6} 35 ${y+6} 55 ${y}S80 ${y-5} ${CW} ${y+1}" fill="none" stroke="${i%3?c:a}" stroke-opacity="${i%3?.35:1}" stroke-width="0.35"/>`; }
     return fond('#fff') + o + tc(M, 14, f.nom, 4.8, {w:600, fill:c, max:LU-14}) + tc(M, 18.6, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:a, max:LU-14}) + monogramme(f, CW-M-5, M+5, 5, c)
     + tc(M, 27, [f.tel, f.email].filter(Boolean).join('   ·   '), 2.1, {fill:'#333', max:LU}) + tc(M, 31, [f.site, f.adresse].filter(Boolean).join('   ·   '), 1.95, {fill:'#777', max:LU}); },
   verso(f,c,a){ let o = fond(c); for (let i=0;i<22;i++){ const y = 2 + i*2.5; o += `<path d="M0 ${y}C20 ${y-5} 35 ${y+5} 55 ${y}S80 ${y-4} ${CW} ${y+1}" fill="none" stroke="${a}" stroke-opacity=".3" stroke-width="0.3"/>`; }
     return o + `<rect x="${CW/2-22}" y="${CH/2-7}" width="44" height="14" fill="${c}"/>` + tc(CW/2, CH/2+1.3, maj(f.societe), 3.2, {anchor:'middle', w:700, ls:0.8, fill:'#fff', max:40}); }},
  {nom:'Sceau', metiers:['conseil','restaurant','agriculture'],
   recto(f,c,a){ const g = uid(), cx = CW-22, cy = CH/2, r = 13;
     return fond(PAPIER) + `<defs><path id="${g}" d="M${cx-r+2.5} ${cy}a${r-2.5} ${r-2.5} 0 1 1 ${2*(r-2.5)} 0a${r-2.5} ${r-2.5} 0 1 1 -${2*(r-2.5)} 0"/></defs>`
     + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="${r-5.4}" fill="none" stroke="${a}" stroke-width="0.3"/>`
     + `<text font-family="${MS}" font-size="1.9" font-weight="600" letter-spacing="0.7" fill="${a}"><textPath href="#${g}" textLength="${2*Math.PI*(r-2.5)*0.96}">${ESC(maj((f.societe||'')+' · '+(f.activite||'')+' · '))}</textPath></text>`
     + tc(cx, cy+2.4, initiales(f), 6, {f:'pf', w:700, anchor:'middle', fill:'#fff'})
     + tc(M, 18, f.nom, 4.6, {f:'pf', w:600, fill:c, max:cx-r-M-4}) + tc(M, 22.5, f.fonction, 2.4, {f:'pf', it:true, fill:a, max:cx-r-M-4})
     + coord(f, M, 32, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.95, pas:4.1, max:cx-r-M-7}); },
   verso(f,c,a){ const g = uid(), cx = CW/2, cy = CH/2, r = 17;
     return fond(c) + `<defs><path id="${g}" d="M${cx-r+3} ${cy}a${r-3} ${r-3} 0 1 1 ${2*(r-3)} 0a${r-3} ${r-3} 0 1 1 -${2*(r-3)} 0"/></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${a}" stroke-width="0.4"/><circle cx="${cx}" cy="${cy}" r="${r-6.2}" fill="none" stroke="${a}" stroke-width="0.3"/>`
     + `<text font-family="${MS}" font-size="2.2" font-weight="600" letter-spacing="0.8" fill="${a}"><textPath href="#${g}" textLength="${2*Math.PI*(r-3)*0.96}">${ESC(maj((f.societe||'')+' · '+(f.activite||'')+' · '))}</textPath></text>` + tc(cx, cy+2.8, initiales(f), 7.4, {f:'pf', w:700, anchor:'middle', fill:'#fff'}); }},
  {nom:'Étiquette kraft', metiers:['agriculture','restaurant','commerce'],
   recto(f,c,a){ const K = '#D8C3A1';
     return fond(K) + `<rect x="${M}" y="${M}" width="${LU}" height="${CH-2*M}" fill="#FBF8F1" stroke="${c}" stroke-width="0.35"/><circle cx="${CW-M-4}" cy="${M+4}" r="1.3" fill="${K}" stroke="${c}" stroke-width="0.3"/>`
     + tc(M+4, M+9, maj(f.societe), 2.2, {w:700, ls:0.8, fill:c, max:LU-16}) + `<rect x="${M+4}" y="${M+11.5}" width="${LU-8}" height="0.25" fill="${c}"/>`
     + tc(M+4, 26, f.nom, 4.6, {f:'pf', w:600, fill:'#2a2a2a', max:LU-8}) + tc(M+4, 30.4, f.fonction, 2.4, {f:'pf', it:true, fill:a, max:LU-8})
     + coord(f, M+4, 37.5, {lettre:c, quoi:['tel','email'], taille:1.95, pas:4, max:LU-12}); },
   verso(f,c,a){ const K = '#D8C3A1'; return fond(K) + monogramme(f, CW/2, CH/2-3, 9, c, {double:true}) + tc(CW/2, CH/2+12, f.activite, 2.3, {f:'pf', it:true, anchor:'middle', fill:c, max:LU-10}); }},
  {nom:'Aurore', metiers:['beaute','informatique','medical'],
   recto(f,c,a){ const g1 = uid(), g2 = uid();
     return `<defs><radialGradient id="${g1}" cx=".15" cy=".2" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient><radialGradient id="${g2}" cx=".9" cy=".9" r=".8"><stop offset="0" stop-color="${melange(c,'#ffffff',.25)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>`
     + fond(c) + `<rect width="${CW}" height="${CH}" fill="url(#${g1})"/><rect width="${CW}" height="${CH}" fill="url(#${g2})"/>`
     + `<rect x="${M+2}" y="${M+2}" width="${LU-4}" height="${CH-2*M-4}" rx="2.5" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".35" stroke-width="0.25"/>`
     + tc(M+6, 17, f.nom, 4.8, {w:600, fill:'#fff', max:LU-12}) + tc(M+6, 21.4, f.fonction, 2.4, {fill:'#ffffffd9', max:LU-12})
     + coord(f, M+6, 31, {lettre:'#fff', fill:'#fff', quoi:['tel','email','site'], taille:2.05, pas:4.3, max:LU-16}); },
   verso(f,c,a){ const g1 = uid(); return `<defs><radialGradient id="${g1}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><rect width="${CW}" height="${CH}" fill="url(#${g1})"/>` + monogramme(f, CW/2, CH/2-3, 8, '#fff') + tc(CW/2, CH/2+11, maj(f.societe), 2.6, {anchor:'middle', w:600, ls:1, fill:'#fff', max:LU-10}); }},
  {nom:'Typo pleine', metiers:['informatique','btp','commerce'],
   recto(f,c,a){ const [p, n] = prenomNom(f);
     return fond('#fff') + tc(M-0.6, 21, maj(p), 13, {w:700, fill:c, max:LU+1}) + tc(M-0.4, 33, maj(n), 9, {w:300, fill:c, max:LU+1})
     + `<rect x="${M}" y="37" width="${LU}" height="0.6" fill="${a}"/>` + tc(M, 42, maj(f.fonction), 1.8, {w:600, ls:0.5, fill:a, max:LU/2})
     + tc(CW-M, 42, f.tel, 2, {anchor:'end', fill:'#333'}) + tc(M, CH-M, f.email, 2, {fill:'#333', max:LU/2}) + tc(CW-M, CH-M, f.site, 2, {anchor:'end', fill:'#333', max:LU/2-2}); },
   verso(f,c,a){ return fond(c) + tc(M-0.6, CH-M, maj(f.societe), 9, {w:700, fill:a, max:LU+1}) + tc(M, M+3.4, f.activite, 2.1, {fill:'#fff', max:LU}); }},
  {nom:'Grille de points', metiers:['conseil','informatique','btp'],
   recto(f,c,a){ let d = ''; for (let i=0;i<28;i++) for (let j=0;j<18;j++) d += `<circle cx="${1.5+i*3}" cy="${1.5+j*3}" r="0.22" fill="${c}" fill-opacity=".35"/>`;
     return fond('#fff') + d + `<rect x="${M}" y="${M+1}" width="${LU*0.62}" height="22" fill="#fff"/><rect x="${M}" y="${M+1}" width="1" height="22" fill="${a}"/>`
     + tc(M+4, M+9, f.nom, 4.6, {w:700, fill:c, max:LU*0.62-6}) + tc(M+4, M+13.5, maj(f.fonction), 1.8, {w:600, ls:0.5, fill:a, max:LU*0.62-6}) + tc(M+4, M+19.5, maj(f.societe), 1.9, {w:600, ls:0.5, fill:'#555', max:LU*0.62-6})
     + `<rect x="${M}" y="34" width="${LU*0.75}" height="${CH-34-M+1}" fill="#fff"/>` + coord(f, M+1, 38, {lettre:a, quoi:['tel','email','site'], taille:2, pas:4.2, max:LU*0.75-6}); },
   verso(f,c,a){ let d = fond(c); for (let i=0;i<28;i++) for (let j=0;j<18;j++) d += `<circle cx="${1.5+i*3}" cy="${1.5+j*3}" r="0.25" fill="#fff" fill-opacity=".3"/>`;
     return d + monogramme(f, CW/2, CH/2-2, 7, a) + tc(CW/2, CH/2+11, maj(f.societe), 2.4, {anchor:'middle', w:600, ls:1, fill:'#fff', max:LU-10}); }},
  {nom:'Origami', metiers:['transport','btp','informatique'],
   recto(f,c,a){ const t = (p, col) => `<path d="${p}" fill="${col}"/>`;
     return fond('#fff') + t(`M55 0H${CW}V22Z`, c) + t(`M55 0L${CW} 22L70 26Z`, melange(c,'#ffffff',.25)) + t(`M${CW} 22V${CH}L70 26Z`, melange(c,'#000000',.2)) + t(`M70 26L${CW} ${CH}H62Z`, a) + t(`M70 26L62 ${CH}H56Z`, melange(a,'#ffffff',.3))
     + tc(M, 16, f.nom, 4.8, {w:700, fill:c, max:46}) + tc(M, 20.6, maj(f.fonction), 1.85, {w:600, ls:0.5, fill:a, max:46})
     + coord(f, M, 31, {lettre:c, quoi:['tel','email','site','adresse'], taille:2, pas:4.3, max:46}); },
   verso(f,c,a){ const t = (p, col) => `<path d="${p}" fill="${col}"/>`;
     return fond(c) + t(`M0 0H40L0 30Z`, melange(c,'#ffffff',.15)) + t(`M40 0L0 30L30 ${CH}H0V30Z`, melange(c,'#000000',.2)) + t(`M${CW} ${CH}H50L${CW} 25Z`, a) + t(`M${CW} 25L50 ${CH}L60 18Z`, melange(a,'#ffffff',.25))
     + tc(CW/2, CH/2+1.4, maj(f.societe), 3.4, {anchor:'middle', w:700, ls:0.8, fill:'#fff', max:LU-20}); }},
];

/* ---------- Modernes composés : 5 mises en page × 10 décors = 50 designs ---------- */
const DECORS = [
  {nom:'Barre haute', zone:{h:7}, dessin:(c,a) => `<rect width="${CW}" height="3" fill="${c}"/><rect x="${M}" y="3" width="14" height="1.2" fill="${a}"/>`, verso:(c,a) => `<rect y="${CH-4}" width="${CW}" height="4" fill="${a}"/>`},
  {nom:'Barre latérale', zone:{g:9}, dessin:(c,a) => `<rect width="4" height="${CH}" fill="${c}"/><rect x="4" y="${M}" width="1.2" height="14" fill="${a}"/>`, verso:(c,a) => `<rect x="${CW-5}" width="5" height="${CH}" fill="${a}"/>`},
  {nom:'Grand cercle', zone:{d:20}, dessin:(c,a) => `<circle cx="${CW+4}" cy="${CH+4}" r="24" fill="${c}"/><circle cx="${CW+4}" cy="${CH+4}" r="17" fill="${a}"/>`, verso:(c,a) => `<circle cx="0" cy="0" r="22" fill="${a}" fill-opacity=".9"/><circle cx="${CW}" cy="${CH}" r="16" fill="#fff" fill-opacity=".12"/>`},
  {nom:'Coin triangle', zone:{d:18}, dessin:(c,a) => `<path d="M${CW} 0V30L${CW-30} 0Z" fill="${c}"/><path d="M${CW} 30V38L${CW-38} 0H${CW-30}Z" fill="${a}"/>`, verso:(c,a) => `<path d="M0 ${CH}V20L35 ${CH}Z" fill="${a}"/>`},
  {nom:'Bande basse', zone:{b:7}, dessin:(c,a) => `<rect y="${CH-4}" width="${CW}" height="4" fill="${c}"/><rect y="${CH-5.2}" width="${CW*0.35}" height="1.2" fill="${a}"/>`, verso:(c,a) => `<rect width="${CW}" height="4" fill="${a}"/>`},
  {nom:'Cadre fin', zone:{}, dessin:(c,a) => `<rect x="2.5" y="2.5" width="${CW-5}" height="${CH-5}" fill="none" stroke="${c}" stroke-width="0.3"/><rect x="2.5" y="2.5" width="8" height="0.9" fill="${a}"/>`, verso:(c,a) => `<rect x="2.5" y="2.5" width="${CW-5}" height="${CH-5}" fill="none" stroke="${a}" stroke-width="0.35"/>`},
  {nom:'Points d’angle', zone:{d:16}, dessin:(c,a) => { let d=''; for (let i=0;i<6;i++) for (let j=0;j<6;j++) if (i+j<7) d += `<circle cx="${CW-2.5-i*2.6}" cy="${2.5+j*2.6}" r="0.55" fill="${(i+j)%2?a:c}"/>`; return d; }, verso:(c,a) => { let d=''; for (let i=0;i<8;i++) for (let j=0;j<8;j++) if (i+j<9) d += `<circle cx="${2.5+i*2.6}" cy="${CH-2.5-j*2.6}" r="0.6" fill="${a}"/>`; return d; }},
  {nom:'Hachures', zone:{d:18}, dessin:(c,a) => { let d=''; for (let i=0;i<9;i++) d += `<line x1="${CW-20+i*2.5}" y1="${CH}" x2="${CW+i*2.5}" y2="${CH-20}" stroke="${i%3?c:a}" stroke-width="0.35"/>`; return d; }, verso:(c,a) => { let d=''; for (let i=0;i<12;i++) d += `<line x1="${i*2.5-10}" y1="${CH}" x2="${i*2.5+10}" y2="${CH-20}" stroke="${a}" stroke-width="0.35"/>`; return d; }},
  {nom:'Vague basse', zone:{b:9}, dessin:(c,a) => `<path d="M0 ${CH-5}C20 ${CH-11} 45 ${CH} ${CW} ${CH-7}V${CH}H0Z" fill="${c}"/><path d="M0 ${CH-6.2}C20 ${CH-12.2} 45 ${CH-1.2} ${CW} ${CH-8.2}" fill="none" stroke="${a}" stroke-width="0.5"/>`, verso:(c,a) => `<path d="M0 10C25 2 55 16 ${CW} 6V0H0Z" fill="${a}"/>`},
  {nom:'Bloc couleur', zone:{d:22}, dessin:(c,a) => `<rect x="${CW-18}" width="18" height="${CH}" fill="${c}"/><rect x="${CW-18}" y="${CH-12}" width="18" height="12" fill="${a}"/>`, verso:(c,a) => `<rect width="18" height="${CH}" fill="${a}"/>`},
];
const MISES = [
  {nom:'Classique gauche', dessin(f,c,a,z){ const x = M + (z.g||0), l = CW - x - M - (z.d||0), y0 = M + (z.h||0), yb = CH - M - (z.b||0);
    return tc(x, y0+3.4, maj(f.societe), 2, {w:700, ls:0.6, fill:c, max:l}) + tc(x, y0+15, f.nom, 4.6, {w:700, fill:'#111', max:l}) + tc(x, y0+19.4, f.fonction, 2.4, {fill:a, w:600, max:l})
      + coord(f, x, yb-12.6, {lettre:a, quoi:['tel','email','site','adresse'].slice(0, yb-y0 > 36 ? 4 : 3), taille:2, pas:4.2, max:l-3.4}); }},
  {nom:'Centrée', dessin(f,c,a,z){ const x0 = M + (z.g||0), x1 = CW - M - (z.d||0), cx = (x0+x1)/2, l = x1-x0, y0 = M + (z.h||0), yb = CH - M - (z.b||0), cy = (y0+yb)/2;
    return monogramme(f, cx, cy-12, 4.2, c) + tc(cx, cy+1.5, f.nom, 4.6, {w:700, anchor:'middle', fill:'#111', max:l}) + tc(cx, cy+5.6, maj(f.fonction), 1.8, {w:600, ls:0.5, anchor:'middle', fill:a, max:l})
      + tc(cx, cy+12, [f.tel, f.email].filter(Boolean).join('  ·  '), 2, {anchor:'middle', fill:'#444', max:l}) + tc(cx, cy+16, f.adresse, 1.9, {anchor:'middle', fill:'#777', max:l}); }},
  {nom:'Logo à gauche', dessin(f,c,a,z){ const x = M + (z.g||0), l = CW - x - M - (z.d||0), y0 = M + (z.h||0), yb = CH - M - (z.b||0);
    return logo(f, x, y0, 12, c) + tc(x+15, y0+5, f.nom, 4.2, {w:700, fill:'#111', max:l-15}) + tc(x+15, y0+9.2, f.fonction, 2.3, {fill:a, w:600, max:l-15})
      + tc(x, y0+19.5, maj(f.societe), 2, {w:700, ls:0.5, fill:c, max:l}) + coord(f, x, yb-8.4, {lettre:a, quoi:['tel','email','site'], taille:2, pas:4.2, max:l-3.4}); }},
  {nom:'Nom en bas', dessin(f,c,a,z){ const x = M + (z.g||0), l = CW - x - M - (z.d||0), y0 = M + (z.h||0), yb = CH - M - (z.b||0);
    return monogramme(f, x+4.5, y0+4.5, 4.5, c) + coord(f, x+12, y0+2.2, {lettre:a, quoi:['tel','email','site'], taille:1.95, pas:3.9, max:l-16})
      + tc(x, yb-5, f.nom, 5, {f:'pf', w:600, fill:c, max:l}) + tc(x, yb-0.6, maj(f.fonction)+(f.societe?'  ·  '+maj(f.societe):''), 1.75, {w:600, ls:0.4, fill:a, max:l}); }},
  {nom:'Deux colonnes', dessin(f,c,a,z){ const x = M + (z.g||0), x1 = CW - M - (z.d||0), l = x1 - x, mid = x + l*0.48, y0 = M + (z.h||0), yb = CH - M - (z.b||0);
    return tc(x, y0+9, f.nom, 4.4, {w:700, fill:'#111', max:l*0.9}) + tc(x, y0+13.4, maj(f.fonction), 1.8, {w:600, ls:0.5, fill:a, max:l*0.9})
      + `<rect x="${x}" y="${y0+17}" width="${l}" height="0.25" fill="#d8d4cc"/>`
      + tc(x, y0+23, f.tel, 2, {fill:'#333', max:l*0.46}) + tc(x, y0+27, f.email, 2, {fill:'#333', max:l*0.46})
      + tc(mid, y0+23, f.site, 2, {fill:'#333', max:l*0.5}) + tc(mid, y0+27, f.adresse, 1.85, {fill:'#777', max:l*0.52})
      + tc(x, yb, maj(f.societe), 2, {w:700, ls:0.6, fill:c, max:l}); }},
];
const COMPOSES = MISES.flatMap((mi, i) => DECORS.map((de, j) => ({
  nom: mi.nom + ' · ' + de.nom.toLowerCase(), metiers: [['conseil','commerce','transport'],['medical','beaute','agriculture'],['btp','auto','informatique'],['restaurant','beaute','conseil'],['informatique','transport','commerce']][i],
  recto: (f,c,a) => fond('#fff') + de.dessin(c,a) + mi.dessin(f,c,a,de.zone),
  verso: (f,c,a) => fond(c) + de.verso(c,a) + monogramme(f, CW/2, CH/2-4, 7, a) + tc(CW/2, CH/2+9.5, maj(f.societe), 2.6, {anchor:'middle', w:600, ls:1, fill:'#fff', max:LU-10}),
}))).sort((x,y) => 0);

const VERSOS = {
  assorti: {nom:'Assorti', dessin:(f,c,a,d) => d.verso(f,c,a)},
  qr:   {nom:'QR code', dessin:(f,c,a) => { const g = (CW - (26+6+30))/2; return fond(PAPIER) + qrFactice(g, CH/2-13, 26, c) + tc(g+32, CH/2-3, 'Scannez-moi', 4, {f:'pf', w:600, fill:c}) + tc(g+32, CH/2+2, maj('Infos · horaires · contacts'), 1.7, {w:600, ls:0.4, fill:a}) + tc(g+32, CH/2+7, f.site, 2.1, {fill:'#555', max:30}); }},
  arabe:{nom:'Arabe', dessin:(f,c,a) => { const g = uid(), xd = CW-M;
    return dorure(g, a) + fond(PAPIER) + `<rect x="${M}" y="${M}" width="0.45" height="${CH-2*M}" fill="url(#${g})"/>` + monogramme(f, M+7.5, M+5.5, 5, c)
      + txtAr(xd, M+5, f.societe_ar, 3.2, {bold:true, fill:c, max:LU-20}) + txtAr(xd, 27, f.nom_ar, 4.8, {bold:true, max:LU-6}) + txtAr(xd, 32.5, f.fonction_ar, 2.8, {fill:a, bold:true, max:LU-6})
      + `<rect x="${xd-10}" y="35.2" width="10" height="0.3" fill="url(#${g})"/>`
      + coord(f, M+3, 42.5, {lettre:a, quoi:['tel','email'], max:32}) + txtAr(xd, CH-M, f.adresse_ar, 2.3, {fill:'#666', max:38}); }},
  blanc:{nom:'Aucun', dessin:() => fond('#fff') + tc(CW/2, CH/2+1, 'Verso blanc', 3, {anchor:'middle', fill:'#bbb'})},
};

/* ---------- Bibliothèque complète, du plus simple au plus travaillé ---------- */
/* Filtres de style regroupés (30 nov. 2026) : 7 choix au lieu de 14. d.style ne change pas (il sert aux déclinaisons) ; seul le filtre regroupe. */
const STYLES = {tous:'Tous', exception:'Collection Exception', classiques:'Classiques et sobres', elegants:'Élégants', couleur:'Couleur et formes', metier:'À l’image de votre métier', eco:'Pack médical éco'};
const GROUPE_DE = {simple:'classiques', moderne:'classiques', prestige:'elegants', signature:'elegants', sante:'elegants', luxe:'elegants', couleur:'couleur', creatif:'couleur', formes:'couleur', geo:'couleur', identite:'metier'};
const grp = (d) => GROUPE_DE[d.style] || d.style;
/* Modèles qui ressemblent à plus de 80 % à un autre (comparaison des rendus, 30 nov. 2026) : retirés de la galerie, pas du site.
   Ils restent ouverts par lien direct (?modele=), dans les favoris, et dans la galerie d'un sous-métier quand ils lui sont dédiés. */
const MASQUES_GALERIE = new Set(["017", "018", "028", "038", "048", "058", "107", "110", "111", "112", "113", "115", "116", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "150", "151", "152", "153", "154", "155", "156", "157", "158", "159", "160", "161", "162", "163", "164", "165", "166", "167", "168", "169", "170", "171", "172", "173", "174", "175", "176", "177", "178", "179", "180", "181", "182", "183", "184", "185", "186", "187", "188", "189", "190", "191", "192", "193", "194", "195", "196", "197", "198", "199", "200", "201", "202", "204", "206", "208", "209", "210", "211", "212", "213", "214", "226", "256", "259", "261", "264", "277", "319", "393", "416", "418", "420", "421", "428", "429", "435", "438", "442", "443", "444", "450", "452", "453", "454", "455", "456", "457", "458", "459", "460", "462", "463", "464", "465", "466", "467", "468", "469", "470", "472", "474", "476", "479", "481", "482", "484", "485", "486", "487", "488", "489", "490", "491", "492", "493", "494", "495", "496", "497", "498", "499", "500", "501", "502", "503", "504", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "550", "551", "552", "553", "554", "555", "556", "557", "558", "559", "560", "561", "562", "563", "564", "565", "566", "567", "568", "569", "571", "572", "573", "574", "575", "576", "577", "578", "579", "580", "581", "582", "583", "584", "585", "586", "587", "588", "589", "590", "591", "593", "595", "596", "597", "598", "599", "600", "601", "602", "604", "605", "606", "607", "608", "609", "610", "611", "612", "613", "615", "616", "617", "618", "619", "620", "621", "622", "623", "624", "625", "626", "627", "628", "629", "630", "631", "632", "633", "634", "635", "637", "638", "639", "640", "641", "642", "643", "644", "645", "646", "647", "648", "649", "650", "651", "652", "653", "654", "655", "656", "657", "659", "660", "661", "662", "663", "664", "665", "666", "667", "669", "670", "671", "672", "673", "674", "675", "676", "677", "678", "679", "680", "681", "682", "683", "684", "685", "686", "687", "688", "689", "690", "691", "692", "693", "694", "695", "696", "697", "698", "699", "700", "702", "703", "704", "705", "706", "707", "708", "709", "710", "711", "712", "713", "714", "715", "716", "717", "718", "719", "720", "721", "722", "724", "725", "726", "727", "728", "729", "730", "731", "732", "733", "734", "735", "736", "737", "738", "739", "740", "741", "742", "743", "744", "746", "747", "748", "749", "750", "751", "752", "753", "754", "755", "756", "757", "758", "759", "760", "761", "762", "763", "764", "765", "766", "768", "769", "770", "771", "772", "773", "774", "775", "776", "777", "778", "779", "780", "781", "782", "783", "784", "785", "786", "787", "788", "790", "791", "792", "793", "794", "795", "796", "797", "798", "799", "800", "801", "802", "803", "804", "805", "806", "807", "808", "809", "811", "812", "813", "814", "815", "816", "817", "818", "819", "820", "821", "822", "823", "824", "825", "826", "827", "828", "829", "830", "831", "833", "834", "835", "836", "837", "838", "839", "840", "841", "842", "843", "844", "845", "846", "847", "848", "849", "850", "851", "852", "853", "855", "856", "857", "858", "859", "860", "861", "862", "863", "864", "865", "866", "868", "869"]);
const versoSimple = (f,c) => fond(c) + logo(f, CW/2-9, CH/2-13, 18, c, c) + txt(CW/2, CH/2+13, f.societe, 3.4, {bold:true, anchor:'middle', fill:'#fff', ls:0.3, max:LU});
/* ============ Série Signature : 50 designs premium, faisables en offset (aplats, filets ≥ 0,15 mm, deux tons) ============
   Chaque design = un motif dessiné (patrimoine tunisien, haute facture, géométrie, cartographie, métiers)
   + une mise en page de recto + un verso + sa version A4 (en-tête, enveloppe, chemise, bloc-notes, ordonnances…). */
const sr = (seed) => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const f2 = (v) => +v.toFixed(2);
const clipR = (x, y, w, h, inner) => { const g = uid(); return `<defs><clipPath id="${g}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${g})">${inner}</g>`; };
const clipC = (cx, cy, r, inner) => { const g = uid(); return `<defs><clipPath id="${g}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g clip-path="url(#${g})">${inner}</g>`; };
const opa = (o, inner) => `<g opacity="${o}">${inner}</g>`;
const pale = (c, t=.32) => melange(c, '#ffffff', t);
const sombre = (c, t=.35) => melange(c, '#000000', t);
const LW = 0.2;   // filet minimum imprimable confortable en offset

/* ---------- Motifs : m(x, y, w, h, c1, c2, k) — k agrandit le motif (cartes k=1, A4 k≈2,5) ---------- */
const MOTIFS = {
  zellige(x, y, w, h, c1, c2, k=1){ const r = 3.2*k, s = r*1.62; let o = '';
    for (let j=-1; j*s<h+s; j++) for (let i=-1; i*s<w+s; i++) { const cx = x+i*s, cy = y+j*s; const p = [];
      for (let q=0;q<16;q++){ const ang = q*Math.PI/8, rr = q%2 ? r*0.7654 : r; p.push(f2(cx+rr*Math.cos(ang))+' '+f2(cy+rr*Math.sin(ang))); }
      o += `<path d="M${p.join('L')}Z" fill="${c2}" stroke="${c1}" stroke-width="${LW*k}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r*0.32)}" fill="none" stroke="${c1}" stroke-width="${LW*k*1.3}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r*0.1)}" fill="${c1}"/>`;
      o += `<path d="M${f2(cx+s/2)} ${f2(cy+s/2-r*0.42)}L${f2(cx+s/2+r*0.42)} ${f2(cy+s/2)}L${f2(cx+s/2)} ${f2(cy+s/2+r*0.42)}L${f2(cx+s/2-r*0.42)} ${f2(cy+s/2)}Z" fill="${c1}" fill-opacity=".55"/>`; }
    return o; },
  sidi(x, y, w, h, c1, c2, k=1){ const pw = Math.min(w*0.62, h*0.5), ph = h*0.9, px = x+(w-pw)/2, py = y+h-ph, r = pw/2; let o = `<path d="M${px} ${y+h}V${py+r}A${r} ${r} 0 0 1 ${px+pw} ${py+r}V${y+h}Z" fill="${c2}"/>`;
    const st = (cx, cy) => `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${0.42*k}" fill="${c1}"/>`;
    for (let t=0; t<=1.0001; t+=1/14) { const ang = Math.PI*(1+t); o += st(px+r+(r-1.6*k)*Math.cos(ang), py+r+(r-1.6*k)*Math.sin(ang)); }
    for (let yy=py+r; yy<y+h-1; yy+=1.9*k) { o += st(px+1.6*k, yy) + st(px+pw-1.6*k, yy); }
    for (let i=0;i<5;i++) for (let j=0;j<4;j++) { const cx = px+r+(i-2)*2.2*k, cy = py+r+3*k+j*3.2*k+(i%2)*1.6*k; if (cy < y+h-2) o += st(cx, cy); }
    return o + `<path d="M${px-1.2*k} ${y+h}V${py+r}A${r+1.2*k} ${r+1.2*k} 0 0 1 ${px+pw+1.2*k} ${py+r}V${y+h}" fill="none" stroke="${c1}" stroke-width="${0.5*k}"/>`; },
  mergoum(x, y, w, h, c1, c2, k=1){ const b = 3.4*k; let o = '';
    for (let j=0, yy=y; yy<y+h; j++, yy+=b) { const t = j%4;
      if (t===0) for (let xx=x-b; xx<x+w+b; xx+=b) o += `<path d="M${f2(xx)} ${f2(yy+b)}L${f2(xx+b/2)} ${f2(yy)}L${f2(xx+b)} ${f2(yy+b)}Z" fill="${c1}"/>`;
      else if (t===1) o += `<rect x="${x}" y="${f2(yy+b*0.4)}" width="${w}" height="${f2(b*0.2)}" fill="${c2}"/>`;
      else if (t===2) for (let xx=x; xx<x+w+b; xx+=b*1.4) o += `<path d="M${f2(xx)} ${f2(yy+b/2)}l${f2(b*0.5)} ${f2(-b*0.45)}l${f2(b*0.5)} ${f2(b*0.45)}l${f2(-b*0.5)} ${f2(b*0.45)}Z" fill="${c2}"/><circle cx="${f2(xx+b*0.5)}" cy="${f2(yy+b/2)}" r="${f2(b*0.12)}" fill="${c1}"/>`;
      else for (let xx=x; xx<x+w; xx+=b*0.7) o += `<rect x="${f2(xx)}" y="${f2(yy+b*0.3)}" width="${f2(b*0.35)}" height="${f2(b*0.4)}" fill="${c1}"/>`; }
    return o; },
  ciment(x, y, w, h, c1, c2, k=1){ const s = 9*k; let o = '';
    for (let yy=y; yy<y+h; yy+=s) for (let xx=x; xx<x+w; xx+=s) { const m = s/2;
      o += `<rect x="${f2(xx)}" y="${f2(yy)}" width="${f2(s)}" height="${f2(s)}" fill="none" stroke="${c1}" stroke-width="${LW*k}"/>`
        + [[0,0],[s,0],[0,s],[s,s]].map(([dx,dy]) => `<circle cx="${f2(xx+dx)}" cy="${f2(yy+dy)}" r="${f2(m*0.55)}" fill="none" stroke="${c1}" stroke-width="${0.35*k}"/>`).join('')
        + `<path d="M${f2(xx+m)} ${f2(yy+m*0.35)}L${f2(xx+s-m*0.35)} ${f2(yy+m)}L${f2(xx+m)} ${f2(yy+s-m*0.35)}L${f2(xx+m*0.35)} ${f2(yy+m)}Z" fill="${c2}"/><circle cx="${f2(xx+m)}" cy="${f2(yy+m)}" r="${f2(m*0.18)}" fill="${c1}"/>`; }
    return o; },
  moucharabieh(x, y, w, h, c1, c2, k=1){ const s = 4*k; let o = '';
    for (let i=-Math.ceil(h/s); i<Math.ceil(w/s)+1; i++) o += `<line x1="${f2(x+i*s)}" y1="${y}" x2="${f2(x+i*s+h)}" y2="${y+h}" stroke="${c1}" stroke-width="${0.45*k}"/><line x1="${f2(x+i*s+h)}" y1="${y}" x2="${f2(x+i*s)}" y2="${y+h}" stroke="${c1}" stroke-width="${0.45*k}"/>`;
    for (let yy=y; yy<=y+h+s; yy+=s/2) for (let xx=x+((yy-y)/(s/2))%2*(s/2); xx<=x+w+s; xx+=s) o += `<circle cx="${f2(xx)}" cy="${f2(yy)}" r="${f2(0.55*k)}" fill="${c2}"/>`;
    return o; },
  arcades(x, y, w, h, c1, c2, k=1){ const aw = 9*k, n = Math.ceil(w/aw)+1; let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c1}"/>`;
    for (let i=0;i<n;i++){ const ax = x+i*aw+aw*0.15, bw = aw*0.7, top = y+h*0.25, r = bw/2;
      o += `<path d="M${f2(ax)} ${y+h}V${f2(top+r)}Q${f2(ax)} ${f2(top)} ${f2(ax+r)} ${f2(top-r*0.35)}Q${f2(ax+bw)} ${f2(top)} ${f2(ax+bw)} ${f2(top+r)}V${y+h}Z" fill="${c2}"/>`
        + `<rect x="${f2(ax+bw)}" y="${f2(top+r)}" width="${f2(aw*0.3)}" height="${f2(0.5*k)}" fill="${c2}" fill-opacity=".5"/>`; }
    return o; },
  meandre(x, y, w, h, c1, c2, k=1){ const u = 2.4*k; let o = '', d = '';
    for (let xx=x; xx<x+w+4*u; xx+=4*u) d += `M${f2(xx)} ${f2(y+h/2+1.5*u)}h${f2(3*u)}v${f2(-3*u)}h${f2(-2*u)}v${f2(2*u)}h${u}v${-u}`;
    o += `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${f2(0.7*k)}" stroke-dasharray="${f2(0.55*k)} ${f2(0.18*k)}"/>`;
    for (let yy=y+h/2-2.6*u; yy>y-u; yy-=1.2*k) o += `<line x1="${x}" y1="${f2(yy)}" x2="${x+w}" y2="${f2(yy)}" stroke="${c2}" stroke-width="${f2(0.5*k)}" stroke-dasharray="${f2(0.55*k)} ${f2(0.18*k)}" opacity=".45"/>`;
    for (let yy=y+h/2+2.6*u; yy<y+h+u; yy+=1.2*k) o += `<line x1="${x}" y1="${f2(yy)}" x2="${x+w}" y2="${f2(yy)}" stroke="${c2}" stroke-width="${f2(0.5*k)}" stroke-dasharray="${f2(0.55*k)} ${f2(0.18*k)}" opacity=".45"/>`;
    return o; },
  calligraphie(x, y, w, h, c1, c2, k=1, f={}){ const l = [...((f.societe_ar||'') + (f.nom_ar||'').replace(/^د\.\s*/,''))].find(ch => /[\u0621-\u064A]/.test(ch) && !'اأإآء'.includes(ch)) || 'ن';
    return `<text x="${f2(x+w*0.5)}" y="${f2(y+h*0.86)}" font-family="${POLICES.reemkufi}" font-size="${f2(h*1.05)}" text-anchor="middle" fill="${c1}">&#x202B;${ESC(l)}&#x202C;</text>`
      + `<rect x="${f2(x+w*0.12)}" y="${f2(y+h*0.9)}" width="${f2(w*0.76)}" height="${f2(0.4*k)}" fill="${c2}"/>`; },
  jasmin(x, y, w, h, c1, c2, k=1){ const r = sr(7); let o = '';
    for (let i=0;i<Math.ceil(w*h/(60*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, s = (1.6+r()*1.4)*k, rot = r()*72;
      let p = ''; for (let q=0;q<5;q++) p += `<ellipse cx="${f2(cx)}" cy="${f2(cy-s)}" rx="${f2(s*0.48)}" ry="${f2(s)}" transform="rotate(${f2(rot+q*72)} ${f2(cx)} ${f2(cy)})" fill="none" stroke="${c1}" stroke-width="${LW*k}"/>`;
      o += p + `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(s*0.28)}" fill="${c2}"/>`; }
    return o; },
  olivier(x, y, w, h, c1, c2, k=1){ let o = `<path d="M${x} ${f2(y+h*0.85)}C${f2(x+w*0.3)} ${f2(y+h*0.55)} ${f2(x+w*0.6)} ${f2(y+h*0.5)} ${x+w} ${f2(y+h*0.1)}" fill="none" stroke="${c1}" stroke-width="${0.35*k}"/>`;
    const pt = (t) => { const u = 1-t, X = u*u*u*x + 3*u*u*t*(x+w*0.3) + 3*u*t*t*(x+w*0.6) + t*t*t*(x+w), Y = u*u*u*(y+h*0.85) + 3*u*u*t*(y+h*0.55) + 3*u*t*t*(y+h*0.5) + t*t*t*(y+h*0.1); return [X,Y]; };
    for (let i=1;i<18;i++){ const t = i/18, [X,Y] = pt(t), [X2,Y2] = pt(t+0.01), ang = Math.atan2(Y2-Y, X2-X)*180/Math.PI, side = i%2 ? 1 : -1, L = 3.2*k;
      o += `<ellipse cx="${f2(X)}" cy="${f2(Y-side*L*0.5)}" rx="${f2(L*0.28)}" ry="${f2(L*0.55)}" transform="rotate(${f2(ang+side*35)} ${f2(X)} ${f2(Y)})" fill="${c1}" fill-opacity=".85"/>`;
      if (i%4===2) o += `<ellipse cx="${f2(X+side*1.2*k)}" cy="${f2(Y+side*1.6*k)}" rx="${f2(0.75*k)}" ry="${f2(0.95*k)}" fill="${c2}"/>`; }
    return o; },
  guilloche(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.42; let o = '';
    for (let j=0;j<16;j++){ let d = ''; for (let s=0;s<=360;s++){ const t = s*Math.PI/180, rr = R*(0.28+0.045*j+0.07*Math.sin(18*t+j*0.45)+0.025*Math.sin(6*t-j*0.3)); d += (s?'L':'M')+f2(cx+rr*Math.cos(t))+' '+f2(cy+rr*Math.sin(t)); }
      o += `<path d="${d}Z" fill="none" stroke="${j%4===3?c2:c1}" stroke-width="${0.13*k+0.04}"/>`; }
    return o; },
  soleil(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h, R = Math.hypot(w/2,h)*1.05; let o = '';
    for (let i=0;i<36;i++){ const a1 = Math.PI+i*Math.PI/36, a2 = a1+Math.PI/72; if (i%2) continue; o += `<path d="M${f2(cx)} ${f2(cy)}L${f2(cx+R*Math.cos(a1))} ${f2(cy+R*Math.sin(a1))}L${f2(cx+R*Math.cos(a2))} ${f2(cy+R*Math.sin(a2))}Z" fill="${c1}"/>`; }
    for (let r=h*0.3; r<R; r+=h*0.22) o += `<path d="M${f2(cx-r)} ${f2(cy)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(cx+r)} ${f2(cy)}" fill="none" stroke="${c2}" stroke-width="${0.3*k}"/>`;
    return o + `<path d="M${f2(cx-h*0.22)} ${f2(cy)}A${f2(h*0.22)} ${f2(h*0.22)} 0 0 1 ${f2(cx+h*0.22)} ${f2(cy)}Z" fill="${c2}"/>`; },
  marbre(x, y, w, h, c1, c2, k=1){ const r = sr(21); let o = '';
    for (let i=0;i<9;i++){ let px = x - 5, py = y + r()*h, d = `M${f2(px)} ${f2(py)}`;
      while (px < x+w+5) { const nx = px + (6+r()*10)*k, ny = py + (r()-0.5)*9*k; d += `Q${f2((px+nx)/2+(r()-0.5)*4)} ${f2((py+ny)/2+(r()-0.5)*6)} ${f2(nx)} ${f2(ny)}`; px = nx; py = ny; }
      o += `<path d="${d}" fill="none" stroke="${i%3?c1:c2}" stroke-width="${f2((0.15+r()*0.35)*k)}" stroke-linecap="round" opacity="${i%3?.55:.9}"/>`; }
    return o; },
  terrazzo(x, y, w, h, c1, c2, k=1){ const r = sr(33); let o = '';
    for (let i=0;i<Math.ceil(w*h/(9*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, s = (0.4+r()*1.3)*k, n = 3+Math.floor(r()*3); let d = '';
      for (let q=0;q<n;q++){ const ang = q*2*Math.PI/n + r()*0.8, rr = s*(0.6+r()*0.6); d += (q?'L':'M')+f2(cx+rr*Math.cos(ang))+' '+f2(cy+rr*Math.sin(ang)); }
      o += `<path d="${d}Z" fill="${r()<0.55?c1:c2}" fill-opacity="${f2(0.55+r()*0.45)}"/>`; }
    return o; },
  pinstripe(x, y, w, h, c1, c2, k=1){ let o = ''; for (let xx=x; xx<x+w; xx+=1.6*k) o += `<line x1="${f2(xx)}" y1="${y}" x2="${f2(xx)}" y2="${y+h}" stroke="${c1}" stroke-width="${0.15*k+0.02}"/>`;
    for (let xx=x+8*k; xx<x+w; xx+=16*k) o += `<line x1="${f2(xx)}" y1="${y}" x2="${f2(xx)}" y2="${y+h}" stroke="${c2}" stroke-width="${0.3*k}"/>`; return o; },
  rosace(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.46; let o = '';
    [[16,1,c1],[12,0.72,c2],[8,0.46,c1]].forEach(([n,t,col]) => { for (let q=0;q<n;q++) o += `<ellipse cx="${f2(cx)}" cy="${f2(cy-R*t*0.5)}" rx="${f2(R*t*0.16)}" ry="${f2(R*t*0.5)}" transform="rotate(${f2(q*360/n)} ${f2(cx)} ${f2(cy)})" fill="none" stroke="${col}" stroke-width="${0.25*k}"/>`; });
    return o + `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.1)}" fill="${c2}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*1.04)}" fill="none" stroke="${c1}" stroke-width="${0.2*k}"/>`; },
  arabesque(x, y, w, h, c1, c2, k=1){ const A = 2.6*k, L = 10*k; let o = '';
    for (let ym = y + (h < 4*A ? h/2 : 1.6*A); ym < y + h + 2*A; ym += 3.6*A) {
      for (const sgn of [1, -1]) { let d = ''; for (let xx = x - L; xx <= x + w + L; xx += 0.5) d += (d ? 'L' : 'M') + f2(xx) + ' ' + f2(ym + sgn*A*Math.sin((xx - x)*2*Math.PI/L)); o += `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${0.32*k}"/>`; }
      for (let xx = x - L; xx <= x + w + L; xx += L/2) { const sg = Math.round((xx - x)/(L/2)) % 2 ? 1 : -1, px = xx + L/4, py = ym + sg*A;
        o += `<circle cx="${f2(px)}" cy="${f2(py + sg*A*0.55)}" r="${f2(A*0.42)}" fill="none" stroke="${c2}" stroke-width="${0.25*k}"/><circle cx="${f2(px)}" cy="${f2(py + sg*A*0.55)}" r="${f2(A*0.13)}" fill="${c2}"/>`
          + `<ellipse cx="${f2(xx)}" cy="${f2(ym)}" rx="${f2(A*0.22)}" ry="${f2(A*0.5)}" fill="${c2}"/>`; } }
    return o; },
  cubes(x, y, w, h, c1, c2, k=1){ const s = 4*k, hh = s*0.866; let o = ''; const c3 = melange(c1, c2, .5);
    for (let j=-1; j*1.5*s<h+s; j++) for (let i=-1; i*2*hh<w+2*hh; i++){ const cx = x+i*2*hh+(j%2?hh:0), cy = y+j*1.5*s;
      o += `<path d="M${f2(cx)} ${f2(cy)}l${f2(hh)} ${f2(s/2)}l${f2(-hh)} ${f2(s/2)}l${f2(-hh)} ${f2(-s/2)}Z" fill="${c1}"/><path d="M${f2(cx-hh)} ${f2(cy+s/2)}l${f2(hh)} ${f2(s/2)}v${f2(s)}l${f2(-hh)} ${f2(-s/2)}Z" fill="${c2}"/><path d="M${f2(cx+hh)} ${f2(cy+s/2)}l${f2(-hh)} ${f2(s/2)}v${f2(s)}l${f2(hh)} ${f2(-s/2)}Z" fill="${c3}"/>`; }
    return o; },
  seigaiha(x, y, w, h, c1, c2, k=1){ const r = 4.4*k; let o = '';
    for (let j=0; j*r*0.5<h+r; j++) for (let i=-1; i*2*r<w+2*r; i++){ const cx = x+i*2*r+(j%2?r:0), cy = y+j*r*0.5;
      for (let q=4;q>=1;q--) o += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r*q/4)}" fill="${q%2?c1:c2}"/>`; }
    return o; },
  chevrons(x, y, w, h, c1, c2, k=1){ const s = 3*k; let o = '';
    for (let j=0, yy=y-s; yy<y+h+s; j++, yy+=s){ let d = `M${x-s} ${f2(yy)}`; for (let xx=x-s; xx<x+w+s; xx+=2*s) d += `l${f2(s)} ${f2(-s*0.8)}l${f2(s)} ${f2(s*0.8)}`;
      o += `<path d="${d}" fill="none" stroke="${j%3===1?c2:c1}" stroke-width="${f2(s*0.38)}"/>`; }
    return o; },
  opart(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.62, cy = y+h*0.4; let o = ''; const R = Math.hypot(w,h);
    for (let i=0, r=R; r>0.4; i++, r*=0.84) o += `<rect x="${f2(cx-r*(0.5+0.12*Math.sin(i)))}" y="${f2(cy-r*0.5)}" width="${f2(r)}" height="${f2(r)}" transform="rotate(${f2(i*4)} ${f2(cx)} ${f2(cy)})" fill="${i%2?c2:c1}"/>`;
    return o; },
  moire(x, y, w, h, c1, c2, k=1){ let o = ''; for (let i=0, yy=y-4; yy<y+h+4; i++, yy+=1.15*k){ let d = ''; for (let xx=x; xx<=x+w+1; xx+=1) d += (xx===x?'M':'L')+f2(xx)+' '+f2(yy+2.2*k*Math.sin((xx-x)/(5*k)+i*0.35));
    o += `<path d="${d}" fill="none" stroke="${i%7===3?c2:c1}" stroke-width="${0.18*k+0.02}"/>`; } return o; },
  trame(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.75, cy = y+h*0.3, s = 1.7*k, D = Math.hypot(w,h)*0.8; let o = '';
    for (let yy=y; yy<y+h+s; yy+=s) for (let xx=x; xx<x+w+s; xx+=s){ const d = Math.hypot(xx-cx, yy-cy)/D, r = s*0.5*(1-d); if (r>0.12*k) o += `<circle cx="${f2(xx)}" cy="${f2(yy)}" r="${f2(r)}" fill="${d<0.25?c2:c1}"/>`; }
    return o; },
  parquet(x, y, w, h, c1, c2, k=1){ const L = 6*k, t = 1.6*k; let o = '';
    for (let j=-2; j*2*t<h+L; j++) for (let i=-1; i*2*t<w+L; i++){ const bx = x+i*2*t*1.414, by = y+j*2*t*1.414 + (i%2)*t;
      o += `<rect x="${f2(bx)}" y="${f2(by)}" width="${f2(L)}" height="${f2(t)}" transform="rotate(45 ${f2(bx)} ${f2(by)})" fill="${(i+j)%2?c1:c2}" stroke="#fff" stroke-width="${0.12*k}" stroke-opacity=".5"/>`
        + `<rect x="${f2(bx)}" y="${f2(by)}" width="${f2(L)}" height="${f2(t)}" transform="rotate(135 ${f2(bx)} ${f2(by)})" fill="${(i+j)%2?c2:c1}" stroke="#fff" stroke-width="${0.12*k}" stroke-opacity=".5"/>`; }
    return o; },
  argyle(x, y, w, h, c1, c2, k=1){ const dw = 8*k, dh = 12*k; let o = '';
    for (let j=-1; j*dh/2<h+dh; j++) for (let i=-1; i*dw<w+dw; i++){ const cx = x+i*dw+(j%2?dw/2:0), cy = y+j*dh/2;
      o += `<path d="M${f2(cx)} ${f2(cy-dh/2)}L${f2(cx+dw/2)} ${f2(cy)}L${f2(cx)} ${f2(cy+dh/2)}L${f2(cx-dw/2)} ${f2(cy)}Z" fill="${(i+j)%2?c1:'none'}" fill-opacity=".85"/>`; }
    for (let i=-Math.ceil(h/dw)*2; i<w/dw*2+4; i++) o += `<line x1="${f2(x+i*dw/2)}" y1="${y}" x2="${f2(x+i*dw/2+h*dw/dh)}" y2="${y+h}" stroke="${c2}" stroke-width="${0.2*k}" stroke-dasharray="${f2(0.8*k)} ${f2(0.6*k)}"/><line x1="${f2(x+i*dw/2)}" y1="${y}" x2="${f2(x+i*dw/2-h*dw/dh)}" y2="${y+h}" stroke="${c2}" stroke-width="${0.2*k}" stroke-dasharray="${f2(0.8*k)} ${f2(0.6*k)}"/>`;
    return o; },
  spirale(x, y, w, h, c1, c2, k=1){ let X = x, Y = y, W = w, H = Math.min(h, w/1.618); let o = '', d = '';
    for (let i=0;i<9;i++){ const s = Math.min(W, H), dir = i%4; let sx, sy, ax, ay, bx, by;
      if (dir===0){ sx=X; sy=Y; ax=X; ay=Y+s; bx=X+s; by=Y; X+=s; W-=s; }
      else if (dir===1){ sx=X+W-s; sy=Y; ax=X+W-s; ay=Y; bx=X+W; by=Y+s; Y+=s; H-=s; }
      else if (dir===2){ sx=X+W-s; sy=Y+H-s; ax=X+W; ay=Y+H-s; bx=X+W-s; by=Y+H; W-=s; }
      else { sx=X; sy=Y+H-s; ax=X+s; ay=Y+H; bx=X; by=Y+H-s; H-=s; }
      o += `<rect x="${f2(sx)}" y="${f2(sy)}" width="${f2(s)}" height="${f2(s)}" fill="none" stroke="${c1}" stroke-width="${LW*k}"/>`;
      d += (i?'':'M'+f2(ax)+' '+f2(ay)) + `A${f2(s)} ${f2(s)} 0 0 1 ${f2(bx)} ${f2(by)}`; }
    return o + `<path d="${d}" fill="none" stroke="${c2}" stroke-width="${0.45*k}"/>`; },
  prisme(x, y, w, h, c1, c2, k=1){ const r = sr(5), s = 8*k, P = []; let o = '';
    for (let j=0; j<=Math.ceil(h/s)+1; j++){ P[j] = []; for (let i=0; i<=Math.ceil(w/s)+1; i++) P[j][i] = [x+i*s+(r()-0.5)*s*0.6, y+j*s+(r()-0.5)*s*0.6]; }
    for (let j=0;j<P.length-1;j++) for (let i=0;i<P[j].length-1;i++){ const A=P[j][i], B=P[j][i+1], C=P[j+1][i], D=P[j+1][i+1];
      [[A,B,D],[A,D,C]].forEach((T,q) => { const t = r(); o += `<path d="M${T.map(p=>f2(p[0])+' '+f2(p[1])).join('L')}Z" fill="${melange(c1, c2, t*0.8)}" stroke="${melange(c1,'#ffffff',.2)}" stroke-width="${0.1*k}"/>`; }); }
    return o; },
  topo(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.7, cy = y+h*0.35; let o = '';
    for (let n=1;n<22;n++){ let d = ''; const R = n*2.4*k; for (let s=0;s<=72;s++){ const t = s*Math.PI/36, rr = R*(1+0.18*Math.sin(3*t+n*0.4)+0.08*Math.sin(5*t-n*0.3)); d += (s?'L':'M')+f2(cx+rr*Math.cos(t))+' '+f2(cy+rr*0.8*Math.sin(t)); }
      o += `<path d="${d}Z" fill="none" stroke="${n%5===0?c2:c1}" stroke-width="${f2((n%5===0?0.35:0.18)*k)}"/>`; }
    return o; },
  constellation(x, y, w, h, c1, c2, k=1){ const r = sr(11); let o = '', pts = [];
    for (let i=0;i<Math.ceil(w*h/(14*k*k));i++){ const px = x+r()*w, py = y+r()*h, s = (r()<0.85 ? 0.18 : 0.45)*k; o += `<circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(s)}" fill="${c1}"/>`; }
    for (let i=0;i<7;i++) pts.push([x+w*(0.15+i*0.12)+(r()-0.5)*w*0.08, y+h*(0.3+0.4*r())]);
    o += `<path d="M${pts.map(p=>f2(p[0])+' '+f2(p[1])).join('L')}" fill="none" stroke="${c2}" stroke-width="${0.18*k}"/>` + pts.map(p => `<circle cx="${f2(p[0])}" cy="${f2(p[1])}" r="${f2(0.7*k)}" fill="${c2}"/>`).join('');
    return o + `<circle cx="${f2(x+w*0.5)}" cy="${f2(y+h*0.5)}" r="${f2(Math.min(w,h)*0.62)}" fill="none" stroke="${c1}" stroke-width="${0.12*k}" stroke-dasharray="${f2(0.4*k)} ${f2(0.8*k)}"/>`; },
  plan(x, y, w, h, c1, c2, k=1){ let o = ''; const s = 2*k;
    for (let xx=x; xx<=x+w; xx+=s) o += `<line x1="${f2(xx)}" y1="${y}" x2="${f2(xx)}" y2="${y+h}" stroke="${c1}" stroke-width="${Math.round((xx-x)/s)%5?0.1*k:0.22*k}" opacity=".7"/>`;
    for (let yy=y; yy<=y+h; yy+=s) o += `<line x1="${x}" y1="${f2(yy)}" x2="${x+w}" y2="${f2(yy)}" stroke="${c1}" stroke-width="${Math.round((yy-y)/s)%5?0.1*k:0.22*k}" opacity=".7"/>`;
    const bx = x+w*0.25, by = y+h*0.22, bw = w*0.5, bh = h*0.5;
    o += `<path d="M${f2(bx)} ${f2(by)}h${f2(bw)}v${f2(bh)}h${f2(-bw*0.4)}v${f2(-bh*0.35)}h${f2(-bw*0.6)}Z" fill="none" stroke="${c2}" stroke-width="${0.45*k}"/><path d="M${f2(bx+bw*0.6)} ${f2(by+bh)}a${f2(bw*0.18)} ${f2(bw*0.18)} 0 0 1 ${f2(bw*0.18)} ${f2(-bw*0.18)}" fill="none" stroke="${c2}" stroke-width="${0.2*k}"/>`;
    o += `<path d="M${f2(bx)} ${f2(by-3*k)}h${f2(bw)}M${f2(bx)} ${f2(by-4*k)}v${f2(2*k)}M${f2(bx+bw)} ${f2(by-4*k)}v${f2(2*k)}" stroke="${c2}" stroke-width="${0.18*k}"/>`;
    return o; },
  ville(x, y, w, h, c1, c2, k=1){ const r = sr(17); let o = '';
    for (let i=0;i<14;i++){ const vert = i%2, p = r(); o += vert ? `<line x1="${f2(x+p*w)}" y1="${y}" x2="${f2(x+p*w+(r()-0.5)*8)}" y2="${y+h}" stroke="${c1}" stroke-width="${f2((r()<0.3?0.9:0.35)*k)}"/>` : `<line x1="${x}" y1="${f2(y+p*h)}" x2="${x+w}" y2="${f2(y+p*h+(r()-0.5)*8)}" stroke="${c1}" stroke-width="${f2((r()<0.3?0.9:0.35)*k)}"/>`; }
    o += `<path d="M${x} ${f2(y+h*0.8)}C${f2(x+w*0.3)} ${f2(y+h*0.6)} ${f2(x+w*0.5)} ${f2(y+h)} ${x+w} ${f2(y+h*0.7)}" fill="none" stroke="${c1}" stroke-width="${f2(2.2*k)}" opacity=".35"/>`;
    const px = x+w*0.58, py = y+h*0.45, s = 2.6*k;
    return o + `<path d="M${f2(px)} ${f2(py)}c${f2(-s)} ${f2(-s*1.2)} ${f2(-s)} ${f2(-s*2.6)} 0 ${f2(-s*2.6)}s${f2(s)} ${f2(s*1.4)} 0 ${f2(s*2.6)}Z" fill="${c2}"/><circle cx="${f2(px)}" cy="${f2(py-s*1.75)}" r="${f2(s*0.32)}" fill="#fff"/>`; },
  circuit(x, y, w, h, c1, c2, k=1){ const r = sr(23); let o = '';
    for (let i=0;i<Math.ceil(w*h/(55*k*k));i++){ let px = x+r()*w, py = y+r()*h, d = `M${f2(px)} ${f2(py)}`;
      for (let s=0;s<3;s++){ const L = (3+r()*8)*k; if (s%2) { const sg = r()<0.5?-1:1; px += L*0.7*sg; py += L*0.7; } else px += (r()<0.5?-1:1)*L; d += `L${f2(px)} ${f2(py)}`; }
      o += `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${0.3*k}"/><circle cx="${f2(px)}" cy="${f2(py)}" r="${f2(0.7*k)}" fill="none" stroke="${c2}" stroke-width="${0.3*k}"/>`; }
    return o; },
  onde(x, y, w, h, c1, c2, k=1){ const r = sr(9), bw = 0.9*k; let o = '';
    for (let xx=x; xx<x+w; xx+=bw*1.8){ const t = (xx-x)/w, env = Math.sin(t*Math.PI)*(0.35+0.65*Math.abs(Math.sin(t*9))), hh = Math.max(0.6*k, env*h*0.85*(0.6+r()*0.4));
      o += `<rect x="${f2(xx)}" y="${f2(y+(h-hh)/2)}" width="${f2(bw)}" height="${f2(hh)}" rx="${f2(bw/2)}" fill="${t>0.42&&t<0.58?c2:c1}"/>`; }
    return o; },
  ecg(x, y, w, h, c1, c2, k=1){ const ym = y+h*0.55, u = 4*k; let d = `M${x} ${f2(ym)}`, xx = x;
    while (xx < x+w) { d += `H${f2(xx+u*2)}l${f2(u*0.4)} ${f2(-h*0.08)}l${f2(u*0.4)} ${f2(h*0.08)}h${f2(u*0.5)}l${f2(u*0.3)} ${f2(h*0.12)}l${f2(u*0.45)} ${f2(-h*0.5)}l${f2(u*0.45)} ${f2(h*0.62)}l${f2(u*0.3)} ${f2(-h*0.24)}h${f2(u*0.8)}q${f2(u*0.6)} ${f2(-h*0.18)} ${f2(u*1.2)} 0`; xx += u*7.2; }
    let g = ''; for (let gx=x; gx<x+w; gx+=1.5*k) g += `<line x1="${f2(gx)}" y1="${y}" x2="${f2(gx)}" y2="${y+h}" stroke="${c1}" stroke-width="${0.08*k+0.04}" opacity=".35"/>`;
    for (let gy=y; gy<y+h; gy+=1.5*k) g += `<line x1="${x}" y1="${f2(gy)}" x2="${x+w}" y2="${f2(gy)}" stroke="${c1}" stroke-width="${0.08*k+0.04}" opacity=".35"/>`;
    return g + `<path d="${d}" fill="none" stroke="${c2}" stroke-width="${0.5*k}" stroke-linejoin="round"/>`; },
  molecule(x, y, w, h, c1, c2, k=1){ const s = 4.2*k; let o = ''; const hex = (cx, cy) => { let p = []; for (let q=0;q<6;q++){ const a = Math.PI/6+q*Math.PI/3; p.push([cx+s*Math.cos(a), cy+s*Math.sin(a)]); } return p; };
    const centres = []; for (let i=0;i<Math.ceil(w/(s*1.73))+1;i++) centres.push([x+i*s*1.73, y+h/2+(i%2?s*0.9:-s*0.9)*0.55]);
    centres.forEach(([cx,cy],i) => { const p = hex(cx,cy); o += `<path d="M${p.map(q=>f2(q[0])+' '+f2(q[1])).join('L')}Z" fill="none" stroke="${c1}" stroke-width="${0.3*k}"/>`; if (i%2===0) o += `<path d="M${f2(p[0][0])} ${f2(p[0][1])}L${f2(p[0][0])} ${f2(p[0][1]+s*0.9)}" stroke="${c1}" stroke-width="${0.3*k}"/><circle cx="${f2(p[0][0])}" cy="${f2(p[0][1]+s*1.1)}" r="${f2(0.8*k)}" fill="${c2}"/>`;
      p.forEach((q,j) => { if (j%2===i%2) o += `<circle cx="${f2(q[0])}" cy="${f2(q[1])}" r="${f2(0.45*k)}" fill="${c1}"/>`; }); });
    return o; },
  boussole(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.44; let o = '';
    for (let q=0;q<16;q++){ const a = q*Math.PI/8 - Math.PI/2, L = q%4===0 ? R : q%2===0 ? R*0.7 : R*0.45, b = 0.11*R*(q%4===0?1:0.7), al = a+Math.PI/2;
      o += `<path d="M${f2(cx+L*Math.cos(a))} ${f2(cy+L*Math.sin(a))}L${f2(cx+b*Math.cos(al))} ${f2(cy+b*Math.sin(al))}L${f2(cx-b*Math.cos(al))} ${f2(cy-b*Math.sin(al))}Z" fill="${q%4===0?c2:c1}"/>`; }
    for (let t=0;t<72;t++){ const a = t*Math.PI/36, r1 = R*1.08, r2 = R*(t%6?1.13:1.2); o += `<line x1="${f2(cx+r1*Math.cos(a))}" y1="${f2(cy+r1*Math.sin(a))}" x2="${f2(cx+r2*Math.cos(a))}" y2="${f2(cy+r2*Math.sin(a))}" stroke="${c1}" stroke-width="${0.15*k+0.03}"/>`; }
    return o + `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*1.08)}" fill="none" stroke="${c1}" stroke-width="${0.2*k}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.06)}" fill="${c2}"/>`
      + tc(cx, cy-R*1.28, 'N', R*0.18, {w:700, anchor:'middle', fill:c2}); },
  gps(x, y, w, h, c1, c2, k=1){ let o = ''; const cx = x+w*0.5, cy = y+h*1.6, R0 = h*1.3;
    for (let i=0;i<9;i++){ const R = R0 + i*3*k; o += `<path d="M${f2(cx-R)} ${f2(cy)}A${f2(R)} ${f2(R*0.9)} 0 0 1 ${f2(cx+R)} ${f2(cy)}" fill="none" stroke="${c1}" stroke-width="${0.18*k}"/>`; }
    for (let i=-6;i<=6;i++) o += `<path d="M${f2(cx)} ${f2(y+h*2)}Q${f2(cx+i*w*0.09)} ${f2(y+h*0.5)} ${f2(cx+i*w*0.14)} ${f2(y-2)}" fill="none" stroke="${c1}" stroke-width="${0.15*k}"/>`;
    return o + `<circle cx="${f2(x+w*0.62)}" cy="${f2(y+h*0.42)}" r="${f2(1.2*k)}" fill="${c2}"/><circle cx="${f2(x+w*0.62)}" cy="${f2(y+h*0.42)}" r="${f2(2.6*k)}" fill="none" stroke="${c2}" stroke-width="${0.25*k}"/>`; },
  engrenages(x, y, w, h, c1, c2, k=1){ const gear = (cx, cy, R, n, col, rot=0) => { let d = ''; for (let q=0;q<n*4;q++){ const a = rot + q*Math.PI*2/(n*4), rr = (q%4<2) ? R : R*0.82; d += (q?'L':'M')+f2(cx+rr*Math.cos(a))+' '+f2(cy+rr*Math.sin(a)); }
      return `<path d="${d}Z" fill="${col}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.32)}" fill="#fff"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.55)}" fill="none" stroke="#fff" stroke-width="${f2(R*0.05)}" opacity=".5"/>`; };
    const R = Math.min(w,h)*0.36; return gear(x+w*0.38, y+h*0.45, R, 12, c1) + gear(x+w*0.38+R*1.55, y+h*0.45+R*0.62, R*0.62, 8, c2, 0.2) + gear(x+w*0.38-R*0.9, y+h*0.45+R*1.15, R*0.45, 6, c2, 0.1); },
  route(x, y, w, h, c1, c2, k=1){ const p = `M${f2(x-2)} ${f2(y+h*0.95)}C${f2(x+w*0.35)} ${f2(y+h*0.9)} ${f2(x+w*0.5)} ${f2(y+h*0.15)} ${f2(x+w+2)} ${f2(y+h*0.1)}`;
    return `<path d="${p}" fill="none" stroke="${c1}" stroke-width="${f2(9*k)}" stroke-linecap="butt"/><path d="${p}" fill="none" stroke="${c2}" stroke-width="${f2(0.45*k)}" stroke-dasharray="${f2(2.2*k)} ${f2(1.6*k)}"/>`
      + `<path d="${p}" fill="none" stroke="#fff" stroke-width="${f2(7.6*k)}" stroke-opacity=".0"/>`; },
  briques(x, y, w, h, c1, c2, k=1){ const bw = 6*k, bh = 2.6*k; let o = '';
    for (let j=0, yy=y; yy<y+h; j++, yy+=bh) for (let xx=x-(j%2?bw/2:0); xx<x+w; xx+=bw) o += `<rect x="${f2(xx+0.25*k)}" y="${f2(yy+0.25*k)}" width="${f2(bw-0.5*k)}" height="${f2(bh-0.5*k)}" fill="${(Math.floor(xx*7+j*3))%5===0?c2:c1}"/>`;
    return o; },
  ble(x, y, w, h, c1, c2, k=1){ let o = ''; const epi = (bx, by, H, ang) => { let s = `<g transform="rotate(${ang} ${f2(bx)} ${f2(by)})"><line x1="${f2(bx)}" y1="${f2(by)}" x2="${f2(bx)}" y2="${f2(by-H)}" stroke="${c1}" stroke-width="${0.3*k}"/>`;
      for (let i=0;i<7;i++){ const yy = by-H*0.45-i*H*0.075; s += `<ellipse cx="${f2(bx-0.9*k)}" cy="${f2(yy)}" rx="${f2(0.55*k)}" ry="${f2(1.2*k)}" transform="rotate(-25 ${f2(bx-0.9*k)} ${f2(yy)})" fill="${c1}"/><ellipse cx="${f2(bx+0.9*k)}" cy="${f2(yy)}" rx="${f2(0.55*k)}" ry="${f2(1.2*k)}" transform="rotate(25 ${f2(bx+0.9*k)} ${f2(yy)})" fill="${c1}"/><line x1="${f2(bx+0.9*k)}" y1="${f2(yy-1*k)}" x2="${f2(bx+2.2*k)}" y2="${f2(yy-4*k)}" stroke="${c2}" stroke-width="${0.12*k+0.03}"/>`; }
      return s + `</g>`; };
    const n = Math.max(3, Math.round(w/(6*k))); for (let i=0;i<n;i++) o += epi(x+w*(i+0.5)/n, y+h, h*0.95, (i-(n-1)/2)*7); return o; },
  codebarre(x, y, w, h, c1, c2, k=1){ const r = sr(41); let o = '', xx = x;
    while (xx < x+w-1) { const bw = [0.25,0.5,0.75,1][Math.floor(r()*4)]*k; o += `<rect x="${f2(xx)}" y="${y}" width="${f2(bw)}" height="${f2(h*0.82)}" fill="${c1}"/>`; xx += bw + [0.25,0.5,0.75][Math.floor(r()*3)]*k; }
    return o + `<rect x="${f2(x+w*0.38)}" y="${f2(y+h*0.82)}" width="${f2(w*0.24)}" height="${f2(h*0.18)}" fill="${c2}"/>`; },
  ondes(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.55, cy = y+h*0.5; let o = '';
    for (let i=1;i<16;i++) o += `<ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(i*2.4*k)}" ry="${f2(i*1.1*k)}" fill="none" stroke="${i%4===0?c2:c1}" stroke-width="${f2((0.35-i*0.012)*k)}"/>`;
    return o + `<path d="M${f2(cx)} ${f2(cy-5.5*k)}c${f2(-1.8*k)} ${f2(2.4*k)} ${f2(-2.6*k)} ${f2(3.6*k)} ${f2(-2.6*k)} ${f2(4.8*k)}a${f2(2.6*k)} ${f2(2.6*k)} 0 0 0 ${f2(5.2*k)} 0c0 ${f2(-1.2*k)} ${f2(-0.8*k)} ${f2(-2.4*k)} ${f2(-2.6*k)} ${f2(-4.8*k)}Z" fill="${c2}"/>`; },
  coupe(x, y, w, h, c1, c2, k=1){ const yy = y+h/2; return `<line x1="${x}" y1="${f2(yy)}" x2="${x+w}" y2="${f2(yy)}" stroke="${c1}" stroke-width="${0.3*k}" stroke-dasharray="${f2(1.4*k)} ${f2(0.9*k)}"/>`
      + `<g transform="translate(${f2(x+w*0.25)} ${f2(yy)})"><circle cx="${f2(-3*k)}" cy="${f2(-1.6*k)}" r="${f2(1.2*k)}" fill="none" stroke="${c2}" stroke-width="${0.35*k}"/><circle cx="${f2(-3*k)}" cy="${f2(1.6*k)}" r="${f2(1.2*k)}" fill="none" stroke="${c2}" stroke-width="${0.35*k}"/><path d="M${f2(-2*k)} ${f2(-1*k)}L${f2(4*k)} ${f2(1.2*k)}M${f2(-2*k)} ${f2(1*k)}L${f2(4*k)} ${f2(-1.2*k)}" stroke="${c2}" stroke-width="${0.35*k}"/></g>`; },
  assiette(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w*0.3, h*0.42);
    return `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="none" stroke="${c1}" stroke-width="${0.35*k}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.72)}" fill="none" stroke="${c1}" stroke-width="${0.2*k}"/>`
      + `<path d="M${f2(cx-R*1.35)} ${f2(cy-R*0.8)}v${f2(R*0.55)}M${f2(cx-R*1.47)} ${f2(cy-R*0.8)}v${f2(R*0.45)}q0 ${f2(R*0.12)} ${f2(R*0.12)} ${f2(R*0.12)}q${f2(R*0.12)} 0 ${f2(R*0.12)} ${f2(-R*0.12)}v${f2(-R*0.45)}M${f2(cx-R*1.35)} ${f2(cy-R*0.25)}v${f2(R*1.05)}" fill="none" stroke="${c2}" stroke-width="${0.3*k}" stroke-linecap="round"/>`
      + `<path d="M${f2(cx+R*1.35)} ${f2(cy+R*0.8)}V${f2(cy-R*0.8)}q${f2(R*0.22)} ${f2(R*0.2)} ${f2(R*0.2)} ${f2(R*0.75)}h${f2(-R*0.2)}" fill="none" stroke="${c2}" stroke-width="${0.3*k}" stroke-linecap="round"/>`; },
  feuillage(x, y, w, h, c1, c2, k=1){ const r = sr(13); let o = '';
    for (let i=0;i<Math.ceil(w*h/(40*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, L = (4+r()*4)*k, rot = r()*360;
      o += `<g transform="rotate(${f2(rot)} ${f2(cx)} ${f2(cy)})"><path d="M${f2(cx)} ${f2(cy-L/2)}Q${f2(cx+L*0.4)} ${f2(cy)} ${f2(cx)} ${f2(cy+L/2)}Q${f2(cx-L*0.4)} ${f2(cy)} ${f2(cx)} ${f2(cy-L/2)}Z" fill="${r()<0.7?c1:c2}"/><line x1="${f2(cx)}" y1="${f2(cy-L/2)}" x2="${f2(cx)}" y2="${f2(cy+L/2)}" stroke="#fff" stroke-width="${0.12*k+0.03}" opacity=".6"/></g>`; }
    return o; },
  pli(x, y, w, h, c1, c2, k=1){ return `<path d="M${x} ${y}H${f2(x+w*0.55)}L${f2(x+w*0.35)} ${y+h}H${x}Z" fill="${c1}"/><path d="M${f2(x+w*0.55)} ${y}L${f2(x+w*0.35)} ${y+h}H${f2(x+w*0.7)}Z" fill="${melange(c1,'#ffffff',.22)}"/><path d="M${f2(x+w*0.55)} ${y}H${x+w}V${f2(y+h*0.4)}Z" fill="${melange(c1,'#000000',.25)}"/><path d="M${x+w} ${f2(y+h*0.4)}L${f2(x+w*0.55)} ${y}L${f2(x+w*0.7)} ${y+h}H${x+w}Z" fill="${c2}"/>`; },
  sceau(x, y, w, h, c1, c2, k=1, f={}){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.44; let d = '';
    for (let s=0;s<=360;s+=3){ const t = s*Math.PI/180, rr = R*(1+0.045*Math.sin(24*t)); d += (s?'L':'M')+f2(cx+rr*Math.cos(t))+' '+f2(cy+rr*Math.sin(t)); }
    const g = uid(), rt = R*0.72;
    return `<path d="${d}Z" fill="${c1}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.86)}" fill="none" stroke="${c2}" stroke-width="${0.25*k}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.56)}" fill="none" stroke="${c2}" stroke-width="${0.2*k}"/>`
      + `<defs><path id="${g}" d="M${f2(cx-rt)} ${f2(cy)}a${f2(rt)} ${f2(rt)} 0 1 1 ${f2(2*rt)} 0a${f2(rt)} ${f2(rt)} 0 1 1 ${f2(-2*rt)} 0"/></defs><text font-family="${MS}" font-size="${f2(R*0.14)}" font-weight="600" letter-spacing="${f2(R*0.04)}" fill="${c2}"><textPath href="#${g}" textLength="${f2(2*Math.PI*rt*0.97)}">${ESC(maj((f.societe||'')+' · '+(f.activite||'')+' · '))}</textPath></text>`
      + tc(cx, cy+R*0.16, initiales(f), R*0.46, {f:'pf', w:700, anchor:'middle', fill:c2}); },
  initiales(x, y, w, h, c1, c2, k=1, f={}){ return `<text x="${f2(x+w*0.5)}" y="${f2(y+h*0.82)}" font-family="${PF}" font-weight="700" font-size="${f2(h*0.95)}" text-anchor="middle" fill="none" stroke="${c1}" stroke-width="${0.3*k}" letter-spacing="${f2(-h*0.04)}">${ESC(initiales(f))}</text>`
      + `<text x="${f2(x+w*0.5+0.9*k)}" y="${f2(y+h*0.82+0.9*k)}" font-family="${PF}" font-weight="700" font-size="${f2(h*0.95)}" text-anchor="middle" fill="none" stroke="${c2}" stroke-width="${0.15*k+0.03}" letter-spacing="${f2(-h*0.04)}">${ESC(initiales(f))}</text>`; },
  grave(x, y, w, h, c1, c2, k=1){ const m = 2*k, cr = (cx, cy, sx, sy) => `<path d="M${f2(cx)} ${f2(cy+sy*6*k)}V${f2(cy)}H${f2(cx+sx*6*k)}" fill="none" stroke="${c2}" stroke-width="${0.35*k}"/><path d="M${f2(cx+sx*1.5*k)} ${f2(cy+sy*1.5*k)}c${f2(sx*2.5*k)} 0 ${f2(sx*2.5*k)} ${f2(sy*2.5*k)} 0 ${f2(sy*2.5*k)}c${f2(-sx*1.2*k)} 0 ${f2(-sx*1.2*k)} ${f2(-sy*1.2*k)} 0 ${f2(-sy*1.2*k)}" fill="none" stroke="${c2}" stroke-width="${0.2*k}"/>`;
    return `<rect x="${f2(x+m)}" y="${f2(y+m)}" width="${f2(w-2*m)}" height="${f2(h-2*m)}" fill="none" stroke="${c1}" stroke-width="${0.35*k}"/><rect x="${f2(x+m*1.6)}" y="${f2(y+m*1.6)}" width="${f2(w-3.2*m)}" height="${f2(h-3.2*m)}" fill="none" stroke="${c1}" stroke-width="${0.15*k+0.03}"/>`
      + cr(x+m*2.2, y+m*2.2, 1, 1) + cr(x+w-m*2.2, y+m*2.2, -1, 1) + cr(x+m*2.2, y+h-m*2.2, 1, -1) + cr(x+w-m*2.2, y+h-m*2.2, -1, -1); },
  kufi(x, y, w, h, c1, c2, k=1){ const u = 1.6*k; let o = ''; const M2 = [[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,1,1,1,0,1],[1,0,1,0,1,0,1],[1,0,1,0,0,0,1],[1,0,1,1,1,1,1],[1,0,0,0,0,0,0]];
    for (let by=y; by<y+h; by+=8*u) for (let bx=x; bx<x+w; bx+=8*u) M2.forEach((row,j) => row.forEach((v,i) => { if (v) o += `<rect x="${f2(bx+i*u)}" y="${f2(by+j*u)}" width="${f2(u)}" height="${f2(u)}" fill="${((bx-x)/(8*u)+(by-y)/(8*u))%2?c2:c1}"/>`; }));
    return o; },
};

/* ---------- Mises en page du recto ---------- */
const POL = (k) => POLICES[k] || MS;
const SIG_RECTO = {
  panneau(f,c,a,m,o){ const X = 57, ff = POL(o.ff);
    return fond('#fff') + `<rect x="${X}" width="${CW-X}" height="${CH}" fill="${c}"/>` + clipR(X, 0, CW-X, CH, opa(.9, MOTIFS[m](X, 0, CW-X, CH, pale(c,.3), a, 1, f)))
      + `<rect x="${X+(CW-X)/2-8.5}" y="${CH/2-8.5}" width="17" height="17" rx="2" fill="${c}"/>` + logo(f, X+(CW-X)/2-7, CH/2-7, 14, c, c)
      + tc(M, 15.5, f.nom, 4.7, {ff, w:700, fill:c, max:X-2*M}) + tc(M, 20.3, maj(f.fonction), 1.85, {w:600, ls:0.55, fill:lisible(a), max:X-2*M})
      + `<rect x="${M}" y="23.4" width="9" height="0.45" fill="${a}"/>` + coord(f, M, 32.5, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.95, pas:4.05, max:X-M-9}); },
  cartouche(f,c,a,m,o){ const ff = POL(o.ff);
    return fond(c) + clipR(0, 0, CW, CH, MOTIFS[m](0, 0, CW, CH, pale(c,.22), a, 1, f)) + `<rect x="9" y="8.5" width="${CW-18}" height="${CH-17}" rx="1.2" fill="#fff"/><rect x="10.2" y="9.7" width="${CW-20.4}" height="${CH-19.4}" rx="0.8" fill="none" stroke="${a}" stroke-width="0.2"/>`
      + logo(f, CW/2-5, 12, 10, c) + tc(CW/2, 28.6, f.nom, 4.3, {ff, w:700, anchor:'middle', fill:c, max:CW-26}) + tc(CW/2, 32.6, maj(f.fonction), 1.7, {w:600, ls:0.5, anchor:'middle', fill:lisible(a), max:CW-26})
      + tc(CW/2, 38.3, [f.tel, f.email].filter(Boolean).join('  ·  '), 1.8, {anchor:'middle', fill:'#444', max:CW-26}) + tc(CW/2, 41.6, f.adresse, 1.7, {anchor:'middle', fill:'#777', max:CW-26}); },
  bandeau(f,c,a,m,o){ const ff = POL(o.ff), H = 19;
    return fond('#fff') + `<rect width="${CW}" height="${H}" fill="${c}"/>` + clipR(0, 0, CW, H, MOTIFS[m](0, 0, CW, H, pale(c,.3), a, 1, f))
      + `<rect x="${M}" y="${H-7}" width="15" height="15" rx="1.6" fill="#fff" stroke="${a}" stroke-width="0.3"/>` + logo(f, M+1.5, H-5.5, 12, c)
      + tc(M+19, H+5.4, f.nom, 4.4, {ff, w:700, fill:c, max:CW-M-24}) + tc(M+19, H+9.4, maj(f.fonction), 1.75, {w:600, ls:0.5, fill:lisible(a), max:CW-M-24})
      + coord(f, M, H+19, {lettre:a, quoi:['tel','email'], taille:1.9, pas:3.9, max:34}) + coord(f, 46, H+19, {lettre:a, quoi:['site','adresse'], taille:1.9, pas:3.9, max:CW-46-M-4})
      + `<rect x="${M}" y="${CH-M-4.2}" width="${CW-2*M}" height="0.25" fill="${a}"/>` + tc(M, CH-M, maj(f.societe), 1.75, {w:700, ls:0.8, fill:c, max:CW-2*M}); },
  nuit(f,c,a,m,o){ const ff = POL(o.ff), n = sombre(c,.38), g = uid();
    return fond(n) + clipR(0, 0, CW, CH, opa(.55, MOTIFS[m](CW*0.42, -4, CW*0.62, CH+8, pale(c,.22), a, 1, f))) + dorure(g, a)
      + `<rect x="0" y="0" width="${CW*0.58}" height="${CH}" fill="${n}" opacity=".78"/>` + logo(f, CW-M-11, M, 11, n, n)
      + tc(M, 17, f.nom, 5, {ff, w:600, fill:'#fff', max:46}) + tc(M, 21.6, maj(f.fonction), 1.8, {w:600, ls:0.7, fill:`url(#${g})`, max:46})
      + `<rect x="${M}" y="24.4" width="12" height="0.35" fill="url(#${g})"/>` + coord(f, M, 33, {lettre:a, fill:'#E9E6DF', quoi:['tel','email','site','adresse'], taille:1.95, pas:4.1, max:42}); },
  medaillon(f,c,a,m,o){ const ff = POL(o.ff), cx = 19, cy = CH/2, R = 13.5;
    return fond('#FBF8F2') + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c}"/>` + clipC(cx, cy, R, MOTIFS[m](cx-R, cy-R, 2*R, 2*R, pale(c,.32), a, 1, f)) + `<circle cx="${cx}" cy="${cy}" r="${R+1.1}" fill="none" stroke="${a}" stroke-width="0.3"/>`
      + logo(f, CW-M-9, M, 9, c) + tc(37, 18, f.nom, 4.4, {ff, w:700, fill:c, max:CW-37-M-10}) + tc(37, 22.2, maj(f.fonction), 1.7, {w:600, ls:0.5, fill:lisible(a), max:CW-37-M})
      + `<rect x="37" y="25" width="8" height="0.4" fill="${a}"/>` + coord(f, 37, 32.5, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.8, pas:3.75, max:CW-37-M-4}); },
  filigrane(f,c,a,m,o){ const ff = POL(o.ff);
    return fond(pale(c,.94)) + clipR(0, 0, CW, CH, opa(.2, MOTIFS[m](0, 0, CW, CH, c, a, 1, f))) + `<rect x="2.4" y="2.4" width="${CW-4.8}" height="${CH-4.8}" fill="none" stroke="${c}" stroke-width="0.25"/>`
      + logo(f, CW-M-12, M+1, 12, c) + tc(M+1, 17, f.nom, 4.9, {ff, w:700, fill:c, max:52}) + tc(M+1, 21.6, maj(f.fonction), 1.8, {w:600, ls:0.6, fill:lisible(a), max:52})
      + coord(f, M+1, 32, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.95, pas:4.05, max:52}); },
  colonne(f,c,a,m,o){ const ff = POL(o.ff), W = 22;
    return fond('#fff') + `<rect width="${W}" height="${CH}" fill="${c}"/>` + clipR(0, 0, W, CH, MOTIFS[m](0, 0, W, CH, pale(c,.3), a, 1, f)) + `<rect x="${W}" width="0.6" height="${CH}" fill="${a}"/>`
      + (o.libre ? logo(f, CW-M-11, M, 11, c) : `<rect x="${W/2-7}" y="${M}" width="14" height="14" rx="1.6" fill="${c}"/>` + logo(f, W/2-6, M+1, 12, c, c))
      + tc(W+5, 15, f.nom, 4.6, {ff, w:700, fill:c, max:CW-W-(o.libre?24:10)}) + tc(W+5, 19.3, maj(f.fonction), 1.75, {w:600, ls:0.5, fill:lisible(a), max:CW-W-10})
      + coord(f, W+5, 29.5, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.9, pas:4, max:CW-W-14}) + tc(W+5, CH-M, maj(f.societe), 1.7, {w:700, ls:0.7, fill:c, max:CW-W-10}); },
  socle(f,c,a,m,o){ const ff = POL(o.ff), Y = 39;
    return fond('#fff') + `<rect y="${Y}" width="${CW}" height="${CH-Y}" fill="${c}"/>` + clipR(0, Y, CW, CH-Y, opa(.85, MOTIFS[m](0, Y, CW, CH-Y, pale(c,.3), a, 1, f))) + `<rect y="${Y}" width="${CW}" height="0.6" fill="${a}"/>`
      + logo(f, CW-M-13, M, 13, c) + tc(M, 14, f.nom, 5, {ff, w:700, fill:c, max:56}) + tc(M, 18.6, maj(f.fonction), 1.8, {w:600, ls:0.6, fill:lisible(a), max:56})
      + tc(M, 27, f.societe, 2.3, {w:600, fill:'#333', max:56}) + tc(M, 31, f.adresse, 1.9, {fill:'#666', max:60})
      + `<rect x="${M-1.5}" y="${Y+4}" width="${CW-2*M+3}" height="8" rx="1" fill="${c}" opacity=".88"/>` + tc(CW/2, Y+9.3, [f.tel, f.email, f.site].filter(Boolean).join('   ·   '), 1.85, {anchor:'middle', fill:'#fff', max:CW-2*M}); },
};
/* ---------- Versos ---------- */
const SIG_VERSO = {
  plein(f,c,a,m){ return fond(c) + clipR(0, 0, CW, CH, MOTIFS[m](0, 0, CW, CH, pale(c,.26), a, 1, f)) + `<circle cx="${CW/2}" cy="${CH/2-3}" r="11.5" fill="#fff"/><circle cx="${CW/2}" cy="${CH/2-3}" r="12.6" fill="none" stroke="${a}" stroke-width="0.3"/>`
      + logo(f, CW/2-7.5, CH/2-10.5, 15, c) + `<rect x="0" y="${CH-11}" width="${CW}" height="11" fill="${c}" opacity=".92"/>` + tc(CW/2, CH-4.4, maj(f.societe), 2.5, {anchor:'middle', w:700, ls:0.9, fill:'#fff', max:CW-14}); },
  clair(f,c,a,m){ const X = 4.5, Y = CH-22.5; return fond('#fff') + clipR(0, 0, CW, CH, MOTIFS[m](0, 0, CW, CH, c, a, 1, f)) + `<rect x="${X}" y="${Y}" width="48" height="18" rx="1.4" fill="#fff"/><rect x="${X}" y="${Y}" width="48" height="18" rx="1.4" fill="none" stroke="${c}" stroke-width="0.3"/>`
      + logo(f, X+2.5, Y+2.5, 13, c) + tc(X+18.5, Y+8.8, f.societe, 2.9, {w:700, fill:c, max:27}) + tc(X+18.5, Y+12.6, f.activite, 1.75, {fill:lisible(a), max:27}); },
  moitie(f,c,a,m){ const X = 40; return fond('#fff') + `<rect width="${X}" height="${CH}" fill="${c}"/>` + clipR(0, 0, X, CH, MOTIFS[m](0, 0, X, CH, pale(c,.3), a, 1, f)) + `<rect x="${X}" width="0.6" height="${CH}" fill="${a}"/>`
      + logo(f, X+((CW-X)/2)-8, 11, 16, c) + tc(X+(CW-X)/2, 35, f.societe, 3.2, {anchor:'middle', w:700, fill:c, max:CW-X-8}) + tc(X+(CW-X)/2, 39.5, f.activite, 1.9, {anchor:'middle', fill:lisible(a), max:CW-X-8}); },
  medaille(f,c,a,m){ const n = sombre(c,.38), g = uid(); return fond(n) + dorure(g, a) + `<circle cx="${CW/2}" cy="${CH/2-4}" r="15" fill="${c}"/>` + clipC(CW/2, CH/2-4, 15, MOTIFS[m](CW/2-15, CH/2-19, 30, 30, pale(c,.3), a, 1, f))
      + `<circle cx="${CW/2}" cy="${CH/2-4}" r="16.2" fill="none" stroke="url(#${g})" stroke-width="0.35"/><circle cx="${CW/2}" cy="${CH/2-4}" r="7.6" fill="${n}"/>` + logo(f, CW/2-5.5, CH/2-9.5, 11, n, n)
      + tc(CW/2, CH-6, maj(f.societe), 2.3, {anchor:'middle', w:600, ls:1.1, fill:`url(#${g})`, max:CW-14}); },
};
/* ---------- Version A4 (en-tête, enveloppe, chemise, bloc-notes, ordonnances, fiches) ---------- */
const SIG_A4 = {
  bande: (m, ff) => ({tete:'bande', bande:30, pied:'ligne', ff, orn:(c,a,f,Z) => `<rect width="${Z.W}" height="30" fill="${c}"/>` + clipR(0, 0, Z.W, 30, opa(.55, MOTIFS[m](0, 0, Z.W, 30, pale(c,.3), a, 2.2, f))) + `<rect y="30" width="${Z.W}" height="1" fill="${a}"/>`}),
  volet: (m, ff) => ({tete:'gauche', zone:{d:20}, pied:'ligne', ff, orn:(c,a,f,Z) => `<rect x="${Z.W-24}" width="24" height="${Z.H}" fill="${c}"/>` + clipR(Z.W-24, 0, 24, Z.H, MOTIFS[m](Z.W-24, 0, 24, Z.H, pale(c,.3), a, 2, f)) + `<rect x="${Z.W-25}" width="1" height="${Z.H}" fill="${a}"/>`}),
  angle: (m, ff) => ({tete:'gauche', zone:{d:46}, pied:'ligne', ff, orn:(c,a,f,Z) => { const g = uid(), s = 78; return `<defs><radialGradient id="${g}m" cx="1" cy="0" r="1"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="${g}"><rect x="${Z.W-s}" y="0" width="${s}" height="${s}" fill="url(#${g}m)"/></mask></defs><g mask="url(#${g})">` + clipR(Z.W-s, 0, s, s, MOTIFS[m](Z.W-s, 0, s, s, c, a, 2.4, f)) + `</g>`; }}),
  socle: (m, ff) => ({tete:'gauche', pied:'bande', piedH:20, ff, orn:(c,a,f,Z) => `<rect y="${Z.H-20}" width="${Z.W}" height="20" fill="${c}"/>` + clipR(0, Z.H-20, Z.W, 20, opa(.5, MOTIFS[m](0, Z.H-20, Z.W, 20, pale(c,.3), a, 2, f))) + `<rect y="${Z.H-21}" width="${Z.W}" height="1" fill="${a}"/>`}),
  liseré: (m, ff) => ({tete:'gauche', zone:{g:12}, pied:'ligne', ff, orn:(c,a,f,Z) => `<rect width="15" height="${Z.H}" fill="${c}"/>` + clipR(0, 0, 15, Z.H, MOTIFS[m](0, 0, 15, Z.H, pale(c,.3), a, 1.8, f)) + `<rect x="15" width="0.8" height="${Z.H}" fill="${a}"/>`}),
  filigrane: (m, ff) => ({tete:'centre', pied:'ligne', ff, envSans:true, orn:(c,a,f,Z) => { const s = Z.W*0.78; return `<rect x="${Z.M}" y="12" width="${Z.W-2*Z.M}" height="0.4" fill="${a}"/>` + opa(.055, clipR((Z.W-s)/2, Z.H*0.5-s/2, s, s, MOTIFS[m]((Z.W-s)/2, Z.H*0.5-s/2, s, s, c, a, 3, f))); }}),
};
/* ---------- Les 50 ---------- */
const SIG_LISTE = [
  // Patrimoine tunisien
  ['Zellige',          'zellige',      'panneau',   'plein',    'volet',     'cormorant', ['conseil','commerce','restaurant']],
  ['Sidi Bou Saïd',    'sidi',         'colonne',   'moitie',   'liseré',    'playfair',  ['restaurant','beaute','commerce']],
  ['Mergoum',          'mergoum',      'bandeau',   'moitie',   'bande',     'josefin',   ['commerce','agriculture','restaurant']],
  ['Carreau de ciment','ciment',       'cartouche', 'clair',    'angle',     'lora',      ['restaurant','beaute','btp']],
  ['Moucharabieh',     'moucharabieh', 'nuit',      'medaille', 'volet',     'cinzel',    ['conseil','btp','informatique']],
  ['Arcades',          'arcades',      'socle',     'moitie',   'socle',     'cormorant', ['btp','conseil','restaurant']],
  ['Mosaïque punique', 'meandre',      'bandeau',   'plein',    'bande',     'cinzel',    ['agriculture','restaurant','conseil']],
  ['Calligraphie',     'calligraphie', 'medaillon', 'medaille', 'filigrane', 'playfair',  ['conseil','medical','commerce']],
  ['Jasmin',           'jasmin',       'filigrane', 'plein',    'angle',     'cormorant', ['beaute','medical','restaurant']],
  ['Olivier',          'olivier',      'socle',     'clair',    'socle',     'lora',      ['agriculture','restaurant','medical']],
  // Haute facture
  ['Guilloché',        'guilloche',    'medaillon', 'medaille', 'filigrane', 'baskerville',['conseil','informatique','commerce']],
  ['Art déco',         'soleil',       'nuit',      'moitie',   'bande',     'josefin',   ['beaute','restaurant','conseil']],
  ['Marbre',           'marbre',       'filigrane', 'clair',    'angle',     'dmserif',   ['beaute','btp','conseil']],
  ['Terrazzo',         'terrazzo',     'colonne',   'plein',    'liseré',    'poppins',   ['btp','beaute','commerce']],
  ['Cachet de cire',   'sceau',        'medaillon', 'moitie',    'angle',     'playfair',  ['conseil','restaurant','agriculture']],
  ['Tailleur',         'pinstripe',    'nuit',      'medaille', 'volet',     'baskerville',['conseil','commerce','auto']],
  ['Initiales gravées','initiales',    'panneau',   'medaille', 'filigrane', 'playfair',  ['informatique','beaute','conseil']],
  ['Cadre gravé',      'grave',        'filigrane', 'medaille', 'filigrane', 'cormorant', ['conseil','medical','restaurant']],
  ['Rosace',           'rosace',       'medaillon', 'plein',    'angle',     'lora',      ['beaute','medical','restaurant']],
  ['Arabesque',        'arabesque',    'bandeau',   'moitie',   'socle',     'dmserif',   ['restaurant','beaute','conseil']],
  // Géométrie & optique
  ['Cubes',            'cubes',        'panneau',   'plein',    'volet',     'montserrat',['informatique','btp','commerce']],
  ['Vagues japonaises','seigaiha',     'socle',     'plein',    'socle',     'raleway',   ['transport','restaurant','beaute']],
  ['Chevrons',         'chevrons',     'colonne',   'moitie',   'liseré',    'oswald',    ['auto','btp','transport']],
  ['Op art',           'opart',        'panneau',   'plein',    'angle',     'josefin',   ['informatique','beaute','commerce']],
  ['Moiré',            'moire',        'nuit',      'clair',    'bande',     'raleway',   ['informatique','conseil','beaute']],
  ['Trame radiale',    'trame',        'filigrane', 'plein',    'angle',     'poppins',   ['commerce','informatique','restaurant']],
  ['Parquet',          'parquet',      'bandeau',   'moitie',   'socle',     'lora',      ['btp','conseil','commerce']],
  ['Losanges',         'argyle',       'cartouche', 'clair',    'volet',     'baskerville',['commerce','beaute','conseil']],
  ['Nombre d’or',      'spirale',      'filigrane', 'medaille', 'angle',     'cormorant', ['conseil','informatique','btp']],
  ['Prisme',           'prisme',       'colonne',   'plein',    'bande',     'montserrat',['informatique','commerce','auto']],
  // Cartographie & science
  ['Topographie',      'topo',         'filigrane', 'plein',    'angle',     'raleway',   ['agriculture','transport','btp']],
  ['Constellation',    'constellation','nuit',      'medaille', 'volet',     'josefin',   ['informatique','conseil','beaute']],
  ['Plan d’architecte','plan',         'panneau',   'clair',    'angle',     'montserrat',['btp','conseil','informatique']],
  ['Plan de ville',    'ville',        'bandeau',   'moitie',   'bande',     'poppins',   ['transport','commerce','conseil']],
  ['Circuit',          'circuit',      'nuit',      'plein',    'volet',     'montserrat',['informatique','auto','commerce']],
  ['Onde sonore',      'onde',         'socle',     'plein',    'socle',     'raleway',   ['informatique','commerce','beaute']],
  ['Battement',        'ecg',          'bandeau',   'clair',    'bande',     'montserrat',['medical','beaute','conseil']],
  ['Molécule',         'molecule',     'colonne',   'moitie',   'liseré',    'raleway',   ['medical','informatique','agriculture']],
  ['Boussole',         'boussole',     'medaillon', 'medaille', 'filigrane', 'cinzel',    ['transport','conseil','agriculture']],
  ['Coordonnées',      'gps',          'filigrane', 'clair',    'angle',     'josefin',   ['transport','agriculture','conseil']],
  // Métiers
  ['Engrenages',       'engrenages',   'panneau',   'moitie',   'volet',     'oswald',    ['auto','btp','informatique']],
  ['La route',         'route',        'socle',     'plein',    'socle',     'oswald',    ['transport','auto','commerce']],
  ['Appareil de briques','briques',    'colonne',   'plein',    'liseré',    'oswald',    ['btp','conseil','commerce']],
  ['Épis de blé',      'ble',          'medaillon', 'clair',    'socle',     'lora',      ['agriculture','restaurant','commerce']],
  ['Code-barres',      'codebarre',    'cartouche', 'moitie',   'bande',     'montserrat',['commerce','informatique','transport']],
  ['Ondes d’eau',      'ondes',        'filigrane', 'medaille', 'angle',     'raleway',   ['medical','beaute','commerce']],
  ['Table du chef',    'assiette',     'medaillon', 'clair',    'filigrane', 'dmserif',   ['restaurant','commerce','agriculture']],
  ['Feuillage',        'feuillage',    'panneau',   'plein',    'volet',     'cormorant', ['agriculture','beaute','medical']],
  ['Papier plié',      'pli',          'nuit',      'moitie',   'angle',     'poppins',   ['conseil','commerce','informatique']],
  ['Kufi',             'kufi',         'colonne',   'plein',    'liseré',    'montserrat',['commerce','conseil','informatique']],
];
const SIGNATURE = SIG_LISTE.map(([nom, m, r, v, p, ff, metiers]) => ({nom, metiers, motif:m,
  recto:(f,c,a) => SIG_RECTO[r](f, c, a, m, {ff, libre: m === 'sidi'}), verso:(f,c,a) => SIG_VERSO[v](f, c, a, m), a4: SIG_A4[p](m, ff)}));
/* ============ Santé premium (50) et Avocats (15) : mêmes règles que la série Signature ============ */
const P2 = (pts) => pts.map((p,i) => (i?'L':'M')+f2(p[0])+' '+f2(p[1])).join('');
Object.assign(MOTIFS, {
  /* ---------- Médical ---------- */
  esculape(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, t = y+h*0.08, b = y+h*0.94; let d = '';
    for (let yy=t+h*0.1; yy<=b-h*0.05; yy+=0.5) d += (d?'L':'M')+f2(cx+w*0.16*Math.sin((yy-t)/(h*0.13)))+' '+f2(yy);
    return `<line x1="${f2(cx)}" y1="${f2(t)}" x2="${f2(cx)}" y2="${f2(b)}" stroke="${c1}" stroke-width="${f2(0.9*k)}" stroke-linecap="round"/>`
      + [0.3,0.55,0.8].map(q => `<ellipse cx="${f2(cx)}" cy="${f2(t+(b-t)*q)}" rx="${f2(0.75*k)}" ry="${f2(0.4*k)}" fill="${c1}"/>`).join('')
      + `<path d="${d}" fill="none" stroke="${c2}" stroke-width="${f2(0.55*k)}" stroke-linecap="round"/><circle cx="${f2(cx+w*0.16*Math.sin(0.77))}" cy="${f2(t+h*0.1)}" r="${f2(0.75*k)}" fill="${c2}"/>`; },
  caducee(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, t = y+h*0.22, b = y+h*0.95; let d1 = '', d2 = '', ail = '';
    for (let yy=t; yy<=b; yy+=0.5){ const s = w*0.12*Math.sin((yy-t)/(h*0.1)); d1 += (d1?'L':'M')+f2(cx+s)+' '+f2(yy); d2 += (d2?'L':'M')+f2(cx-s)+' '+f2(yy); }
    for (let i=0;i<6;i++){ const L = w*(0.42-i*0.055), yy = y+h*(0.12+i*0.022); ail += `<path d="M${f2(cx)} ${f2(yy+1.5*k)}Q${f2(cx-L*0.6)} ${f2(yy-2*k)} ${f2(cx-L)} ${f2(yy-1*k)}M${f2(cx)} ${f2(yy+1.5*k)}Q${f2(cx+L*0.6)} ${f2(yy-2*k)} ${f2(cx+L)} ${f2(yy-1*k)}" fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}"/>`; }
    return ail + `<line x1="${f2(cx)}" y1="${f2(y+h*0.08)}" x2="${f2(cx)}" y2="${f2(b)}" stroke="${c1}" stroke-width="${f2(0.7*k)}"/><circle cx="${f2(cx)}" cy="${f2(y+h*0.07)}" r="${f2(1*k)}" fill="${c1}"/>`
      + `<path d="${d1}" fill="none" stroke="${c2}" stroke-width="${f2(0.45*k)}"/><path d="${d2}" fill="none" stroke="${c2}" stroke-width="${f2(0.45*k)}"/>`; },
  croixGeo(x, y, w, h, c1, c2, k=1){ const s = 7*k, a = s*0.18; let o = '';
    for (let j=0, yy=y-s/2; yy<y+h+s; j++, yy+=s) for (let i=0, xx=x-s/2+(j%2)*s/2; xx<x+w+s; i++, xx+=s){
      const d = `M${f2(xx-a)} ${f2(yy-3*a)}h${f2(2*a)}v${f2(2*a)}h${f2(2*a)}v${f2(2*a)}h${f2(-2*a)}v${f2(2*a)}h${f2(-2*a)}v${f2(-2*a)}h${f2(-2*a)}v${f2(-2*a)}h${f2(2*a)}Z`;
      o += (i+j)%3 ? `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}"/>` : `<path d="${d}" fill="${c2}"/>`; }
    return o; },
  croixMonument(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, a = Math.min(w,h)*0.14; let o = '';
    for (let i=0;i<7;i++){ const e = a + i*1.3*k; o += `<path d="M${f2(cx-e)} ${f2(cy-3*e)}h${f2(2*e)}v${f2(2*e)}h${f2(2*e)}v${f2(2*e)}h${f2(-2*e)}v${f2(2*e)}h${f2(-2*e)}v${f2(-2*e)}h${f2(-2*e)}v${f2(-2*e)}h${f2(2*e)}Z" fill="none" stroke="${i?c1:c2}" stroke-width="${f2((i?0.2:0.6)*k)}" opacity="${f2(1-i*0.1)}"/>`; }
    return o; },
  adn(x, y, w, h, c1, c2, k=1){ const ym = y+h/2, A = Math.min(h*0.32, 7*k), L = 16*k; let d1 = '', d2 = '', r = '';
    for (let xx=x-2; xx<=x+w+2; xx+=0.5){ d1 += (d1?'L':'M')+f2(xx)+' '+f2(ym+A*Math.sin((xx-x)*2*Math.PI/L)); d2 += (d2?'L':'M')+f2(xx)+' '+f2(ym-A*Math.sin((xx-x)*2*Math.PI/L)); }
    for (let xx=x; xx<=x+w; xx+=L/10){ const s = A*Math.sin((xx-x)*2*Math.PI/L); r += `<line x1="${f2(xx)}" y1="${f2(ym+s)}" x2="${f2(xx)}" y2="${f2(ym-s)}" stroke="${Math.round((xx-x)/(L/10))%2?c1:c2}" stroke-width="${f2(0.3*k)}" opacity=".75"/>`; }
    return r + `<path d="${d1}" fill="none" stroke="${c1}" stroke-width="${f2(0.65*k)}"/><path d="${d2}" fill="none" stroke="${c2}" stroke-width="${f2(0.65*k)}"/>`; },
  adnCercle(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.36, A = R*0.18; let d1 = '', d2 = '', r = '';
    for (let s=0;s<=360;s+=2){ const t = s*Math.PI/180, q = Math.sin(t*10)*A; d1 += (s?'L':'M')+f2(cx+(R+q)*Math.cos(t))+' '+f2(cy+(R+q)*Math.sin(t)); d2 += (s?'L':'M')+f2(cx+(R-q)*Math.cos(t))+' '+f2(cy+(R-q)*Math.sin(t));
      if (s%6===0) r += `<line x1="${f2(cx+(R+q)*Math.cos(t))}" y1="${f2(cy+(R+q)*Math.sin(t))}" x2="${f2(cx+(R-q)*Math.cos(t))}" y2="${f2(cy+(R-q)*Math.sin(t))}" stroke="${c1}" stroke-width="${f2(0.2*k)}" opacity=".6"/>`; }
    return r + `<path d="${d1}" fill="none" stroke="${c1}" stroke-width="${f2(0.5*k)}"/><path d="${d2}" fill="none" stroke="${c2}" stroke-width="${f2(0.5*k)}"/>`; },
  cellules(x, y, w, h, c1, c2, k=1){ const r = sr(61); let o = '';
    for (let i=0;i<Math.ceil(w*h/(26*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, R = (1.6+r()*2.2)*k;
      o += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="${c1}" fill-opacity=".18" stroke="${c1}" stroke-width="${f2(0.2*k)}"/><circle cx="${f2(cx+R*0.2)}" cy="${f2(cy-R*0.1)}" r="${f2(R*0.36)}" fill="${r()<0.3?c2:c1}" fill-opacity=".8"/>`; }
    return o; },
  mitose(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.27, dx = R*0.62;
    return `<path d="M${f2(cx)} ${f2(cy-R*0.62)}A${f2(R)} ${f2(R)} 0 1 0 ${f2(cx)} ${f2(cy+R*0.62)}A${f2(R)} ${f2(R)} 0 1 0 ${f2(cx)} ${f2(cy-R*0.62)}Z" fill="${c1}" fill-opacity=".22" stroke="${c1}" stroke-width="${f2(0.4*k)}"/>`
      + [-1,1].map(s => `<circle cx="${f2(cx+s*dx)}" cy="${f2(cy)}" r="${f2(R*0.32)}" fill="none" stroke="${c2}" stroke-width="${f2(0.35*k)}"/><circle cx="${f2(cx+s*dx)}" cy="${f2(cy)}" r="${f2(R*0.12)}" fill="${c2}"/>`).join('')
      + Array.from({length:9}, (_,i) => { const a = i/8*Math.PI - Math.PI/2; return `<path d="M${f2(cx-dx)} ${f2(cy)}Q${f2(cx)} ${f2(cy+Math.sin(a)*R*0.75)} ${f2(cx+dx)} ${f2(cy)}" fill="none" stroke="${c1}" stroke-width="${f2(0.12*k+0.04)}" opacity=".7"/>`; }).join(''); },
  coeurs(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.55, cy = y+h*0.5; let o = '';
    const coeur = (s) => `M${f2(cx)} ${f2(cy+s*0.95)}C${f2(cx-s*1.4)} ${f2(cy+s*0.1)} ${f2(cx-s*1.1)} ${f2(cy-s*1.05)} ${f2(cx)} ${f2(cy-s*0.45)}C${f2(cx+s*1.1)} ${f2(cy-s*1.05)} ${f2(cx+s*1.4)} ${f2(cy+s*0.1)} ${f2(cx)} ${f2(cy+s*0.95)}Z`;
    for (let i=14;i>=1;i--) o += `<path d="${coeur(i*1.6*k)}" fill="none" stroke="${i===3?c2:c1}" stroke-width="${f2((i===3?0.5:0.2)*k)}"/>`;
    return o; },
  stethoscope(x, y, w, h, c1, c2, k=1){ const s = Math.min(w/1.4, h)*0.9, ox = x+(w-s*1.3)/2, oy = y+(h-s)/2+s*0.05;
    return `<path d="M${f2(ox+s*0.18)} ${f2(oy)}v${f2(s*0.25)}q0 ${f2(s*0.28)} ${f2(s*0.22)} ${f2(s*0.28)}q${f2(s*0.22)} 0 ${f2(s*0.22)} ${f2(-s*0.28)}v${f2(-s*0.25)}" fill="none" stroke="${c1}" stroke-width="${f2(0.55*k)}" stroke-linecap="round"/>`
      + `<path d="M${f2(ox+s*0.4)} ${f2(oy+s*0.53)}v${f2(s*0.15)}c0 ${f2(s*0.32)} ${f2(s*0.62)} ${f2(s*0.32)} ${f2(s*0.62)} 0v${f2(-s*0.2)}" fill="none" stroke="${c1}" stroke-width="${f2(0.55*k)}" stroke-linecap="round"/>`
      + `<circle cx="${f2(ox+s*1.02)}" cy="${f2(oy+s*0.38)}" r="${f2(s*0.12)}" fill="none" stroke="${c2}" stroke-width="${f2(0.6*k)}"/><circle cx="${f2(ox+s*1.02)}" cy="${f2(oy+s*0.38)}" r="${f2(s*0.045)}" fill="${c2}"/>`
      + `<circle cx="${f2(ox+s*0.18)}" cy="${f2(oy)}" r="${f2(0.6*k)}" fill="${c2}"/><circle cx="${f2(ox+s*0.62)}" cy="${f2(oy)}" r="${f2(0.6*k)}" fill="${c2}"/>`; },
  stethoCoeur(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h*0.48, s = Math.min(w,h)*0.3;
    return `<path d="M${f2(cx)} ${f2(cy+s*0.95)}C${f2(cx-s*1.4)} ${f2(cy+s*0.1)} ${f2(cx-s*1.1)} ${f2(cy-s*1.05)} ${f2(cx)} ${f2(cy-s*0.45)}C${f2(cx+s*1.1)} ${f2(cy-s*1.05)} ${f2(cx+s*1.4)} ${f2(cy+s*0.1)} ${f2(cx+s*0.4)} ${f2(cy+s*0.55)}" fill="none" stroke="${c1}" stroke-width="${f2(0.6*k)}" stroke-linecap="round"/>`
      + `<circle cx="${f2(cx+s*0.62)}" cy="${f2(cy+s*0.72)}" r="${f2(s*0.22)}" fill="none" stroke="${c2}" stroke-width="${f2(0.6*k)}"/><circle cx="${f2(cx+s*0.62)}" cy="${f2(cy+s*0.72)}" r="${f2(s*0.08)}" fill="${c2}"/>`
      + `<path d="M${f2(cx-s*0.62)} ${f2(cy-s*0.75)}l${f2(-s*0.12)} ${f2(-s*0.35)}M${f2(cx+s*0.62)} ${f2(cy-s*0.75)}l${f2(s*0.12)} ${f2(-s*0.35)}" stroke="${c1}" stroke-width="${f2(0.5*k)}" stroke-linecap="round"/>`; },
  dent(x, y, w, h, c1, c2, k=1){ const s = 5.2*k; let o = '';
    const tooth = (cx, cy, z, fill) => `<path d="M${f2(cx-z*0.5)} ${f2(cy-z*0.35)}c${f2(z*0.05)} ${f2(-z*0.35)} ${f2(z*0.35)} ${f2(-z*0.38)} ${f2(z*0.5)} ${f2(-z*0.22)}c${f2(z*0.15)} ${f2(-z*0.16)} ${f2(z*0.45)} ${f2(-z*0.13)} ${f2(z*0.5)} ${f2(z*0.22)}c${f2(z*0.04)} ${f2(z*0.35)} ${f2(-z*0.14)} ${f2(z*0.45)} ${f2(-z*0.18)} ${f2(z*0.75)}c${f2(-z*0.04)} ${f2(z*0.25)} ${f2(-z*0.2)} ${f2(z*0.25)} ${f2(-z*0.22)} ${f2(z*0.02)}c${f2(-z*0.03)} ${f2(-z*0.2)} ${f2(-z*0.18)} ${f2(-z*0.2)} ${f2(-z*0.2)} 0c${f2(-z*0.02)} ${f2(z*0.23)} ${f2(-z*0.18)} ${f2(z*0.23)} ${f2(-z*0.22)} ${f2(-z*0.02)}c${f2(-z*0.04)} ${f2(-z*0.3)} ${f2(-z*0.22)} ${f2(-z*0.4)} ${f2(-z*0.18)} ${f2(-z*0.75)}Z" ${fill}/>`;
    for (let j=0, yy=y+s*0.4; yy<y+h+s; j++, yy+=s*1.25) for (let i=0, xx=x+(j%2?s*0.6:0); xx<x+w+s; i++, xx+=s*1.2)
      o += tooth(xx, yy, s*0.8, (i+j)%5===0 ? `fill="${c2}"` : `fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}"`);
    return o; },
  iris(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.42; let o = `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="none" stroke="${c1}" stroke-width="${f2(0.5*k)}"/>`;
    for (let q=0;q<120;q++){ const a = q*Math.PI/60, r1 = R*0.32, r2 = R*(0.82+0.1*Math.sin(q*1.7)); o += `<path d="M${f2(cx+r1*Math.cos(a))} ${f2(cy+r1*Math.sin(a))}Q${f2(cx+(r1+r2)/2*Math.cos(a+0.06))} ${f2(cy+(r1+r2)/2*Math.sin(a+0.06))} ${f2(cx+r2*Math.cos(a))} ${f2(cy+r2*Math.sin(a))}" fill="none" stroke="${q%9?c1:c2}" stroke-width="${f2(0.13*k+0.03)}"/>`; }
    return o + `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.3)}" fill="${c1}"/><circle cx="${f2(cx+R*0.1)}" cy="${f2(cy-R*0.1)}" r="${f2(R*0.07)}" fill="${c2}"/>`; },
  snellen(x, y, w, h, c1, c2, k=1){ let o = '', yy = y+h*0.08, sz = h*0.24, rot = 0;
    for (let row=0; row<7 && yy+sz<y+h+sz*0.2; row++){ const n = row+1, pas = sz*1.5, x0 = x+w/2-(n-1)*pas/2;
      for (let i=0;i<n;i++){ const a = [0,90,180,270][(rot++)*7%4]; const u = sz/5, ex = x0+i*pas-sz/2, ey = yy;
        o += `<path d="M${f2(ex)} ${f2(ey)}h${f2(sz)}v${f2(u)}h${f2(-4*u)}v${f2(u)}h${f2(4*u)}v${f2(u)}h${f2(-4*u)}v${f2(u)}h${f2(4*u)}v${f2(u)}h${f2(-sz)}Z" fill="${row===2?c2:c1}" transform="rotate(${a} ${f2(ex+sz/2)} ${f2(ey+sz/2)})"/>`; }
      yy += sz*1.45; sz *= 0.68; }
    return o; },
  bronches(x, y, w, h, c1, c2, k=1){ let o = ''; const br = (x1, y1, ang, L, wd, n) => { if (n===0 || L < 1.2*k) return; const x2 = x1+L*Math.cos(ang), y2 = y1+L*Math.sin(ang);
      o += `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${n>4?c2:c1}" stroke-width="${f2(wd)}" stroke-linecap="round"/>`; br(x2, y2, ang-0.42, L*0.72, wd*0.7, n-1); br(x2, y2, ang+0.38, L*0.72, wd*0.7, n-1); };
    const cx = x+w/2, top = y+h*0.06, L = Math.min(h*0.3, w*0.18);
    o += `<line x1="${f2(cx)}" y1="${f2(top)}" x2="${f2(cx)}" y2="${f2(top+L)}" stroke="${c2}" stroke-width="${f2(1.1*k)}" stroke-linecap="round"/>`;
    br(cx, top+L, Math.PI*0.68, L*0.9, 0.9*k, 7); br(cx, top+L, Math.PI*0.32, L*0.9, 0.9*k, 7); return o; },
  arbreVie(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.44; let o = `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="none" stroke="${c2}" stroke-width="${f2(0.4*k)}"/>`;
    const br = (x1, y1, ang, L, wd, n, sgn) => { if (n===0) return; const x2 = x1+L*Math.cos(ang), y2 = y1+sgn*L*Math.sin(ang); o += `<line x1="${f2(x1)}" y1="${f2(y1)}" x2="${f2(x2)}" y2="${f2(y2)}" stroke="${c1}" stroke-width="${f2(wd)}" stroke-linecap="round"/>`;
      if (n===1 && sgn<0) o += `<circle cx="${f2(x2)}" cy="${f2(y2)}" r="${f2(0.55*k)}" fill="${c2}"/>`; br(x2, y2, ang-0.45, L*0.7, wd*0.72, n-1, sgn); br(x2, y2, ang+0.45, L*0.7, wd*0.72, n-1, sgn); };
    o += `<line x1="${f2(cx)}" y1="${f2(cy-R*0.15)}" x2="${f2(cx)}" y2="${f2(cy+R*0.2)}" stroke="${c1}" stroke-width="${f2(1*k)}"/>`;
    br(cx, cy-R*0.15, Math.PI/2, R*0.3, 0.8*k, 6, -1); br(cx, cy+R*0.2, Math.PI/2, R*0.25, 0.7*k, 5, 1); return o; },
  cerveau(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, rx = Math.min(w*0.42, h*0.62), ry = rx*0.72, g = uid(); let o = '';
    for (let i=0;i<16;i++){ const yy = cy-ry+i*ry*2/15; let d = ''; for (let xx=cx-rx; xx<=cx+rx; xx+=0.4) d += (d?'L':'M')+f2(xx)+' '+f2(yy+1.1*k*Math.sin((xx-cx)/(1.4*k)+i*1.3)+0.6*k*Math.sin((xx-cx)/(0.6*k)));
      o += `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}"/>`; }
    return `<defs><clipPath id="${g}"><ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rx)}" ry="${f2(ry)}"/></clipPath></defs><g clip-path="url(#${g})">${o}</g><ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rx)}" ry="${f2(ry)}" fill="none" stroke="${c1}" stroke-width="${f2(0.45*k)}"/><line x1="${f2(cx)}" y1="${f2(cy-ry)}" x2="${f2(cx)}" y2="${f2(cy+ry)}" stroke="${c2}" stroke-width="${f2(0.45*k)}"/>`; },
  eeg(x, y, w, h, c1, c2, k=1){ const r = sr(71); let o = ''; const n = 6;
    for (let i=0;i<n;i++){ const yy = y+h*(i+0.5)/n; let d = ''; for (let xx=x; xx<=x+w; xx+=0.6) d += (d?'L':'M')+f2(xx)+' '+f2(yy+h/n*0.32*(Math.sin((xx-x)/(1.1*k)*(1+i*0.2))*0.6+(r()-0.5)*0.8));
      o += `<path d="${d}" fill="none" stroke="${i===2?c2:c1}" stroke-width="${f2((i===2?0.4:0.2)*k)}"/>`; }
    return o; },
  gouttes(x, y, w, h, c1, c2, k=1){ const s = 5*k; let o = '';
    for (let j=0, yy=y+s*0.3; yy<y+h+s; j++, yy+=s*1.1) for (let i=0, xx=x+(j%2?s/2:0); xx<x+w+s; i++, xx+=s){
      const z = s*0.32; o += `<path d="M${f2(xx)} ${f2(yy-z*1.4)}C${f2(xx+z*0.5)} ${f2(yy-z*0.5)} ${f2(xx+z)} ${f2(yy)} ${f2(xx+z)} ${f2(yy+z*0.3)}a${f2(z)} ${f2(z)} 0 0 1 ${f2(-2*z)} 0C${f2(xx-z)} ${f2(yy)} ${f2(xx-z*0.5)} ${f2(yy-z*0.5)} ${f2(xx)} ${f2(yy-z*1.4)}Z" ${(i*3+j)%7===0?`fill="${c2}"`:`fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}"`}/>`; }
    return o; },
  tubes(x, y, w, h, c1, c2, k=1){ const n = Math.max(4, Math.round(w/(4.2*k))), pas = w/n; let o = `<rect x="${x}" y="${f2(y+h*0.72)}" width="${w}" height="${f2(1*k)}" fill="${c1}"/>`;
    for (let i=0;i<n;i++){ const cx = x+pas*(i+0.5), tw = pas*0.42, top = y+h*0.12, bot = y+h*0.86, lv = top+(bot-top)*(0.3+0.5*((i*37)%10)/10);
      o += `<path d="M${f2(cx-tw/2)} ${f2(top)}V${f2(bot-tw/2)}a${f2(tw/2)} ${f2(tw/2)} 0 0 0 ${f2(tw)} 0V${f2(top)}" fill="none" stroke="${c1}" stroke-width="${f2(0.25*k)}"/><path d="M${f2(cx-tw/2+0.3*k)} ${f2(lv)}V${f2(bot-tw/2)}a${f2(tw/2-0.3*k)} ${f2(tw/2-0.3*k)} 0 0 0 ${f2(tw-0.6*k)} 0V${f2(lv)}Z" fill="${i%3?c1:c2}" fill-opacity="${i%3?.35:.9}"/>`; }
    return o; },
  gelules(x, y, w, h, c1, c2, k=1){ const r = sr(83); let o = '';
    for (let i=0;i<Math.ceil(w*h/(30*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, L = 4.4*k, R = 1.1*k, rot = r()*180;
      o += `<g transform="rotate(${f2(rot)} ${f2(cx)} ${f2(cy)})"><path d="M${f2(cx)} ${f2(cy-R)}H${f2(cx-L/2+R)}a${f2(R)} ${f2(R)} 0 0 0 0 ${f2(2*R)}H${f2(cx)}Z" fill="${c2}"/><path d="M${f2(cx)} ${f2(cy-R)}H${f2(cx+L/2-R)}a${f2(R)} ${f2(R)} 0 0 1 0 ${f2(2*R)}H${f2(cx)}Z" fill="none" stroke="${c1}" stroke-width="${f2(0.25*k)}"/></g>`; }
    return o; },
  comprimes(x, y, w, h, c1, c2, k=1){ const s = 4.6*k; let o = '';
    for (let j=0, yy=y+s/2; yy<y+h+s; j++, yy+=s) for (let i=0, xx=x+s/2+(j%2?s/2:0); xx<x+w+s; i++, xx+=s){ const R = s*0.36, rot = (i*29+j*47)%180;
      o += `<circle cx="${f2(xx)}" cy="${f2(yy)}" r="${f2(R)}" fill="${(i+j)%4?'none':c2}" stroke="${c1}" stroke-width="${f2(0.22*k)}"/><line x1="${f2(xx-R*0.7)}" y1="${f2(yy)}" x2="${f2(xx+R*0.7)}" y2="${f2(yy)}" stroke="${(i+j)%4?c1:'#fff'}" stroke-width="${f2(0.2*k)}" transform="rotate(${rot} ${f2(xx)} ${f2(yy)})"/>`; }
    return o; },
  feuilleMed(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, top = y+h*0.06, bot = y+h*0.94, L = bot-top, W = Math.min(w*0.42, L*0.38); let o = `<path d="M${f2(cx)} ${f2(top)}C${f2(cx+W)} ${f2(top+L*0.25)} ${f2(cx+W)} ${f2(top+L*0.7)} ${f2(cx)} ${f2(bot)}C${f2(cx-W)} ${f2(top+L*0.7)} ${f2(cx-W)} ${f2(top+L*0.25)} ${f2(cx)} ${f2(top)}Z" fill="${c1}" fill-opacity=".15" stroke="${c1}" stroke-width="${f2(0.4*k)}"/><line x1="${f2(cx)}" y1="${f2(top+2*k)}" x2="${f2(cx)}" y2="${f2(bot+L*0.06)}" stroke="${c2}" stroke-width="${f2(0.45*k)}"/>`;
    for (let i=1;i<9;i++){ const yy = top+L*i/10, ww = W*0.8*Math.sin(Math.PI*i/10); o += `<path d="M${f2(cx)} ${f2(yy+L*0.05)}Q${f2(cx+ww*0.5)} ${f2(yy+L*0.03)} ${f2(cx+ww)} ${f2(yy-L*0.03)}M${f2(cx)} ${f2(yy+L*0.05)}Q${f2(cx-ww*0.5)} ${f2(yy+L*0.03)} ${f2(cx-ww)} ${f2(yy-L*0.03)}" fill="none" stroke="${c1}" stroke-width="${f2(0.2*k)}"/>`; }
    return o; },
  ginkgo(x, y, w, h, c1, c2, k=1){ const r = sr(91); let o = '';
    for (let i=0;i<Math.ceil(w*h/(36*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, s = (3+r()*1.8)*k, rot = r()*360;
      let v = ''; for (let q=-4;q<=4;q++){ const a = -Math.PI/2+q*0.16; v += `<line x1="${f2(cx)}" y1="${f2(cy)}" x2="${f2(cx+s*Math.cos(a))}" y2="${f2(cy+s*Math.sin(a))}" stroke="#fff" stroke-width="${f2(0.08*k+0.03)}" opacity=".55"/>`; }
      o += `<g transform="rotate(${f2(rot)} ${f2(cx)} ${f2(cy)})"><path d="M${f2(cx)} ${f2(cy)}L${f2(cx+s*Math.cos(-Math.PI/2-0.75))} ${f2(cy+s*Math.sin(-Math.PI/2-0.75))}A${f2(s)} ${f2(s)} 0 0 1 ${f2(cx-0.4*k)} ${f2(cy-s*0.92)}L${f2(cx)} ${f2(cy-s*0.62)}L${f2(cx+0.4*k)} ${f2(cy-s*0.92)}A${f2(s)} ${f2(s)} 0 0 1 ${f2(cx+s*Math.cos(-Math.PI/2+0.75))} ${f2(cy+s*Math.sin(-Math.PI/2+0.75))}Z" fill="${r()<0.75?c1:c2}"/>${v}<line x1="${f2(cx)}" y1="${f2(cy)}" x2="${f2(cx)}" y2="${f2(cy+s*0.6)}" stroke="${c1}" stroke-width="${f2(0.25*k)}"/></g>`; }
    return o; },
  lotus(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, by = y+h*0.78, s = Math.min(w*0.45, h*0.62); let o = '';
    const petale = (ang, L, W, col, fill) => `<path d="M${f2(cx)} ${f2(by)}C${f2(cx+W)} ${f2(by-L*0.4)} ${f2(cx+W*0.5)} ${f2(by-L*0.85)} ${f2(cx)} ${f2(by-L)}C${f2(cx-W*0.5)} ${f2(by-L*0.85)} ${f2(cx-W)} ${f2(by-L*0.4)} ${f2(cx)} ${f2(by)}Z" transform="rotate(${ang} ${f2(cx)} ${f2(by)})" fill="${fill?col:'none'}" fill-opacity="${fill?.9:0}" stroke="${col}" stroke-width="${f2(0.3*k)}"/>`;
    [[-62,0.62],[62,0.62],[-38,0.82],[38,0.82],[-16,0.95],[16,0.95]].forEach(([a,l]) => o += petale(a, s*l, s*0.24, c1, false));
    o += petale(0, s, s*0.26, c2, true);
    for (let i=0;i<4;i++) o += `<path d="M${f2(cx-s*(0.9-i*0.12))} ${f2(by+(i+1)*1.4*k)}H${f2(cx+s*(0.9-i*0.12))}" stroke="${c1}" stroke-width="${f2(0.2*k)}" opacity="${f2(0.8-i*0.15)}"/>`;
    return o; },
  camomille(x, y, w, h, c1, c2, k=1){ const r = sr(101); let o = '';
    for (let i=0;i<Math.ceil(w*h/(70*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, s = (2.4+r()*1.6)*k;
      for (let q=0;q<14;q++) o += `<ellipse cx="${f2(cx)}" cy="${f2(cy-s*0.62)}" rx="${f2(s*0.14)}" ry="${f2(s*0.42)}" transform="rotate(${f2(q*360/14)} ${f2(cx)} ${f2(cy)})" fill="${c1}" fill-opacity=".85"/>`;
      o += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(s*0.25)}" fill="${c2}"/>`; }
    return o; },
  vertebres(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, n = Math.max(5, Math.floor(h/(4.2*k))), pas = h/n; let o = '';
    for (let i=0;i<n;i++){ const yy = y+i*pas+pas*0.12, vw = Math.min(w*0.32, 8*k)*(0.75+0.25*Math.sin(Math.PI*i/n)), vh = pas*0.62;
      o += `<rect x="${f2(cx-vw/2)}" y="${f2(yy)}" width="${f2(vw)}" height="${f2(vh)}" rx="${f2(vh*0.35)}" fill="${c1}"/><path d="M${f2(cx-vw/2)} ${f2(yy+vh*0.35)}l${f2(-vw*0.45)} ${f2(-vh*0.25)}M${f2(cx+vw/2)} ${f2(yy+vh*0.35)}l${f2(vw*0.45)} ${f2(-vh*0.25)}" stroke="${c1}" stroke-width="${f2(0.5*k)}" stroke-linecap="round"/>`
        + `<rect x="${f2(cx-vw*0.38)}" y="${f2(yy+vh+pas*0.06)}" width="${f2(vw*0.76)}" height="${f2(pas*0.14)}" rx="${f2(pas*0.07)}" fill="${c2}"/>`; }
    return o; },
  articulation(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, s = Math.min(w,h)*0.12; const os = (y1, y2, dir) => `<path d="M${f2(cx-s*0.45)} ${f2(y1)}V${f2(y2-dir*s*0.6)}c${f2(-s*0.9)} ${f2(dir*s*0.1)} ${f2(-s*0.9)} ${f2(dir*s*1.1)} 0 ${f2(dir*s*0.9)}h${f2(s*0.9)}c${f2(s*0.9)} ${f2(dir*s*0.2)} ${f2(s*0.9)} ${f2(-dir*s*0.8)} 0 ${f2(-dir*s*0.9)}V${f2(y1)}" fill="none" stroke="${c1}" stroke-width="${f2(0.5*k)}"/>`;
    return os(y, cy-s*0.4, 1) + os(y+h, cy+s*0.4, -1) + `<ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(s*0.9)}" ry="${f2(s*0.22)}" fill="${c2}"/>`
      + Array.from({length:5}, (_,i) => `<path d="M${f2(cx-s*(2+i*0.6))} ${f2(cy-s*(1.6+i*0.5))}A${f2(s*(2.4+i*0.7))} ${f2(s*(2.4+i*0.7))} 0 0 0 ${f2(cx-s*(2+i*0.6))} ${f2(cy+s*(1.6+i*0.5))}M${f2(cx+s*(2+i*0.6))} ${f2(cy-s*(1.6+i*0.5))}A${f2(s*(2.4+i*0.7))} ${f2(s*(2.4+i*0.7))} 0 0 1 ${f2(cx+s*(2+i*0.6))} ${f2(cy+s*(1.6+i*0.5))}" fill="none" stroke="${c1}" stroke-width="${f2(0.15*k+0.03)}" opacity="${f2(0.7-i*0.1)}"/>`).join(''); },
  arcsDoux(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h*1.02; let o = '';
    for (let i=0;i<7;i++){ const R = Math.min(w*0.48, h*0.95)-i*2.3*k; if (R<=1) break; o += `<path d="M${f2(cx-R)} ${f2(cy)}A${f2(R)} ${f2(R)} 0 0 1 ${f2(cx+R)} ${f2(cy)}" fill="none" stroke="${i%2?c2:c1}" stroke-width="${f2(1.5*k)}" stroke-linecap="round" opacity="${f2(1-i*0.08)}"/>`; }
    return o + [[0.18,0.3],[0.82,0.22],[0.7,0.5],[0.25,0.6]].map(([a,b]) => `<path d="M${f2(x+w*a)} ${f2(y+h*b-1*k)}l${f2(0.3*k)} ${f2(0.7*k)}l${f2(0.7*k)} ${f2(0.3*k)}l${f2(-0.7*k)} ${f2(0.3*k)}l${f2(-0.3*k)} ${f2(0.7*k)}l${f2(-0.3*k)} ${f2(-0.7*k)}l${f2(-0.7*k)} ${f2(-0.3*k)}l${f2(0.7*k)} ${f2(-0.3*k)}Z" fill="${c2}"/>`).join(''); },
  nuages(x, y, w, h, c1, c2, k=1){ const r = sr(111); let o = '';
    for (let i=0;i<Math.ceil(w*h/(60*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, s = (2+r()*1.5)*k;
      o += `<path d="M${f2(cx-s*1.6)} ${f2(cy+s*0.5)}a${f2(s*0.6)} ${f2(s*0.6)} 0 0 1 ${f2(s*0.4)} ${f2(-s*1)}a${f2(s*0.9)} ${f2(s*0.9)} 0 0 1 ${f2(s*1.6)} ${f2(-s*0.3)}a${f2(s*0.7)} ${f2(s*0.7)} 0 0 1 ${f2(s*1.2)} ${f2(s*1.3)}Z" fill="${r()<0.7?c1:c2}" fill-opacity=".9"/>`; }
    return o; },
  pansements(x, y, w, h, c1, c2, k=1){ const r = sr(121); let o = '';
    for (let i=0;i<Math.ceil(w*h/(55*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, L = 6*k, H = 1.9*k, rot = r()<0.5 ? 45 : -45;
      o += `<g transform="rotate(${rot} ${f2(cx)} ${f2(cy)})"><rect x="${f2(cx-L/2)}" y="${f2(cy-H/2)}" width="${f2(L)}" height="${f2(H)}" rx="${f2(H/2)}" fill="${c1}"/><rect x="${f2(cx-L*0.17)}" y="${f2(cy-H*0.34)}" width="${f2(L*0.34)}" height="${f2(H*0.68)}" rx="${f2(0.3*k)}" fill="${c2}"/>${[-1,0,1].map(q => `<circle cx="${f2(cx-L*0.33)}" cy="${f2(cy+q*H*0.22)}" r="${f2(0.12*k)}" fill="#fff"/><circle cx="${f2(cx+L*0.33)}" cy="${f2(cy+q*H*0.22)}" r="${f2(0.12*k)}" fill="#fff"/>`).join('')}</g>`; }
    return o; },
  echographie(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h*0.02, R = h*0.98, a0 = Math.PI/2-0.62, a1 = Math.PI/2+0.62, r = sr(131); let o = `<path d="M${f2(cx)} ${f2(cy)}L${f2(cx+R*Math.cos(a0))} ${f2(cy+R*Math.sin(a0))}A${f2(R)} ${f2(R)} 0 0 1 ${f2(cx+R*Math.cos(a1))} ${f2(cy+R*Math.sin(a1))}Z" fill="${c1}" fill-opacity=".12" stroke="${c1}" stroke-width="${f2(0.3*k)}"/>`;
    for (let i=1;i<9;i++){ const rr = R*i/9; o += `<path d="M${f2(cx+rr*Math.cos(a0))} ${f2(cy+rr*Math.sin(a0))}A${f2(rr)} ${f2(rr)} 0 0 1 ${f2(cx+rr*Math.cos(a1))} ${f2(cy+rr*Math.sin(a1))}" fill="none" stroke="${c1}" stroke-width="${f2(0.12*k+0.04)}" opacity=".6"/>`; }
    for (let i=0;i<Math.ceil(R*R*0.5/k/k);i++){ const a = a0+(a1-a0)*r(), rr = R*(0.15+0.8*r()); o += `<circle cx="${f2(cx+rr*Math.cos(a))}" cy="${f2(cy+rr*Math.sin(a))}" r="${f2((0.1+r()*0.2)*k)}" fill="${c1}" opacity=".6"/>`; }
    return o + `<ellipse cx="${f2(cx)}" cy="${f2(cy+R*0.6)}" rx="${f2(R*0.14)}" ry="${f2(R*0.1)}" fill="none" stroke="${c2}" stroke-width="${f2(0.45*k)}"/>`; },
  cotes(x, y, w, h, c1, c2, k=1){ const cx = x+w/2; let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${melange(c1,'#000000',.55)}"/>`;
    for (let gx=x; gx<x+w; gx+=3*k) o += `<line x1="${f2(gx)}" y1="${y}" x2="${f2(gx)}" y2="${y+h}" stroke="#fff" stroke-width="${f2(0.08*k+0.03)}" opacity=".12"/>`;
    o += `<rect x="${f2(cx-1.2*k)}" y="${f2(y+h*0.05)}" width="${f2(2.4*k)}" height="${f2(h*0.9)}" rx="${f2(1*k)}" fill="#fff" opacity=".7"/>`;
    for (let i=0;i<9;i++){ const yy = y+h*(0.12+i*0.09), L = Math.min(w*0.42, h*0.55)*(0.65+0.35*Math.sin(Math.PI*(i+1)/10));
      o += `<path d="M${f2(cx-1.4*k)} ${f2(yy)}C${f2(cx-L*0.6)} ${f2(yy-2*k)} ${f2(cx-L)} ${f2(yy+1*k)} ${f2(cx-L*0.95)} ${f2(yy+4*k)}M${f2(cx+1.4*k)} ${f2(yy)}C${f2(cx+L*0.6)} ${f2(yy-2*k)} ${f2(cx+L)} ${f2(yy+1*k)} ${f2(cx+L*0.95)} ${f2(yy+4*k)}" fill="none" stroke="${i===4?c2:'#ffffff'}" stroke-width="${f2(0.6*k)}" stroke-linecap="round" opacity="${i===4?1:.62}"/>`; }
    return o; },
  flux(x, y, w, h, c1, c2, k=1){ let o = '';
    for (let i=0;i<16;i++){ const t = i/15, y0 = y+h*t, y1 = y+h*(0.5+(t-0.5)*0.25); o += `<path d="M${x} ${f2(y0)}C${f2(x+w*0.4)} ${f2(y0)} ${f2(x+w*0.45)} ${f2(y1)} ${f2(x+w*0.65)} ${f2(y1)}S${f2(x+w*0.9)} ${f2(y+h*(1-t))} ${x+w} ${f2(y+h*(1-t))}" fill="none" stroke="${i===7?c2:c1}" stroke-width="${f2((i===7?0.5:0.2)*k)}"/>`; }
    return o; },
  pouls(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h/2, R = Math.min(w,h)*0.24; let o = `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="none" stroke="${c1}" stroke-width="${f2(0.3*k)}"/>`;
    for (let q=0;q<96;q++){ const a = q*Math.PI/48, L = R*(0.15+0.55*Math.abs(Math.sin(q*0.4)*Math.sin(q*0.13))); o += `<line x1="${f2(cx+(R+0.8*k)*Math.cos(a))}" y1="${f2(cy+(R+0.8*k)*Math.sin(a))}" x2="${f2(cx+(R+0.8*k+L)*Math.cos(a))}" y2="${f2(cy+(R+0.8*k+L)*Math.sin(a))}" stroke="${q%16===0?c2:c1}" stroke-width="${f2(0.35*k)}" stroke-linecap="round"/>`; }
    return o + `<path d="M${f2(cx-R*0.75)} ${f2(cy)}h${f2(R*0.4)}l${f2(R*0.15)} ${f2(-R*0.4)}l${f2(R*0.2)} ${f2(R*0.75)}l${f2(R*0.15)} ${f2(-R*0.35)}h${f2(R*0.6)}" fill="none" stroke="${c2}" stroke-width="${f2(0.45*k)}" stroke-linejoin="round"/>`; },
  suture(x, y, w, h, c1, c2, k=1){ let o = ''; const n = Math.max(2, Math.round(h/(9*k)));
    for (let j=0;j<n;j++){ const yy = y+h*(j+0.5)/n; let d = ''; for (let xx=x; xx<=x+w; xx+=0.5) d += (d?'L':'M')+f2(xx)+' '+f2(yy+1.2*k*Math.sin((xx-x)/(6*k)+j));
      o += `<path d="${d}" fill="none" stroke="${c1}" stroke-width="${f2(0.3*k)}"/>`;
      for (let xx=x+1.5*k; xx<x+w; xx+=2.2*k){ const yc = yy+1.2*k*Math.sin((xx-x)/(6*k)+j); o += `<line x1="${f2(xx-0.8*k)}" y1="${f2(yc-1.4*k)}" x2="${f2(xx+0.8*k)}" y2="${f2(yc+1.4*k)}" stroke="${c2}" stroke-width="${f2(0.3*k)}" stroke-linecap="round"/>`; } }
    return o; },
  plume(x, y, w, h, c1, c2, k=1){ const x1 = x+w*0.2, y1 = y+h*0.92, x2 = x+w*0.85, y2 = y+h*0.06; let o = `<path d="M${f2(x1)} ${f2(y1)}Q${f2(x+w*0.45)} ${f2(y+h*0.45)} ${f2(x2)} ${f2(y2)}" fill="none" stroke="${c2}" stroke-width="${f2(0.45*k)}"/>`;
    for (let i=2;i<26;i++){ const t = i/26, u = 1-t, px = u*u*x1+2*u*t*(x+w*0.45)+t*t*x2, py = u*u*y1+2*u*t*(y+h*0.45)+t*t*y2, L = Math.min(w,h)*0.32*Math.sin(Math.PI*t)*(t>0.15?1:0.3);
      o += `<path d="M${f2(px)} ${f2(py)}q${f2(-L*0.3)} ${f2(-L*0.15)} ${f2(-L*0.55)} ${f2(-L*0.75)}M${f2(px)} ${f2(py)}q${f2(L*0.45)} ${f2(L*0.05)} ${f2(L*0.85)} ${f2(-L*0.38)}" fill="none" stroke="${c1}" stroke-width="${f2(0.15*k+0.03)}"/>`; }
    return o; },
  mosaiqueBleue(x, y, w, h, c1, c2, k=1){ const s = 2.2*k, r = sr(141); let o = '';
    for (let yy=y; yy<y+h; yy+=s) for (let xx=x; xx<x+w; xx+=s){ const t = Math.min(1, Math.max(0, (xx-x)/w*0.8 + r()*0.35)); if (r() < 0.06) { o += `<rect x="${f2(xx+0.2*k)}" y="${f2(yy+0.2*k)}" width="${f2(s-0.4*k)}" height="${f2(s-0.4*k)}" fill="${c2}"/>`; continue; }
      o += `<rect x="${f2(xx+0.2*k)}" y="${f2(yy+0.2*k)}" width="${f2(s-0.4*k)}" height="${f2(s-0.4*k)}" fill="${melange(c1,'#ffffff',t*0.75)}"/>`; }
    return o; },
  nid(x, y, w, h, c1, c2, k=1){ const s = 2.6*k, hh = s*Math.sqrt(3); let o = '';
    for (let j=0, yy=y; yy<y+h+hh; j++, yy+=hh/2) for (let xx=x+(j%2?1.5*s:0); xx<x+w+3*s; xx+=3*s){ const p = []; for (let q=0;q<6;q++) p.push([xx+s*Math.cos(q*Math.PI/3), yy+s*Math.sin(q*Math.PI/3)]);
      const f = ((Math.round(xx*3)+j*7)%9); o += `<path d="${P2(p)}Z" fill="${f===0?c2:f<3?c1:'none'}" fill-opacity="${f<3&&f>0?.3:1}" stroke="${c1}" stroke-width="${f2(0.2*k)}"/>`; }
    return o; },
  bulles(x, y, w, h, c1, c2, k=1){ const r = sr(151); let o = '';
    for (let i=0;i<Math.ceil(w*h/(18*k*k));i++){ const cx = x+r()*w, cy = y+r()*h, R = (0.4+Math.pow(r(),3)*3.2)*k;
      o += `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R)}" fill="none" stroke="${R>2.4*k?c2:c1}" stroke-width="${f2(0.2*k)}"/><path d="M${f2(cx-R*0.55)} ${f2(cy-R*0.15)}a${f2(R*0.6)} ${f2(R*0.6)} 0 0 1 ${f2(R*0.4)} ${f2(-R*0.4)}" fill="none" stroke="${c1}" stroke-width="${f2(0.15*k+0.03)}"/>`; }
    return o; },
  galets(x, y, w, h, c1, c2, k=1){ const cx = x+w/2; let o = '', yy = y+h*0.92;
    [[0.42,0.11],[0.34,0.1],[0.26,0.09],[0.18,0.08],[0.11,0.07]].forEach(([rw,rh],i) => { const RX = Math.min(w,h*1.6)*rw, RY = h*rh; yy -= RY*(i?1.85:1);
      o += `<ellipse cx="${f2(cx+(i%2?1:-1)*0.6*k)}" cy="${f2(yy)}" rx="${f2(RX)}" ry="${f2(RY)}" fill="${i===4?c2:c1}" fill-opacity="${i===4?1:f2(0.85-i*0.12)}"/>`; });
    for (let i=0;i<3;i++) o += `<path d="M${x} ${f2(y+h*0.97+i*0.9*k)}H${x+w}" stroke="${c1}" stroke-width="${f2(0.2*k)}" opacity="${f2(0.6-i*0.15)}"/>`;
    return o; },
  microscope(x, y, w, h, c1, c2, k=1){ const s = Math.min(w,h)*0.9, ox = x+(w-s*0.7)/2, oy = y+(h-s)/2;
    return `<path d="M${f2(ox+s*0.15)} ${f2(oy+s*0.95)}h${f2(s*0.55)}" stroke="${c1}" stroke-width="${f2(1*k)}" stroke-linecap="round"/><path d="M${f2(ox+s*0.42)} ${f2(oy+s*0.95)}v${f2(-s*0.12)}c${f2(s*0.25)} 0 ${f2(s*0.35)} ${f2(-s*0.25)} ${f2(s*0.25)} ${f2(-s*0.45)}" fill="none" stroke="${c1}" stroke-width="${f2(0.6*k)}"/>`
      + `<rect x="${f2(ox+s*0.25)}" y="${f2(oy+s*0.08)}" width="${f2(s*0.13)}" height="${f2(s*0.42)}" rx="${f2(s*0.03)}" fill="${c1}" transform="rotate(-25 ${f2(ox+s*0.31)} ${f2(oy+s*0.3)})"/><rect x="${f2(ox+s*0.16)}" y="${f2(oy+s*0.62)}" width="${f2(s*0.32)}" height="${f2(0.6*k)}" fill="${c2}"/>`
      + `<circle cx="${f2(ox+s*0.33)}" cy="${f2(oy+s*0.06)}" r="${f2(s*0.04)}" fill="${c2}"/>`; },
  pharmacie(x, y, w, h, c1, c2, k=1){ const s = 6*k; let o = '';
    for (let j=0, yy=y; yy<y+h+s; j++, yy+=s) for (let i=0, xx=x; xx<x+w+s; i++, xx+=s){ const t = (i*7+j*3)%6;
      if (t===0) o += `<path d="M${f2(xx+s*0.4)} ${f2(yy+s*0.15)}h${f2(s*0.2)}v${f2(s*0.25)}h${f2(s*0.25)}v${f2(s*0.2)}h${f2(-s*0.25)}v${f2(s*0.25)}h${f2(-s*0.2)}v${f2(-s*0.25)}h${f2(-s*0.25)}v${f2(-s*0.2)}h${f2(s*0.25)}Z" fill="${c2}"/>`;
      else if (t===1) o += `<circle cx="${f2(xx+s/2)}" cy="${f2(yy+s/2)}" r="${f2(s*0.2)}" fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}"/>`;
      else if (t===3) o += `<rect x="${f2(xx+s*0.25)}" y="${f2(yy+s*0.4)}" width="${f2(s*0.5)}" height="${f2(s*0.2)}" rx="${f2(s*0.1)}" fill="none" stroke="${c1}" stroke-width="${f2(0.22*k)}" transform="rotate(45 ${f2(xx+s/2)} ${f2(yy+s/2)})"/>`;
      else if (t===4) o += `<circle cx="${f2(xx+s/2)}" cy="${f2(yy+s/2)}" r="${f2(0.4*k)}" fill="${c1}"/>`; }
    return o; },
  ondeCardio(x, y, w, h, c1, c2, k=1){ let o = ''; for (let i=0;i<5;i++){ const ym = y+h*(0.2+i*0.15), u = 3.4*k; let d = `M${x} ${f2(ym)}`, xx = x+(i*2.3*k)%(u*7);
      d += `H${f2(xx)}`; while (xx < x+w) { d += `h${f2(u*2)}l${f2(u*0.35)} ${f2(-h*0.05)}l${f2(u*0.35)} ${f2(h*0.05)}h${f2(u*0.4)}l${f2(u*0.25)} ${f2(h*0.08)}l${f2(u*0.35)} ${f2(-h*0.3)}l${f2(u*0.35)} ${f2(h*0.38)}l${f2(u*0.25)} ${f2(-h*0.16)}h${f2(u*2.6)}`; xx += u*7; }
      o += `<path d="${d}" fill="none" stroke="${i===2?c2:c1}" stroke-width="${f2((i===2?0.45:0.18)*k)}" opacity="${i===2?1:.7}" stroke-linejoin="round"/>`; }
    return o; },
  ruban(x, y, w, h, c1, c2, k=1){ let o = ''; const n = 7;
    for (let i=0;i<n;i++){ const off = (i-(n-1)/2)*2.2*k; o += `<path d="M${f2(x-2)} ${f2(y+h*0.8+off)}C${f2(x+w*0.3)} ${f2(y+h*0.1+off)} ${f2(x+w*0.6)} ${f2(y+h*1.0+off)} ${f2(x+w+2)} ${f2(y+h*0.25+off)}" fill="none" stroke="${i===3?c2:c1}" stroke-width="${f2((i===3?0.7:0.25)*k)}" opacity="${f2(1-Math.abs(i-3)*0.18)}"/>`; }
    return o; },
  pointsVie(x, y, w, h, c1, c2, k=1){ const s = 2.4*k, cx = x+w*0.3, cy = y+h*0.5; let o = '';
    for (let yy=y; yy<y+h+s; yy+=s) for (let xx=x; xx<x+w+s; xx+=s){ const d = Math.hypot(xx-cx, (yy-cy)*1.3), v = Math.sin(d/(2.2*k)); const R = s*0.12+s*0.26*Math.max(0, v);
      o += `<circle cx="${f2(xx)}" cy="${f2(yy)}" r="${f2(R)}" fill="${d<6*k?c2:c1}"/>`; }
    return o; },
  /* ---------- Avocats ---------- */
  balance(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, t = y+h*0.12, b = y+h*0.9, L = Math.min(w*0.4, h*0.7);
    const plat = (px) => `<path d="M${f2(px)} ${f2(t+h*0.08)}l${f2(-L*0.25)} ${f2(h*0.35)}M${f2(px)} ${f2(t+h*0.08)}l${f2(L*0.25)} ${f2(h*0.35)}" stroke="${c1}" stroke-width="${f2(0.2*k)}"/><path d="M${f2(px-L*0.3)} ${f2(t+h*0.43)}a${f2(L*0.3)} ${f2(L*0.14)} 0 0 0 ${f2(L*0.6)} 0Z" fill="${c2}"/>`;
    return `<line x1="${f2(cx)}" y1="${f2(t)}" x2="${f2(cx)}" y2="${f2(b)}" stroke="${c1}" stroke-width="${f2(0.6*k)}"/><path d="M${f2(cx-L*0.35)} ${f2(b)}h${f2(L*0.7)}" stroke="${c1}" stroke-width="${f2(1*k)}" stroke-linecap="round"/><circle cx="${f2(cx)}" cy="${f2(t-1*k)}" r="${f2(1*k)}" fill="${c2}"/>`
      + `<path d="M${f2(cx-L)} ${f2(t+h*0.08)}Q${f2(cx)} ${f2(t-h*0.02)} ${f2(cx+L)} ${f2(t+h*0.08)}" fill="none" stroke="${c1}" stroke-width="${f2(0.5*k)}"/>` + plat(cx-L) + plat(cx+L); },
  colonnes(x, y, w, h, c1, c2, k=1){ const n = Math.max(3, Math.round(w/(7*k))), pas = w/n; let o = `<rect x="${x}" y="${f2(y+h*0.06)}" width="${w}" height="${f2(h*0.08)}" fill="${c1}"/><rect x="${x}" y="${f2(y+h*0.86)}" width="${w}" height="${f2(h*0.08)}" fill="${c1}"/>`;
    for (let i=0;i<n;i++){ const cx = x+pas*(i+0.5), cw = pas*0.42, t = y+h*0.17, b = y+h*0.83;
      o += `<rect x="${f2(cx-cw*0.7)}" y="${f2(t-h*0.03)}" width="${f2(cw*1.4)}" height="${f2(h*0.03)}" fill="${c2}"/><rect x="${f2(cx-cw*0.7)}" y="${f2(b)}" width="${f2(cw*1.4)}" height="${f2(h*0.03)}" fill="${c2}"/>`;
      for (let q=0;q<4;q++) o += `<rect x="${f2(cx-cw/2+q*cw/4+cw*0.04)}" y="${f2(t)}" width="${f2(cw/4-cw*0.08)}" height="${f2(b-t)}" fill="${c1}" fill-opacity=".75"/>`; }
    return o; },
  fronton(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, b = y+h*0.92, W = Math.min(w*0.46, h*0.9), t = b-h*0.82; let o = `<path d="M${f2(cx-W)} ${f2(t+h*0.22)}L${f2(cx)} ${f2(t)}L${f2(cx+W)} ${f2(t+h*0.22)}Z" fill="none" stroke="${c1}" stroke-width="${f2(0.5*k)}"/><path d="M${f2(cx-W*0.8)} ${f2(t+h*0.19)}L${f2(cx)} ${f2(t+h*0.05)}L${f2(cx+W*0.8)} ${f2(t+h*0.19)}" fill="none" stroke="${c2}" stroke-width="${f2(0.25*k)}"/>`;
    o += `<rect x="${f2(cx-W)}" y="${f2(t+h*0.24)}" width="${f2(2*W)}" height="${f2(h*0.05)}" fill="${c1}"/><rect x="${f2(cx-W*1.05)}" y="${f2(b)}" width="${f2(2.1*W)}" height="${f2(h*0.05)}" fill="${c1}"/><rect x="${f2(cx-W*1.12)}" y="${f2(b+h*0.05)}" width="${f2(2.24*W)}" height="${f2(h*0.03)}" fill="${c2}"/>`;
    for (let i=0;i<6;i++){ const px = cx-W*0.85+i*W*0.34; o += `<rect x="${f2(px-W*0.06)}" y="${f2(t+h*0.31)}" width="${f2(W*0.12)}" height="${f2(b-t-h*0.31)}" fill="none" stroke="${c1}" stroke-width="${f2(0.3*k)}"/><line x1="${f2(px)}" y1="${f2(t+h*0.33)}" x2="${f2(px)}" y2="${f2(b-h*0.02)}" stroke="${c1}" stroke-width="${f2(0.15*k+0.03)}"/>`; }
    return o; },
  laurier(x, y, w, h, c1, c2, k=1){ const cx = x+w/2, cy = y+h*0.52, R = Math.min(w,h)*0.4; let o = '';
    for (const s of [-1,1]){ o += `<path d="M${f2(cx+s*R*0.15)} ${f2(cy+R)}A${f2(R)} ${f2(R)} 0 0 ${s<0?1:0} ${f2(cx+s*R*0.7)} ${f2(cy-R*0.72)}" fill="none" stroke="${c1}" stroke-width="${f2(0.35*k)}"/>`;
      for (let i=0;i<11;i++){ const a = Math.PI/2 + s*(0.25+i*0.21), px = cx+R*Math.cos(a)*(s<0?1:1), py = cy+R*Math.sin(a), ang = a*180/Math.PI + (s<0?0:180);
        o += `<ellipse cx="${f2(px+s*R*0.0)}" cy="${f2(py)}" rx="${f2(R*0.07)}" ry="${f2(R*0.17)}" transform="rotate(${f2(ang+s*35)} ${f2(px)} ${f2(py)})" fill="${i%4===1?c2:c1}" fill-opacity=".9"/><ellipse cx="${f2(px)}" cy="${f2(py)}" rx="${f2(R*0.07)}" ry="${f2(R*0.17)}" transform="rotate(${f2(ang-s*40)} ${f2(px)} ${f2(py)})" fill="${c1}" fill-opacity=".6"/>`; } }
    return o; },
  maillet(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.48, cy = y+h*0.42, s = Math.min(w,h)*0.32;
    return `<g transform="rotate(-35 ${f2(cx)} ${f2(cy)})"><rect x="${f2(cx-s*0.75)}" y="${f2(cy-s*0.28)}" width="${f2(s*1.5)}" height="${f2(s*0.56)}" rx="${f2(s*0.08)}" fill="${c1}"/><rect x="${f2(cx-s*0.62)}" y="${f2(cy-s*0.32)}" width="${f2(s*0.14)}" height="${f2(s*0.64)}" fill="${c2}"/><rect x="${f2(cx+s*0.48)}" y="${f2(cy-s*0.32)}" width="${f2(s*0.14)}" height="${f2(s*0.64)}" fill="${c2}"/><rect x="${f2(cx-s*0.07)}" y="${f2(cy+s*0.28)}" width="${f2(s*0.14)}" height="${f2(s*1.35)}" rx="${f2(s*0.05)}" fill="${c1}"/></g>`
      + `<rect x="${f2(x+w*0.48)}" y="${f2(y+h*0.82)}" width="${f2(s*1.4)}" height="${f2(s*0.18)}" rx="${f2(s*0.04)}" fill="${c2}"/><rect x="${f2(x+w*0.48+s*0.15)}" y="${f2(y+h*0.82-s*0.12)}" width="${f2(s*1.1)}" height="${f2(s*0.14)}" rx="${f2(s*0.04)}" fill="${c1}"/>`; },
  livres(x, y, w, h, c1, c2, k=1){ let o = '', xx = x; const r = sr(161); const yb = y+h*0.95;
    o += `<rect x="${x}" y="${f2(yb)}" width="${w}" height="${f2(0.8*k)}" fill="${c2}"/>`;
    while (xx < x+w) { const bw = (2.2+r()*1.6)*k, bh = h*(0.62+r()*0.28), col = r()<0.3 ? c2 : c1;
      o += `<rect x="${f2(xx)}" y="${f2(yb-bh)}" width="${f2(bw-0.25*k)}" height="${f2(bh)}" fill="${col}" fill-opacity="${col===c1?f2(0.75+r()*0.25):1}"/><rect x="${f2(xx+0.3*k)}" y="${f2(yb-bh+bh*0.12)}" width="${f2(bw-0.85*k)}" height="${f2(0.25*k)}" fill="#fff" opacity=".7"/><rect x="${f2(xx+0.3*k)}" y="${f2(yb-bh*0.18)}" width="${f2(bw-0.85*k)}" height="${f2(0.25*k)}" fill="#fff" opacity=".7"/>`; xx += bw; }
    return o; },
  rosette(x, y, w, h, c1, c2, k=1, f={}){ const cx = x+w/2, cy = y+h*0.42, R = Math.min(w,h)*0.3; let d = '';
    for (let s=0;s<=360;s+=2){ const t = s*Math.PI/180, rr = R*(1+0.06*Math.sin(30*t)); d += (s?'L':'M')+f2(cx+rr*Math.cos(t))+' '+f2(cy+rr*Math.sin(t)); }
    return `<path d="M${f2(cx-R*0.45)} ${f2(cy+R*0.6)}l${f2(-R*0.35)} ${f2(R*1.25)}l${f2(R*0.32)} ${f2(-R*0.2)}l${f2(R*0.2)} ${f2(R*0.3)}l${f2(R*0.18)} ${f2(-R*1.2)}ZM${f2(cx+R*0.45)} ${f2(cy+R*0.6)}l${f2(R*0.35)} ${f2(R*1.25)}l${f2(-R*0.32)} ${f2(-R*0.2)}l${f2(-R*0.2)} ${f2(R*0.3)}l${f2(-R*0.18)} ${f2(-R*1.2)}Z" fill="${c2}"/>`
      + `<path d="${d}Z" fill="${c1}"/><circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(R*0.78)}" fill="none" stroke="${c2}" stroke-width="${f2(0.3*k)}"/>` + tc(cx, cy+R*0.22, initiales(f), R*0.6, {f:'pf', w:700, anchor:'middle', fill:c2}); },
  parchemin(x, y, w, h, c1, c2, k=1){ const px = x+w*0.12, pw = w*0.76, py = y+h*0.12, ph = h*0.76, r = Math.min(ph*0.09, 2.6*k); let o = `<rect x="${f2(px)}" y="${f2(py+r)}" width="${f2(pw)}" height="${f2(ph-2*r)}" fill="${c1}" fill-opacity=".08" stroke="${c1}" stroke-width="${f2(0.3*k)}"/>`;
    for (const yy of [py, py+ph-2*r]) o += `<rect x="${f2(px-r)}" y="${f2(yy)}" width="${f2(pw+2*r)}" height="${f2(2*r)}" rx="${f2(r)}" fill="${c1}"/><circle cx="${f2(px-r)}" cy="${f2(yy+r)}" r="${f2(r*0.5)}" fill="${c2}"/><circle cx="${f2(px+pw+r)}" cy="${f2(yy+r)}" r="${f2(r*0.5)}" fill="${c2}"/>`;
    for (let yy=py+3*r; yy<py+ph-3*r; yy+=1.9*k) o += `<line x1="${f2(px+pw*0.1)}" y1="${f2(yy)}" x2="${f2(px+pw*(0.9-((yy*7)%3)*0.08))}" y2="${f2(yy)}" stroke="${c1}" stroke-width="${f2(0.2*k)}" opacity=".6"/>`;
    return o; },
  toge(x, y, w, h, c1, c2, k=1){ let o = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c1}"/>`;
    for (let xx=x+w*0.1; xx<x+w; xx+=w*0.3) o += `<rect x="${f2(xx)}" y="${y}" width="${f2(w*0.03)}" height="${h}" fill="${c2}"/><rect x="${f2(xx+w*0.045)}" y="${y}" width="${f2(w*0.008+0.2*k)}" height="${h}" fill="${c2}" opacity=".6"/>`;
    const cx = x+w*0.5, t = y+h*0.05; return o + `<path d="M${f2(cx-3*k)} ${f2(t)}h${f2(6*k)}l${f2(-1*k)} ${f2(8*k)}l${f2(-2*k)} ${f2(-2*k)}l${f2(-2*k)} ${f2(2*k)}Z" fill="#fff"/><line x1="${f2(cx)}" y1="${f2(t)}" x2="${f2(cx)}" y2="${f2(t+6*k)}" stroke="${c1}" stroke-width="${f2(0.2*k)}"/>`; },
  exlibris(x, y, w, h, c1, c2, k=1, f={}){ const cx = x+w/2, cy = y+h/2, rx = Math.min(w*0.38, h*0.5), ry = rx*0.72; let o = `<ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rx)}" ry="${f2(ry)}" fill="none" stroke="${c1}" stroke-width="${f2(0.6*k)}"/><ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rx*0.9)}" ry="${f2(ry*0.86)}" fill="none" stroke="${c2}" stroke-width="${f2(0.2*k)}"/>`;
    for (let q=0;q<24;q++){ const a = q*Math.PI/12; o += `<circle cx="${f2(cx+rx*1.08*Math.cos(a))}" cy="${f2(cy+ry*1.1*Math.sin(a))}" r="${f2(0.35*k)}" fill="${c2}"/>`; }
    return o + tc(cx, cy+ry*0.3, initiales(f), ry*0.9, {f:'pf', w:700, anchor:'middle', fill:c1}); },
  paragraphe(x, y, w, h, c1, c2, k=1){ const s = 6*k; let o = '';
    for (let j=0, yy=y+s*0.8; yy<y+h+s; j++, yy+=s) for (let i=0, xx=x+(j%2?s/2:0); xx<x+w+s; i++, xx+=s)
      o += tc(xx, yy, (i+j)%3 ? '§' : '¶', s*0.62, {f:'pf', anchor:'middle', fill:(i*5+j)%7===0?c2:c1});
    return o; },
  plumeEncre(x, y, w, h, c1, c2, k=1){ const cx = x+w*0.62, by = y+h*0.92, s = Math.min(w,h)*0.3;
    return `<path d="M${f2(cx-s*0.5)} ${f2(by)}h${f2(s)}l${f2(-s*0.1)} ${f2(-s*0.55)}h${f2(-s*0.8)}Z" fill="${c1}"/><rect x="${f2(cx-s*0.3)}" y="${f2(by-s*0.7)}" width="${f2(s*0.6)}" height="${f2(s*0.15)}" rx="${f2(s*0.05)}" fill="${c2}"/>`
      + MOTIFS.plume(cx-s*2.2, y, s*2.4, h*0.86, c1, c2, k); },
  blason(x, y, w, h, c1, c2, k=1, f={}){ const cx = x+w/2, t = y+h*0.1, W = Math.min(w*0.32, h*0.36), H = Math.min(h*0.8, W*2.4);
    const d = `M${f2(cx-W)} ${f2(t)}H${f2(cx+W)}V${f2(t+H*0.5)}C${f2(cx+W)} ${f2(t+H*0.8)} ${f2(cx+W*0.4)} ${f2(t+H*0.92)} ${f2(cx)} ${f2(t+H)}C${f2(cx-W*0.4)} ${f2(t+H*0.92)} ${f2(cx-W)} ${f2(t+H*0.8)} ${f2(cx-W)} ${f2(t+H*0.5)}Z`;
    return `<path d="${d}" fill="${c1}"/><path d="${d}" fill="none" stroke="${c2}" stroke-width="${f2(0.35*k)}" transform="translate(${f2(cx)} ${f2(t+H*0.45)}) scale(.88) translate(${f2(-cx)} ${f2(-(t+H*0.45))})"/>`
      + `<line x1="${f2(cx-W*0.7)}" y1="${f2(t+H*0.32)}" x2="${f2(cx+W*0.7)}" y2="${f2(t+H*0.32)}" stroke="${c2}" stroke-width="${f2(0.3*k)}"/>` + tc(cx, t+H*0.66, initiales(f), H*0.26, {f:'pf', w:700, anchor:'middle', fill:c2}); },
});

/* Mises en page supplémentaires (pour varier les 65 nouveaux modèles) */
Object.assign(SIG_RECTO, {
  arche(f,c,a,m,o){ const ff = POL(o.ff), X = 54, W = 25, T = 7, g = uid();
    return fond(o.fond || '#FBF9F4') + `<defs><clipPath id="${g}"><path d="M${X} ${CH}V${T+W/2}A${W/2} ${W/2} 0 0 1 ${X+W} ${T+W/2}V${CH}Z"/></clipPath></defs><path d="M${X} ${CH}V${T+W/2}A${W/2} ${W/2} 0 0 1 ${X+W} ${T+W/2}V${CH}Z" fill="${c}"/>`
      + `<g clip-path="url(#${g})">${MOTIFS[m](X, T, W, CH-T, pale(c,.3), a, 1, f)}</g><path d="M${X-1} ${CH}V${T+W/2}A${W/2+1} ${W/2+1} 0 0 1 ${X+W+1} ${T+W/2}V${CH}" fill="none" stroke="${a}" stroke-width="0.3"/>`
      + logo(f, M, M, 10, c) + tc(M, 23, f.nom, 4.6, {ff, w:700, fill:c, max:X-M-4}) + tc(M, 27.4, maj(f.fonction), 1.75, {w:600, ls:0.55, fill:lisible(a), max:X-M-4})
      + coord(f, M, 35, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.85, pas:3.75, max:X-M-8}); },
  diagonale(f,c,a,m,o){ const ff = POL(o.ff), g = uid();
    return fond('#fff') + `<defs><clipPath id="${g}"><path d="M${CW*0.52} 0H${CW}V${CH}H${CW*0.72}Z"/></clipPath></defs><path d="M${CW*0.52} 0H${CW}V${CH}H${CW*0.72}Z" fill="${c}"/>`
      + `<g clip-path="url(#${g})">${opa(.85, MOTIFS[m](CW*0.5, 0, CW*0.5, CH, pale(c,.3), a, 1, f))}</g><path d="M${CW*0.52-1.4} 0L${CW*0.72-1.4} ${CH}" stroke="${a}" stroke-width="0.45"/>`
      + logo(f, CW-M-12, CH-M-12, 12, c, c) + tc(M, 15, f.nom, 4.4, {ff, w:700, fill:c, max:37}) + tc(M, 19.3, maj(f.fonction), 1.7, {w:600, ls:0.5, fill:lisible(a), max:37})
      + coord(f, M, 29.5, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.85, pas:3.9, max:40}); },
  ruban(f,c,a,m,o){ const ff = POL(o.ff), X = 62, W = 11;
    return fond('#fff') + `<rect x="${X}" width="${W}" height="${CH}" fill="${c}"/>` + clipR(X, 0, W, CH, MOTIFS[m](X, 0, W, CH, pale(c,.3), a, 1, f)) + `<rect x="${X-0.8}" width="0.3" height="${CH}" fill="${a}"/><rect x="${X+W+0.5}" width="0.3" height="${CH}" fill="${a}"/>`
      + logo(f, M, M, 11, c) + tc(M, 25, f.nom, 4.6, {ff, w:700, fill:c, max:X-M-3}) + tc(M, 29.4, maj(f.fonction), 1.75, {w:600, ls:0.55, fill:lisible(a), max:X-M-3})
      + coord(f, M, 37, {lettre:a, quoi:['tel','email','site','adresse'], taille:1.8, pas:3.6, max:X-M-8}); },
  centre(f,c,a,m,o){ const ff = POL(o.ff);
    return fond('#fff') + clipR(0, 0, CW, 11, opa(.9, MOTIFS[m](0, 0, CW, 11, c, a, 0.7, f))) + `<rect y="11" width="${CW}" height="0.35" fill="${a}"/>`
      + logo(f, CW/2-5, 13.6, 10, c)
      + tc(CW/2, 30, f.nom, 4.7, {ff, w:700, fill:c, anchor:'middle', max:CW-14}) + tc(CW/2, 34.2, maj(f.fonction), 1.75, {w:600, ls:0.7, anchor:'middle', fill:lisible(a), max:CW-14})
      + `<rect x="${CW/2-5}" y="36.6" width="10" height="0.35" fill="${a}"/>` + tc(CW/2, 42.6, [f.tel, f.email].filter(Boolean).join('   ·   '), 1.8, {anchor:'middle', fill:'#444', max:CW-12}) + tc(CW/2, 46.2, f.adresse, 1.7, {anchor:'middle', fill:'#777', max:CW-12}); },
});
Object.assign(SIG_VERSO, {
  arche(f,c,a,m){ const W = 30, X = CW/2-W/2, T = 6, g = uid();
    return fond(c) + `<defs><clipPath id="${g}"><path d="M${X} ${CH}V${T+W/2}A${W/2} ${W/2} 0 0 1 ${X+W} ${T+W/2}V${CH}Z"/></clipPath></defs><path d="M${X} ${CH}V${T+W/2}A${W/2} ${W/2} 0 0 1 ${X+W} ${T+W/2}V${CH}Z" fill="${pale(c,.12)}"/>`
      + `<g clip-path="url(#${g})">${MOTIFS[m](X, T, W, CH-T, pale(c,.4), a, 1, f)}</g><path d="M${X-1.2} ${CH}V${T+W/2}A${W/2+1.2} ${W/2+1.2} 0 0 1 ${X+W+1.2} ${T+W/2}V${CH}" fill="none" stroke="${a}" stroke-width="0.35"/>`
      + logo(f, M+2, CH/2-12, 14, c, c) + tc(M+9, CH/2+8, f.societe, 2, {anchor:'middle', w:700, fill:'#fff', max:CW/2-W/2-6}) + tc(M+9, CH/2+11.2, f.activite, 1.5, {anchor:'middle', fill:pale(a,.2), max:CW/2-W/2-6}); },
  cadre(f,c,a,m){ return fond(c) + clipR(0, 0, CW, CH, MOTIFS[m](0, 0, CW, CH, pale(c,.26), a, 0.9, f)) + `<rect x="7" y="7" width="${CW-14}" height="${CH-14}" fill="#fff"/><rect x="8.2" y="8.2" width="${CW-16.4}" height="${CH-16.4}" fill="none" stroke="${a}" stroke-width="0.25"/>`
      + logo(f, CW/2-6.5, 12, 13, c) + tc(CW/2, 33, f.societe, 3, {anchor:'middle', w:700, fill:c, max:CW-22}) + tc(CW/2, 37.2, f.activite, 1.8, {anchor:'middle', fill:lisible(a), max:CW-22}); },
});
Object.assign(SIG_A4, {
  arche: (m, ff) => ({tete:'gauche', zone:{d:40}, pied:'ligne', ff, orn:(c,a,f,Z) => { const W = 44, X = Z.W-Z.M-W+6, T = 0, g = uid(); return `<defs><clipPath id="${g}"><path d="M${X} ${T+70}V${T+W/2}A${W/2} ${W/2} 0 0 1 ${X+W} ${T+W/2}V${T+70}Z"/></clipPath></defs><g clip-path="url(#${g})"><rect x="${X}" y="${T}" width="${W}" height="70" fill="${c}"/>${MOTIFS[m](X, T, W, 70, pale(c,.3), a, 1.8, f)}</g>`; }}),
});

/* ---------- Santé premium : 50 modèles ---------- */
const SANTE_LISTE = [
  ['Esculape',           'esculape',     'colonne',   'arche',    'volet',     'cormorant', ['medical','conseil']],
  ['Caducée',            'caducee',      'medaillon', 'medaille', 'filigrane', 'cinzel',    ['medical']],
  ['Croix géométrique',  'croixGeo',     'panneau',   'plein',    'liseré',    'montserrat',['medical','commerce']],
  ['Croix monumentale',  'croixMonument','medaillon',    'cadre',    'angle',     'raleway',   ['medical']],
  ['Double hélice',      'adn',          'bandeau',   'moitie',   'bande',     'josefin',   ['medical','informatique']],
  ['Hélice en couronne', 'adnCercle',    'medaillon', 'medaille', 'filigrane', 'lora',      ['medical','agriculture']],
  ['Cellules',           'cellules',     'filigrane', 'plein',    'angle',     'raleway',   ['medical']],
  ['Mitose',             'mitose',       'arche',     'clair',    'arche',     'cormorant', ['medical']],
  ['Cœur en filets',     'coeurs',       'diagonale', 'cadre',    'angle',     'playfair',  ['medical','beaute']],
  ['Stéthoscope',        'stethoscope',  'arche',     'moitie',   'socle',     'montserrat',['medical']],
  ['Écoute du cœur',     'stethoCoeur',  'medaillon', 'arche',    'filigrane', 'dmserif',   ['medical']],
  ['Sourire',            'dent',         'colonne',   'plein',    'liseré',    'poppins',   ['medical','beaute']],
  ['Iris',               'iris',         'medaillon', 'medaille', 'filigrane', 'baskerville',['medical']],
  ['Acuité',             'snellen',      'centre',    'clair',    'volet',     'josefin',   ['medical']],
  ['Souffle',            'bronches',     'arche',     'arche',    'arche',     'raleway',   ['medical']],
  ['Arbre de vie',       'arbreVie',     'medaillon', 'medaille', 'filigrane', 'cormorant', ['medical','agriculture']],
  ['Neurones',           'cerveau',      'panneau',   'medaille', 'angle',     'lora',      ['medical','informatique']],
  ['Ondes alpha',        'eeg',          'bandeau',   'clair',    'bande',     'raleway',   ['medical','conseil']],
  ['Gouttes',            'gouttes',      'filigrane', 'plein',    'angle',     'poppins',   ['medical','beaute']],
  ['Laboratoire',        'tubes',        'socle',     'moitie',   'socle',     'montserrat',['medical','informatique']],
  ['Gélules',            'gelules',      'nuit',      'plein',    'volet',     'josefin',   ['medical','commerce']],
  ['Comprimés',          'comprimes',    'ruban',     'cadre',    'liseré',    'raleway',   ['medical','commerce']],
  ['Plante médicinale',  'feuilleMed',   'arche',     'arche',    'arche',     'cormorant', ['medical','agriculture']],
  ['Ginkgo',             'ginkgo',       'panneau',   'plein',    'volet',     'lora',      ['medical','beaute','agriculture']],
  ['Lotus',              'lotus',        'centre',    'medaille', 'filigrane', 'cormorant', ['medical','beaute']],
  ['Camomille',          'camomille',    'filigrane', 'cadre',    'angle',     'playfair',  ['medical','beaute']],
  ['Colonne vertébrale', 'vertebres',    'ruban',     'arche',    'liseré',    'montserrat',['medical']],
  ['Articulation',       'articulation', 'medaillon', 'clair',    'filigrane', 'raleway',   ['medical']],
  ['Arc-en-ciel doux',   'arcsDoux',     'socle',     'moitie',   'socle',     'poppins',   ['medical','beaute']],
  ['Petits nuages',      'nuages',       'colonne',   'plein',    'liseré',    'poppins',   ['medical']],
  ['Pansements',         'pansements',   'bandeau',   'cadre',    'bande',     'josefin',   ['medical']],
  ['Échographie',        'echographie',  'diagonale', 'medaille', 'angle',     'raleway',   ['medical']],
  ['Radiographie',       'cotes',        'nuit',      'moitie',   'volet',     'oswald',    ['medical']],
  ['Flux vital',         'flux',         'filigrane', 'clair',    'angle',     'cormorant', ['medical','conseil']],
  ['Pouls',              'pouls',        'medaillon', 'medaille', 'filigrane', 'montserrat',['medical']],
  ['Suture',             'suture',       'bandeau',   'moitie',   'bande',     'raleway',   ['medical']],
  ['Serment',            'plume',        'arche',     'clair',    'arche',     'baskerville',['medical','conseil']],
  ['Mosaïque bleue',     'mosaiqueBleue','panneau',   'plein',    'volet',     'josefin',   ['medical']],
  ['Alvéoles',           'nid',          'ruban',     'plein',    'liseré',    'montserrat',['medical','informatique']],
  ['Oxygène',            'bulles',       'filigrane', 'arche',    'angle',     'raleway',   ['medical','beaute']],
  ['Équilibre',          'galets',       'arche',     'cadre',    'arche',     'cormorant', ['medical','beaute']],
  ['Microscope',         'microscope',   'centre',    'clair',    'filigrane', 'montserrat',['medical']],
  ['Officine',           'pharmacie',    'colonne',   'plein',    'liseré',    'lora',      ['medical','commerce']],
  ['Tracé cardiaque',    'ondeCardio',   'socle',     'cadre',    'socle',     'montserrat',['medical']],
  ['Ruban de soie',      'ruban',        'diagonale', 'clair',    'angle',     'playfair',  ['medical','beaute']],
  ['Points de vie',      'pointsVie',    'nuit',      'medaille', 'volet',     'poppins',   ['medical']],
  ['Caducée doré',       'caducee',      'nuit',      'arche',    'arche',     'cinzel',    ['medical']],
  ['Esculape nuit',      'esculape',     'diagonale', 'medaille', 'angle',     'playfair',  ['medical']],
  ['Hélice verticale',   'adn',          'ruban',     'cadre',    'liseré',    'raleway',   ['medical']],
  ['Cœur et vie',        'coeurs',       'medaillon', 'moitie',   'filigrane', 'cormorant', ['medical','beaute']],
];
/* ---------- Avocats : 15 modèles ---------- */
const AVOCAT_LISTE = [
  ['Balance',            'balance',      'panneau',   'medaille', 'filigrane', 'cinzel',    ['avocat','conseil']],
  ['Colonnade',          'colonnes',     'bandeau',   'moitie',   'bande',     'cinzel',    ['avocat','conseil']],
  ['Fronton',            'fronton',      'centre',    'cadre',    'filigrane', 'cormorant', ['avocat','conseil']],
  ['Laurier',            'laurier',      'medaillon', 'medaille', 'filigrane', 'playfair',  ['avocat','conseil']],
  ['Maillet',            'maillet',      'arche',     'arche',    'arche',     'baskerville',['avocat','conseil']],
  ['Bibliothèque',       'livres',       'socle',     'moitie',   'socle',     'lora',      ['avocat','conseil']],
  ['Rosette',            'rosette',      'diagonale', 'clair',    'angle',     'dmserif',   ['avocat','conseil']],
  ['Parchemin',          'parchemin',    'arche',     'cadre',    'arche',     'cormorant', ['avocat','conseil']],
  ['Toge',               'toge',         'colonne',   'plein',    'liseré',    'cinzel',    ['avocat','conseil']],
  ['Ex-libris',          'exlibris',     'medaillon', 'medaille', 'filigrane', 'baskerville',['avocat','conseil']],
  ['Paragraphe',         'paragraphe',   'filigrane', 'plein',    'angle',     'playfair',  ['avocat','conseil']],
  ['Plume et encrier',   'plumeEncre',   'centre',    'clair',    'filigrane', 'cormorant', ['avocat','conseil']],
  ['Blason',             'blason',       'nuit',      'medaille', 'volet',     'cinzel',    ['avocat','conseil']],
  ['Justice nuit',       'balance',      'nuit',      'arche',    'angle',     'dmserif',   ['avocat','conseil']],
  ['Colonnes dorées',    'colonnes',     'ruban',     'cadre',    'liseré',    'baskerville',['avocat','conseil']],
];
const versSig = ([nom, m, r, v, p, ff, metiers]) => ({nom, metiers, motif:m,
  recto:(f,c,a) => SIG_RECTO[r](f, c, a, m, {ff, libre: ['sidi','esculape','vertebres','caducee','toge'].includes(m)}), verso:(f,c,a) => SIG_VERSO[v](f, c, a, m), a4: SIG_A4[p](m, ff)});
const SANTE = SANTE_LISTE.map(versSig);
const AVOCATS = AVOCAT_LISTE.map(versSig);

/* ============ Pack médical éco : 1 seule encre en aplat 100 %, police au choix (français et arabe), prix au plus juste ============ */
const ECO_COULEURS = ['#16181D','#1B2A4A','#1D4E9E','#0B6E79','#0B7F71','#2E6B30','#7A1F2B','#B3261E','#5B2A86','#8A5A14'];
const ECO_FR = [['montserrat','Montserrat'],['poppins','Poppins'],['raleway','Raleway'],['josefin','Josefin'],['oswald','Oswald'],['playfair','Playfair'],['lora','Lora'],['baskerville','Baskerville'],['cormorant','Cormorant'],['cinzel','Cinzel']];
const ECO_AR = [['cairo','Cairo'],['tajawal','Tajawal'],['almarai','Almarai'],['changa','Changa'],['kufi','Kufi'],['reemkufi','Reem Kufi'],['amiri','Amiri'],['messiri','El Messiri']];
const ECO = {fr:'montserrat', ar:'cairo'};   // police choisie par le client (gardée avec ses textes)
const ecoFF = () => POLICES[ECO.fr] || MS;
/* Cartes 1 couleur, 350 g, sans pelliculage (gérant, 27 déc. 2026) : pelliculage + 20 DT / 1 000, deuxième couleur + 10 DT / 1 000 */
const PRIX_CARTE_1C = {1000:70, 2000:85, 3000:99, 5000:132};
const prixCarteEco = (e, q) => PRIX_CARTE_1C[q] == null ? null : PRIX_CARTE_1C[q] + (['mat','brillant'].includes(e.pel1) ? 20*q/1000 : 0) + (e.coul2 === 'oui' ? 10*q/1000 : 0);
const PRIX_ECO = {"entetes": {"1000": 79, "2000": 113, "3000": 149, "5000": 229}, "enveloppes": {"1000": 112, "2000": 206, "3000": 300, "5000": 487}, "ordonnances": {"1000": 61, "2000": 93, "3000": 126}, "fiches": {"350": {"500": 302, "1000": 549}, "170": {"500": 181, "1000": 315}}, "blocs": {"A4": {"50": {"50": 214, "100": 400, "200": 768, "500": 1876}, "100": {"50": 336, "100": 644, "200": 1258, "500": 3100}}, "A5": {"50": {"50": 135, "100": 240, "200": 452, "500": 1084}, "100": {"50": 201, "100": 372, "200": 716, "500": 1742}}, "A6": {"50": {"50": 96, "100": 162, "200": 296, "500": 698}, "100": {"50": 133, "100": 236, "200": 444, "500": 1068}}}};   // HT. Révisé le 29/11/2026
const ECO_LISTE = [
  {nom:'Éco · Classique', metiers:['medical','conseil','commerce','avocat','beaute','restaurant','transport','btp','auto','informatique','agriculture'],
    recto:(f,c,a=c) => { const ff = ecoFF(); return logo(f, CW/2-5, 5.5, 10, c)
      + tc(CW/2, 23.5, f.nom, 4.3, {ff, w:700, fill:c, anchor:'middle', max:CW-12}) + tc(CW/2, 27.6, maj(f.fonction), 1.7, {ff, w:600, ls:0.5, fill:a, anchor:'middle', max:CW-14})
      + `<rect x="${CW/2-6}" y="30.4" width="12" height="0.3" fill="${a}"/>` + tc(CW/2, 36.6, f.societe, 2.3, {ff, w:600, fill:a, anchor:'middle', max:CW-14})
      + tc(CW/2, 42.4, [f.tel, f.email].filter(Boolean).join('   ·   '), 1.8, {ff, fill:c, anchor:'middle', max:CW-10}) + tc(CW/2, 46, f.adresse, 1.7, {ff, fill:c, anchor:'middle', max:CW-10}); }},
  {nom:'Éco · Filet', metiers:['medical','conseil','avocat','commerce','beaute','restaurant','transport','btp','auto','informatique','agriculture'],
    recto:(f,c,a=c) => { const ff = ecoFF(); return logo(f, M, M, 9, c) + tc(CW-M, M+3.4, maj(f.societe), 1.7, {ff, w:700, ls:0.5, fill:c, anchor:'end', max:46})
      + `<rect x="${M}" y="19" width="0.5" height="${CH-19-M}" fill="${a}"/>`
      + tc(M+3.5, 23.5, f.nom, 4.3, {ff, w:700, fill:c, max:CW-2*M-6}) + tc(M+3.5, 27.6, maj(f.fonction), 1.65, {ff, w:600, ls:0.45, fill:a, max:CW-2*M-6})
      + coord(f, M+3.5, 34.5, {lettre:c, fill:c, quoi:['tel','email','site','adresse'], taille:1.75, pas:3.55, max:CW-2*M-12}); }},
  {nom:'Éco · Bandeau', metiers:['medical','conseil','avocat','commerce','beaute','restaurant','transport','btp','auto','informatique','agriculture'],
    recto:(f,c,a=c) => { const ff = ecoFF(); return logo(f, M, M, 11, c) + tc(M+14, M+5, f.nom, 4.1, {ff, w:700, fill:c, max:CW-2*M-14}) + tc(M+14, M+9.4, maj(f.fonction), 1.6, {ff, w:600, ls:0.45, fill:a, max:CW-2*M-14})
      + tc(M, 29.5, f.societe, 2.4, {ff, w:700, fill:a, max:CW-2*M}) + tc(M, 33.4, f.adresse, 1.7, {ff, fill:c, max:CW-2*M})
      + `<rect y="${CH-12}" width="${CW}" height="12" fill="${c}"/>` + tc(CW/2, CH-5.3, [f.tel, f.email].filter(Boolean).join('   ·   '), 1.9, {ff, w:600, fill:'#ffffff', anchor:'middle', max:CW-10}); }},
  {nom:'Éco · Bilingue', metiers:['medical','avocat','conseil','commerce','beaute','restaurant','transport','btp','auto','informatique','agriculture'],
    recto:(f,c,a=c) => { const ff = ecoFF(), ffa = ECO.ar; return logo(f, CW/2-4.5, 4.5, 9, c) + `<rect x="${CW/2-0.15}" y="17" width="0.3" height="19" fill="${a}"/>`
      + tc(M, 22, f.nom, 3.4, {ff, w:700, fill:c, max:CW/2-M-3}) + tc(M, 25.6, f.fonction, 1.9, {ff, fill:a, max:CW/2-M-3}) + tc(M, 30.6, f.societe, 1.8, {ff, w:600, fill:a, max:CW/2-M-3})
      + ar(CW-M, 22.2, f.nom_ar, 3.9, {bold:true, fill:c, ffa, max:CW/2-M-3}) + ar(CW-M, 26.2, f.fonction_ar, 2.4, {fill:a, ffa, max:CW/2-M-3}) + ar(CW-M, 31, f.societe_ar, 2.2, {fill:a, ffa, max:CW/2-M-3})
      + `<rect x="${M}" y="40" width="${CW-2*M}" height="0.3" fill="${a}"/>` + tc(CW/2, 45, [f.tel, f.email].filter(Boolean).join('   ·   '), 1.85, {ff, fill:c, anchor:'middle', max:CW-10})
      + tc(CW/2, 48.6, f.adresse, 1.65, {ff, fill:c, anchor:'middle', max:CW-10}); }},
];
const versoEco = (f, c, a=c) => logo(f, CW/2-8, 11, 16, c) + tc(CW/2, 36, f.societe, 3, {ff:ecoFF(), w:700, fill:c, anchor:'middle', max:CW-14}) + tc(CW/2, 40.4, f.activite, 1.9, {ff:ecoFF(), fill:a, anchor:'middle', max:CW-14});
const ECO_CARTES = ECO_LISTE.map(d => ({nom:d.nom, metiers:d.metiers, recto:(f,c,a) => d.recto(f, c, a), verso:(f,c,a) => versoEco(f, c, a)}));

/* Logo en 1 couleur : on garde les parties foncées ou colorées du logo et on les imprime dans l'encre choisie */
const MASQUES = {};
function preparerMasque(src){
  if (!src || MASQUES[src] || estLogoBase(src)) return Promise.resolve();
  return new Promise(res => { const im = new Image(); im.onload = () => { try {
      const k = 480 / Math.max(im.naturalWidth || 1, im.naturalHeight || 1), w = Math.max(1, Math.round((im.naturalWidth||1)*k)), h = Math.max(1, Math.round((im.naturalHeight||1)*k));
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d'); x.drawImage(im, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h), p = d.data;
      for (let i = 0; i < p.length; i += 4) { const r = p[i], g = p[i+1], b = p[i+2], l = (0.2126*r + 0.7152*g + 0.0722*b)/255, s = (Math.max(r,g,b) - Math.min(r,g,b))/255;
        const v = Math.min(1, Math.max(0, (Math.max(1 - l, s) - 0.22) / 0.18)); p[i] = p[i+1] = p[i+2] = 0; p[i+3] = Math.round(p[i+3] * v); }
      x.putImageData(d, 0, 0); MASQUES[src] = cv.toDataURL('image/png'); } catch(err) {} res(); };
    im.onerror = () => res(); im.src = src; });
}
/* Ramène un dessin à une seule encre : tout passe dans la couleur choisie, les teintes claires disparaissent (pas de tramé) */
/* Enveloppes : imprimées sur enveloppes déjà fabriquées, le calage ne tient pas au-delà de 2 encres,
   et les films sont sans trame (tout en aplat 100 %). Chaque couleur du dessin devient l'une des 2 encres
   du client en aplat, ou disparaît (papier) si elle était trop claire ; les dégradés passent en aplat ;
   les éléments à peine visibles (filigranes, ombres) sont retirés ; plus aucune transparence. */
function deuxEncres(svg, c, a){
  const doc = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">${svg}</svg>`, 'image/svg+xml');
  if (doc.querySelector('parsererror')) return svg;
  const R = doc.documentElement;
  const rgb = (v) => { v = String(v).trim().toLowerCase();
    if (v[0] === '#') { let h = v.slice(1); if (h.length === 3 || h.length === 4) h = [...h.slice(0,3)].map(x => x+x).join(''); return [0,2,4].map(i => parseInt(h.slice(i, i+2), 16)); }
    const m = v.match(/rgba?\(([^)]*)\)/); if (m) return m[1].split(',').slice(0,3).map(x => parseFloat(x));
    if (v === 'white') return [255,255,255]; if (v === 'black') return [0,0,0]; return null; };
  const lum = (x) => (0.2126*x[0] + 0.7152*x[1] + 0.0722*x[2]) / 255;
  const sat = (x) => (Math.max(...x) - Math.min(...x)) / 255;
  const E = [c, a].map(v => ({v, x: rgb(v) || [0,0,0]})); E.forEach(o => o.l = lum(o.x));
  const fonce = E[0].l <= E[1].l ? E[0] : E[1];
  /* couleur -> {v: encre ou papier, k: force de la teinte d'origine (1 = pleine)} */
  const ink = (t, op = 1) => { const x = rgb(t); if (!x) return null; const l = lum(x);
    let e = fonce;
    if (sat(x) > 0.12) e = E.reduce((b, o) => { const d = o.x.reduce((s, v, i) => s + (v - x[i])**2, 0); return d < b.d ? {o, d} : b; }, {o:E[0], d:Infinity}).o;
    const k = (l > e.l + 0.02 ? Math.min(1, (1 - l) / Math.max(0.05, 1 - e.l)) : 1) * op;
    return {v: k >= 0.45 && l < 0.97 ? e.v : '#ffffff', k}; };
  const num = (n, at) => { const v = parseFloat(n.getAttribute(at)); return isNaN(v) ? 1 : v; };
  const opa = (n) => { let o = 1; for (let m = n; m && m !== R; m = m.parentNode) if (m.getAttribute) o *= num(m, 'opacity') * (/opacity:\s*([\d.]+)/.test(m.getAttribute('style') || '') ? parseFloat(RegExp.$1) : 1); return o; };
  /* dégradés : encre de leur arrêt le plus soutenu */
  const degrade = {};
  R.querySelectorAll('linearGradient, radialGradient').forEach(g => { let best = null;
    g.querySelectorAll('stop').forEach(st => { const r = ink(st.getAttribute('stop-color') || (st.getAttribute('style') || '').replace(/.*stop-color:\s*([^;]+).*/, '$1'), num(st, 'stop-opacity'));
      if (r && (!best || r.k > best.k)) best = r; });
    if (g.id) degrade[g.id] = best && best.v !== '#ffffff' ? best.v : '#ffffff'; });
  const plein = (n, at) => { const t = (n.getAttribute(at) || '').trim();
    if (!t || t === 'none' || t === 'transparent' || t === 'currentColor') return;
    const m = t.match(/^url\(\s*#([^)\s]+)\s*\)$/);
    if (m) { if (m[1] in degrade) n.setAttribute(at, degrade[m[1]]); return; }
    const r = ink(t, num(n, at + '-opacity') * opa(n)); if (r) n.setAttribute(at, r.v); };
  /* masques : un fondu par masque est de la trame -> l'élément est montré tel quel, en aplat */
  R.querySelectorAll('[mask]').forEach(n => n.removeAttribute('mask'));
  R.querySelectorAll('mask').forEach(m => m.remove());
  const tous = [...R.querySelectorAll('*')];
  /* éléments presque invisibles : retirés (sauf textes) */
  tous.forEach(n => { if (!n.parentNode || /^(defs|linearGradient|radialGradient|stop|clipPath|mask|pattern)$/i.test(n.tagName)) return;
    const o = opa(n) * Math.min(num(n, 'fill-opacity'), n.hasAttribute('fill-opacity') || n.hasAttribute('stroke-opacity') ? Math.max(num(n, 'fill-opacity'), num(n, 'stroke-opacity')) : 1);
    if (o < 0.45 && n.tagName !== 'text' && !n.querySelector('text')) n.remove(); });
  for (const n of R.querySelectorAll('*')) {
    plein(n, 'fill'); plein(n, 'stroke');
    if (n.tagName === 'stop') n.setAttribute('stop-color', degrade[n.parentNode.id] || n.getAttribute('stop-color'));
    if (n.hasAttribute('style')) n.setAttribute('style', n.getAttribute('style')
      .replace(/(fill|stroke|stop-color|color)\s*:\s*([^;]+)/g, (m, k2, v) => { const r = ink(v); return r ? k2 + ':' + r.v : m; })
      .replace(/(^|;)\s*(opacity|fill-opacity|stroke-opacity|stop-opacity)\s*:[^;]*/g, '$1'));
    ['opacity','fill-opacity','stroke-opacity','stop-opacity'].forEach(at => n.removeAttribute(at));
    if (n.hasAttribute('filter')) n.removeAttribute('filter');       // ombres et flous : de la trame
    if (n.tagName === 'image') n.removeAttribute('opacity');
  }
  R.querySelectorAll('filter').forEach(f => f.remove());
  const ser = new XMLSerializer();
  return [...R.childNodes].map(x => ser.serializeToString(x)).join('').replace(/ xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
}
function monochrome(svg, c){
  const doc = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">${svg}</svg>`, 'image/svg+xml');
  if (doc.querySelector('parsererror')) return svg;
  const root = doc.documentElement, fid = 'eco' + uid();
  const rgb = (v) => { v = v.trim().toLowerCase();
    if (v[0] === '#') { let h = v.slice(1); if (h.length === 3 || h.length === 4) h = [...h.slice(0,3)].map(x => x+x).join(''); return [0,2,4].map(i => parseInt(h.slice(i, i+2), 16)); }
    const m = v.match(/rgba?\(([^)]*)\)/); if (m) return m[1].split(',').slice(0,3).map(x => parseFloat(x));
    if (v === 'white') return [255,255,255]; if (v === 'black') return [0,0,0]; return null; };
  const conv = (v) => { if (!v) return v; const t = v.trim(); if (t === 'none' || t.startsWith('url(') || t === 'transparent' || t === 'currentColor') return v;
    const x = rgb(t); if (!x) return v; const l = (0.2126*x[0] + 0.7152*x[1] + 0.0722*x[2])/255; if (l > 0.86) return '#ffffff';
    const ts = [0,1,2].filter(i => 255 - C[i] > 25).map(i => (x[i] - C[i]) / (255 - C[i]));   // teinte claire de l'encre : on la laisse en blanc
    if (ts.length && ts.every(t => t > 0.45)) return '#ffffff';
    return c; };
  const C = rgb(c) || [0,0,0];
  let filtre = false;
  for (const n of root.querySelectorAll('*')) {
    for (const at of ['fill','stroke','stop-color','flood-color']) if (n.hasAttribute(at)) n.setAttribute(at, conv(n.getAttribute(at)));
    if (n.hasAttribute('style')) n.setAttribute('style', n.getAttribute('style').replace(/(fill|stroke|stop-color|color|background)\s*:\s*([^;]+)/g, (m, k, v) => k + ':' + conv(v)));
    const leger = {};
    for (const at of ['opacity','fill-opacity','stroke-opacity']) if (n.hasAttribute(at)) { const v = parseFloat(n.getAttribute(at)); n.removeAttribute(at); if (v < 0.4) leger[at] = true; }
    if (n.hasAttribute('stop-opacity')) n.removeAttribute('stop-opacity');
    const trait = n.getAttribute('stroke') && n.getAttribute('stroke') !== 'none';
    if (leger['stroke-opacity']) n.setAttribute('stroke-width', Math.max(0.12, parseFloat(n.getAttribute('stroke-width') || '0.3') * 0.5));
    if (leger.opacity || (leger['fill-opacity'] && !trait)) n.setAttribute('display', 'none');
    else if (leger['fill-opacity']) n.setAttribute('fill', 'none');
    if (n.tagName === 'image') { const src = n.getAttribute('href') || n.getAttribute('xlink:href');
      if (src && MASQUES[src]) { n.setAttribute('href', MASQUES[src]); n.setAttribute('filter', `url(#${fid})`); filtre = true; } }
  }
  const s = new XMLSerializer();
  return (filtre ? `<defs><filter id="${fid}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feFlood flood-color="${c}"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs>` : '')
    + [...root.childNodes].map(x => s.serializeToString(x)).join('').replace(/ xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
}
const CARTES = [
  ...SIMPLES.map(d => ({...d, style:'simple', verso: d.verso || versoSimple})),
  ...COMPOSES.map(d => ({...d, style:'moderne'})),
  ...COULEUR.map(d => ({...d, style:'couleur'})),
  ...PRESTIGE.map(d => ({...d, style:'prestige'})),
  ...CREATIFS.map(d => ({...d, style:'creatif'})),
  ...SIGNATURE.map(d => ({...d, style:'signature'})),
  ...SANTE.map(d => ({...d, style:'sante'})),
  ...AVOCATS.map(d => ({...d, style:'signature'})),
  ...ECO_CARTES.map(d => ({...d, style:'eco'})),
].map((d,i) => ({...d, id:'c'+String(i+1).padStart(3,'0')}));

/* ============ En-têtes de lettre A4 : les 100 designs des cartes, version papier à lettres ============
   Fond blanc. La couleur reste en bandes, filets et motifs discrets. Marges gauche et droite égales (18 mm). */
const PW = 210, PH = 297, PM = 18;
const POLICES = {
  playfair:PF, montserrat:MS, cormorant:"'Cormorant Garamond', Georgia, serif", raleway:"'Raleway', Arial, sans-serif", poppins:"'Poppins', Arial, sans-serif",
  lora:"'Lora', Georgia, serif", oswald:"'Oswald', 'Arial Narrow', sans-serif", cinzel:"'Cinzel', Georgia, serif", josefin:"'Josefin Sans', Arial, sans-serif",
  baskerville:"'Libre Baskerville', Georgia, serif", dmserif:"'DM Serif Display', Georgia, serif",
  amiri:"'Amiri', 'Times New Roman', serif", cairo:"'Cairo', Tahoma, sans-serif", tajawal:"'Tajawal', Tahoma, sans-serif", reemkufi:"'Reem Kufi', Tahoma, sans-serif",
  kufi:"'Noto Kufi Arabic', Tahoma, sans-serif", messiri:"'El Messiri', Tahoma, sans-serif", changa:"'Changa', Tahoma, sans-serif", almarai:"'Almarai', Tahoma, sans-serif",
};
const fondA4 = () => `<rect width="${PW}" height="${PH}" fill="#fff"/>`;
const lisible = (a) => melange(a, '#000000', .18);   // accent un peu foncé pour le texte sur blanc
function teteEntete(f, c, a, cfg, x0, x1, y0) {
  const ff = POLICES[cfg.ff] || MS, aT = lisible(a), t = cfg.tete || 'gauche';
  const so = (x, y, size, o={}) => tc(x, y, cfg.maj ? maj(f.societe) : f.societe, size, {ff, w:o.w||700, fill:o.fill||c, anchor:o.anchor, ls:cfg.maj?0.8:0, max:o.max});
  if (t === 'gauche') return logo(f, x0, y0, 20, c) + so(x0+25, y0+8.5, 6.2, {max:x1-x0-90}) + tc(x0+25, y0+14.2, f.activite, 3.1, {fill:aT, max:x1-x0-90})
    + ['tel','email','site'].map((k,i) => tc(x1, y0+4.5+i*4.6, f[k], 2.8, {anchor:'end', fill:'#444', max:60})).join('');
  if (t === 'centre') return logo(f, PW/2-11, y0, 22, c) + so(PW/2, y0+31, 6.4, {anchor:'middle', max:x1-x0}) + tc(PW/2, y0+37, f.activite, 3.1, {anchor:'middle', fill:aT, max:x1-x0});
  if (t === 'droite') return logo(f, x1-20, y0, 20, c) + so(x0, y0+8.5, 6.4, {max:x1-x0-30}) + tc(x0, y0+14.2, f.activite, 3.1, {fill:aT, max:x1-x0-30})
    + tc(x0, y0+21, [f.tel, f.email, f.site].filter(Boolean).join('   ·   '), 2.7, {fill:'#555', max:x1-x0-30});
  if (t === 'bande') { const h = cfg.bande, yy = h/2; return logo(f, x0, yy-9, 18, c, c) + so(x0+23, yy+0.5, 6, {fill:'#fff', max:x1-x0-85}) + tc(x0+23, yy+5.8, f.activite, 3, {fill:'#ffffffcc', max:x1-x0-85})
    + ['tel','email','site'].map((k,i) => tc(x1, yy-4+i*4.5, f[k], 2.7, {anchor:'end', fill:'#fff', max:60})).join(''); }
  if (t === 'grand') return tc(x0, y0+12, maj(f.societe), 9.5, {ff, w:cfg.w||300, fill:c, ls:1, max:x1-x0-30}) + tc(x0, y0+19, f.activite, 3.2, {fill:aT, max:x1-x0-30}) + logo(f, x1-18, y0, 18, c);
  return '';
}
function piedEntete(f, c, a, cfg, x0, x1, yb) {
  const p = cfg.pied || 'ligne', aT = lisible(a);
  const fisc = [f.mf ? 'MF ' + f.mf : '', f.rc ? 'RC ' + f.rc : ''].filter(Boolean).join('   ·   ');
  if (p === 'ligne') return `<rect x="${x0}" y="${yb-11}" width="${x1-x0}" height="0.3" fill="${cfg.filet || c}"/>`
    + tc((x0+x1)/2, yb-6, [f.adresse, f.tel, f.email, f.site].filter(Boolean).join('   ·   '), 2.5, {anchor:'middle', fill:'#555', max:x1-x0}) + tc((x0+x1)/2, yb-1.8, fisc, 2.2, {anchor:'middle', fill:'#888', max:x1-x0});
  if (p === 'bande') { const h = cfg.piedH; return tc(PW/2, PH-h/2-0.6, [f.adresse, f.tel, f.email].filter(Boolean).join('   ·   '), 2.6, {anchor:'middle', fill:'#fff', max:PW-2*PM}) + tc(PW/2, PH-h/2+3.6, [f.site, fisc].filter(Boolean).join('   ·   '), 2.2, {anchor:'middle', fill:'#ffffffcc', max:PW-2*PM}); }
  if (p === 'colonnes') { const w = (x1-x0)/3, col = (i, titre, l1, l2) => tc(x0+i*w, yb-8, maj(titre), 2, {w:700, ls:0.5, fill:aT}) + tc(x0+i*w, yb-4, l1, 2.4, {fill:'#444', max:w-4}) + tc(x0+i*w, yb-0.6, l2, 2.4, {fill:'#444', max:w-4});
    return `<rect x="${x0}" y="${yb-13}" width="${x1-x0}" height="0.25" fill="#d8d4cc"/>` + col(0, 'Adresse', f.adresse, '') + col(1, 'Contact', f.tel, f.email) + col(2, 'Société', f.site, fisc); }
  if (p === 'fisc') return tc((x0+x1)/2, yb-1.8, [f.adresse, fisc].filter(Boolean).join('   ·   '), 2.3, {anchor:'middle', fill:'#888', max:x1-x0});
  return '';
}
function pageEntete(cfg) {
  return (f, c, a) => { const z = {h:0, g:0, d:0, b:0, ...(cfg.zone||{})}, x0 = PM + z.g, x1 = PW - PM - z.d;
    return fondA4() + (cfg.orn ? cfg.orn(c, a, f, {W:PW, H:PH, M:PM}) : '') + teteEntete(f, c, a, cfg, x0, x1, (cfg.y0 || 16) + z.h) + piedEntete(f, c, a, cfg, x0, x1, PH - 12 - z.b); };
}
/* Motifs réutilisables */
const vague = (y, h, col, op=1, W=PW) => `<path d="M0 ${y}C${W*0.29} ${y-h} ${W*0.67} ${y+h} ${W} ${y-h*0.4}V${y+400}H0Z" fill="${col}" fill-opacity="${op}"/>`;
const hexA4 = (cx, cy, r, col, op) => hexagone(cx, cy, r, `fill="${col}" fill-opacity="${op}"`);

/* Correspondance design de carte → en-tête (par style puis par nom) */
const SPEC_ENTETE = {
  simple: {
    'Classique':      {tete:'centre', pied:'ligne', ff:'montserrat'},
    'Bandeau':        {tete:'bande', bande:24, pied:'ligne', orn:(c,a,f,Z) => `<rect width="${Z.W}" height="24" fill="${c}"/>`},
    'Deux colonnes':  {tete:'gauche', zone:{g:8}, pied:'ligne', orn:(c,a,f,Z) => `<rect width="9" height="${Z.H}" fill="${c}"/>`},
    'Épurée':         {tete:'droite', pied:'fisc', orn:(c,a,f,Z) => `<rect x="${Z.M}" y="42" width="16" height="1" fill="${c}"/>`},
    'Angle':          {tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => `<path d="M${Z.W} ${Z.H-60}V${Z.H}H${Z.W-80}Z" fill="${c}" fill-opacity=".9"/><path d="M${Z.W} ${Z.H-74}V${Z.H-62}L${Z.W-90} ${Z.H}H${Z.W-104}Z" fill="${c}" fill-opacity=".2"/>`, zone:{d:44}},
    'Fond plein':     {tete:'bande', bande:30, pied:'bande', piedH:12, orn:(c,a,f,Z) => `<rect width="${Z.W}" height="30" fill="${c}"/><rect y="${Z.H-12}" width="${Z.W}" height="12" fill="${c}"/>`},
    'Filet vertical': {tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => `<rect x="${Z.M+22.5}" y="14" width="0.5" height="26" fill="${c}"/>`},
    'Cadre élégant':  {tete:'centre', pied:'ligne', ff:'cormorant', maj:true, orn:(c,a,f,Z) => `<rect x="8" y="8" width="${Z.W-16}" height="${Z.H-16}" fill="none" stroke="${c}" stroke-width="0.5"/><rect x="10" y="10" width="${Z.W-20}" height="${Z.H-20}" fill="none" stroke="${c}" stroke-width="0.2"/>`, zone:{b:2}},
    'Pied de couleur':{tete:'gauche', pied:'bande', piedH:16, orn:(c,a,f,Z) => `<rect y="${Z.H-16}" width="${Z.W}" height="16" fill="${c}"/>`},
    'Cercle':         {tete:'gauche', zone:{g:14}, pied:'ligne', orn:(c,a,f,Z) => `<circle cx="0" cy="0" r="30" fill="${c}"/><circle cx="0" cy="0" r="36" fill="none" stroke="${c}" stroke-opacity=".3" stroke-width="1"/>`, y0:40},
  },
  couleur: {
    'Vagues':         {tete:'gauche', pied:'bande', piedH:14, orn:(c,a,f,Z) => { const g = uid(); return degrade(g, c, a, 1, 0) + vague(Z.H-20, 8, a, .3, Z.W) + vague(Z.H-14, 7, `url(#${g})`, 1, Z.W); }},
    'Diagonales':     {tete:'gauche', zone:{d:52}, pied:'ligne', orn:(c,a,f,Z) => `<path d="M${Z.W-55} 0H${Z.W}V52Z" fill="${c}"/><path d="M${Z.W-64} 0H${Z.W-58}L${Z.W} 55V61Z" fill="${a}"/>`},
    'Prestige':       {tete:'centre', pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { const k = (x,y,dx,dy) => `<path d="M${x} ${y+dy*14}V${y}H${x+dx*14}" fill="none" stroke="${a}" stroke-width="0.6"/>`; return k(8,8,1,1)+k(Z.W-8,8,-1,1)+k(8,Z.H-8,1,-1)+k(Z.W-8,Z.H-8,-1,-1); }, zone:{b:3}},
    'Demi-cercle':    {tete:'gauche', zone:{d:30}, pied:'ligne', orn:(c,a,f,Z) => { const g = uid(); return degrade(g, a, c) + `<circle cx="${Z.W+6}" cy="30" r="40" fill="${a}" fill-opacity=".15"/><circle cx="${Z.W+6}" cy="30" r="33" fill="url(#${g})"/>`; }},
    'Volet courbe':   {tete:'gauche', zone:{g:12}, pied:'ligne', orn:(c,a,f,Z) => { const g = uid(); return degrade(g, c, a, 0, 1) + `<path d="M0 0H10C16 100 16 200 10 ${Z.H}H0Z" fill="url(#${g})"/>`; }},
    'Hexagones':      {tete:'gauche', zone:{d:34}, pied:'ligne', orn:(c,a,f,Z) => [[Z.W-14,8,c,1],[Z.W-2,15,a,.9],[Z.W-14,22,c,.25],[Z.W-26,15,a,.25],[Z.W-26,1,c,.12],[Z.W-2,29,a,.2]].map(([x,y,col,o]) => hexA4(x,y,7,col,o)).join('')},
    'Bandeau flèche': {tete:'bande', bande:26, zone:{d:40}, pied:'ligne', orn:(c,a,f,Z) => `<rect width="${Z.W}" height="26" fill="${c}"/><path d="M${Z.W-40} 0H${Z.W}V26H${Z.W-40}L${Z.W-32} 13Z" fill="${a}"/>`},
    'Deux tons':      {tete:'gauche', pied:'bande', piedH:18, orn:(c,a,f,Z) => { const g = uid(); return degrade(g, c, a, 1, 1) + `<rect y="${Z.H-18}" width="${Z.W}" height="18" fill="url(#${g})"/><rect y="${Z.H-19}" width="${Z.W}" height="1" fill="${a}"/>`; }},
    'Coins':          {tete:'centre', pied:'ligne', orn:(c,a,f,Z) => `<path d="M0 0H50L0 34Z" fill="${a}" fill-opacity=".35"/><path d="M0 0H40L0 27Z" fill="${c}"/><path d="M${Z.W} ${Z.H}H${Z.W-50}L${Z.W} ${Z.H-34}Z" fill="${c}" fill-opacity=".35"/><path d="M${Z.W} ${Z.H}H${Z.W-40}L${Z.W} ${Z.H-27}Z" fill="${a}"/>`, zone:{b:6}},
    'Ruban':          {tete:'gauche', zone:{g:16}, pied:'ligne', y0:20, orn:(c,a,f,Z) => { const g = uid(); return degrade(g, c, a, 0, 1) + `<path d="M${Z.M} 0H${Z.M+12}V40L${Z.M+6} 35L${Z.M} 40Z" fill="url(#${g})"/>`; }},
  },
  prestige: {
    'Monogramme':  {tete:'centre', pied:'ligne', ff:'playfair', filet:'#C9A45C', orn:(c,a,f,Z) => `<rect x="${Z.W/2-10}" y="58" width="20" height="0.4" fill="${a}"/>`},
    'Noir & or':   {tete:'gauche', pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { const g = uid(); return dorure(g, a) + `<rect width="${Z.W}" height="5" fill="${melange(c,'#000000',.45)}"/><rect y="5" width="${Z.W}" height="0.8" fill="url(#${g})"/><rect y="${Z.H-3}" width="${Z.W}" height="3" fill="${melange(c,'#000000',.45)}"/>`; }},
    'Éditorial':   {tete:'grand', pied:'colonnes', ff:'montserrat', w:300, orn:(c,a,f,Z) => `<rect x="${Z.M}" y="12" width="14" height="1.4" fill="${a}"/>`},
    'Filet d’or':  {tete:'centre', pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { const g = uid(); return dorure(g, a) + `<rect x="7" y="7" width="${Z.W-14}" height="${Z.H-14}" fill="none" stroke="url(#${g})" stroke-width="0.6"/>`; }, zone:{b:2}},
    'Volet':       {tete:'gauche', zone:{g:10}, pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { const g = uid(); return dorure(g, a) + `<rect width="9" height="${Z.H}" fill="${c}"/><rect x="9" width="0.8" height="${Z.H}" fill="url(#${g})"/>`; }},
    'Minimal':     {tete:'droite', pied:'colonnes', orn:(c,a,f,Z) => `<rect x="${Z.W-Z.M-5}" y="${Z.H-Z.M-5}" width="5" height="5" fill="${a}"/>`, zone:{b:6}},
    'Nocturne':    {tete:'bande', bande:32, pied:'ligne', orn:(c,a,f,Z) => { const r = uid(); return `<defs><radialGradient id="${r}" cx=".85" cy=".1" r="1"><stop offset="0" stop-color="${melange(c,a,.35)}"/><stop offset="1" stop-color="${melange(c,'#000000',.35)}"/></radialGradient></defs><rect width="${Z.W}" height="32" fill="url(#${r})"/>`; }},
    'Lignes fines':{tete:'gauche', zone:{d:36}, pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { let l = ''; for (let i=0;i<16;i++) l += `<line x1="${Z.W-48+i*3}" y1="0" x2="${Z.W+i*3}" y2="48" stroke="${a}" stroke-width="0.3"/>`; return l; }},
    'Diptyque':    {tete:'gauche', zone:{g:14}, pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { const g = uid(); return dorure(g, a) + `<rect width="14" height="${Z.H}" fill="${c}"/><rect x="14" width="0.5" height="${Z.H}" fill="url(#${g})"/>`; }},
    'Arche':       {tete:'gauche', zone:{d:34}, pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => `<path d="M${Z.W-Z.M-26} 52V${8+13}A13 13 0 0 1 ${Z.W-Z.M} 21V52Z" fill="${c}"/><circle cx="${Z.W-Z.M-13}" cy="30" r="6" fill="none" stroke="${a}" stroke-width="0.4"/>`},
  },
  creatif: {
    'Grande initiale': {tete:'gauche', pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => tc(Z.W+10, Z.H+30, (initiales(f)[0]||'A'), 240, {f:'pf', w:700, anchor:'end', fill:a}).replace('<text','<text fill-opacity=".07"')},
    'Bauhaus':         {tete:'gauche', pied:'ligne', ff:'josefin', maj:true, orn:(c,a,f,Z) => `<circle cx="${Z.W-30}" cy="${Z.H-36}" r="14" fill="${a}"/><rect x="${Z.W-22}" y="${Z.H-30}" width="22" height="30" fill="${c}"/><path d="M${Z.W-58} ${Z.H}A16 16 0 0 1 ${Z.W-26} ${Z.H}Z" fill="${c}" fill-opacity=".85"/>`, zone:{d:46}},
    'Confettis':       {tete:'gauche', zone:{d:46}, pied:'ligne', ff:'poppins', orn:(c,a,f,Z) => [[Z.W-14,10,'c',a],[Z.W-26,18,'t',c],[Z.W-10,28,'r',c],[Z.W-36,8,'c',c],[Z.W-22,36,'t',a],[Z.W-44,26,'r',a]].map(([x,y,t,col]) => t==='c' ? `<circle cx="${x}" cy="${y}" r="2.6" fill="${col}"/>` : t==='t' ? `<path d="M${x} ${y-3}L${x+3} ${y+2.4}L${x-3} ${y+2.4}Z" fill="${col}"/>` : `<rect x="${x-2.2}" y="${y-2.2}" width="4.4" height="4.4" fill="none" stroke="${col}" stroke-width="0.8" transform="rotate(20 ${x} ${y})"/>`).join('')},
    'Ticket':          {tete:'gauche', pied:'ligne', ff:'oswald', envDy:46, orn:(c,a,f,Z) => `<line x1="0" y1="50" x2="${Z.W}" y2="50" stroke="${c}" stroke-width="0.4" stroke-dasharray="2 1.5"/><circle cx="0" cy="50" r="4" fill="${c}"/><circle cx="${Z.W}" cy="50" r="4" fill="${c}"/>`},
    'Vertical':        {tete:'gauche', zone:{g:12}, pied:'ligne', orn:(c,a,f,Z) => `<rect width="14" height="${Z.H}" fill="${c}"/><g transform="rotate(-90 7 ${Z.H/2})">` + tc(7, Z.H/2+1.6, maj(f.societe), 4, {anchor:'middle', w:700, ls:2, fill:'#fff', max:Z.H-40}) + `</g>`},
    'Trame de points': {tete:'gauche', zone:{d:42}, pied:'ligne', orn:(c,a,f,Z) => { let d = ''; for (let i=0;i<16;i++) for (let j=0;j<14;j++){ const r = Math.max(0, 1.4 - (i*0.09 + j*0.1)); if (r>0.15) d += `<circle cx="${Z.W-3-i*3.4}" cy="${3+j*3.4}" r="${r.toFixed(2)}" fill="${i%2?a:c}"/>`; } return d; }},
    'Rayures':         {tete:'gauche', zone:{h:8}, pied:'ligne', ff:'oswald', orn:(c,a,f,Z) => { let r = ''; for (let i=-4;i<70;i++) r += `<path d="M${i*3.2} 0h1.6l-6 6h-1.6z" fill="${i%2?a:c}"/>`; return r; }},
    'Cible':           {tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => [34,27,20,13,6].map((r,i) => `<circle cx="${Z.W}" cy="${Z.H}" r="${r}" fill="${i%2?'#fff':(i===4?a:c)}"/>`).join(''), zone:{d:28}},
    'Mosaïque':        {tete:'gauche', zone:{d:34}, pied:'ligne', orn:(c,a,f,Z) => { let m = ''; const cols = [c, a, melange(c,'#ffffff',.4), melange(a,'#ffffff',.5), '#ffffff']; for (let i=0;i<4;i++) for (let j=0;j<6;j++) m += `<rect x="${Z.W-24+i*6}" y="${j*7}" width="6" height="7" fill="${cols[(i*7+j*3+i*j)%5]}"/>`; return m; }},
    'Tache d’encre':   {tete:'gauche', zone:{d:48}, pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => `<path d="M${Z.W-48} 12C${Z.W-34} 0 ${Z.W-6} 4 ${Z.W-8} 22C${Z.W-9} 34 ${Z.W-2} 44 ${Z.W-14} 52C${Z.W-26} 60 ${Z.W-44} 52 ${Z.W-48} 40C${Z.W-54} 28 ${Z.W-58} 20 ${Z.W-48} 12Z" fill="${a}" fill-opacity=".85"/><path d="M${Z.W-42} 18C${Z.W-32} 10 ${Z.W-14} 14 ${Z.W-16} 26C${Z.W-18} 36 ${Z.W-12} 40 ${Z.W-22} 46C${Z.W-32} 52 ${Z.W-42} 46 ${Z.W-44} 38C${Z.W-47} 29 ${Z.W-50} 24 ${Z.W-42} 18Z" fill="${c}"/>`},
    'Passe-partout':   {tete:'centre', pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => `<rect x="2" y="2" width="${Z.W-4}" height="${Z.H-4}" fill="none" stroke="${c}" stroke-width="4"/>`, zone:{b:3}},
    'Néon':            {tete:'gauche', pied:'ligne', ff:'poppins', envDy:44, orn:(c,a,f,Z) => { const g = uid(); return `<defs><filter id="${g}" x="-5%" y="-200%" width="110%" height="500%"><feGaussianBlur stdDeviation="0.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect x="${Z.M}" y="45" width="${Z.W-2*Z.M}" height="0.6" fill="${a}" filter="url(#${g})"/>`; }},
    'Diagonale pleine':{tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => `<path d="M${Z.W} ${Z.H-40}V${Z.H}H${Z.W-60}Z" fill="${c}"/><path d="M${Z.W} ${Z.H-18}V${Z.H}H${Z.W-28}Z" fill="${a}"/>`, zone:{d:44}},
    'Ondes':           {tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => { let o = ''; for (let i=0;i<8;i++){ const y = Z.H-24+i*2.6; o += `<path d="M0 ${y}C50 ${y-8} 100 ${y+8} 150 ${y}S190 ${y-6} ${Z.W} ${y+2}" fill="none" stroke="${i%3?c:a}" stroke-opacity="${i%3?.3:1}" stroke-width="0.4"/>`; } return o; }, zone:{b:16}},
    'Sceau':           {tete:'gauche', zone:{d:38}, pied:'ligne', ff:'playfair', orn:(c,a,f,Z) => { const g = uid(), cx = Z.W-Z.M-14, cy = 26, r = 14; return `<defs><path id="${g}" d="M${cx-r+3} ${cy}a${r-3} ${r-3} 0 1 1 ${2*(r-3)} 0a${r-3} ${r-3} 0 1 1 -${2*(r-3)} 0"/></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/><circle cx="${cx}" cy="${cy}" r="${r-6.2}" fill="none" stroke="${a}" stroke-width="0.35"/><text font-family="${MS}" font-size="2.1" font-weight="600" letter-spacing="0.7" fill="${a}"><textPath href="#${g}" textLength="${2*Math.PI*(r-3)*0.96}">${ESC(maj((f.societe||'')+' · '+(f.activite||'')+' · '))}</textPath></text>` + tc(cx, cy+2.6, initiales(f), 7, {f:'pf', w:700, anchor:'middle', fill:'#fff'}); }},
    'Étiquette kraft': {tete:'gauche', zone:{h:6}, pied:'ligne', ff:'baskerville', orn:(c,a,f,Z) => `<rect width="${Z.W}" height="8" fill="#D8C3A1"/><rect y="8" width="${Z.W}" height="0.4" fill="${c}"/>`},
    'Aurore':          {tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => { const g1 = uid(), g2 = uid(); return `<defs><radialGradient id="${g1}"><stop offset="0" stop-color="${a}" stop-opacity=".35"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient><radialGradient id="${g2}"><stop offset="0" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${Z.W}" cy="0" r="80" fill="url(#${g1})"/><circle cx="0" cy="${Z.H}" r="90" fill="url(#${g2})"/>`; }},
    'Typo pleine':     {tete:'grand', pied:'colonnes', ff:'montserrat', w:700},
    'Grille de points':{tete:'gauche', pied:'ligne', orn:(c,a,f,Z) => { let d = ''; for (let i=0;i<34;i++) for (let j=0;j<9;j++) d += `<circle cx="${6+i*6}" cy="${4+j*6}" r="0.3" fill="${c}" fill-opacity=".3"/>`; return d + `<rect x="${Z.M-3}" y="12" width="${Z.W-2*Z.M+6}" height="32" fill="#fff"/><rect x="${Z.M-3}" y="12" width="1.2" height="32" fill="${a}"/>`; }},
    'Origami':         {tete:'gauche', zone:{d:46}, pied:'ligne', orn:(c,a,f,Z) => `<path d="M${Z.W-60} 0H${Z.W}V30Z" fill="${c}"/><path d="M${Z.W-60} 0L${Z.W} 30L${Z.W-30} 36Z" fill="${melange(c,'#ffffff',.25)}"/><path d="M${Z.W} 30V56L${Z.W-30} 36Z" fill="${melange(c,'#000000',.2)}"/><path d="M${Z.W-30} 36L${Z.W} 56H${Z.W-40}Z" fill="${a}"/>`},
  },
};
/* Les 50 « modernes » : même mise en page et même décor que la carte, à l'échelle A4 */
const DECORS_A4 = [
  {zone:{h:4}, orn:(c,a,f,Z) => `<rect width="${Z.W}" height="5" fill="${c}"/><rect x="${Z.M}" y="5" width="30" height="1.6" fill="${a}"/>`},
  {zone:{g:6}, orn:(c,a,f,Z) => `<rect width="7" height="${Z.H}" fill="${c}"/><rect x="7" y="16" width="1.6" height="30" fill="${a}"/>`},
  {zone:{d:32}, orn:(c,a,f,Z) => `<circle cx="${Z.W+8}" cy="${Z.H+8}" r="44" fill="${c}"/><circle cx="${Z.W+8}" cy="${Z.H+8}" r="31" fill="${a}"/>`, pied:'fisc'},
  {zone:{d:36}, orn:(c,a,f,Z) => `<path d="M${Z.W} 0V52L${Z.W-52} 0Z" fill="${c}"/><path d="M${Z.W} 52V64L${Z.W-64} 0H${Z.W-52}Z" fill="${a}"/>`},
  {orn:(c,a,f,Z) => `<rect y="${Z.H-7}" width="${Z.W}" height="7" fill="${c}"/><rect y="${Z.H-9}" width="${Z.W*0.35}" height="2" fill="${a}"/>`, zone:{b:6}},
  {orn:(c,a,f,Z) => `<rect x="7" y="7" width="${Z.W-14}" height="${Z.H-14}" fill="none" stroke="${c}" stroke-width="0.4"/><rect x="7" y="7" width="20" height="1.5" fill="${a}"/>`, zone:{b:2}},
  {zone:{d:26}, orn:(c,a,f,Z) => { let d=''; for (let i=0;i<9;i++) for (let j=0;j<9;j++) if (i+j<10) d += `<circle cx="${Z.W-4-i*4}" cy="${4+j*4}" r="0.9" fill="${(i+j)%2?a:c}"/>`; return d; }},
  {zone:{d:32}, orn:(c,a,f,Z) => { let d=''; for (let i=0;i<14;i++) d += `<line x1="${Z.W-44+i*3.2}" y1="${Z.H}" x2="${Z.W+i*3.2}" y2="${Z.H-44}" stroke="${i%3?c:a}" stroke-width="0.5"/>`; return d; }, pied:'fisc'},
  {orn:(c,a,f,Z) => `<path d="M0 ${Z.H-9}C60 ${Z.H-20} 130 ${Z.H} ${Z.W} ${Z.H-13}V${Z.H}H0Z" fill="${c}"/><path d="M0 ${Z.H-11}C60 ${Z.H-22} 130 ${Z.H-2} ${Z.W} ${Z.H-15}" fill="none" stroke="${a}" stroke-width="0.8"/>`, zone:{b:14}},
  {zone:{d:16}, orn:(c,a,f,Z) => `<rect x="${Z.W-12}" width="12" height="${Z.H}" fill="${c}"/><rect x="${Z.W-12}" y="${Z.H-60}" width="12" height="60" fill="${a}"/>`},
];
const MISES_A4 = [{tete:'gauche', pied:'ligne'}, {tete:'centre', pied:'ligne'}, {tete:'gauche', pied:'colonnes', ff:'poppins'}, {tete:'droite', pied:'ligne', ff:'playfair'}, {tete:'grand', pied:'colonnes', w:600}];
SPEC_ENTETE.eco = {'Éco · Classique':{tete:'centre', pied:'ligne', ff:'montserrat'}, 'Éco · Filet':{tete:'gauche', pied:'ligne', ff:'montserrat'},
  'Éco · Bandeau':{tete:'droite', pied:'colonnes', ff:'montserrat'}, 'Éco · Bilingue':{tete:'centre', pied:'ligne', ff:'montserrat'}};
SPEC_ENTETE.signature = Object.fromEntries([...SIGNATURE, ...AVOCATS].map(d => [d.nom, d.a4]));
SPEC_ENTETE.sante = Object.fromEntries(SANTE.map(d => [d.nom, d.a4]));

/* ============ Nouveaux modèles de cartes de visite (29 nov. 2026) ============
   Lot 1 « Formes » (50), lot 2 « Premium » (50), lot 3 « Géométrie colorée » (100), lot 4 « Identité métier » (450, 10 par sous-métier).
   Moteurs et données : outils/templates/. Les autres imprimés de ces modèles reprennent l'identité existante la plus proche (assortiDe). */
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

/* Lot 2 — templates PREMIUM de cartes de visite (8,5 × 5,5 cm), Technic Compo.
   Chaque template est une composition dessinée à la main (pas d'assemblage automatique) :
   dorure (dégradé de l'accent), filets fins, typographie espacée, fonds profonds, guilloché, médaillons.
   S'exécute dans la page du studio : utilise tc, melange, initiales, logoBaseDans, estLogoBase, emplacementLogo, POLICES, CW, CH. */
(function(){
const W = CW, H = CH, X = W/2;
const r2 = (v) => +(+v).toFixed(2);
const F = {cormorant:POLICES.cormorant, cinzel:POLICES.cinzel, playfair:POLICES.playfair, dm:POLICES.dmserif, bask:POLICES.baskerville, lora:POLICES.lora,
           mont:POLICES.montserrat, josefin:POLICES.josefin, raleway:POLICES.raleway};
const GRIS = '#3B3B3B', GRIS2 = '#727272';
let n = 0; const id = (p) => p + 'p' + (++n);

/* ---- outils de couleur ---- */
const fonce = (h, t) => melange(h, '#000000', t), clair = (h, t) => melange(h, '#ffffff', t);
/* Dorure : dégradé métallique tiré de l'accent (imprimé en quadri ; en dorure à chaud sur demande) */
function or(a){ const g = id('or');
  return {url:`url(#${g})`, defs:`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="${H}"><stop offset="0" stop-color="${fonce(a,.22)}"/><stop offset=".38" stop-color="${clair(a,.42)}"/><stop offset=".62" stop-color="${a}"/><stop offset="1" stop-color="${fonce(a,.28)}"/></linearGradient>`}; }

/* ---- textes ---- */
const LARG = {[POLICES.cormorant]:.43, [POLICES.cinzel]:.66, [POLICES.dmserif]:.5, [POLICES.baskerville]:.58, [POLICES.lora]:.52, [POLICES.playfair]:.52, [POLICES.montserrat]:.6, [POLICES.josefin]:.52, [POLICES.raleway]:.55};
function ajuste(t, s, ff, ls, max, caps){ if (!max || !t) return undefined; const k = (LARG[ff] || .56) * (caps ? 1.18 : 1);
  return String(t).length * (s*k + (ls||0)) > max ? max : undefined; }
const coordsL1 = (f) => [f.tel, f.email].filter(Boolean).join('   ·   ');
const coordsL2 = (f) => [f.site, f.adresse].filter(Boolean).join('   ·   ');
function nom(f, x, y, o){
  const an = o.al === 'c' ? 'middle' : o.al === 'd' ? 'end' : null;
  const t = o.caps ? (f.nom||'').toUpperCase() : f.nom;
  const ff = o.ff || F.cormorant, s = o.s || 4.4;
  return tc(x, y, t, s, {ff, w:o.w || 600, it:o.it, anchor:an, fill:o.fill, ls:o.ls || 0, max:ajuste(t, s, ff, o.ls, o.max, o.caps || ff === F.cinzel)});
}
function fonction(f, x, y, o){
  const an = o.al === 'c' ? 'middle' : o.al === 'd' ? 'end' : null;
  const t = (f.fonction||'').toUpperCase(), s = o.s || 1.85, ls = o.ls ?? 0.55, ff = o.ff || F.mont;
  return tc(x, y, t, s, {ff, w:o.w || 500, anchor:an, fill:o.fill, ls, max:ajuste(t, s, ff, ls, o.max, true)});
}
function lignes(f, x, y, o){
  const an = o.al === 'c' ? 'middle' : o.al === 'd' ? 'end' : null, pas = o.pas || 3.7;
  return (o.cles || ['tel','email','site','adresse']).filter(k => f[k]).map((k, i) => tc(x, y + i*pas, f[k], o.s || 2, {ff:o.ff || F.mont, anchor:an, fill:o.fill || GRIS, max:o.max, ls:o.ls || 0})).join('');
}
function deuxLignes(f, x, y, o){
  const an = o.al === 'c' ? 'middle' : o.al === 'd' ? 'end' : null;
  return tc(x, y, coordsL1(f), o.s || 1.95, {ff:F.mont, anchor:an, fill:o.fill || GRIS, max:o.max}) + tc(x, y + (o.pas || 3.5), coordsL2(f), o.s || 1.95, {ff:F.mont, anchor:an, fill:o.fill2 || o.fill || GRIS2, max:o.max});
}
/* coordonnées avec petites étiquettes dorées T / E / W / A */
function registre(f, x, y, o){
  const lab = {tel:'T', email:'E', site:'W', adresse:'A'};
  return ['tel','email','site','adresse'].filter(k => f[k]).map((k, i) => tc(x, y + i*(o.pas || 3.8), lab[k], 1.7, {ff:F.cinzel, w:700, fill:o.or}) + tc(x + 3.4, y + i*(o.pas || 3.8), f[k], 1.95, {ff:F.mont, fill:o.fill || GRIS, max:o.max})).join('');
}

/* ---- logo : sur fond sombre, le logo de la logothèque passe en doré, sans pastille blanche ---- */
function L(f, x, y, s, o={}){
  if (o.sombre && estLogoBase(f.logo)) return logoBaseDans({...f, teinte: clair(o.a, .35) + '|' + o.a}, x, y, s, s);
  if (o.sombre && !f.logo) return emplacementLogo(x, y, s, s, '#ffffffcc');
  return logo(f, x, y, s, o.c || '#333', o.sombre ? o.c : undefined);
}
const mono = (f) => initiales(f);

/* ---- ornements ---- */
const filet = (x1, y1, x2, y2, col, e=0.2) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${col}" stroke-width="${e}"/>`;
const losange = (cx, cy, r, col) => `<polygon points="${r2(cx)},${r2(cy-r)} ${r2(cx+r)},${r2(cy)} ${r2(cx)},${r2(cy+r)} ${r2(cx-r)},${r2(cy)}" fill="${col}"/>`;
function separateur(cx, cy, l, col){ return filet(cx - l/2, cy, cx - 1.6, cy, col, .2) + losange(cx, cy, .75, col) + filet(cx + 1.6, cy, cx + l/2, cy, col, .2); }
function coinOrne(x, y, sx, sy, col, l=7){ // équerre fine + petit losange
  return `<path d="M${r2(x)} ${r2(y + sy*l)}V${r2(y)}H${r2(x + sx*l)}" fill="none" stroke="${col}" stroke-width=".3"/>` + `<path d="M${r2(x + sx*1.4)} ${r2(y + sy*(l-2))}V${r2(y + sy*1.4)}H${r2(x + sx*(l-2))}" fill="none" stroke="${col}" stroke-width=".15"/>` + losange(x + sx*1.4, y + sy*1.4, .55, col);
}
function guilloche(cx, cy, R, col, op=.5, tours=28){ // rosace de lignes fines
  let s = '';
  for (let k = 0; k < 9; k++) { let d = ''; const rr = R*(1 - k*0.085);
    for (let i = 0; i <= 540; i++) { const t = i/540*2*Math.PI, r = rr*(0.94 + 0.06*Math.cos(tours*t + k*0.7)); d += (i ? 'L' : 'M') + r2(cx + r*Math.cos(t)) + ' ' + r2(cy + r*Math.sin(t)); }
    s += `<path d="${d}Z" fill="none" stroke="${col}" stroke-width=".12" stroke-opacity="${op}"/>`; }
  return s;
}
function ondes(x0, x1, y, nb, amp, col, op=.8, ecart=1.1){ let s = '';
  for (let k = 0; k < nb; k++) { let d = ''; for (let i = 0; i <= 80; i++) { const x = x0 + (x1-x0)*i/80; d += (i ? 'L' : 'M') + r2(x) + ' ' + r2(y + k*ecart + amp*Math.sin(i/80*Math.PI*2*1.5 + k*0.5)); }
    s += `<path d="${d}" fill="none" stroke="${col}" stroke-width=".16" stroke-opacity="${op}"/>`; }
  return s; }
function eventail(cx, cy, R, a0, a1, nb, col){ let s = '';
  for (let k = 1; k <= 4; k++) { const r = R*k/4; s += `<path d="M${r2(cx + r*Math.cos(a0))} ${r2(cy + r*Math.sin(a0))}A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx + r*Math.cos(a1))} ${r2(cy + r*Math.sin(a1))}" fill="none" stroke="${col}" stroke-width=".22"/>`; }
  for (let i = 0; i <= nb; i++) { const t = a0 + (a1-a0)*i/nb; s += filet(cx + R*0.25*Math.cos(t), cy + R*0.25*Math.sin(t), cx + R*Math.cos(t), cy + R*Math.sin(t), col, .15); }
  return s; }

/* ================= TEMPLATES ================= */
const T = [];
const tpl = (id, fam, nomT, metiers, dessin) => T.push({id, fam, nom:nomT, metiers, dessin});

/* 1. Double cadre fin, tout centré */
tpl('P01', 'Cadres', 'Double cadre', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect x="3.6" y="3.6" width="${W-7.2}" height="${H-7.2}" fill="none" stroke="${c}" stroke-width=".35"/><rect x="4.7" y="4.7" width="${W-9.4}" height="${H-9.4}" fill="none" stroke="${g.url}" stroke-width=".22"/>`
   + L(f, X-4.5, 8.6, 9, {c}) + nom(f, X, 24.6, {al:'c', caps:true, s:3.6, ls:.55, ff:F.cinzel, fill:c, max:66}) + separateur(X, 27.7, 22, g.url)
   + fonction(f, X, 31.6, {al:'c', fill:fonce(a,.18), max:64}) + deuxLignes(f, X, 41.6, {al:'c', max:68}); });

/* 2. Coins ornés dorés, aligné à gauche */
tpl('P02', 'Cadres', 'Coins ornés', ['avocat','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + coinOrne(4, 4, 1, 1, g.url) + coinOrne(W-4, H-4, -1, -1, g.url)
   + nom(f, 11, 17.5, {s:4.6, ff:F.cormorant, w:600, fill:c, max:52}) + fonction(f, 11, 21.6, {fill:fonce(a,.18), max:50}) + L(f, W-19, 9, 9, {c})
   + filet(11, 26.5, 31, 26.5, g.url, .3) + lignes(f, 11, 33.2, {max:60, pas:3.6}); });

/* 3. Nuit et or, tout centré */
tpl('P03', 'Fonds profonds', 'Nuit et or', ['avocat','medical','conseil','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/><rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="none" stroke="${g.url}" stroke-width=".25"/>`
   + L(f, X-4.5, 8, 9, {sombre:true, a}) + nom(f, X, 24.2, {al:'c', caps:true, s:3.5, ls:.6, ff:F.cinzel, fill:'#fff', max:66}) + separateur(X, 27.4, 20, g.url)
   + fonction(f, X, 31.4, {al:'c', fill:clair(a,.25), max:64}) + deuxLignes(f, X, 41.6, {al:'c', fill:'#ffffffd8', fill2:'#ffffffa8', max:68}); });

/* 4. Nuit, nom en bas à gauche, coordonnées en haut à droite */
tpl('P04', 'Fonds profonds', 'Nuit éditoriale', ['avocat','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/>` + filet(7, 7, 7, H-7, g.url, .3)
   + L(f, 10.5, 7, 8, {sombre:true, a}) + lignes(f, W-6, 9, {al:'d', fill:'#ffffffd0', cles:['tel','email','site'], max:44, pas:3.5, s:1.9})
   + fonction(f, 10.5, H-15.5, {fill:clair(a,.25), max:66}) + nom(f, 10.5, H-8.2, {s:5.6, ff:F.dm, w:400, fill:'#fff', max:66}); });

/* 5. Monogramme fin centré */
tpl('P05', 'Monogrammes', 'Monogramme centré', ['avocat','beaute','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><circle cx="${X}" cy="15" r="7.4" fill="none" stroke="${g.url}" stroke-width=".25"/><circle cx="${X}" cy="15" r="6.5" fill="none" stroke="${g.url}" stroke-width=".12"/>`
   + tc(X, 17.4, mono(f), 6.2, {ff:F.cormorant, w:500, anchor:'middle', fill:c, ls:.2})
   + nom(f, X, 30.2, {al:'c', s:4.2, ff:F.cormorant, w:600, fill:c, max:66}) + fonction(f, X, 34.4, {al:'c', fill:fonce(a,.18), max:64})
   + deuxLignes(f, X, 43.8, {al:'c', max:68, pas:3.4}); });

/* 6. Monogramme à gauche, filet vertical, texte à droite */
tpl('P06', 'Monogrammes', 'Monogramme latéral', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><circle cx="17" cy="${H/2}" r="9" fill="none" stroke="${g.url}" stroke-width=".3"/>`
   + tc(17, H/2 + 2.9, mono(f), 7.6, {ff:F.cormorant, w:500, anchor:'middle', fill:c})
   + filet(31, 12, 31, H-12, g.url, .25)
   + nom(f, 35, 21, {s:4.2, ff:F.cormorant, w:600, fill:c, max:45}) + fonction(f, 35, 25.2, {fill:fonce(a,.18), max:45})
   + lignes(f, 35, 32.5, {max:45, pas:3.5, s:1.9}); });

/* 7. Capitales espacées, composition typographique */
tpl('P07', 'Typographiques', 'Grandes capitales', ['avocat','conseil','restaurant','beaute'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + fonction(f, X, 18.5, {al:'c', fill:fonce(a,.18), ls:1.1, max:66})
   + nom(f, X, 27.6, {al:'c', caps:true, s:4.6, ls:1.1, ff:F.cinzel, w:600, fill:c, max:72}) + filet(X-14, 31.4, X+14, 31.4, g.url, .35)
   + tc(X, H-8.6, coordsL1(f), 1.85, {ff:F.mont, anchor:'middle', fill:GRIS, ls:.3, max:72}) + tc(X, H-5.4, coordsL2(f), 1.85, {ff:F.mont, anchor:'middle', fill:GRIS2, ls:.3, max:72}); });

/* 8. Bande guillochée sombre à gauche */
tpl('P08', 'Guilloché', 'Bande guillochée', ['avocat','conseil','medical'], (f, c, a) => { const g = or(a), cl = id('cl');
  return `<defs>${g.defs}<clipPath id="${cl}"><rect width="24" height="${H}"/></clipPath></defs><rect width="24" height="${H}" fill="${c}"/><g clip-path="url(#${cl})">${guilloche(12, H/2, 19, clair(a,.2), .55, 30)}</g>`
   + filet(24.6, 0, 24.6, H, g.url, .45) + L(f, 7.5, H/2 - 4.5, 9, {sombre:true, a})
   + nom(f, 31, 17.5, {s:4.3, ff:F.playfair, w:600, fill:c, max:48}) + fonction(f, 31, 21.6, {fill:fonce(a,.18), max:48})
   + lignes(f, 31, 32.5, {max:48, pas:3.6, s:1.95}); });

/* 9. Rosace guillochée discrète en coin */
tpl('P09', 'Guilloché', 'Rosace', ['medical','conseil','avocat','beaute'], (f, c, a) => { const g = or(a), cl = id('cl');
  return `<defs>${g.defs}<clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${cl})">${guilloche(W-6, H-4, 24, a, .55, 34)}</g>`
   + L(f, 6, 6, 9, {c}) + nom(f, 6, 25, {s:4.5, ff:F.bask, w:700, fill:c, max:50}) + fonction(f, 6, 29.2, {fill:fonce(a,.18), max:50})
   + lignes(f, 6, 37, {max:44, pas:3.5, s:1.9}); });

/* 10. Médaillon doré en tête, fonction entre deux filets */
tpl('P10', 'Médaillons', 'Médaillon', ['medical','avocat','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><circle cx="${X}" cy="13.4" r="8" fill="none" stroke="${g.url}" stroke-width=".45"/><circle cx="${X}" cy="13.4" r="7.1" fill="none" stroke="${g.url}" stroke-width=".12"/>`
   + L(f, X-4.4, 9, 8.8, {c}) + nom(f, X, 29.2, {al:'c', s:4.4, ff:F.playfair, w:600, fill:c, max:66})
   + fonction(f, X, 33.4, {al:'c', fill:fonce(a,.18), max:60}) + separateur(X, 36.4, 16, g.url)
   + deuxLignes(f, X, 43.8, {al:'c', max:68, pas:3.3}); });

/* 11. Coupe nette : panneau sombre en biais, filet doré sur la coupe */
tpl('P11', 'Coupes', 'Coupe nette', ['conseil','avocat','btp','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><polygon points="${W-31},0 ${W},0 ${W},${H} ${W-19},${H}" fill="${c}"/>` + filet(W-32.2, 0, W-20.2, H, g.url, .45)
   + L(f, W-15, H/2 - 6, 11, {sombre:true, a}) + nom(f, 6, 18.5, {s:4.5, ff:F.cormorant, w:600, fill:c, max:44}) + fonction(f, 6, 22.6, {fill:fonce(a,.18), max:42})
   + lignes(f, 6, 33, {max:40, pas:3.6, s:1.9}); });

/* 12. Horizon doré : un filet traverse la carte */
tpl('P12', 'Filets', 'Horizon', ['conseil','avocat','btp','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + filet(0, 35, W, 35, g.url, .35) + L(f, W-15, 8, 9, {c})
   + nom(f, 6, 26.5, {s:5.2, ff:F.dm, w:400, fill:c, max:56}) + fonction(f, 6, 31.4, {fill:fonce(a,.18), max:56})
   + lignes(f, 6, 41.5, {cles:['tel','email'], max:34, s:1.9, pas:3.5}) + lignes(f, W-6, 41.5, {al:'d', cles:['site','adresse'], max:38, s:1.9, pas:3.5}); });

/* 13. Grand blanc, nom en bas à droite */
tpl('P13', 'Épurés', 'Grand blanc', ['avocat','conseil','beaute'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + L(f, 6, 6, 8, {c}) + lignes(f, W-6, 8.3, {al:'d', cles:['tel','email','site'], max:44, s:1.85, pas:3.4})
   + filet(W-18, H-18.6, W-6, H-18.6, g.url, .4) + fonction(f, W-6, H-13.6, {al:'d', fill:fonce(a,.18), max:60})
   + nom(f, W-6, H-6.6, {al:'d', s:5.6, ff:F.cormorant, w:600, fill:c, max:72}); });

/* 14. Pli central : deux moitiés séparées par un filet doré */
tpl('P14', 'Filets', 'Pli central', ['medical','avocat','conseil'], (f, c, a) => { const g = or(a), m = 40;
  return `<defs>${g.defs}</defs>` + filet(m, 9, m, H-9, g.url, .3) + L(f, m/2 - 4.5, 10, 9, {c})
   + nom(f, m/2, 28.5, {al:'c', s:3.7, ff:F.cormorant, w:600, fill:c, max:32}) + fonction(f, m/2, 32.6, {al:'c', fill:fonce(a,.18), max:31, s:1.65})
   + lignes(f, (m+W)/2, 19.5, {al:'c', max:38, pas:4.2, s:1.9}); });

/* 15. Fond profond, cadre aux coins coupés */
tpl('P15', 'Fonds profonds', 'Coins coupés', ['restaurant','beaute','avocat'], (f, c, a) => { const g = or(a), k = 3.2;
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/><polygon points="${4+k},4 ${W-4-k},4 ${W-4},${4+k} ${W-4},${H-4-k} ${W-4-k},${H-4} ${4+k},${H-4} 4,${H-4-k} 4,${4+k}" fill="none" stroke="${g.url}" stroke-width=".3"/>`
   + nom(f, X, 22.5, {al:'c', s:5, ff:F.playfair, w:400, it:true, fill:'#fff', max:64}) + fonction(f, X, 27.4, {al:'c', fill:clair(a,.25), max:60, ls:.9})
   + losange(X, 32, .7, g.url) + deuxLignes(f, X, 40.5, {al:'c', fill:'#ffffffd8', fill2:'#ffffffa0', max:66}); });

/* 16. Cartouche à crochets dorés autour du nom */
tpl('P16', 'Cadres', 'Cartouche à crochets', ['avocat','conseil'], (f, c, a) => { const g = or(a), x0 = 13, x1 = W-13, y0 = 10, y1 = 29;
  const cro = (x, s) => `<path d="M${x + s*2.4} ${y0}H${x}V${y1}H${x + s*2.4}" fill="none" stroke="${g.url}" stroke-width=".35"/>`;
  return `<defs>${g.defs}</defs>` + cro(x0, 1) + cro(x1, -1) + nom(f, X, 20, {al:'c', caps:true, s:3.4, ls:.5, ff:F.cinzel, fill:c, max:54}) + fonction(f, X, 24.5, {al:'c', fill:fonce(a,.18), max:52})
   + lignes(f, X, 37, {al:'c', cles:['tel','email'], max:66, s:1.95, pas:3.5}) + tc(X, 45.5, coordsL2(f), 1.85, {ff:F.mont, anchor:'middle', fill:GRIS2, max:70}); });

/* 17. Lignes fines en tête qui s'estompent */
tpl('P17', 'Filets', 'Lignes de tête', ['medical','conseil','beaute'], (f, c, a) => { const g = or(a); let s = '';
  s = `<rect width="${W}" height="5" fill="${c}"/>`; for (let i = 0; i < 3; i++) s += filet(0, 6.6 + i*1.3, W, 6.6 + i*1.3, g.url, .34 - i*0.09);
  return `<defs>${g.defs}</defs>` + s + L(f, W-15, 17, 9, {c}) + nom(f, 6, 26, {s:4.6, ff:F.lora, w:400, fill:c, max:54}) + fonction(f, 6, 30.4, {fill:fonce(a,.18), max:54})
   + lignes(f, 6, 38, {max:62, pas:3.4, s:1.9}); });

/* 18. Arche fine contenant le logo */
tpl('P18', 'Arches', 'Arche', ['medical','beaute','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><path d="M7 ${H-8}V21A9.5 9.5 0 0 1 26 21V${H-8}Z" fill="none" stroke="${g.url}" stroke-width=".35"/><path d="M8.3 ${H-9.3}V21.2A8.2 8.2 0 0 1 24.7 21.2V${H-9.3}" fill="none" stroke="${g.url}" stroke-width=".12"/>`
   + L(f, 11.5, 22, 10, {c}) + nom(f, 32, 21, {s:4.4, ff:F.cormorant, w:600, fill:c, max:47}) + fonction(f, 32, 25.2, {fill:fonce(a,.18), max:47})
   + lignes(f, 32, 33.5, {max:47, pas:3.5, s:1.9}); });

/* 19. Arche pleine sombre à droite */
tpl('P19', 'Arches', 'Arche pleine', ['medical','beaute','restaurant','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><path d="M${W-27} ${H}V22A13.5 13.5 0 0 1 ${W} 22V${H}Z" fill="${c}"/><path d="M${W-29} ${H}V22A15.5 15.5 0 0 1 ${W+2} 22" fill="none" stroke="${g.url}" stroke-width=".3"/>`
   + L(f, W-19, 26, 11, {sombre:true, a}) + nom(f, 6, 17, {s:4.5, ff:F.playfair, w:600, fill:c, max:46}) + fonction(f, 6, 21.2, {fill:fonce(a,.18), max:46})
   + lignes(f, 6, 33, {max:44, pas:3.6, s:1.9}); });

/* 20. Séparateur à losange entre nom et coordonnées, centré, logo à gauche du nom */
tpl('P20', 'Typographiques', 'Losange central', ['medical','conseil','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + nom(f, X, 19.5, {al:'c', s:4.8, ff:F.playfair, w:400, fill:c, max:70}) + fonction(f, X, 24, {al:'c', fill:fonce(a,.18), max:66})
   + filet(8, 30, X-2.4, 30, g.url, .2) + losange(X, 30, 1, g.url) + filet(X+2.4, 30, W-8, 30, g.url, .2)
   + lignes(f, X, 37.5, {al:'c', cles:['tel','email','adresse'], max:70, pas:3.6, s:1.9}); });

/* 21. Moitié basse sombre */
tpl('P21', 'Fonds profonds', 'Socle sombre', ['medical','conseil','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect y="31" width="${W}" height="${H-31}" fill="${c}"/>` + filet(0, 31, W, 31, g.url, .6)
   + L(f, X-4.5, 5.5, 9, {c}) + nom(f, X, 21.5, {al:'c', s:4.4, ff:F.cormorant, w:600, fill:c, max:70}) + fonction(f, X, 25.8, {al:'c', fill:fonce(a,.18), max:66})
   + deuxLignes(f, X, 40.5, {al:'c', fill:'#ffffffde', fill2:'#ffffffa8', max:72, pas:3.8}); });

/* 22. Moitié haute sombre avec le nom */
tpl('P22', 'Fonds profonds', 'Tête sombre', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="27" fill="${c}"/>` + filet(0, 27, W, 27, g.url, .6)
   + nom(f, 6, 15.5, {s:4.8, ff:F.dm, w:400, fill:'#fff', max:56}) + fonction(f, 6, 20.6, {fill:clair(a,.25), max:56}) + L(f, W-15, 8.5, 9, {sombre:true, a})
   + lignes(f, 6, 35, {cles:['tel','email'], max:36, s:1.9, pas:3.8}) + lignes(f, W-6, 35, {al:'d', cles:['site','adresse'], max:38, s:1.9, pas:3.8}); });

/* 23. Filet vertical doré, logo isolé à droite */
tpl('P23', 'Filets', 'Colonne dorée', ['avocat','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect x="58" y="0" width="2" height="${H}" fill="${g.url}"/>` + L(f, 64.5, H/2 - 7, 14, {c})
   + nom(f, 6, 16.5, {s:4.4, ff:F.bask, w:700, fill:c, max:47}) + fonction(f, 6, 20.6, {fill:fonce(a,.18), max:47})
   + lignes(f, 6, 31.5, {max:47, pas:3.6, s:1.9}); });

/* 24. Étiquette sombre flottante portant le nom */
tpl('P24', 'Fonds profonds', 'Étiquette', ['avocat','beaute','restaurant','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect x="0" y="12" width="56" height="17" fill="${c}"/><rect x="56" y="12" width="1.2" height="17" fill="${g.url}"/>`
   + nom(f, 6, 20.6, {s:4.2, ff:F.cormorant, w:600, fill:'#fff', max:47}) + fonction(f, 6, 25.2, {fill:clair(a,.25), max:47}) + L(f, W-15, 13, 9, {c})
   + deuxLignes(f, 6, 40.5, {max:73, pas:3.6}); });

/* 25. Doubles filets en haut et en bas */
tpl('P25', 'Filets', 'Doubles filets', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + filet(0, 5, W, 5, c, .3) + filet(0, 6.1, W, 6.1, g.url, .15) + filet(0, H-6.1, W, H-6.1, g.url, .15) + filet(0, H-5, W, H-5, c, .3)
   + L(f, 7, 14.5, 9, {c}) + nom(f, 20, 18.6, {s:4.3, ff:F.playfair, w:600, fill:c, max:58}) + fonction(f, 20, 22.6, {fill:fonce(a,.18), max:58})
   + deuxLignes(f, 7, 38.5, {max:71, pas:3.5}); });

/* 26. Signature : nom en italique comme une griffe */
tpl('P26', 'Typographiques', 'Signature', ['beaute','avocat','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + nom(f, 6, 22, {s:6, ff:F.cormorant, w:500, it:true, fill:c, max:43}) + filet(6, 25.4, 30, 25.4, g.url, .3)
   + fonction(f, 6, 30, {fill:fonce(a,.18), max:44}) + filet(52, 12, 52, H-12, '#00000022', .2)
   + registre(f, 55.5, 19, {or:g.url, max:21.5, pas:4.2}); });

/* 27. Registre : étiquettes dorées T / E / W / A */
tpl('P27', 'Typographiques', 'Registre', ['conseil','avocat','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + L(f, 6, 7, 8, {c}) + nom(f, 6, 24.5, {s:4.4, ff:F.cormorant, w:600, fill:c, max:72}) + fonction(f, 6, 28.6, {fill:fonce(a,.18), max:70})
   + registre(f, 6, 37, {or:g.url, max:68, pas:3.7}); });

/* 28. Triptyque : logo | nom | coordonnées */
tpl('P28', 'Filets', 'Triptyque', ['medical','conseil','btp'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + L(f, 5.5, H/2 - 5.5, 11, {c}) + filet(20.5, 14, 20.5, H-14, g.url, .25) + filet(52, 14, 52, H-14, g.url, .25)
   + nom(f, 36.2, H/2 - 0.4, {al:'c', s:3.3, ff:F.cormorant, w:600, fill:c, max:28}) + fonction(f, 36.2, H/2 + 3.6, {al:'c', fill:fonce(a,.18), max:28, s:1.55})
   + lignes(f, 55.5, H/2 - 5.6, {max:25, pas:3.6, s:1.7}); });

/* 29. Monogramme géant en filigrane sur fond profond */
tpl('P29', 'Monogrammes', 'Filigrane', ['avocat','conseil','beaute'], (f, c, a) => { const g = or(a), cl = id('cl');
  return `<defs>${g.defs}<clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><rect width="${W}" height="${H}" fill="${c}"/>`
   + `<g clip-path="url(#${cl})"><text x="${W+4}" y="${H+5}" font-family="${F.cormorant}" font-size="46" font-weight="500" text-anchor="end" fill="none" stroke="${clair(a,.1)}" stroke-width=".18" stroke-opacity=".75">${mono(f)}</text></g>`
   + nom(f, 6, 17, {s:4.6, ff:F.cormorant, w:600, fill:'#fff', max:56}) + fonction(f, 6, 21.4, {fill:clair(a,.25), max:56})
   + lignes(f, 6, 34, {fill:'#ffffffd6', max:46, pas:3.6, s:1.9}); });

/* 30. Bandeau sombre fin avec la raison sociale */
tpl('P30', 'Fonds profonds', 'Bandeau de raison sociale', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="9" fill="${c}"/>` + filet(0, 9.3, W, 9.3, g.url, .4)
   + tc(X, 6, (f.societe||'').toUpperCase(), 2.1, {ff:F.mont, w:600, anchor:'middle', fill:clair(a,.3), ls:1, max:72})
   + L(f, X-4.5, 14, 9, {c}) + nom(f, X, 30.2, {al:'c', s:4.4, ff:F.playfair, w:600, fill:c, max:70}) + fonction(f, X, 34.4, {al:'c', fill:fonce(a,.18), max:66})
   + deuxLignes(f, X, 43.5, {al:'c', max:72, pas:3.4}); });

/* 31. Axe central : nom à gauche de l'axe, coordonnées à droite */
tpl('P31', 'Filets', 'Axe central', ['avocat','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + filet(X, 12, X, H-12, g.url, .3) + losange(X, 12, .6, g.url) + losange(X, H-12, .6, g.url)
   + nom(f, X-3.5, 26, {al:'d', s:3.9, ff:F.cormorant, w:600, fill:c, max:34}) + fonction(f, X-3.5, 30.2, {al:'d', fill:fonce(a,.18), max:34, s:1.6})
   + lignes(f, X+3.5, 21.4, {max:34, pas:3.7, s:1.8}); });

/* 32. Cadre ouvert autour du logo */
tpl('P32', 'Cadres', 'Cadre ouvert', ['medical','avocat','conseil','restaurant'], (f, c, a) => { const g = or(a), m = 4.5;
  return `<defs>${g.defs}</defs><path d="M${X-8} ${m}H${m}V${H-m}H${W-m}V${m}H${X+8}" fill="none" stroke="${g.url}" stroke-width=".3"/>`
   + L(f, X-5, m-4.2, 10, {c}) + nom(f, X, 22.5, {al:'c', s:4.4, ff:F.cormorant, w:600, fill:c, max:66}) + fonction(f, X, 26.8, {al:'c', fill:fonce(a,.18), max:64})
   + deuxLignes(f, X, 39.5, {al:'c', max:68, pas:3.6}); });

/* 33. Perles dorées sous le nom */
tpl('P33', 'Ornements', 'Rang de perles', ['beaute','medical','restaurant'], (f, c, a) => { const g = or(a); let p = '';
  for (let i = 0; i < 9; i++) p += `<circle cx="${r2(6.5 + i*2.4)}" cy="26.2" r="${i === 0 ? .6 : .45}" fill="${g.url}"/>`;
  return `<defs>${g.defs}</defs>` + L(f, W-15, 6, 9, {c}) + nom(f, 6, 18.5, {s:4.6, ff:F.playfair, w:400, it:true, fill:c, max:56}) + fonction(f, 6, 22.4, {fill:fonce(a,.18), max:56})
   + p + lignes(f, 6, 34, {max:60, pas:3.6, s:1.9}); });

/* 34. Marge à texte vertical doré */
tpl('P34', 'Typographiques', 'Marge verticale', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><g transform="translate(9.2 ${H/2}) rotate(-90)">${tc(0, 0, (f.societe||'').toUpperCase(), 1.9, {ff:F.mont, w:600, anchor:'middle', fill:fonce(a,.12), ls:1, max:44})}</g>`
   + filet(12.5, 8, 12.5, H-8, g.url, .2) + nom(f, 18, 18, {s:4.5, ff:F.bask, w:700, fill:c, max:52}) + fonction(f, 18, 22.2, {fill:fonce(a,.18), max:52})
   + L(f, W-15, 6, 9, {c}) + lignes(f, 18, 33, {max:61, pas:3.6, s:1.9}); });

/* 35. Grand cercle fin coupé par le bord */
tpl('P35', 'Médaillons', 'Grand cercle', ['medical','beaute','conseil'], (f, c, a) => { const g = or(a), cl = id('cl');
  return `<defs>${g.defs}<clipPath id="${cl}"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${cl})"><circle cx="${W+6}" cy="${H/2}" r="26" fill="none" stroke="${g.url}" stroke-width=".35"/><circle cx="${W+6}" cy="${H/2}" r="23.5" fill="none" stroke="${g.url}" stroke-width=".12"/></g>`
   + L(f, W-16, H/2 - 5, 10, {c}) + nom(f, 6, 18, {s:4.5, ff:F.cormorant, w:600, fill:c, max:46}) + fonction(f, 6, 22.2, {fill:fonce(a,.18), max:46})
   + lignes(f, 6, 33, {max:46, pas:3.6, s:1.9}); });

/* 36. Fond profond, demi-cercle doré en pied */
tpl('P36', 'Fonds profonds', 'Lever d’or', ['restaurant','beaute','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/><path d="M${X-15} ${H}A15 15 0 0 1 ${X+15} ${H}" fill="none" stroke="${g.url}" stroke-width=".4"/><path d="M${X-12} ${H}A12 12 0 0 1 ${X+12} ${H}" fill="none" stroke="${g.url}" stroke-width=".15"/>`
   + L(f, X-4, 5.5, 8, {sombre:true, a}) + nom(f, X, 21, {al:'c', s:4.4, ff:F.cormorant, w:600, fill:'#fff', max:66}) + fonction(f, X, 25.2, {al:'c', fill:clair(a,.25), max:62})
   + deuxLignes(f, X, 32.6, {al:'c', fill:'#ffffffd8', fill2:'#ffffffa0', max:70, pas:3.4}); });

/* 37. Éventail Art déco en coin */
tpl('P37', 'Art déco', 'Éventail', ['restaurant','beaute','conseil','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + eventail(W, 0, 24, Math.PI/2, Math.PI, 12, g.url)
   + L(f, 6, 7, 8, {c}) + nom(f, 6, 26.5, {s:4.6, ff:F.dm, w:400, fill:c, max:58}) + fonction(f, 6, 31, {fill:fonce(a,.18), max:56})
   + lignes(f, 6, 38.5, {max:66, pas:3.4, s:1.85}); });

/* 38. Éventail Art déco en tête, centré */
tpl('P38', 'Art déco', 'Soleil Art déco', ['restaurant','beaute','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + eventail(X, 17, 12, Math.PI, 2*Math.PI, 14, g.url)
   + nom(f, X, 25.5, {al:'c', caps:true, s:3.4, ls:.6, ff:F.cinzel, fill:c, max:68}) + fonction(f, X, 29.8, {al:'c', fill:fonce(a,.18), max:64})
   + deuxLignes(f, X, 41.5, {al:'c', max:70, pas:3.5}); });

/* 39. Écusson doré autour du logo */
tpl('P39', 'Médaillons', 'Écusson', ['avocat','conseil'], (f, c, a) => { const g = or(a), x = 7, y = 10, w = 18, h = 22;
  const p = `M${x} ${y}H${x+w}V${y+h*0.55}Q${x+w} ${y+h*0.85} ${x+w/2} ${y+h}Q${x} ${y+h*0.85} ${x} ${y+h*0.55}Z`;
  return `<defs>${g.defs}</defs><path d="${p}" fill="none" stroke="${g.url}" stroke-width=".4"/><path d="${p}" fill="none" stroke="${g.url}" stroke-width=".12" transform="translate(${x+w/2} ${y+h/2}) scale(.88) translate(${-(x+w/2)} ${-(y+h/2)})"/>`
   + L(f, x + w/2 - 5, y + 4.5, 10, {c}) + nom(f, 31, 18.5, {s:4.3, ff:F.cinzel, w:600, fill:c, max:49}) + fonction(f, 31, 22.8, {fill:fonce(a,.18), max:49})
   + lignes(f, 31, 32.5, {max:49, pas:3.6, s:1.9}) + filet(7, H-7, W-7, H-7, g.url, .15); });

/* 40. Colonne de coordonnées sombre à droite */
tpl('P40', 'Fonds profonds', 'Colonne sombre', ['medical','conseil','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect x="${W-30}" width="30" height="${H}" fill="${c}"/>` + filet(W-30.6, 0, W-30.6, H, g.url, .5)
   + L(f, 6, 8, 9, {c}) + nom(f, 6, 30, {s:4.4, ff:F.cormorant, w:600, fill:c, max:46}) + fonction(f, 6, 34.4, {fill:fonce(a,.18), max:46})
   + lignes(f, W-26, 20, {fill:'#ffffffd8', max:22.5, pas:4.4, s:1.7}); });

/* 41. Fond profond, coins dorés seulement */
tpl('P41', 'Fonds profonds', 'Coins d’or', ['avocat','medical','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/>` + coinOrne(4, 4, 1, 1, g.url, 6) + coinOrne(W-4, 4, -1, 1, g.url, 6) + coinOrne(4, H-4, 1, -1, g.url, 6) + coinOrne(W-4, H-4, -1, -1, g.url, 6)
   + nom(f, X, 22, {al:'c', s:4.8, ff:F.cormorant, w:600, fill:'#fff', max:62}) + fonction(f, X, 26.6, {al:'c', fill:clair(a,.25), max:60})
   + separateur(X, 31, 14, g.url) + deuxLignes(f, X, 39, {al:'c', fill:'#ffffffd8', fill2:'#ffffffa0', max:62, pas:3.5}); });

/* 42. Nom vertical en grand, à gauche */
tpl('P42', 'Typographiques', 'Nom vertical', ['beaute','conseil','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><g transform="translate(13.4 ${H/2}) rotate(-90)">${nom(f, 0, 0, {al:'c', s:5, ff:F.cormorant, w:600, fill:c, max:46})}</g>`
   + filet(17, 6, 17, H-6, g.url, .3) + L(f, 22, 7, 8, {c}) + fonction(f, 22, 25, {fill:fonce(a,.18), max:57})
   + lignes(f, 22, 33, {max:57, pas:3.6, s:1.9}); });

/* 43. Trame fine d'architecte en coin */
tpl('P43', 'Lignes fines', 'Trame d’architecte', ['btp','conseil','informatique'], (f, c, a) => { const g = or(a); let s = '';
  for (let i = 0; i <= 8; i++) s += filet(W-28 + i*3.5, 0, W-28 + i*3.5, 28 - i*3.5 + 3.5 > 0 ? 28 - i*2.4 : 0, g.url, .12) + filet(W - (28 - i*2.4), i*3.5, W, i*3.5, g.url, .12);
  return `<defs>${g.defs}</defs>` + s + L(f, 6, 7, 8, {c}) + nom(f, 6, 26.5, {s:4.6, ff:F.josefin, w:600, fill:c, max:58}) + fonction(f, 6, 30.8, {fill:fonce(a,.18), max:56})
   + lignes(f, 6, 38.5, {max:62, pas:3.4, s:1.85}); });

/* 44. Ondes fines en pied */
tpl('P44', 'Lignes fines', 'Ondes', ['medical','beaute','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + ondes(0, W, H-9.5, 5, 1.4, g.url, .9, 1.05)
   + L(f, X-4.5, 6, 9, {c}) + nom(f, X, 22, {al:'c', s:4.4, ff:F.lora, w:400, fill:c, max:68}) + fonction(f, X, 26.3, {al:'c', fill:fonce(a,.18), max:64})
   + deuxLignes(f, X, 33.6, {al:'c', max:70, pas:3.4}); });

/* 45. Fond profond et ondes dorées */
tpl('P45', 'Fonds profonds', 'Ondes de nuit', ['medical','beaute','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/>` + ondes(0, W, 6, 4, 1.3, g.url, .85, 1.1)
   + nom(f, 6, 25.5, {s:4.6, ff:F.cormorant, w:600, fill:'#fff', max:56}) + fonction(f, 6, 29.8, {fill:clair(a,.25), max:56}) + L(f, W-15, 18, 9, {sombre:true, a})
   + lignes(f, 6, 37.5, {fill:'#ffffffd6', max:73, pas:3.4, s:1.85}); });

/* 46. Bande dorée sous fond sombre en tiers gauche */
tpl('P46', 'Fonds profonds', 'Tiers sombre', ['avocat','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="31" height="${H}" fill="${c}"/>` + filet(31, 0, 31, H, g.url, .8) + filet(32.4, 0, 32.4, H, g.url, .15)
   + L(f, 9.5, 9, 12, {sombre:true, a}) + tc(15.5, 32, mono(f), 6.4, {ff:F.cormorant, w:500, anchor:'middle', fill:clair(a,.2), ls:.3})
   + filet(11, 36.5, 20, 36.5, g.url, .2)
   + nom(f, 37, 18.5, {s:4.2, ff:F.cormorant, w:600, fill:c, max:43}) + fonction(f, 37, 22.6, {fill:fonce(a,.18), max:43})
   + lignes(f, 37, 32, {max:43, pas:3.6, s:1.85}); });

/* 47. Médaillon sombre centré avec monogramme */
tpl('P47', 'Médaillons', 'Sceau', ['avocat','restaurant','beaute'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><circle cx="15.5" cy="${H/2}" r="10" fill="${c}"/><circle cx="15.5" cy="${H/2}" r="8.6" fill="none" stroke="${g.url}" stroke-width=".25"/><circle cx="15.5" cy="${H/2}" r="11.3" fill="none" stroke="${g.url}" stroke-width=".2"/>`
   + tc(15.5, H/2 + 2.4, mono(f), 6.4, {ff:F.cormorant, w:600, anchor:'middle', fill:clair(a,.3)})
   + nom(f, 32, 21, {s:4.4, ff:F.playfair, w:600, fill:c, max:47}) + fonction(f, 32, 25.2, {fill:fonce(a,.18), max:47})
   + lignes(f, 32, 33, {max:47, pas:3.5, s:1.85}); });

/* 48. Ligne d'horizon sur fond profond */
tpl('P48', 'Fonds profonds', 'Horizon de nuit', ['avocat','conseil','btp'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/>` + filet(6, 33.5, W-6, 33.5, g.url, .3)
   + L(f, W-15, 7, 9, {sombre:true, a}) + nom(f, 6, 25, {s:5, ff:F.dm, w:400, fill:'#fff', max:58}) + fonction(f, 6, 29.6, {fill:clair(a,.25), max:58})
   + lignes(f, 6, 40.5, {cles:['tel','email'], fill:'#ffffffd6', max:36, s:1.85, pas:3.5}) + lignes(f, W-6, 40.5, {al:'d', cles:['site','adresse'], fill:'#ffffffb0', max:36, s:1.85, pas:3.5}); });

/* 49. Petit cadre doré décalé autour du logo, à droite */
tpl('P49', 'Cadres', 'Écrin', ['beaute','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect x="${W-26}" y="9" width="19" height="19" fill="none" stroke="${g.url}" stroke-width=".3"/><rect x="${W-24}" y="11" width="19" height="19" fill="${c}"/>`
   + L(f, W-19.5, 15.5, 10, {sombre:true, a}) + nom(f, 6, 18.5, {s:4.4, ff:F.cormorant, w:600, fill:c, max:48}) + fonction(f, 6, 22.6, {fill:fonce(a,.18), max:48})
   + lignes(f, 6, 35, {max:73, pas:3.5, s:1.9}); });

/* 50. Double ligne verticale à droite, tout aligné à droite */
tpl('P50', 'Filets', 'Fer à droite', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + filet(W-5, 7, W-5, H-7, c, .35) + filet(W-6.2, 7, W-6.2, H-7, g.url, .15)
   + L(f, W-19.5, 7, 9, {c}) + nom(f, W-10, 24.5, {al:'d', s:4.4, ff:F.cormorant, w:600, fill:c, max:68}) + fonction(f, W-10, 28.7, {al:'d', fill:fonce(a,.18), max:66})
   + lignes(f, W-10, 36, {al:'d', max:68, pas:3.4, s:1.85}); });

/* 51. Encadré du nom sur fond ivoire */
tpl('P51', 'Cadres', 'Ivoire encadré', ['avocat','restaurant','beaute'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${clair(a,.9)}"/><rect x="9" y="9" width="${W-18}" height="21" fill="#fff" stroke="${g.url}" stroke-width=".3"/>`
   + nom(f, X, 19.6, {al:'c', s:4.3, ff:F.cormorant, w:600, fill:c, max:62}) + fonction(f, X, 24, {al:'c', fill:fonce(a,.18), max:60})
   + deuxLignes(f, X, 40, {al:'c', max:72, pas:3.5}); });

/* 52. Plein profond, nom en capitales espacées, filet d'or court */
tpl('P52', 'Fonds profonds', 'Capitales de nuit', ['avocat','conseil','beaute','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/>`
   + nom(f, X, 26.5, {al:'c', caps:true, s:4.2, ls:1.1, ff:F.cinzel, w:600, fill:'#fff', max:72}) + filet(X-7, 30.6, X+7, 30.6, g.url, .45)
   + fonction(f, X, 35.2, {al:'c', fill:clair(a,.25), ls:1, max:66})
   + tc(X, H-9.4, coordsL1(f), 1.8, {ff:F.mont, anchor:'middle', fill:'#ffffffc8', ls:.3, max:72}) + tc(X, H-6.2, coordsL2(f), 1.75, {ff:F.mont, anchor:'middle', fill:'#ffffff98', ls:.3, max:72}); });
/* 53. Diptyque : tête blanche, pied ivoire */
tpl('P53', 'Ivoire', 'Diptyque ivoire', ['avocat','medical','conseil'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect y="34" width="${W}" height="${H-34}" fill="${clair(a,.86)}"/>` + filet(0, 33.3, W, 33.3, g.url, .25) + filet(0, 34, W, 34, g.url, .5)
   + L(f, 6, 7.5, 8.5, {c}) + nom(f, 6, 25, {s:4.8, ff:F.playfair, w:600, fill:c, max:56}) + fonction(f, 6, 29.4, {fill:fonce(a,.18), max:56})
   + lignes(f, 6, 41.3, {cles:['tel','email'], max:36, s:1.9, pas:3.6}) + lignes(f, W-6, 41.3, {al:'d', cles:['site','adresse'], max:38, s:1.9, pas:3.6}); });

/* 54. Liseré sombre épais tout autour */
tpl('P54', 'Cadres', 'Liseré', ['avocat','medical','restaurant'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><path d="M0 0H${W}V${H}H0Z M3 3V${H-3}H${W-3}V3Z" fill="${c}" fill-rule="evenodd"/><rect x="4.2" y="4.2" width="${W-8.4}" height="${H-8.4}" fill="none" stroke="${g.url}" stroke-width=".2"/>`
   + L(f, W-17, 9, 9, {c}) + nom(f, 9.5, 19.5, {s:4.5, ff:F.cormorant, w:600, fill:c, max:50}) + fonction(f, 9.5, 23.8, {fill:fonce(a,.18), max:50})
   + lignes(f, 9.5, 33.5, {max:64, pas:3.5, s:1.85}); });

/* 55. Quart de médaillon sombre en coin */
tpl('P55', 'Médaillons', 'Médaillon d’angle', ['medical','avocat','beaute'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><circle cx="0" cy="0" r="21" fill="${c}"/><circle cx="0" cy="0" r="23.2" fill="none" stroke="${g.url}" stroke-width=".35"/><circle cx="0" cy="0" r="24.6" fill="none" stroke="${g.url}" stroke-width=".12"/>`
   + L(f, 3.8, 3.8, 9, {sombre:true, a}) + nom(f, W-6, 25, {al:'d', s:4.6, ff:F.cormorant, w:600, fill:c, max:50}) + fonction(f, W-6, 29.3, {al:'d', fill:fonce(a,.18), max:50})
   + lignes(f, W-6, 37.5, {al:'d', max:52, pas:3.4, s:1.85}); });

/* 56. Cartouche ovale */
tpl('P56', 'Médaillons', 'Ovale', ['beaute','restaurant','avocat','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><ellipse cx="${X}" cy="22" rx="30" ry="12.5" fill="none" stroke="${g.url}" stroke-width=".35"/><ellipse cx="${X}" cy="22" rx="28.6" ry="11.2" fill="none" stroke="${g.url}" stroke-width=".12"/>`
   + nom(f, X, 22.4, {al:'c', s:4.3, ff:F.cormorant, w:600, fill:c, max:48}) + fonction(f, X, 26.6, {al:'c', fill:fonce(a,.18), max:44, s:1.6})
   + deuxLignes(f, X, 43.4, {al:'c', max:72, pas:3.5}); });

/* 57. Bande sombre verticale décalée, logo doré */
tpl('P57', 'Fonds profonds', 'Pilier', ['avocat','conseil','medical'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect x="${W-23}" width="13" height="${H}" fill="${c}"/>` + filet(W-24, 0, W-24, H, g.url, .2) + filet(W-9, 0, W-9, H, g.url, .2)
   + L(f, W-21, 8, 9, {sombre:true, a}) + nom(f, 6, 20, {s:4.5, ff:F.playfair, w:600, fill:c, max:50}) + fonction(f, 6, 24.4, {fill:fonce(a,.18), max:50})
   + lignes(f, 6, 34, {max:52, pas:3.6, s:1.85}); });

/* 58. Pied sombre étroit portant les coordonnées */
tpl('P58', 'Fonds profonds', 'Plinthe', ['medical','restaurant','conseil','beaute'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect y="${H-11}" width="${W}" height="11" fill="${c}"/>` + filet(0, H-11.7, W, H-11.7, g.url, .35)
   + L(f, X-4.5, 6, 9, {c}) + nom(f, X, 25.5, {al:'c', s:5, ff:F.dm, w:400, fill:c, max:70}) + fonction(f, X, 30.4, {al:'c', fill:fonce(a,.18), max:66})
   + deuxLignes(f, X, H-6.4, {al:'c', fill:'#ffffffe0', fill2:'#ffffffa8', max:73, pas:3.2, s:1.8}); });

/* 59. Frise Art déco en tête */
tpl('P59', 'Art déco', 'Frise', ['restaurant','beaute','avocat'], (f, c, a) => { const g = or(a); let s = '';
  for (let i = 0; i < 22; i++) { const x = i*4; s += `<path d="M${x} 7.5L${x+2} 4.5L${x+4} 7.5" fill="none" stroke="${g.url}" stroke-width=".22"/>`; }
  return `<defs>${g.defs}</defs><rect width="${W}" height="3.4" fill="${c}"/>` + s + filet(0, 8.6, W, 8.6, g.url, .2)
   + nom(f, X, 24.5, {al:'c', caps:true, s:3.5, ls:.6, ff:F.cinzel, w:600, fill:c, max:70}) + fonction(f, X, 28.8, {al:'c', fill:fonce(a,.18), max:64})
   + L(f, X-3.5, 31.8, 7, {c}) + deuxLignes(f, X, 45, {al:'c', max:72, pas:3.4}); });

/* 60. Lettrine dorée */
tpl('P60', 'Typographiques', 'Lettrine', ['avocat','beaute','conseil','restaurant'], (f, c, a) => { const g = or(a);
  const ini = (mono(f) || 'A').slice(0, 1);
  return `<defs>${g.defs}</defs>` + `<text x="15" y="33" font-family="${F.cormorant}" font-size="30" font-weight="500" text-anchor="middle" fill="${g.url}">${ini}</text>`
   + filet(27, 13, 27, 42, g.url, .2) + nom(f, 31, 21, {s:4.4, ff:F.cormorant, w:600, fill:c, max:48}) + fonction(f, 31, 25.2, {fill:fonce(a,.18), max:48})
   + lignes(f, 31, 33, {max:48, pas:3.4, s:1.85}) + L(f, W-13, H-13, 7, {c}); });

/* 61. Nom en haut, filet long, coordonnées en bas à droite */
tpl('P61', 'Filets', 'Diagonale de lecture', ['conseil','avocat','btp','informatique'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs>` + nom(f, 6, 13, {s:4.6, ff:F.dm, w:400, fill:c, max:60}) + fonction(f, 6, 17.6, {fill:fonce(a,.18), max:60})
   + filet(6, 21.5, W-6, 21.5, g.url, .25) + L(f, 6, H-16, 10, {c})
   + lignes(f, W-6, 33, {al:'d', max:52, pas:3.6, s:1.9}); });

/* 62. Fond profond, médaillon blanc au centre */
tpl('P62', 'Fonds profonds', 'Médaillon clair', ['medical','restaurant','beaute','avocat'], (f, c, a) => { const g = or(a);
  return `<defs>${g.defs}</defs><rect width="${W}" height="${H}" fill="${c}"/><circle cx="18" cy="${H/2}" r="10.5" fill="#fff"/><circle cx="18" cy="${H/2}" r="12" fill="none" stroke="${g.url}" stroke-width=".3"/>`
   + L(f, 12, H/2 - 6, 12, {c}) + nom(f, 35, 21.5, {s:4.5, ff:F.cormorant, w:600, fill:'#fff', max:44}) + fonction(f, 35, 25.8, {fill:clair(a,.25), max:44})
   + lignes(f, 35, 33.5, {fill:'#ffffffd6', max:44, pas:3.4, s:1.85}); });
window.MOTEUR_PREMIUM = {T};
})();

/* <<EXCEPTION */
/* Collection « Exception » — 50 cartes de visite très haut de gamme, Technic Compo.
   Chaque modèle est dessiné à la main : recto et verso horizontaux (8,5 × 5,5 cm), recto et verso verticaux
   (5,5 × 8,5 cm), et une « matière » (son motif signature) que reprennent l'en-tête, l'enveloppe et les imprimés
   du métier. Imprimé en quadri ; les ors et les argents sont des dégradés métalliques (effet doré imprimé en quadri).
   Typographie mesurée police par police : un texte trop long resserre d'abord son interlettrage, puis ses signes.
   S'exécute dans la page du studio : utilise tx, ESC, melange, POLICES, initiales, estLogoBase, logoBaseDans, ECH_TEXTE. */
(function(){
const W = 85, H = 55;
const r2 = (v) => +(+v).toFixed(2);
let n = 0; const uid = (p) => p + 'xe' + (++n);
const fonce = (h, t) => melange(h, '#000000', t), clair = (h, t) => melange(h, '#ffffff', t);

/* ---------- polices de la collection (ajoutées au lien Google Fonts du studio) ---------- */
const FX = {bodoni:"'Bodoni Moda', Didot, 'Times New Roman', serif", italiana:"'Italiana', 'Times New Roman', serif", poiret:"'Poiret One', 'Century Gothic', sans-serif",
  tenor:"'Tenor Sans', 'Gill Sans', sans-serif", pinyon:"'Pinyon Script', 'Times New Roman', cursive", gilda:"'Gilda Display', Georgia, serif",
  marcellus:"'Marcellus', Georgia, serif", ruqaa:"'Aref Ruqaa', 'Amiri', serif"};
Object.keys(FX).forEach(k => { if (!POLICES[k]) POLICES[k] = FX[k]; });
const F = {...FX, cormorant:POLICES.cormorant, cinzel:POLICES.cinzel, playfair:POLICES.playfair, mont:POLICES.montserrat, raleway:POLICES.raleway, amiri:POLICES.amiri};

/* largeur moyenne d'un signe (en corps), mesurée dans le navigateur :
   capitales, minuscules, chiffres, espace, ponctuation fine, signes larges (@ & +), autres */
const LG = {
  'Bodoni Moda':{400:[.673,.506,.539,.25,.266,.613,.431], 500:[.681,.514,.552,.25,.279,.618,.435], 600:[.691,.523,.567,.25,.293,.623,.44], i400:[.64,.472,.539,.25,.265,.611,.431], i500:[.653,.48,.555,.25,.278,.615,.431]},
  'Italiana':{400:[.554,.452,.446,.299,.244,.645,.474]},
  'Poiret One':{400:[.544,.447,.556,.35,.274,.517,.357]},
  'Tenor Sans':{400:[.694,.516,.543,.35,.277,.645,.685]},
  'Pinyon Script':{400:[.67,.365,.563,.246,.223,.503,.325]},
  'Gilda Display':{400:[.659,.492,.55,.25,.208,.529,.582]},
  'Marcellus':{400:[.603,.489,.528,.3,.26,.601,.565]},
  'Cormorant Garamond':{300:[.614,.419,.43,.234,.248,.485,.46], 400:[.617,.42,.43,.234,.249,.486,.462], 500:[.62,.422,.43,.234,.251,.488,.463], 600:[.624,.424,.43,.234,.253,.49,.465],
    i400:[.552,.377,.39,.234,.239,.486,.462], i500:[.556,.38,.392,.234,.242,.488,.464]},
  'Cinzel':{400:[.648,.612,.519,.25,.235,.556,.451], 600:[.678,.619,.556,.25,.258,.602,.465]},
  'Montserrat':{300:[.678,.547,.573,.257,.239,.58,.505], 400:[.682,.554,.58,.262,.249,.587,.512], 500:[.688,.562,.588,.269,.261,.595,.52], 600:[.694,.571,.597,.276,.276,.605,.53]},
  'Playfair Display':{400:[.623,.492,.476,.249,.285,.578,.535], i400:[.636,.461,.489,.253,.298,.594,.608], 600:[.646,.501,.502,.239,.29,.591,.555]},
  'Raleway':{300:[.636,.502,.544,.257,.26,.483,.494]},
};
/* chasse de chaque signe (en millièmes de corps), mesurée dans le navigateur pour chaque police et graisse */
const SIGNES = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,-'@&+/:()", IDX = {};
[...SIGNES].forEach((c, i) => { IDX[c] = i; });
const CHASSE = {"Bodoni Moda":{"400":"lgi8jwk6h7gnkjl6arcijlgso9likuhrkuk2fvj0k6lirxlbkeg1eegxe6gxekb2gkgk8f8hgs99nxgkflgxgxcac797g7exl6g1f7d4h8c3faehgjdwfke1fafk6y5k5za05ks2mceqeo5ia2a2","500":"loinjykjhegskslib3d9k6h0ollkl1i4l1kbg3j7kalqstlmkigfeuh5ebh5emb6gwgt8m8qh49io6gtfnh5h5cpcb9gggf4log3fmdahjcjfoevgve6fyeafofy6y606ga060s2mseqeo5za5a6","600":"lxj5k1kxhmgzl1lwbhe3kuh8oylnl9ijl9kmgdjfkflytulzkngufcheegheepbahah38t8zhi9sogh3fphehed6cf9rgqfbm9g6g3dfhwd3g4fbhaehgeemg4ge6y6k70a06ks2naeqeo6ia9aa","i400":"k5hdinjbg6fmkgk09qbwiofunokcjvgtjvjvfghrj8k8qrk5k5f9f9drcbf9cu9ogefi8173e285mufvdjffdzbkbg92fve3jxeodzc7h8c3faehgjdwfke1fafk6y5t68a05ks2m4eqeg5ra2a2","i500":"kihtivjsgifxkukga6cojcg7o4kik5hbk1k9fqi5jgkmrtklkcfpffdyclfid4a3glfr8a7ded89myfzdufhe5bwbr99g0edkgf0enchhjckfpewh1eefyeffrfy6y6c6sa060s2meeqeg6aa5a5"},"Italiana":{"400":"gqfuh5h0eldzi1gf8u85gfdcm2ghjgfcjggpebdmh7genifbetf5efegddgmdv73e7fg6r6fc56hm8emfkeqeh9zbq9aemd2lye4did0hyb3c7afcc9odwbif0dw8b322kb42stqp0i6dn6y8c8c"},"Poiret One":{"400":"mharjeema9a7j9ka5dczfwa0pjkbo6auo6bbdublgllusfdfekbvftftd8ftdr70fuea4y6qas6zkqekf6ftft9o9k6pe0dpj0c1e0a3ns6phpgddmi1hjevfthj9q3v3vav53ogjc9hhy6l999a"},"Tenor Sans":{"400":"kcidl3l9gqgqmpndbfeik4gqsinmo1h1oujyhdijk0jdtcjzhriif0gsf4gsfya3gqft8k83ew7xnvg5h6gsgsamdcafg5e6kqere0dmgl8vf4fyf7fog9erg9g99q7g72a74gsljmooec6c8c8c"},"Pinyon Script":{"400":"jsm5hgm0f8h0ennpi3gknfkvpzk4gzhhhvnteafai2dyndnnhilnbmao9ac98z99chcq6658c36qixdla7bpcn998w68c0b0fnbmcc9ffnath9ghkag8gve8f0ge6u5h515aakiwir8t7x5r7ze6"},"Gilda Display":{"400":"i7h6jsl8h4ezm3ngaacwikfer2mzlggllgi2elgum0llubnck1ipeofgcifmdq9wduhd8t7vei8cp2hiesfkf5bfbf8vh7dwm8dudwcofafafafafafafafafafa6y4t52aj3vm1lufa954t7676"},"Marcellus":{"400":"iuflitjudmcykmk77d6xhycssakjmee8megfcngljqias6jeh9huedg8e1gsf28wg8fs6p6ldi6pokfsgpg8g8aw9uaofsd8kvejdxcyme87ese0fxcyfidleyfe8c5p5pbe4yrbldi2c46j8d8d"},"Cormorant Garamond":{"300":"jef9j3j4ete2jpl2968ui1eqn2k5laf0laijdhhkjdijq0i5gvghbne4bbe9b98hccds7n73dn74l4ebd9e6dga09e9fdmc1ijc7c5b9d998b6ascibdcxbxdlcx6i5f668z3ujxj8b29f5f8l8l","400":"jifij2j7exe5jtl3988yi2etn7k7laf3laipdnhmjeiipvi4gxgjbne6bfe8bc8hcddv7l75dn76l7eddbe7dka49e9edpc2inc7c3b9d998b6atcjbdcxbxdlcx6i5h668z3wjzjdb29h5h8l8l","500":"jmfuj0jcf2e9jzl59b93i4exnekalaf6laixdvhpjgigppi2h0gmboe8bje8bf8hcfdy7i77dn79lcegdee7doa99e9edtc4irc7c0b9d998b6avclbdcxbxdlcx6i5k668z3zk2jjb29k5k8l8l","600":"jrg6izjgf7eek5l69f99i5f1nmkclaf9laj5e3hsjhiepii1h4gqboeaboe7bi8hche17e79dn7dlgejdie8dtae9d9ddxc6iwc8byb9d998b6awcmbdcxbxdlcx6i5o668z43k6jpb29o5o8l8l","i400":"goehgah0eadfhjin8k7sgjdskci3i3dzi3h1cufdh6ghmvg3epf7c2c29lcc9j7aajcd6v6nbl6liscxb2bbbj9g8e87cxc0h6bpcb9kc683a39ibraeboarc8bo6i5h688h3ljzkvb28h5h7s7s","i500":"gqeugah8efdghjio8t84gsdvkfi4i4e8i4h8cxfdh7gjmyg3erfac5c79mce9n7camcg6v6qbj6oivd0b5babl9l8i89d0c5h9bsce9kc983a69mbuaebqatc8bq6i5k6b8h3ok2kzb28h5k7v7v"},"Cinzel":{"400":"jsg0kklvfrf1kxml9e90i9f7pvn3m6fwm5hzd7h6lgkkraieidi3ifevimk5erdkjijw8i86gxehoelnkeeykhh0cug2iwifozhehsgwgk9kfddzg7dufkdyfcfk6y4z55ak4qr5hyddba4z9e9e","600":"jrhrkvm9gvg1lnnhaa9wk4gdqanfmxhfmzjmf0i2m3kcr3jnj5iahufkifk1f5e2jgk58z8vhweso4lhkkfkkehndgggiuhyoghuhpgvhmaggkf3gvewgveqgagv6y5g5nak5arekxddbn5gazaz"},"Montserrat":{"300":"jlkwjmmyilhjlhmm87dnjjg9qkmmnajlnak0gxfnm1i9togqgjhyg7irffirgl94iyip797yg779tkiph8irirahdab2ileonyefeodzia9tfnfii6figqg5hkgq755k5kal5espi7ft8w5k8x8y","400":"jxkyjpmyilhllhml8edxjrgdqjmlnbjonbk3h3fym0iku1h4gti3geiufniugs9fj1is7h86gm7hthishfiuiuaqdkbaiof2ofeuf2e7iea1fsfoidfqgxgdhqgx7a5w5wam5mspilfz9b5w9595","500":"kcl1jtmyimhnlgmk8me9jzgiqjmkncjsnck7h9gblziyughlh5i9gmiyfviyh09tj6ix7r8gh37rtdixhniyiyb2dxbiitfjozfcfjehijaafyfwilfyh5gmhwh57h6b6ban5usqj2g69s6b9d9e","600":"ktl5jymyimhplgmi8venk9gnqjminejwnekbhhgqlxjfuyi5hlifgvj2g5j3haa9jaj1818rhn81t9j1hxj2j2beebbsixg2pjfxg2esipalg6g6ivg8hfgwi4hf7o6s6sap64sqjmgeab6s9n9o"},"Playfair Display":{"400":"gyh4iwjugxftjbl19f92i7gco7jmk5g9k5i0f0h9iyhip5hmgfgidpf5d0fnddajeggc857ffa7yoogle8fcevbwc29ofucsklefd7d8goaadbcjdqbjedbaege56x7079dg59oen9gbac7e9394","600":"hni3j8kthdg9jwlua49sjbgrp9jwl3h7l3itfti4j2i7qbioh0gne1fjd3fxd9bbexgq8k7xfy8fozgwehfnf9c9ca9lg9czkreqddd2hiaje5d7eccdf7c7f7ey6n7c7gd05moiodg2aa7u969k","i400":"hhhkimk5gyfqjlkz9hhoirgao4lek9gdlpigfeibiyhkp2jfimi4dtdpbaecb78nc6eo867ge37fmafxcueyddbnae93fjegite5cubufp9idzdhebcrendjf4e9716g6odk57nkmpg9d07qa1az"},"Raleway":{"300":"iriej6jth0gijxkf6ldahng5oglhkxh9kwi1gtgul0ivszhghzhfesgtexgwfu8ogtg05r5yei77pfg0g0gtgt9hd18tgbeomedsf0dmgzbce4epewf2goevgdg7754x6mbq55n6i7big34x7473"}};
const TABLES = {};
function tableDe(fam, k){ const cle = fam + '|' + k; if (TABLES[cle] !== undefined) return TABLES[cle]; const t = CHASSE[fam] && CHASSE[fam][k];
  if (!t) return (TABLES[cle] = null); const out = []; for (let i = 0; i < t.length; i += 2) out.push(parseInt(t.substr(i, 2), 36)/1000); return (TABLES[cle] = out); }
const famDe = (ff) => String(ff).split(',')[0].replace(/['"]/g, '').trim();
const OPSZ = (ff) => /Bodoni/.test(ff) ? ` style="font-variation-settings:'opsz' 11"` : '';
function larg(t, ff, w, it, s, ls){
  const fam = famDe(ff), T0 = LG[fam], str = String(t);
  if (!T0) return str.length * (s * .58 + (ls || 0));
  let k = (it ? 'i' : '') + w;
  if (!T0[k]) { const ks = Object.keys(T0), meme = ks.filter(x => (x[0] === 'i') === !!it); k = (meme.length ? meme : ks).sort((p, q) => Math.abs(+p.replace('i', '') - w) - Math.abs(+q.replace('i', '') - w))[0]; }
  const v = T0[k], tab = tableDe(fam, k); let L = 0;
  for (const ch of str) { let i = IDX[ch]; if (i === undefined) i = IDX[ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '')];
    L += (tab && i !== undefined) ? tab[i] : /[A-ZÀ-ÖØ-Þ]/.test(ch) ? v[0] : /[a-zß-öø-ÿœ]/.test(ch) ? v[1] : /[0-9]/.test(ch) ? v[2] : ch === ' ' ? v[3] : /[.,:;'’\-\/|!]/.test(ch) ? v[4] : /[@&+()%#]/.test(ch) ? v[5] : v[6]; }
  return L * s + (ls || 0) * str.length;
}
/* texte : o = {ff, w, it, al:'g'|'c'|'d', fill, ls, max, caps, cls}.
   Taille réelle = tx() (le client peut agrandir l'écriture). Trop long : l'interlettrage se resserre, puis les signes. */
function T(x, y, t, s, o={}){
  if (t == null || String(t).trim() === '') return '';
  t = String(t); if (o.caps) t = t.toUpperCase();
  const ff = o.ff || F.mont, w = o.w || 400, it = !!o.it, n = t.length;
  let S = tx(s, t), ls = o.ls || 0, lg = '';
  if (o.max) { const marge = 1.03; let nat = larg(t, ff, w, it, S, 0) * marge;
    if (nat + ls * n > o.max) { ls = Math.max(0, Math.min(ls, (o.max - nat) / n)); if (ls < (o.ls || 0) * .3) ls = 0; }
    if (nat + ls * n > o.max) { const k = Math.max(o.reduc ?? (S >= 2.4 ? .8 : .9), o.max / nat); S *= k; nat *= k; ls = 0;
      if (nat > o.max) lg = ` textLength="${r2(o.max)}" lengthAdjust="spacingAndGlyphs"`; } }
  const an = o.al === 'c' ? 'middle' : o.al === 'd' ? 'end' : null;
  const xx = x + (ls && an === 'middle' ? ls / 2 : ls && an === 'end' ? ls : 0);   // l'interlettrage s'ajoute aussi après le dernier signe
  return `<text x="${r2(xx)}" y="${r2(y)}" font-family="${ff}" font-size="${r2(S)}"${w !== 400 ? ` font-weight="${w}"` : ''}${it ? ' font-style="italic"' : ''}${an ? ` text-anchor="${an}"` : ''} fill="${o.fill || '#1A1A1A'}"${ls ? ` letter-spacing="${r2(ls)}"` : ''}${lg}${o.cls ? ` class="${o.cls}"` : ''}${OPSZ(ff)}>${ESC(t)}</text>`;
}
/* texte trop long pour sa place : deux lignes, coupées à l'espace le plus proche du milieu, centrées sur y */
function T2(x, y, t, s, o={}, pas){
  if (t == null || String(t).trim() === '') return ''; t = String(t).trim();
  const tt = o.caps ? t.toUpperCase() : t, nat = larg(tt, o.ff || F.mont, o.w || 400, !!o.it, tx(s, tt), o.ls || 0);
  T2.lignes = 1; T2.pas = 0;
  if (!o.max || nat <= o.max * 1.1 || !/\s/.test(t)) return T(x, y, t, s, o);
  T2.lignes = 2;
  const m = t.split(/\s+/); let k = 1, best = 1e9;
  for (let i = 1; i < m.length; i++) { const d = Math.abs(m.slice(0, i).join(' ').length - m.slice(i).join(' ').length); if (d < best) { best = d; k = i; } }
  const p = (pas || s * 1.32) * kp(), y0 = o.bas ? y - p : y - p/2; T2.pas = o.bas ? 0 : p;
  return T(x, y0, m.slice(0, k).join(' '), s, o) + T(x, y0 + p, m.slice(k).join(' '), s, o);
}
/* décalage à ajouter sous un texte passé sur deux lignes (T2 centre ses deux lignes sur y) */
const apres = () => T2.lignes > 1 ? T2.pas/2 : 0;
/* arabe (droite à gauche) : al 'd' par défaut (aligné à droite sur x) */
function TA(x, y, t, s, o={}){
  if (!t) return ''; const S = tx(s, t), ff = o.ff || F.amiri, k = /Ruqaa/.test(ff) ? (o.w >= 700 ? .4 : .35) : (o.w >= 700 ? .42 : .38);
  const lg = o.max && String(t).length * S * k > o.max ? ` textLength="${r2(o.max)}" lengthAdjust="spacingAndGlyphs"` : '';
  const an = o.al === 'c' ? 'middle' : o.al === 'g' ? 'start' : 'end';
  return `<text x="${r2(x)}" y="${r2(y)}" font-family="${ff}" font-size="${r2(S)}"${o.w ? ` font-weight="${o.w}"` : ''} text-anchor="${an}" fill="${o.fill || '#1A1A1A'}"${lg}>&#x202B;${ESC(t)}&#x202C;</text>`;
}
const kp = () => 1 + (ECH_TEXTE - 1) * .85;          // l'interligne suit la taille d'écriture choisie
const dyN = () => (ECH_TEXTE - 1) * 2.4;              // espace ajouté sous un grand nom quand l'écriture grossit

/* ---------- couleurs ---------- */
const lum = (h) => { const x = String(h).replace('#', '').slice(0, 6); return [0, 2, 4].map(i => { const v = parseInt(x.substr(i, 2), 16) / 255; return v <= .03928 ? v/12.92 : Math.pow((v + .055) / 1.055, 2.4); }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0); };
const contraste = (a, b) => { const A = lum(a), B = lum(b); return (Math.max(A, B) + .05) / (Math.min(A, B) + .05); };
function lisible(col, fond, min){ let c = col; for (let t = .1; contraste(c, fond) < min && t <= 1.01; t += .1) c = melange(col, lum(fond) > .3 ? '#000000' : '#ffffff', t); return c; }
/* jeu de couleurs d'une carte : c = couleur profonde (fond sombre ou encre), a = métal (or, argent, cuivre…) */
function P(c, a){
  const ivoire = melange('#FBF8F1', a, .04), surC = melange('#FAF6EE', a, .06);
  return {c, a, ivoire, surC, surC2:melange(surC, c, .2), encre:c, encre2:lisible(melange(c, '#ffffff', .3), ivoire, 5.5),
    orP:lisible(fonce(a, .3), ivoire, 4.6), orS:lisible(clair(a, .14), c, 4.6), orG:lisible(a, c, 3.2)};
}
/* dorure : dégradé métallique à plusieurs reflets, tiré du métal de la carte */
function dore(a, x1, y1, x2, y2){ const g = uid('or');
  const st = [[0, fonce(a, .34)], [.17, clair(a, .3)], [.33, fonce(a, .1)], [.5, clair(a, .5)], [.66, a], [.83, fonce(a, .26)], [1, clair(a, .24)]];
  return {url:`url(#${g})`, defs:`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}">${st.map(([o, s]) => `<stop offset="${o}" stop-color="${s}"/>`).join('')}</linearGradient>`}; }
/* fond profond « velours » : la couleur s'éclaire doucement au centre */
function velours(c, w, h, o={}){ const g = uid('vl');
  return `<defs><radialGradient id="${g}" cx="${o.cx ?? .5}" cy="${o.cy ?? .45}" r="${o.r ?? .8}"><stop offset="0" stop-color="${clair(c, o.k ?? .09)}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="${fonce(c, .32)}"/></radialGradient></defs><rect width="${r2(w)}" height="${r2(h)}" fill="url(#${g})"/>`; }
const aplat = (col, w, h, x=0, y=0) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${col}"/>`;

/* ---------- ornements de base ---------- */
const ligne = (x1, y1, x2, y2, col, e=.2) => `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${col}" stroke-width="${e}"/>`;
const los = (cx, cy, r, col) => `<path d="M${r2(cx)} ${r2(cy - r)}L${r2(cx + r)} ${r2(cy)}L${r2(cx)} ${r2(cy + r)}L${r2(cx - r)} ${r2(cy)}Z" fill="${col}"/>`;
const etincelle = (cx, cy, r, col) => `<path d="M${r2(cx)} ${r2(cy - r)}Q${r2(cx)} ${r2(cy)} ${r2(cx + r)} ${r2(cy)}Q${r2(cx)} ${r2(cy)} ${r2(cx)} ${r2(cy + r)}Q${r2(cx)} ${r2(cy)} ${r2(cx - r)} ${r2(cy)}Q${r2(cx)} ${r2(cy)} ${r2(cx)} ${r2(cy - r)}Z" fill="${col}"/>`;
const sepLos = (cx, cy, l, col, e=.2, r=.7) => ligne(cx - l/2, cy, cx - r*2.2, cy, col, e) + los(cx, cy, r, col) + ligne(cx + r*2.2, cy, cx + l/2, cy, col, e);
const cercle = (cx, cy, r, col, e=.2, fill='none') => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${fill}"${col ? ` stroke="${col}" stroke-width="${e}"` : ''}/>`;
const clip = (forme, contenu) => { const id = uid('cp'); return `<defs><clipPath id="${id}">${forme}</clipPath></defs><g clip-path="url(#${id})">${contenu}</g>`; };
const rectP = (x, y, w, h) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}"/>`;

/* ---------- coordonnées ---------- */
const CLES = ['tel', 'email', 'site', 'adresse'];
const ETIQ = {tel:'T', email:'E', site:'W', adresse:'A'};
/* une ligne par coordonnée ; o.haut : y est la DERNIÈRE ligne (le bloc monte) ; o.etiq : petites lettres T E W A */
function coords(f, x, y, o={}){
  const ks = (o.cles || CLES).filter(k => f[k]); if (!ks.length) return '';
  const p = (o.pas || 3.3) * kp(), y0 = o.haut ? y - (ks.length - 1) * p : y, dx = o.etiq && o.al !== 'c' && o.al !== 'd' ? 3 : 0;
  return ks.map((k, i) => { const yy = y0 + i * p;
    return (dx ? T(x, yy, ETIQ[k], 1.45, {ff:o.etiq.ff || F.cinzel, w:600, fill:o.etiq.fill}) : '')
      + T(x + dx, yy, f[k], o.s || 1.85, {ff:o.ff || F.mont, w:o.w || 300, al:o.al, fill:o.fill, ls:o.ls || 0, max:(o.max || 60) - dx}); }).join('');
}
/* coordonnées sur une rangée, séparées par un petit losange de métal ; centrée (al 'c'), à gauche ou à droite */
function rangee(f, ks, x, y, o={}){
  const segs = ks.filter(k => f[k]).map(k => String(f[k])); if (!segs.length) return '';
  const s = o.s || 1.8, ff = o.ff || F.mont, w = o.w || 300, ls = o.ls || 0, gap = o.gap || 3.4;
  const L = segs.map(t => larg(t, ff, w, false, tx(s, t), ls)), tot0 = L.reduce((p, q) => p + q, 0) + gap * (segs.length - 1);
  const k = o.max && tot0 > o.max ? o.max / tot0 : 1, tot = tot0 * k;
  let cx = o.al === 'c' ? x - tot/2 : o.al === 'd' ? x - tot : x, out = '';
  segs.forEach((t, i) => { out += T(cx, y, t, s, {ff, w, fill:o.fill, ls, max:k < 1 ? L[i] * k : undefined});
    cx += L[i] * k; if (i < segs.length - 1) { out += los(cx + gap*k/2, y - tx(s, t) * .3, .42, o.sep || o.fill); cx += gap * k; } });
  return out;
}

/* ---------- emblème : le logo du client, sinon un monogramme dessiné ---------- */
const VIDES = /^(cabinet|salon|domaine|soci[ée]t[ée]|st[ée]|centre|clinique|laboratoire|labo|pharmacie|restaurant|caf[ée]|h[ôo]tel|groupe|agence|atelier|maison|dr|docteur|ma[îi]tre|et|de|des|du|la|le|les|l|d|and|sarl|suarl|sa)$/i;
function inits(f){ const mots = String(f.societe || f.nom || 'TC').replace(/[’'&]/g, ' ').split(/[\s\-]+/).filter(m => /[A-Za-zÀ-ÿ]/.test(m));
  const forts = mots.filter(m => !VIDES.test(m)); return (forts.length ? forts : mots).map(m => m.match(/[A-Za-zÀ-ÿ]/)[0].toUpperCase()).slice(0, 2).join('') || 'TC'; }
const lettre = (f) => { const t = String(f.nom || f.societe || 'A').replace(/^(Dr\.?|Docteur|Ma[iî]tre|Me|Pr\.?|M\.|Mme|Mlle)\s+/i, '').trim(); return ((t.match(/[A-Za-zÀ-ÿ]/) || ['A'])[0]).toUpperCase(); };
function monog(f, cx, cy, r, o={}){
  const m = inits(f), col = o.encre || o.g || o.c, ff = o.ff || F.bodoni, cad = o.cadre ?? 'double';
  let s = '';
  if (cad === 'double') s += cercle(cx, cy, r, col, r*.035) + cercle(cx, cy, r*.87, col, r*.018);
  else if (cad === 'simple') s += cercle(cx, cy, r, col, r*.04);
  else if (cad === 'losange') s += `<path d="M${r2(cx)} ${r2(cy - r*1.2)}L${r2(cx + r*1.2)} ${r2(cy)}L${r2(cx)} ${r2(cy + r*1.2)}L${r2(cx - r*1.2)} ${r2(cy)}Z" fill="none" stroke="${col}" stroke-width="${r2(r*.035)}"/>`;
  else if (cad === 'octo') s += `<path d="${octo(cx, cy, r)}" fill="none" stroke="${col}" stroke-width="${r2(r*.035)}"/><path d="${octo(cx, cy, r*.86)}" fill="none" stroke="${col}" stroke-width="${r2(r*.018)}"/>`;
  const fs = r * (m.length > 1 ? .74 : .92);
  return s + T(cx, cy + fs*.345, m, fs, {ff, w:o.w || 500, it:o.it, al:'c', fill:col, ls:m.length > 1 ? r*.04 : 0, cls:'mono'});
}
const octo = (cx, cy, r) => { let d = ''; for (let i = 0; i < 8; i++) { const t = Math.PI/8 + i*Math.PI/4; d += (i ? 'L' : 'M') + r2(cx + r*Math.cos(t)) + ' ' + r2(cy + r*Math.sin(t)); } return d + 'Z'; };
/* o = {c, a, sombre, g (url de la dorure), encre, ff, cadre, disque} */
function embleme(f, cx, cy, r, o={}){
  if (estLogoBase(f.logo)) { const t = o.mono ? o.c + '|' + o.c : o.sombre ? clair(o.a, .35) + '|' + o.a : o.c + '|' + o.a;
    return logoBaseDans({...f, teinte:t}, cx - r*.8, cy - r*.8, r*1.6, r*1.6); }
  if (f.logo) { const s = r * 1.3;
    return (o.sombre || o.disque ? cercle(cx, cy, r, o.g || null, .3, '#ffffff') : '')
      + `<image href="${f.logo}" x="${r2(cx - s/2)}" y="${r2(cy - s/2)}" width="${r2(s)}" height="${r2(s)}" preserveAspectRatio="xMidYMid meet"/>`; }
  return monog(f, cx, cy, r, o);
}

/* ================= CARTES ================= */
const CX = [];
/* d = {fam, recto(f,c,a), verso(f,c,a,Z), rectoV(f,c,a), mat(c,a,x,y,w,h)} ; Z = {W, H} : le verso se dessine dans les deux sens */
const carte = (nom, metiers, teinte, police, d) => CX.push({nom, metiers, teinte, police, ...d});
const HZ = {W, H}, VZ = {W:H, H:W};

const VW = 55, VH = 85;
const LARG_BI = {A:.74,B:.64,C:.68,D:.71,E:.59,F:.57,G:.75,H:.74,I:.37,J:.46,K:.7,L:.58,M:.87,N:.74,O:.72,P:.62,Q:.72,R:.73,S:.57,T:.65,U:.7,V:.74,W:1,X:.74,Y:.73,Z:.56};
const LARG_PY = {A:.8,B:.8,C:.63,D:.79,E:.48,F:.61,G:.53,H:.85,I:.65,J:.6,K:.84,L:.75,M:.94,N:.72,O:.55,P:.63,Q:.7,R:.86,S:.51,T:.55,U:.5,V:.5,W:.84,X:.85,Y:.63,Z:.78};

/* ---------- matières : le motif signature qui habille les déclinaisons (bandeau d'en-tête, enveloppe…) ---------- */
function matFilets(c, a, x, y, w, h){ const g = dore(a, x, y, x + w, y + h);
  return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + ligne(x, y + h - 1.4, x + w, y + h - 1.4, g.url, .3) + ligne(x, y + 1.4, x + w, y + 1.4, g.url, .3); }

/* ===================== 1. OR & NUIT ===================== */
/* médaille au bord festonné, anneau guilloché, logo ou monogramme au centre */
function feston(cx, cy, R, N){ let d = '';
  for (let i = 0; i < N; i++) { const t0 = i/N*2*Math.PI, t1 = (i + 1)/N*2*Math.PI, tm = (t0 + t1)/2, ri = R*.955;
    if (!i) d += `M${r2(cx + ri*Math.cos(t0))} ${r2(cy + ri*Math.sin(t0))}`;
    d += `Q${r2(cx + R*1.09*Math.cos(tm))} ${r2(cy + R*1.09*Math.sin(tm))} ${r2(cx + ri*Math.cos(t1))} ${r2(cy + ri*Math.sin(t1))}`; }
  return d + 'Z'; }
function anneauG(cx, cy, ra, rb, col, nb, ondes, e){ let s = ''; const rm = (ra + rb)/2, A = (rb - ra)/2, N = Math.round(Math.max(120, rm*22));
  for (let k = 0; k < nb; k++) { let d = '';
    for (let i = 0; i <= N; i++) { const t = i/N*2*Math.PI, r = rm + A*Math.sin(ondes*t + k*2*Math.PI/nb); d += (i ? 'L' : 'M') + r2(cx + r*Math.cos(t)) + ' ' + r2(cy + r*Math.sin(t)); }
    s += `<path d="${d}Z" fill="none" stroke="${col}" stroke-width="${e}"/>`; }
  return s; }
function sceau(f, cx, cy, R, c, a, g){
  const enc = fonce(a, .55);
  return `<path d="${feston(cx, cy, R, R > 8 ? 36 : 26)}" fill="${g}"/>` + cercle(cx, cy, R*.88, enc, Math.max(.12, R*.012))
    + (R > 8 ? anneauG(cx, cy, R*.64, R*.84, enc, 9, 26, .1) : '') + cercle(cx, cy, R*(R > 8 ? .62 : .78), enc, Math.max(.12, R*.014))
    + embleme(f, cx, cy, R*(R > 8 ? .5 : .62), {c, a, encre:fonce(c, .15), cadre:'nu', ff:F.bodoni, disque:true, mono:true}); }
carte('Sceau d’or', ['avocat', 'conseil', 'medical', 'commerce'], '#111113|#C9A45C', F.bodoni, {fam:'Or & nuit',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), y2 = 48.3;
    return `<defs>${g.defs}</defs>` + velours(c, W, H) + sceau(f, W/2, 11.4, 5.6, c, a, g.url)
      + T(W/2, 25.4, f.nom, 3.3, {ff:F.bodoni, w:500, caps:true, ls:.95, al:'c', fill:p.surC, max:70})
      + sepLos(W/2, 29 + dyN(), 18, g.url, .2, .6)
      + T(W/2, 33.2 + dyN(), f.fonction, 1.7, {ff:F.tenor, caps:true, ls:.65, al:'c', fill:p.orS, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.6*kp(), {al:'c', s:1.78, w:400, fill:p.surC2, sep:p.orG, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.78, w:400, fill:p.surC2, sep:p.orG, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 14 : 12.4, cy = v ? 34 : 22.4;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + sceau(f, Z.W/2, cy, R, c, a, g.url)
      + T2(Z.W/2, cy + R + (v ? 9.6 : 8.8), f.societe, v ? 2.3 : 2.5, {ff:F.bodoni, w:500, caps:true, ls:.8, al:'c', fill:p.surC, max:Z.W - 12}, 3.4)
      + T(Z.W/2, cy + R + (v ? 16.4 : 12.9) + apres(), f.site || f.email, 1.7, {w:400, ls:.2, al:'c', fill:p.orS, max:Z.W - 12}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2;
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH) + sceau(f, X, 19.5, 7.4, c, a, g.url)
      + T(X, 39, f.nom, 3.1, {ff:F.bodoni, w:500, caps:true, ls:.75, al:'c', fill:p.surC, max:47})
      + sepLos(X, 42.6 + dyN(), 16, g.url, .2, .6) + T(X, 46.8 + dyN(), f.fonction, 1.62, {ff:F.tenor, caps:true, ls:.55, al:'c', fill:p.orS, max:47})
      + coords(f, X, 76.6, {al:'c', haut:true, pas:3.35, s:1.72, w:400, fill:p.surC2, max:47}); },
  mat:matFilets});

/* éventail Art déco : demi-soleil à rayons alternés, arcs et festons, centre (cx, cy) sur sa base */
function eventail(cx, cy, R, g, sens=-1){
  const nb = 18, r0 = R*.2, arc = (r, e) => `<path d="M${r2(cx - r)} ${r2(cy)}A${r2(r)} ${r2(r)} 0 0 ${sens < 0 ? 1 : 0} ${r2(cx + r)} ${r2(cy)}" fill="none" stroke="${g}" stroke-width="${e}"/>`;
  let s = `<path d="M${r2(cx - r0)} ${r2(cy)}A${r2(r0)} ${r2(r0)} 0 0 ${sens < 0 ? 1 : 0} ${r2(cx + r0)} ${r2(cy)}Z" fill="${g}"/>` + arc(R*.27, .16) + arc(R*.31, .16) + arc(R, .36) + arc(R*1.06, .14);
  for (let i = 1; i < nb; i++) { const t = Math.PI*i/nb, co = Math.cos(t), si = -sens*Math.sin(t), lg = i % 2 ? 1 : .7;
    s += ligne(cx - R*.35*co, cy - R*.35*si, cx - R*lg*co, cy - R*lg*si, g, i % 2 ? .2 : .15);
    if (!(i % 2)) s += cercle(cx - R*.76*co, cy - R*.76*si, .42, null, 0, g); }
  for (let i = 0; i < nb; i++) { const t0 = Math.PI*i/nb, t1 = Math.PI*(i + 1)/nb, tm = (t0 + t1)/2, R1 = R*1.06;
    s += `<path d="M${r2(cx - R1*Math.cos(t0))} ${r2(cy + sens*R1*Math.sin(t0))}Q${r2(cx - R*1.2*Math.cos(tm))} ${r2(cy + sens*R*1.2*Math.sin(tm))} ${r2(cx - R1*Math.cos(t1))} ${r2(cy + sens*R1*Math.sin(t1))}" fill="none" stroke="${g}" stroke-width=".16"/>`; }
  return s; }
/* écailles Art déco (vagues concentriques), en motif répété */
function ecailles(c, g, s, x, y, w, h, e=.16){ const id = uid('ec'), rr = [1, .74, .5, .26].map(k => k*s/2);
  const ec = (cx, cy) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(s/2)}" fill="${c}"/>` + rr.map(r => cercle(cx, cy, r, g, e)).join('');
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${r2(s)}" height="${r2(s)}">${ec(0, 0) + ec(s, 0) + ec(s/2, s/2) + ec(0, s) + ec(s, s)}</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Éventail', ['restaurant', 'beaute', 'commerce', 'conseil'], '#0E1A2B|#D2B06A', F.poiret, {fam:'Or & nuit',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), r1 = 25.2 + d;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cy:.3}) + eventail(W/2, H, 18.5, g.url)
      + T(W/2, 13.6, f.nom, 3.8, {ff:F.poiret, caps:true, ls:.9, al:'c', fill:p.surC, max:72})
      + T(W/2, 18.6 + d, f.fonction, 1.62, {ff:F.tenor, caps:true, ls:.7, al:'c', fill:p.orS, max:66})
      + rangee(f, ['tel', 'email'], W/2, r1, {al:'c', s:1.74, w:400, fill:p.surC2, sep:p.orG, max:72})
      + rangee(f, ['site', 'adresse'], W/2, r1 + 3.5*kp(), {al:'c', s:1.74, w:400, fill:p.surC2, sep:p.orG, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cw = v ? 41 : 50, ch = v ? 40 : 30, x0 = (Z.W - cw)/2, y0 = (Z.H - ch)/2, k = 3.4;
    const oc = (i) => `M${r2(x0 + k + i)} ${r2(y0 + i)}H${r2(x0 + cw - k - i)}L${r2(x0 + cw - i)} ${r2(y0 + k + i)}V${r2(y0 + ch - k - i)}L${r2(x0 + cw - k - i)} ${r2(y0 + ch - i)}H${r2(x0 + k + i)}L${r2(x0 + i)} ${r2(y0 + ch - k - i)}V${r2(y0 + k + i)}Z`;
    return `<defs>${g.defs}</defs>` + aplat(c, Z.W, Z.H) + ecailles(c, g.url, 8.6, 0, 0, Z.W, Z.H) + `<path d="${oc(0)}" fill="${c}" stroke="${g.url}" stroke-width=".4"/><path d="${oc(1.2)}" fill="none" stroke="${g.url}" stroke-width=".16"/>`
      + embleme(f, Z.W/2, y0 + ch*(v ? .38 : .36), v ? 7 : 5.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.poiret})
      + T(Z.W/2, y0 + ch*(v ? .74 : .76), f.societe, v ? 2.3 : 2.4, {ff:F.poiret, caps:true, ls:.7, al:'c', fill:p.surC, max:cw - 7})
      + T(Z.W/2, y0 + ch*(v ? .74 : .76) + 4, f.site || '', 1.6, {ls:.2, al:'c', w:400, fill:p.orS, max:cw - 7}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.3}) + eventail(X, VH, 19, g.url)
      + T(X, 17, f.nom, 3.5, {ff:F.poiret, caps:true, ls:.7, al:'c', fill:p.surC, max:47})
      + T(X, 22 + d, f.fonction, 1.55, {ff:F.tenor, caps:true, ls:.55, al:'c', fill:p.orS, max:47})
      + los(X, 27.2 + d, .6, g.url) + coords(f, X, 33.5 + d, {al:'c', pas:3.35, s:1.72, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + ecailles(c, g.url, Math.max(6, Math.min(12, h/2.2)), x, y, w, h); }});

/* cadre Art déco : rectangle aux coins à redans */
const crans = (x, y, w, h, k) => { const b = k/2;
  return `M${r2(x + k)} ${r2(y)}H${r2(x + w - k)}V${r2(y + b)}H${r2(x + w - b)}V${r2(y + k)}H${r2(x + w)}V${r2(y + h - k)}H${r2(x + w - b)}V${r2(y + h - b)}H${r2(x + w - k)}V${r2(y + h)}H${r2(x + k)}V${r2(y + h - b)}H${r2(x + b)}V${r2(y + h - k)}H${r2(x)}V${r2(y + k)}H${r2(x + b)}V${r2(y + b)}H${r2(x + k)}Z`; };
const cadreGrave = (Z, g, m=3.2) => `<path d="${crans(m, m, Z.W - 2*m, Z.H - 2*m, 3.2)}" fill="none" stroke="${g}" stroke-width=".32"/><path d="${crans(m + 1.3, m + 1.3, Z.W - 2*m - 2.6, Z.H - 2*m - 2.6, 2.3)}" fill="none" stroke="${g}" stroke-width=".15"/>`
  + los(Z.W/2, m, .85, g) + los(Z.W/2, Z.H - m, .85, g) + los(m, Z.H/2, .85, g) + los(Z.W - m, Z.H/2, .85, g);
carte('Gravure Art déco', ['avocat', 'conseil', 'medical', 'btp'], '#121212|#C7A35A', F.marcellus, {fam:'Or & nuit',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 46;
    return `<defs>${g.defs}</defs>` + velours(c, W, H) + cadreGrave(HZ, g.url) + embleme(f, W/2, 12.3, 3.7, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.marcellus})
      + T(W/2, 24.6, f.nom, 3.3, {ff:F.marcellus, caps:true, ls:.75, al:'c', fill:p.surC, max:66})
      + sepLos(W/2, 28.1 + d, 14, g.url, .2, .55)
      + T(W/2, 32.4 + d, f.fonction, 2.6, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orS, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.5*kp(), {al:'c', s:1.72, w:400, fill:p.surC2, sep:p.orG, max:66})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.72, w:400, fill:p.surC2, sep:p.orG, max:66}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 33 : 21.8;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + cadreGrave(Z, g.url) + embleme(f, Z.W/2, cy, v ? 9.5 : 8.2, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'double', ff:F.marcellus})
      + T(Z.W/2, cy + (v ? 19.5 : 16.6), f.societe, v ? 2.4 : 2.5, {ff:F.marcellus, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 16})
      + T(Z.W/2, cy + (v ? 24 : 20.8), f.site || f.email, 1.68, {w:400, ls:.2, al:'c', fill:p.orS, max:Z.W - 16}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), VZ0 = {W:VW, H:VH};
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH) + cadreGrave(VZ0, g.url) + embleme(f, X, 18.5, 5.4, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.marcellus})
      + T(X, 36, f.nom, 3.05, {ff:F.marcellus, caps:true, ls:.55, al:'c', fill:p.surC, max:42})
      + sepLos(X, 39.6 + d, 12, g.url, .2, .5) + T(X, 44 + d, f.fonction, 2.4, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orS, max:42})
      + coords(f, X, 74.6, {al:'c', haut:true, pas:3.3, s:1.68, w:400, fill:p.surC2, max:42}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + `<path d="${crans(x + 2.5, y + 2.5, w - 5, h - 5, Math.min(6, h/4))}" fill="none" stroke="${g.url}" stroke-width=".4"/>`; }});

/* grande lettre initiale, en filet d'or ou pleine */
carte('Initiale d’or', ['beaute', 'conseil', 'avocat', 'informatique'], '#0C0C0D|#CBA65E', F.bodoni, {fam:'Or & nuit',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 40, 0, W, H), L = lettre(f), s = Math.min(60, 31/(LARG_BI[L] || .7));
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.7}) + clip(rectP(0, 0, W, H), `<text x="${r2(W - 5)}" y="${r2(H/2 + s*.33)}" font-family="${F.bodoni}" font-size="${r2(s)}" font-weight="500" font-style="italic" text-anchor="end" fill="none" stroke="${g.url}" stroke-width=".24" class="deco"${OPSZ(F.bodoni)}>${L}</text>`)
      + T(6, 15.6, f.nom, 4.5, {ff:F.bodoni, w:500, fill:p.surC, max:40})
      + T(6, 20.6 + dyN(), f.fonction, 1.6, {ff:F.tenor, caps:true, ls:.6, fill:p.orS, max:40})
      + coords(f, 6, 48.8, {haut:true, pas:3.3, s:1.75, w:400, fill:p.surC2, max:40}); },
  verso:(f, c, a, Z) => { const p = P(c, a), v = Z.H > Z.W, L = lettre(f), s = v ? 30 : 27, g = dore(a, Z.W/2 - s/2, Z.H/2 - s/2, Z.W/2 + s/2, Z.H/2 + s/2), cy = v ? 40 : 28;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<text x="${r2(Z.W/2)}" y="${r2(cy + s*.2)}" font-family="${F.bodoni}" font-size="${r2(s)}" font-weight="500" font-style="italic" text-anchor="middle" fill="${g.url}" class="deco"${OPSZ(F.bodoni)}>${L}</text>`
      + ligne(Z.W/2 - 7, cy + s*.2 + 4.6, Z.W/2 + 7, cy + s*.2 + 4.6, g.url, .2)
      + T(Z.W/2, cy + s*.2 + 9.4, f.societe, 1.9, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 10, 0, VW, 50), L = lettre(f), s = Math.min(56, 46/(LARG_BI[L] || .7));
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.3}) + clip(rectP(0, 0, VW, VH), `<text x="${r2(VW - 3)}" y="${r2(44)}" font-family="${F.bodoni}" font-size="${r2(s)}" font-weight="500" font-style="italic" text-anchor="end" fill="none" stroke="${g.url}" stroke-width=".24" class="deco"${OPSZ(F.bodoni)}>${L}</text>`)
      + T(5.5, 55.5, f.nom, 4.1, {ff:F.bodoni, w:500, fill:p.surC, max:44})
      + T(5.5, 60 + dyN(), f.fonction, 1.55, {ff:F.tenor, caps:true, ls:.5, fill:p.orS, max:44})
      + coords(f, 5.5, 79.4, {haut:true, pas:3.3, s:1.72, w:400, fill:p.surC2, max:44}); },
  mat:matFilets});

/* rayures d'or (fines lignes verticales) */
function rayures(g, x, y, w, h, pas=1.15, e=.17){ let s = ''; for (let xx = x + pas/2; xx < x + w; xx += pas) s += ligne(xx, y, xx, y + h, g, e); return s; }
carte('Lignes d’or', ['transport', 'auto', 'conseil', 'informatique'], '#15171B|#C4A15E', F.bodoni, {fam:'Or & nuit',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, 27, H), bw = 27, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + aplat(c, bw, H) + rayures(g.url, 0, 0, bw, H) + cercle(bw/2, H/2, 7.4, g.url, .3, c) + cercle(bw/2, H/2, 6.5, g.url, .14)
      + embleme(f, bw/2, H/2, 5, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.bodoni}) + ligne(bw + .25, 0, bw + .25, H, g.url, .5)
      + T(33, 16.2, f.nom, 4.3, {ff:F.bodoni, w:600, fill:p.encre, max:47})
      + T(33, 20.9 + d, f.fonction, 1.6, {ff:F.tenor, caps:true, ls:.6, fill:p.orP, max:47}) + ligne(33, 24.6 + d, 43, 24.6 + d, g.url, .35)
      + coords(f, 33, 48.6, {haut:true, pas:3.3, s:1.8, fill:p.encre2, max:47, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, bw = v ? 42 : 56, bh = v ? 30 : 23;
    return `<defs>${g.defs}</defs>` + aplat(c, Z.W, Z.H) + rayures(g.url, 0, 0, Z.W, Z.H) + aplat(c, bw, bh, (Z.W - bw)/2, (Z.H - bh)/2)
      + `<rect x="${r2((Z.W - bw)/2 + 1.2)}" y="${r2((Z.H - bh)/2 + 1.2)}" width="${r2(bw - 2.4)}" height="${r2(bh - 2.4)}" fill="none" stroke="${g.url}" stroke-width=".3"/>`
      + T(Z.W/2, Z.H/2 + (v ? -1 : -.6), f.societe, v ? 2.5 : 2.7, {ff:F.bodoni, w:500, caps:true, ls:.8, al:'c', fill:p.surC, max:bw - 8})
      + sepLos(Z.W/2, Z.H/2 + 3.2, 12, g.url, .18, .45) + T(Z.W/2, Z.H/2 + 7.4, f.site || f.email, 1.6, {w:400, ls:.2, al:'c', fill:p.orS, max:bw - 8}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 30), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + aplat(c, VW, 29) + rayures(g.url, 0, 0, VW, 29) + cercle(X, 14.5, 7.6, g.url, .3, c) + cercle(X, 14.5, 6.7, g.url, .14)
      + embleme(f, X, 14.5, 5.1, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.bodoni}) + ligne(0, 29.25, VW, 29.25, g.url, .5)
      + T(X, 41, f.nom, 4, {ff:F.bodoni, w:600, al:'c', fill:p.encre, max:47})
      + T(X, 45.6 + d, f.fonction, 1.55, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:47}) + ligne(X - 5, 49.2 + d, X + 5, 49.2 + d, g.url, .35)
      + coords(f, X, 77.5, {al:'c', haut:true, pas:3.35, s:1.75, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + rayures(g.url, x, y, w, h, 1.6, .25); }});

/* ===================== 2. IVOIRE & ENCRE ===================== */
/* papier ivoire bordé de deux filets d'or : la matière des cartes claires */
function matIvoire(c, a, x, y, w, h){ const g = dore(a, x, y, x + w, y + h), p = P(c, a);
  return `<defs>${g.defs}</defs>` + aplat(p.ivoire, w, h, x, y) + ligne(x, y + h - .5, x + w, y + h - .5, g.url, .5) + ligne(x, y + h - 1.6, x + w, y + h - 1.6, g.url, .2); }
carte('Bodoni', ['avocat', 'medical', 'conseil', 'beaute'], '#1B1B1F|#B08D57', F.bodoni, {fam:'Ivoire & encre',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 47;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H)
      + T(W/2, 11.2, f.societe, 1.45, {ff:F.tenor, caps:true, ls:1.1, al:'c', fill:p.orP, max:66})
      + T(W/2, 24.4, f.nom, 3.45, {ff:F.bodoni, w:500, caps:true, ls:1.2, al:'c', fill:p.encre, max:72})
      + T(W/2, 29.2 + d, f.fonction, 2.5, {ff:F.bodoni, it:true, al:'c', fill:p.orP, max:66}) + ligne(W/2 - 6, 32.6 + d, W/2 + 6, 32.6 + d, g.url, .25)
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.5*kp(), {al:'c', ff:F.tenor, w:400, s:1.66, ls:.12, fill:p.encre2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', ff:F.tenor, w:400, s:1.66, ls:.12, fill:p.encre2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 35 : 22.5;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<rect x="4" y="4" width="${r2(Z.W - 8)}" height="${r2(Z.H - 8)}" fill="none" stroke="${g.url}" stroke-width=".22"/>`
      + embleme(f, Z.W/2, cy, v ? 8 : 7, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'double', ff:F.bodoni})
      + T2(Z.W/2, cy + (v ? 16.5 : 14.4), f.societe, v ? 2.2 : 2.35, {ff:F.bodoni, w:500, caps:true, ls:.9, al:'c', fill:p.surC, max:Z.W - 16}, 3.3)
      + T(Z.W/2, cy + (v ? 23 : 19.6) + apres(), f.site || f.email, 1.62, {ff:F.tenor, ls:.25, al:'c', fill:p.orS, max:Z.W - 16}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + T(X, 13, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.orP, max:46})
      + los(X, 19, .7, g.url) + T(X, 37, f.nom, 3.1, {ff:F.bodoni, w:500, caps:true, ls:.85, al:'c', fill:p.encre, max:47})
      + T(X, 41.8 + d, f.fonction, 2.3, {ff:F.bodoni, it:true, al:'c', fill:p.orP, max:46}) + ligne(X - 5, 45 + d, X + 5, 45 + d, g.url, .25)
      + coords(f, X, 76.5, {al:'c', haut:true, pas:3.3, s:1.66, ff:F.tenor, w:400, ls:.1, fill:p.encre2, max:47}); },
  mat:matIvoire});

/* cartouche : étiquette à six pans, double filet d'or */
const hexa = (x0, y0, w, h, k) => `M${r2(x0)} ${r2(y0 + h/2)}L${r2(x0 + k)} ${r2(y0)}H${r2(x0 + w - k)}L${r2(x0 + w)} ${r2(y0 + h/2)}L${r2(x0 + w - k)} ${r2(y0 + h)}H${r2(x0 + k)}Z`;
const hexaV = (x0, y0, w, h, k) => `M${r2(x0 + w/2)} ${r2(y0)}L${r2(x0 + w)} ${r2(y0 + k)}V${r2(y0 + h - k)}L${r2(x0 + w/2)} ${r2(y0 + h)}L${r2(x0)} ${r2(y0 + h - k)}V${r2(y0 + k)}Z`;
function cartouche(x0, y0, w, h, g, fill, vert){ const k = vert ? w*.22 : h*.34, e = 1.15, F0 = vert ? hexaV : hexa;
  return `<path d="${F0(x0, y0, w, h, k)}" fill="${fill || 'none'}" stroke="${g}" stroke-width=".32"/><path d="${F0(x0 + e, y0 + e, w - 2*e, h - 2*e, k - e*.45)}" fill="none" stroke="${g}" stroke-width=".14"/>`
    + (vert ? cercle(x0 + w/2, y0 - .9, .55, null, 0, g) + cercle(x0 + w/2, y0 + h + .9, .55, null, 0, g) : cercle(x0 - .9, y0 + h/2, .55, null, 0, g) + cercle(x0 + w + .9, y0 + h/2, .55, null, 0, g)); }
carte('Cartouche', ['avocat', 'conseil', 'restaurant', 'commerce'], '#1C2836|#BE9A55', F.gilda, {fam:'Ivoire & encre',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 47.2;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + T(W/2, 9.6, f.societe, 1.42, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.orP, max:66})
      + cartouche(10, 13, 65, 19.5, g.url) + T(W/2, 22.2, f.nom, 3.3, {ff:F.gilda, caps:true, ls:.6, al:'c', fill:p.encre, max:50})
      + T(W/2, 27 + d*.5, f.fonction, 1.5, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:p.orP, max:46})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.5*kp(), {al:'c', s:1.72, fill:p.encre2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.72, fill:p.encre2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, w = v ? 41 : 66, h = v ? 54 : 27, x0 = (Z.W - w)/2, y0 = (Z.H - h)/2;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + cartouche(x0, y0, w, h, g.url, null, v)
      + embleme(f, Z.W/2, Z.H/2 - (v ? 9 : 5.6), v ? 5 : 3.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.gilda})
      + T2(Z.W/2, Z.H/2 + (v ? 4.6 : 3.2), f.societe, v ? 2.2 : 2.5, {ff:F.gilda, caps:true, ls:.6, al:'c', fill:p.surC, max:v ? w - 12 : w - 22}, 3.2)
      + T(Z.W/2, Z.H/2 + (v ? 11.5 : 7.6) + apres(), f.site || f.email, 1.55, {ls:.2, w:400, al:'c', fill:p.orS, max:v ? w - 14 : w - 24}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + cartouche(7, 9, 41, 40, g.url, null, true)
      + embleme(f, X, 21.4, 3.6, {c, a, g:g.url, encre:p.orP, cadre:'nu', ff:F.gilda})
      + T2(X, 30.6, f.nom, 2.8, {ff:F.gilda, caps:true, ls:.4, al:'c', fill:p.encre, max:32}, 3.3) + T(X, 35.6 + (T2.lignes > 1 ? 1.7*kp() : d*.5) + apres(), f.fonction, 1.42, {ff:F.tenor, caps:true, ls:.45, al:'c', fill:p.orP, max:31})
      + T(X, 57, f.societe, 1.42, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77, {al:'c', haut:true, pas:3.3, s:1.68, fill:p.encre2, max:47}); },
  mat:matIvoire});

/* rosace guillochée (comme sur les billets de banque) : trois couronnes d'ondes entrelacées */
function rosace(cx, cy, R, col, e=.1){
  return anneauG(cx, cy, R*.04, R*.15, col, 5, 6, e) + anneauG(cx, cy, R*.16, R*.36, col, 7, 9, e) + anneauG(cx, cy, R*.38, R*.66, col, 9, 18, e) + anneauG(cx, cy, R*.66, R, col, 11, 30, e) + cercle(cx, cy, R*.37, col, e) + cercle(cx, cy, R*.655, col, e); }
carte('Filigrane', ['conseil', 'avocat', 'medical', 'informatique'], '#0F2A44|#B8955A', F.cormorant, {fam:'Ivoire & encre',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', W, H) + clip(rectP(0, 0, W, H), rosace(79, 27.5, 26, clair(a, .5), .1))
      + T(7, 11, f.societe, 1.42, {ff:F.tenor, caps:true, ls:.9, fill:p.orP, max:42})
      + T(7, 21.6, f.nom, 5, {ff:F.cormorant, w:600, fill:p.encre, max:43})
      + T(7, 26.2 + d, f.fonction, 1.52, {caps:true, w:500, ls:.5, fill:p.orP, max:42})
      + coords(f, 7, 47.8, {haut:true, pas:3.35, s:1.78, fill:p.encre2, max:42, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 21 : 18.5, cy = v ? 36 : 23.5;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + rosace(Z.W/2, cy, R, g.url, .11) + cercle(Z.W/2, cy, R*.3, g.url, .25, c)
      + embleme(f, Z.W/2, cy, R*.22, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T2(Z.W/2, cy + R + (v ? 9.5 : 6.8), f.societe, v ? 2.2 : 2.1, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.surC, max:Z.W - 14}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', VW, VH) + clip(rectP(0, 0, VW, VH), rosace(46, 74, 27, clair(a, .5), .1))
      + T(6, 12, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.8, fill:p.orP, max:44})
      + T(6, 23, f.nom, 4.6, {ff:F.cormorant, w:600, fill:p.encre, max:44}) + T(6, 27.6 + d, f.fonction, 1.48, {caps:true, w:500, ls:.45, fill:p.orP, max:44})
      + coords(f, 6, 36 + d, {pas:3.35, s:1.74, fill:p.encre2, max:44, etiq:{fill:p.orP}}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + clip(rectP(x, y, w, h), rosace(x + w - h*.7, y + h/2, h*1.1, g.url, .14)); }});

/* paraphe : trait effilé sous une signature */
const paraphe = (cx, y, l, g) => `<path d="M${r2(cx - l/2)} ${r2(y)}Q${r2(cx)} ${r2(y + 1.9)} ${r2(cx + l/2)} ${r2(y - .5)}Q${r2(cx)} ${r2(y + .9)} ${r2(cx - l/2)} ${r2(y)}Z" fill="${g}"/>` + cercle(cx + l/2 + .9, y - .75, .38, null, 0, g);
const signature = (f, x, y, s, o) => T(x, y, f.nom, s, {ff:F.pinyon, al:o.al || 'c', fill:o.fill, max:o.max});
carte('Signature', ['beaute', 'restaurant', 'conseil', 'avocat'], '#24202A|#B48A5A', F.pinyon, {fam:'Ivoire & encre',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 47.4;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + T(W/2, 10.4, f.societe, 1.42, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.orP, max:66})
      + signature(f, W/2, 24.6, 7.4, {fill:p.encre, max:70}) + paraphe(W/2 + 1, 28.6 + d*.6, 30, g.url)
      + T(W/2, 33.6 + d, f.fonction, 1.52, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:p.orP, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.5*kp(), {al:'c', s:1.72, fill:p.encre2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.72, fill:p.encre2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), v = Z.H > Z.W, L = lettre(f), s = v ? 34 : 30, cy = v ? 40 : 29, g = dore(a, Z.W/2 - s/2, cy - s/2, Z.W/2 + s/2, cy + s/2);
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<text x="${r2(Z.W/2)}" y="${r2(cy + s*.18)}" font-family="${F.pinyon}" font-size="${r2(s)}" text-anchor="middle" fill="${g.url}" class="deco">${L}</text>`
      + paraphe(Z.W/2, cy + s*.18 + 3.8, 18, g.url) + T2(Z.W/2, cy + s*.18 + (v ? 11 : 9.6), f.societe, v ? 1.9 : 2, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:Z.W - 14}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + T(X, 14, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.orP, max:46})
      + signature(f, X, 36, 6.4, {fill:p.encre, max:47}) + paraphe(X + 1, 39.8 + d*.6, 24, g.url)
      + T(X, 45 + d, f.fonction, 1.48, {ff:F.tenor, caps:true, ls:.65, al:'c', fill:p.orP, max:46})
      + coords(f, X, 76.5, {al:'c', haut:true, pas:3.3, s:1.68, fill:p.encre2, max:47}); },
  mat:matIvoire});

/* colonnade : colonnes cannelées (abaque, échine, fût, base) */
function colonne(x, y0, y1, w, g, e=.16){ const cx = x + w/2;
  let s = `<rect x="${r2(x - .55)}" y="${r2(y0)}" width="${r2(w + 1.1)}" height=".6" fill="${g}"/><path d="M${r2(x - .3)} ${r2(y0 + .6)}Q${r2(cx)} ${r2(y0 + 2)} ${r2(x + w + .3)} ${r2(y0 + .6)}" fill="none" stroke="${g}" stroke-width="${e}"/>`
    + ligne(x, y0 + 1.85, x + w, y0 + 1.85, g, e) + ligne(x + .15, y0 + 1.85, x + .15, y1 - 1.5, g, e) + ligne(x + w - .15, y0 + 1.85, x + w - .15, y1 - 1.5, g, e);
  for (let k = 1; k < 4; k++) s += ligne(x + w*k/4, y0 + 2.5, x + w*k/4, y1 - 2.1, g, e*.75);
  return s + `<rect x="${r2(x - .3)}" y="${r2(y1 - 1.5)}" width="${r2(w + .6)}" height=".5" fill="${g}"/><rect x="${r2(x - .6)}" y="${r2(y1 - .65)}" width="${r2(w + 1.2)}" height=".65" fill="${g}"/>`; }
function portique(cx, y0, lw, hc, nb, g, f, c, a, o={}){ // fronton, entablement, colonnes, emmarchement
  const x0 = cx - lw/2, hf = lw*.17, yE = y0 + hf, yC = yE + 4.2, yB = yC + hc, cw = Math.min(3.2, lw/(nb*2.1)), gap = (lw - 2 - nb*cw)/(nb - 1);
  let s = `<path d="M${r2(x0 - .8)} ${r2(yE)}L${r2(cx)} ${r2(y0)}L${r2(x0 + lw + .8)} ${r2(yE)}Z" fill="none" stroke="${g}" stroke-width=".3"/><path d="M${r2(x0 + 2.6)} ${r2(yE - .7)}L${r2(cx)} ${r2(y0 + 1.25)}L${r2(x0 + lw - 2.6)} ${r2(yE - .7)}Z" fill="none" stroke="${g}" stroke-width=".14"/>`
    + `<rect x="${r2(x0 - .8)}" y="${r2(yE)}" width="${r2(lw + 1.6)}" height=".55" fill="${g}"/><rect x="${r2(x0)}" y="${r2(yE + 3.6)}" width="${r2(lw)}" height=".55" fill="${g}"/>`;
  for (let i = 0; i < nb; i++) s += colonne(x0 + 1 + i*(cw + gap), yC, yB, cw, g);
  s += `<rect x="${r2(x0 - 1)}" y="${r2(yB)}" width="${r2(lw + 2)}" height=".6" fill="${g}"/><rect x="${r2(x0 - 2.2)}" y="${r2(yB + 1)}" width="${r2(lw + 4.4)}" height=".6" fill="${g}"/>`;
  if (o.frise) s += T(cx, yE + 2.65, o.frise, 1.65, {ff:F.bodoni, w:500, caps:true, ls:.5, al:'c', fill:o.fill, max:lw - 3});
  if (o.emb !== false) s += embleme(f, cx, y0 + hf*.62, hf*.3, {c, a, sombre:o.sombre, g, encre:g, cadre:'nu', ff:F.bodoni});
  return s; }
carte('Portique', ['avocat', 'conseil', 'btp', 'medical'], '#17243A|#BFA06A', F.bodoni, {fam:'Ivoire & encre',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, 30, H), d = dyN();
    let col = `<rect x="4.4" y="7.2" width="17.6" height=".7" fill="${g.url}"/><rect x="5" y="8.4" width="16.4" height=".35" fill="${g.url}"/>`;
    for (let i = 0; i < 3; i++) col += colonne(6 + i*5.3, 9.4, 45.6, 3, g.url);
    col += `<rect x="4.4" y="45.6" width="17.6" height=".6" fill="${g.url}"/><rect x="3.6" y="46.6" width="19.2" height=".6" fill="${g.url}"/>`;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + col
      + T(28, 12.4, f.societe, 1.42, {ff:F.tenor, caps:true, ls:.9, fill:p.orP, max:51})
      + T(28, 21.4, f.nom, 4.3, {ff:F.bodoni, w:500, fill:p.encre, max:51})
      + T(28, 25.9 + d, f.fonction, 2.55, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:51})
      + coords(f, 28, 46.6, {haut:true, pas:3.3, s:1.78, fill:p.encre2, max:51, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + portique(Z.W/2, v ? 14 : 7.6, v ? 40 : 46, v ? 34 : 21, v ? 4 : 6, g.url, f, c, a, {sombre:true, frise:f.societe, fill:p.surC})
      + T(Z.W/2, v ? 74.5 : 50.6, f.site || f.email, 1.6, {ls:.25, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 40), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + portique(X, 7, 30, 17, 4, g.url, f, c, a, {emb:true})
      + T(X, 46.5, f.nom, 3.9, {ff:F.bodoni, w:500, al:'c', fill:p.encre, max:47}) + T(X, 51 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.4, {al:'c', haut:true, pas:3.3, s:1.68, fill:p.encre2, max:47}); },
  mat:matIvoire});

/* ===================== 3. MARBRES ===================== */
/* hasard reproductible : le même marbre à chaque affichage */
function alea(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function lisse(P){ let d = `M${r2(P[0][0])} ${r2(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    d += `C${r2(p1[0] + (p2[0] - p0[0])/6)} ${r2(p1[1] + (p2[1] - p0[1])/6)} ${r2(p2[0] - (p3[0] - p1[0])/6)} ${r2(p2[1] - (p3[1] - p1[1])/6)} ${r2(p2[0])} ${r2(p2[1])}`; }
  return d; }
/* marbre vectoriel : nuages doux, veines sinueuses d'épaisseur variable, quelques veines d'or */
function marbre(x, y, w, h, o){
  const R = alea(o.seed || 7), a0 = (o.angle ?? 28) * Math.PI/180, vs = [];
  let s = aplat(o.fond, w, h, x, y);
  for (let i = 0; i < (o.nuages ?? 5); i++) { const g = uid('nu'), cx = x + R()*w, cy = y + R()*h, rx = w*(.25 + R()*.45), ry = h*(.18 + R()*.3);
    s += `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${o.nuage}" stop-opacity="${r2(.45 + R()*.35)}"/><stop offset="1" stop-color="${o.nuage}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" transform="rotate(${r2(a0*180/Math.PI + (R() - .5)*30)} ${r2(cx)} ${r2(cy)})" fill="url(#${g})"/>`; }
  const veine = (px, py, ang, L, e, col, op, prof) => { const pts = [[px, py]], nb = Math.round(L/1.7);
    for (let i = 0; i < nb; i++) { ang += (R() - .5)*.55 + (a0 - ang)*.07; const st = 1.1 + R()*1.5; px += Math.cos(ang)*st; py += Math.sin(ang)*st; pts.push([px, py]);
      if (prof < 2 && R() < .045) veine(px, py, ang + (R() < .5 ? -1 : 1)*(.35 + R()*.6), L*(.2 + R()*.3), e*.55, col, op*.85, prof + 1); }
    for (let k = 0; k < pts.length - 1; k += 4) { const seg = pts.slice(k, k + 5); if (seg.length > 1) vs.push(`<path d="${lisse(seg)}" fill="none" stroke="${col}" stroke-width="${r2(Math.max(.07, e*(.45 + R()*1.1)))}" stroke-opacity="${r2(op)}" stroke-linecap="round"/>`); } };
  for (let i = 0; i < (o.nb ?? 7); i++) { const bord = R() < .5, sx = bord ? x - 4 : x + R()*w*.85, sy = bord ? y + R()*h : y - 4, or = o.or && R() < (o.pOr ?? .28);
    veine(sx, sy, a0 + (R() - .5)*.7, (w + h)*(.55 + R()*.6), or ? (o.eOr || .2) + R()*.16 : .07 + R()*R()*.42, or ? o.or : (R() < .3 ? (o.veine2 || o.veine) : o.veine), or ? .92 : .28 + R()*.45, 0); }
  return clip(rectP(x, y, w, h), s + vs.join('')); }
const halo = (cx, cy, rx, ry, col, op=.85) => { const g = uid('ha');
  return `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset=".6" stop-color="${col}" stop-opacity="${r2(op*.75)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}" fill="url(#${g})"/>`; };
const MB = {fond:'#F3F1EC', nuage:'#DCD8CF', veine:'#9C978E', veine2:'#C7C2B8'};
const MN = (c) => ({fond:fonce(c, .15), nuage:clair(c, .12), veine:'#E9E4D9', veine2:clair(c, .38), nb:8});
/* voile : rend une zone calme sous le texte (dégradé de la couleur vers le transparent) */
const voile = (c, x1, x2, w, h, op=.86, vert) => { const g = uid('vo');
  return `<defs><linearGradient id="${g}" x1="${vert ? 0 : x1}" y1="${vert ? x1 : 0}" x2="${vert ? 0 : x2}" y2="${vert ? x2 : 0}"><stop offset="0" stop-color="${c}" stop-opacity="${op}"/><stop offset=".55" stop-color="${c}" stop-opacity="${r2(op*.6)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><rect width="${r2(w)}" height="${r2(h)}" fill="url(#${g})"/>`; };
carte('Carrare', ['beaute', 'medical', 'commerce', 'conseil'], '#23262C|#C2A167', F.italiana, {fam:'Marbres',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), bh = 7.9 + 3.4*kp(), yb = H - bh;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, W, yb, {...MB, or:g.url, seed:11}) + halo(W/2, 21.5, 44, 15, MB.fond, .9) + aplat(c, W, bh, 0, yb) + ligne(0, yb + .25, W, yb + .25, g.url, .5)
      + T(W/2, 10.8, f.societe, 1.42, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.encre, max:66})
      + T(W/2, 22.4, f.nom, 4.1, {ff:F.italiana, caps:true, ls:.6, al:'c', fill:p.encre, max:72})
      + sepLos(W/2, 25.9 + d, 14, g.url, .22, .55) + T(W/2, 30.2 + d, f.fonction, 1.52, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:p.orP, max:64})
      + rangee(f, ['tel', 'email'], W/2, H - 4 - 3.4*kp(), {al:'c', s:1.68, w:400, fill:p.surC, sep:p.orG, max:75})
      + rangee(f, ['site', 'adresse'], W/2, H - 4, {al:'c', s:1.68, w:400, fill:p.surC, sep:p.orG, max:75}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 12 : 10.2, cy = v ? 34 : 21.6;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, Z.W, Z.H, {...MB, or:g.url, seed:v ? 31 : 23}) + halo(Z.W/2, cy + R + 9, Z.W*.5, 8, MB.fond, .9) + cercle(Z.W/2, cy, R + .9, g.url, .5, c) + cercle(Z.W/2, cy, R - .3, g.url, .16)
      + embleme(f, Z.W/2, cy, R*.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.italiana})
      + T2(Z.W/2, cy + R + (v ? 9 : 8), f.societe, v ? 2.4 : 2.5, {ff:F.italiana, caps:true, ls:.7, al:'c', fill:p.encre, max:Z.W - 14}, 3.3)
      + T(Z.W/2, cy + R + (v ? 15.6 : 12.4) + apres(), f.site || f.email, 1.58, {ls:.2, w:400, al:'c', fill:p.encre2, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), n = CLES.filter(k => f[k]).length, bh = 7.2 + Math.max(1, n - 1)*3.25*kp(), yb = VH - bh;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, VW, yb, {...MB, or:g.url, seed:13, angle:58}) + halo(VW/2, 32, 30, 17, MB.fond, .9) + aplat(c, VW, bh, 0, yb) + ligne(0, yb + .25, VW, yb + .25, g.url, .5)
      + T(X, 14, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.encre, max:46})
      + T(X, 33, f.nom, 3.7, {ff:F.italiana, caps:true, ls:.4, al:'c', fill:p.encre, max:47}) + sepLos(X, 36.6 + d, 12, g.url, .22, .5)
      + T(X, 41 + d, f.fonction, 1.48, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:46})
      + coords(f, X, VH - 4.2, {al:'c', haut:true, pas:3.25, s:1.66, w:400, fill:p.surC, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + marbre(x, y, w, h, {...MB, or:g.url, seed:41, nb:Math.round(4 + w/30)}); }});

carte('Nero', ['avocat', 'auto', 'conseil', 'btp'], '#151517|#C9A45C', F.bodoni, {fam:'Marbres',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + marbre(0, 0, W, H, {...MN(c), or:g.url, seed:5, pOr:.35, angle:-24}) + voile(fonce(c, .15), 0, .72, W, H, .9)
      + T(7, 10.8, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.9, fill:p.orS, max:46})
      + T(7, 20.2, f.nom, 4.6, {ff:F.bodoni, w:500, fill:p.surC, max:46}) + T(7, 25 + d, f.fonction, 1.55, {ff:F.tenor, caps:true, ls:.55, fill:p.orS, max:46})
      + ligne(7, 28.6 + d, 19, 28.6 + d, g.url, .4) + coords(f, 7, 48.3, {haut:true, pas:3.3, s:1.76, w:400, fill:p.surC2, max:46, etiq:{fill:p.orS}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = Z.H/2 + (v ? 6 : 4), bh = v ? 11 : 8.6;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, Z.W, Z.H, {...MN(c), or:g.url, seed:v ? 17 : 9, pOr:.35, angle:v ? 60 : -24})
      + embleme(f, Z.W/2, cy - bh/2 - (v ? 11 : 8.4), v ? 6 : 4.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.bodoni})
      + aplat(g.url, Z.W, bh, 0, cy - bh/2) + T2(Z.W/2, cy + .9, f.societe, v ? 2.2 : 2.45, {ff:F.bodoni, w:600, caps:true, ls:.8, al:'c', fill:lum(a) > .2 ? lisible(fonce(c, .4), a, 5.5) : '#FFFFFF', max:Z.W - 12}, 2.9)
      + T(Z.W/2, cy + bh/2 + 5.4 + apres(), f.site || f.email, 1.6, {ls:.2, w:400, al:'c', fill:p.surC2, max:Z.W - 12}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), d = dyN();
    return `<defs>${g.defs}</defs>` + marbre(0, 0, VW, VH, {...MN(c), or:g.url, seed:27, pOr:.35, angle:62}) + voile(fonce(c, .15), 1, .25, VW, VH, .92, true)
      + T(6, 49, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.8, fill:p.orS, max:44})
      + T(6, 57 - d, f.nom, 4.2, {ff:F.bodoni, w:500, fill:p.surC, max:44}) + T(6, 61.4, f.fonction, 1.5, {ff:F.tenor, caps:true, ls:.45, fill:p.orS, max:44})
      + coords(f, 6, 80, {haut:true, pas:3.2, s:1.7, w:400, fill:p.surC2, max:44}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + marbre(x, y, w, h, {...MN(c), or:g.url, seed:19, pOr:.35, angle:-20, nb:Math.round(4 + w/30)}); }});

const MV = (c) => ({fond:c, nuage:clair(c, .16), veine:clair(c, .55), veine2:'#F1EEE6', nb:9, angle:34});
carte('Verde', ['agriculture', 'restaurant', 'conseil', 'commerce'], '#0F3B2F|#CDAE68', F.bodoni, {fam:'Marbres',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), pw = 51;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, W, H, {...MV(c), or:g.url, seed:3, pOr:.25}) + aplat(c, pw, H) + ligne(pw + .3, 0, pw + .3, H, g.url, .6) + ligne(pw + 1.5, 0, pw + 1.5, H, g.url, .18)
      + T(6.5, 11, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orS, max:40})
      + T(6.5, 20.4, f.nom, 4.3, {ff:F.bodoni, w:500, fill:p.surC, max:40}) + T(6.5, 24.9 + d, f.fonction, 2.45, {ff:F.cormorant, w:500, it:true, fill:p.orS, max:40})
      + coords(f, 6.5, 48.2, {haut:true, pas:3.25, s:1.7, w:400, fill:p.surC2, max:40}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, w = v ? 39 : 52, h = v ? 46 : 31, x0 = (Z.W - w)/2, y0 = (Z.H - h)/2;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, Z.W, Z.H, {...MV(c), or:g.url, seed:v ? 29 : 37, pOr:.3, angle:v ? 64 : 30}) + aplat(c, w, h, x0, y0)
      + `<rect x="${r2(x0 + 1.2)}" y="${r2(y0 + 1.2)}" width="${r2(w - 2.4)}" height="${r2(h - 2.4)}" fill="none" stroke="${g.url}" stroke-width=".3"/>`
      + embleme(f, Z.W/2, y0 + h*.36, v ? 7 : 5.4, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'double', ff:F.bodoni})
      + T2(Z.W/2, y0 + h*(v ? .72 : .75), f.societe, v ? 2.1 : 2.3, {ff:F.bodoni, w:500, caps:true, ls:.7, al:'c', fill:p.surC, max:w - 8}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), d = dyN(), ph = 52;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, VW, VH, {...MV(c), or:g.url, seed:43, pOr:.25, angle:60}) + aplat(c, VW, ph, 0, VH - ph) + ligne(0, VH - ph - .3, VW, VH - ph - .3, g.url, .6) + ligne(0, VH - ph - 1.5, VW, VH - ph - 1.5, g.url, .18)
      + T(6, VH - ph + 10, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.8, fill:p.orS, max:44})
      + T(6, VH - ph + 18.6, f.nom, 4, {ff:F.bodoni, w:500, fill:p.surC, max:44}) + T(6, VH - ph + 23 + d, f.fonction, 2.3, {ff:F.cormorant, w:500, it:true, fill:p.orS, max:44})
      + coords(f, 6, VH - 5, {haut:true, pas:3.25, s:1.68, w:400, fill:p.surC2, max:44}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + marbre(x, y, w, h, {...MV(c), or:g.url, seed:53, nb:Math.round(4 + w/30)}); }});

/* arche : rectangle au sommet en plein cintre */
const archeP = (x, y, w, h) => `M${r2(x)} ${r2(y + h)}V${r2(y + w/2)}A${r2(w/2)} ${r2(w/2)} 0 0 1 ${r2(x + w)} ${r2(y + w/2)}V${r2(y + h)}Z`;
function archeMarbre(x, y, w, h, c, a, g, seed){ const e = 1.25;
  return clip(`<path d="${archeP(x, y, w, h)}"/>`, marbre(x, y, w, h, {fond:'#F2F0EB', nuage:'#DDD9D0', veine:melange(c, '#ffffff', .45), veine2:'#BDB8AE', or:g, seed, angle:62, pOr:.3}))
    + `<path d="${archeP(x - e, y - e, w + 2*e, h + e)}" fill="none" stroke="${g}" stroke-width=".38"/><path d="${archeP(x, y, w, h)}" fill="none" stroke="${g}" stroke-width=".14"/>`; }
carte('Arche de marbre', ['beaute', 'medical', 'conseil', 'restaurant'], '#28303A|#BF9E62', F.gilda, {fam:'Marbres',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + archeMarbre(7, 7, 22, 41.5, c, a, g.url, 61)
      + T(36, 12.2, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:43})
      + T(36, 21.2, f.nom, 4.3, {ff:F.gilda, fill:p.encre, max:43}) + T(36, 25.7 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:43})
      + coords(f, 36, 47.4, {haut:true, pas:3.25, s:1.72, fill:p.encre2, max:43}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, w = v ? 27 : 21, h = v ? 47 : 33, x0 = (Z.W - w)/2, y0 = v ? 9 : 6.2;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + archeMarbre(x0, y0, w, h, c, a, g.url, v ? 67 : 71)
      + embleme(f, Z.W/2, y0 + h*.6, w*.24, {c, a, encre:c, cadre:'nu', ff:F.gilda})
      + T2(Z.W/2, y0 + h + (v ? 9.5 : 6.8), f.societe, v ? 2.3 : 2.2, {ff:F.gilda, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14}, 3.1)
      + T(Z.W/2, y0 + h + (v ? 16 : 10.8) + apres(), f.site || f.email, 1.55, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + archeMarbre(15, 7, 25, 33, c, a, g.url, 73)
      + T(X, 49, f.nom, 4, {ff:F.gilda, al:'c', fill:p.encre, max:47}) + T(X, 53.4 + d, f.fonction, 2.3, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.5, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h), p = P(c, a); return `<defs>${g.defs}</defs>` + aplat(p.ivoire, w, h, x, y) + archeMarbre(x + w - h*.75 - 4, y + 1.5, h*.75, h - 1.5, c, a, g.url, 79); }});

carte('Rosé', ['beaute', 'commerce', 'restaurant', 'medical'], '#3D2433|#C9967E', F.italiana, {fam:'Marbres',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 46.2, fond = melange(a, '#ffffff', .84);
    return `<defs>${g.defs}</defs>` + marbre(0, 0, W, H, {fond, nuage:melange(a, '#ffffff', .62), veine:'#FFFFFF', veine2:melange(a, '#ffffff', .35), or:g.url, seed:7, pOr:.4, angle:22})
      + halo(W/2, 24, 44, 13, fond, .9) + halo(W/2, 44, 46, 8, fond, .9)
      + `<rect x="3.6" y="3.6" width="${W - 7.2}" height="${H - 7.2}" fill="none" stroke="${g.url}" stroke-width=".22"/>`
      + embleme(f, W/2, 11.8, 3.9, {c, a, g:g.url, encre:lisible(fonce(a, .35), fond, 3.2), cadre:'simple', ff:F.italiana})
      + T(W/2, 24.4, f.nom, 4.1, {ff:F.italiana, caps:true, ls:.6, al:'c', fill:p.encre, max:70})
      + T(W/2, 29.2 + d, f.fonction, 2.6, {ff:F.cormorant, w:500, it:true, al:'c', fill:lisible(fonce(a, .42), fond, 4.6), max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.45*kp(), {al:'c', s:1.7, fill:p.encre, sep:g.url, max:70})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.7, fill:p.encre, sep:g.url, max:70}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, fond = melange(a, '#ffffff', .84), cy = Z.H/2;
    return `<defs>${g.defs}</defs>` + marbre(0, 0, Z.W, Z.H, {fond, nuage:melange(a, '#ffffff', .62), veine:'#FFFFFF', veine2:melange(a, '#ffffff', .35), or:g.url, seed:v ? 47 : 19, pOr:.4, angle:v ? 60 : 22}) + halo(Z.W/2, cy + 3, Z.W*.55, 12, fond, .9)
      + T2(Z.W/2, cy, f.societe, v ? 3 : 3.5, {ff:F.italiana, caps:true, ls:.8, al:'c', fill:p.encre, max:Z.W - 14}, 4.4)
      + sepLos(Z.W/2, cy + (v ? 6.5 : 5.6), 16, g.url, .22, .55) + T(Z.W/2, cy + (v ? 11.4 : 10.2), f.site || f.email, 1.58, {ls:.2, al:'c', fill:p.encre, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), fond = melange(a, '#ffffff', .84);
    return `<defs>${g.defs}</defs>` + marbre(0, 0, VW, VH, {fond, nuage:melange(a, '#ffffff', .62), veine:'#FFFFFF', veine2:melange(a, '#ffffff', .35), or:g.url, seed:59, pOr:.4, angle:64})
      + halo(VW/2, 37, 30, 12, fond, .9) + halo(VW/2, 71, 30, 10, fond, .9)
      + `<rect x="3.6" y="3.6" width="${VW - 7.2}" height="${VH - 7.2}" fill="none" stroke="${g.url}" stroke-width=".22"/>`
      + embleme(f, X, 17, 4.6, {c, a, g:g.url, encre:lisible(fonce(a, .35), fond, 3.2), cadre:'simple', ff:F.italiana})
      + T(X, 36, f.nom, 3.6, {ff:F.italiana, caps:true, ls:.45, al:'c', fill:p.encre, max:44}) + T(X, 40.6 + d, f.fonction, 2.4, {ff:F.cormorant, w:500, it:true, al:'c', fill:lisible(fonce(a, .42), fond, 4.6), max:44})
      + coords(f, X, 76, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre, max:44}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + marbre(x, y, w, h, {fond:melange(a, '#ffffff', .84), nuage:melange(a, '#ffffff', .62), veine:'#FFFFFF', veine2:melange(a, '#ffffff', .35), or:g.url, seed:83, pOr:.4, nb:Math.round(4 + w/30)}); }});

/* ===================== 4. VELOURS & ART DÉCO ===================== */
/* frise de ziggurats (pyramides à degrés) entre deux filets */
function ziggurats(x, y, w, h, g, pas=7.2){ let s = ligne(x, y, x + w, y, g, .3) + ligne(x, y + h, x + w, y + h, g, .3) + ligne(x, y + .9, x + w, y + .9, g, .12) + ligne(x, y + h - .9, x + w, y + h - .9, g, .12);
  const b = y + h - 1.7, st = (h - 3.6)/3, hw = [pas/2 - .5, pas/2 - .5 - pas*.13, pas/2 - .5 - pas*.26];
  for (let cx = x + pas/2; cx < x + w + pas; cx += pas) {
    s += `<path d="M${r2(cx - hw[0])} ${r2(b)}V${r2(b - st)}H${r2(cx - hw[1])}V${r2(b - 2*st)}H${r2(cx - hw[2])}V${r2(b - 3*st)}H${r2(cx + hw[2])}V${r2(b - 2*st)}H${r2(cx + hw[1])}V${r2(b - st)}H${r2(cx + hw[0])}V${r2(b)}" fill="none" stroke="${g}" stroke-width=".2"/>`
      + ligne(cx, b - 3*st - .4, cx, y + 1.3, g, .14) + los(cx + pas/2, b - st*.9, .42, g); }
  return clip(rectP(x, y, w, h + .3), s); }
function diamantDeco(cx, cy, R, g, c){ let s = '';
  [1, .8, .6, .42].forEach((k, i) => { const r = R*k; s += `<path d="M${r2(cx)} ${r2(cy - r)}L${r2(cx + r*.78)} ${r2(cy)}L${r2(cx)} ${r2(cy + r)}L${r2(cx - r*.78)} ${r2(cy)}Z" fill="${i === 3 ? c : 'none'}" stroke="${g}" stroke-width="${i ? .18 : .34}"/>`; });
  for (let i = 0; i < 24; i++) { const t = i/24*2*Math.PI, ex = Math.cos(t), ey = Math.sin(t), k = 1/(Math.abs(ex)/.78 + Math.abs(ey));
    s += ligne(cx + ex*R*.6*k, cy + ey*R*.6*k, cx + ex*R*.8*k, cy + ey*R*.8*k, g, .13); }
  return s; }
carte('Émeraude déco', ['restaurant', 'beaute', 'commerce', 'agriculture'], '#0B3D2E|#CFAE63', F.marcellus, {fam:'Velours & Art déco',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 47.6;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cy:.6}) + ziggurats(-1, 3.6, W + 2, 8.6, g.url)
      + T(W/2, 24.6, f.nom, 3.5, {ff:F.marcellus, caps:true, ls:.85, al:'c', fill:p.surC, max:70})
      + sepLos(W/2, 28.2 + d, 16, g.url, .2, .55) + T(W/2, 32.6 + d, f.fonction, 1.6, {ff:F.tenor, caps:true, ls:.65, al:'c', fill:p.orS, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.5*kp(), {al:'c', s:1.72, w:400, fill:p.surC2, sep:p.orG, max:74})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.72, w:400, fill:p.surC2, sep:p.orG, max:74}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 21 : 17, cy = v ? 34 : 22;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + (v ? ziggurats(-1, 3.4, Z.W + 2, 7, g.url, 6.4) : '') + diamantDeco(Z.W/2, cy, R, g.url, c)
      + embleme(f, Z.W/2, cy, R*.24, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.marcellus})
      + T2(Z.W/2, cy + R + (v ? 9.5 : 7.4), f.societe, v ? 2.3 : 2.4, {ff:F.marcellus, caps:true, ls:.8, al:'c', fill:p.surC, max:Z.W - 14}, 3.2)
      + (v ? T(Z.W/2, cy + R + 16 + apres(), f.site || f.email, 1.58, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}) : ''); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.6}) + ziggurats(-1, 3.4, VW + 2, 7.4, g.url, 6.4)
      + embleme(f, X, 22, 4.4, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'losange', ff:F.marcellus})
      + T(X, 37.5, f.nom, 3.2, {ff:F.marcellus, caps:true, ls:.6, al:'c', fill:p.surC, max:47}) + sepLos(X, 41 + d, 14, g.url, .2, .5)
      + T(X, 45.4 + d, f.fonction, 1.52, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orS, max:47})
      + coords(f, X, 77.2, {al:'c', haut:true, pas:3.3, s:1.68, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + ziggurats(x, y + h*.15, w, h*.7, g.url, Math.max(6, h*.85)); }});

/* soleil rayonnant : rayons en pointes qui s'effacent (dégradé radial) */
function soleil(cx, cy, R, a0, a1, nb, col, op=.6){ const gid = uid('so');
  let s = `<defs><radialGradient id="${gid}" gradientUnits="userSpaceOnUse" cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(R)}"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset=".55" stop-color="${col}" stop-opacity="${r2(op*.45)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>`, d = '';
  for (let i = 0; i < nb; i++) { const t0 = a0 + (a1 - a0)*i/nb, t1 = t0 + (a1 - a0)/nb*.42;
    d += `M${r2(cx)} ${r2(cy)}L${r2(cx + R*Math.cos(t0))} ${r2(cy + R*Math.sin(t0))}L${r2(cx + R*Math.cos(t1))} ${r2(cy + R*Math.sin(t1))}Z`; }
  return s + `<path d="${d}" fill="url(#${gid})"/>`; }
carte('Rayonnement', ['restaurant', 'commerce', 'beaute', 'conseil'], '#4A0F1F|#D6A66A', F.bodoni, {fam:'Velours & Art déco',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 20, 30, H), d = dyN(), xr = W - 6.5;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.2, cy:.9}) + soleil(0, H, 33, -Math.PI/2, 0, 22, clair(a, .1), .55)
      + `<path d="M0 ${r2(H - 8.5)}A8.5 8.5 0 0 1 8.5 ${H}H0Z" fill="${g.url}"/><path d="M0 ${r2(H - 10.4)}A10.4 10.4 0 0 1 10.4 ${H}" fill="none" stroke="${g.url}" stroke-width=".22"/>`
      + T(xr, 11, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, al:'d', fill:p.orS, max:48})
      + T(xr, 20, f.nom, 4.5, {ff:F.bodoni, w:500, al:'d', fill:p.surC, max:50}) + T(xr, 24.7 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, al:'d', fill:p.orS, max:48})
      + coords(f, xr, 48, {al:'d', haut:true, pas:3.25, s:1.72, w:400, fill:p.surC2, max:45}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 36 : 22.5, R = v ? 8 : 7;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + soleil(Z.W/2, cy, v ? 46 : 40, 0, 2*Math.PI, 48, clair(a, .1), .5)
      + halo(Z.W/2, cy + R + (v ? 15 : 12.6), Z.W*.46, v ? 9 : 7.4, c, .96) + cercle(Z.W/2, cy, R + 1.2, g.url, .45, c) + cercle(Z.W/2, cy, R, g.url, .15)
      + embleme(f, Z.W/2, cy, R*.72, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.bodoni})
      + T2(Z.W/2, cy + R + (v ? 12 : 10.6), f.societe, v ? 2.4 : 2.5, {ff:F.bodoni, w:500, caps:true, ls:.8, al:'c', fill:p.surC, max:Z.W - 14}, 3.2)
      + T(Z.W/2, cy + R + (v ? 18.4 : 14.8) + apres(), f.site || f.email, 1.6, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 50, 30, VH), d = dyN(), xr = VW - 5.5;
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cx:.2, cy:.9}) + soleil(0, VH, 32, -Math.PI/2, 0, 20, clair(a, .1), .55)
      + `<path d="M0 ${r2(VH - 8.5)}A8.5 8.5 0 0 1 8.5 ${VH}H0Z" fill="${g.url}"/><path d="M0 ${r2(VH - 10.4)}A10.4 10.4 0 0 1 10.4 ${VH}" fill="none" stroke="${g.url}" stroke-width=".22"/>`
      + T(xr, 13, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.8, al:'d', fill:p.orS, max:44})
      + T(xr, 22, f.nom, 4.1, {ff:F.bodoni, w:500, al:'d', fill:p.surC, max:44}) + T(xr, 26.4 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'d', fill:p.orS, max:44})
      + coords(f, xr, 34 + d, {al:'d', pas:3.25, s:1.68, w:400, fill:p.surC2, max:44}); },
  mat:(c, a, x, y, w, h) => aplat(c, w, h, x, y) + clip(rectP(x, y, w, h), soleil(x, y + h, Math.max(w, h)*.9, -Math.PI/2, 0, 36, clair(a, .1), .5))});

/* arcs emboîtés (quart de cercle), bandes d'or et de couleur */
function arcsCoin(cx, cy, R, nb, g, sx=-1, sy=-1){ let s = '';
  for (let i = 0; i < nb; i++) { const r = R - i*(R/nb); s += `<path d="M${r2(cx + sx*r)} ${r2(cy)}A${r2(r)} ${r2(r)} 0 0 ${sx*sy > 0 ? 1 : 0} ${r2(cx)} ${r2(cy + sy*r)}" fill="none" stroke="${g}" stroke-width="${r2(R/nb*.42)}"/>`; }
  return s; }
const archeO = (cx, yb, w, h) => `M${r2(cx - w/2)} ${r2(yb)}V${r2(yb - h + w/2)}A${r2(w/2)} ${r2(w/2)} 0 0 1 ${r2(cx + w/2)} ${r2(yb - h + w/2)}V${r2(yb)}`;
carte('Arcs', ['informatique', 'conseil', 'btp', 'transport'], '#0E1E3D|#C9A45C', F.tenor, {fam:'Velours & Art déco',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 50, 20, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.25, cy:.3}) + arcsCoin(W, H, 29, 6, g.url)
      + T(7, 15.2, f.nom, 3.2, {ff:F.tenor, caps:true, ls:.7, fill:p.surC, max:56})
      + T(7, 19.8 + d, f.fonction, 1.6, {caps:true, w:500, ls:.55, fill:p.orS, max:50}) + ligne(7, 23.4 + d, 15, 23.4 + d, g.url, .4)
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.72, w:400, fill:p.surC2, max:45, etiq:{fill:p.orS, ff:F.tenor}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, yb = v ? 52 : 38, w0 = v ? 34 : 30, h0 = v ? 42 : 31; let s = '';
    for (let i = 0; i < 4; i++) s += `<path d="${archeO(Z.W/2, yb, w0 - i*5.4, h0 - i*5.4)}" fill="none" stroke="${g.url}" stroke-width="${i ? .22 : .42}"/>`;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + s + ligne(Z.W/2 - w0/2 - 3, yb, Z.W/2 + w0/2 + 3, yb, g.url, .4)
      + embleme(f, Z.W/2, yb - (v ? 12 : 9.4), v ? 4.6 : 3.8, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.tenor})
      + T2(Z.W/2, yb + (v ? 9 : 6.6), f.societe, v ? 2.1 : 2.05, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:Z.W - 14}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 20, 50, VW, VH), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cx:.25, cy:.3}) + arcsCoin(VW, VH, 27, 6, g.url)
      + T(6, 16, f.nom, 3, {ff:F.tenor, caps:true, ls:.55, fill:p.surC, max:44}) + T(6, 20.4 + d, f.fonction, 1.52, {caps:true, w:500, ls:.45, fill:p.orS, max:44})
      + ligne(6, 24 + d, 14, 24 + d, g.url, .4) + coords(f, 6, 31 + d, {pas:3.25, s:1.68, w:400, fill:p.surC2, max:44, etiq:{fill:p.orS, ff:F.tenor}}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + clip(rectP(x, y, w, h), arcsCoin(x + w, y + h, Math.min(h*.95, w*.4), 6, g.url)); }});

carte('Écailles', ['beaute', 'restaurant', 'commerce', 'medical'], '#2E1730|#D0A17C', F.gilda, {fam:'Velours & Art déco',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 30, W, H), d = dyN(), yb = 41.5;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cy:.3}) + ecailles(c, g.url, 7.2, -1.8, yb, W + 4, H - yb + 1, .17) + ligne(0, yb, W, yb, g.url, .5)
      + T(W/2, 9.8, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.orS, max:66})
      + T(W/2, 18.4, f.nom, 4.2, {ff:F.gilda, al:'c', fill:p.surC, max:72}) + T(W/2, 22.8 + d*.8, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orS, max:64})
      + rangee(f, ['tel', 'email'], W/2, 37.6 - 3.3*kp(), {al:'c', s:1.68, w:400, fill:p.surC2, sep:p.orG, max:74})
      + rangee(f, ['site', 'adresse'], W/2, 37.6, {al:'c', s:1.68, w:400, fill:p.surC2, sep:p.orG, max:74}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 13 : 11, cy = v ? 36 : 23;
    return `<defs>${g.defs}</defs>` + aplat(c, Z.W, Z.H) + ecailles(c, g.url, 7.2, 0, 0, Z.W, Z.H, .17) + cercle(Z.W/2, cy, R, g.url, .45, c) + cercle(Z.W/2, cy, R - 1.1, g.url, .15)
      + embleme(f, Z.W/2, cy, R*.62, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.gilda})
      + `<rect x="${r2(Z.W/2 - (v ? 21 : 27))}" y="${r2(cy + R + (v ? 3 : 2.8))}" width="${v ? 42 : 54}" height="${v ? 11 : 8}" fill="${c}"/>`
      + T2(Z.W/2, cy + R + (v ? 9.2 : 7.6), f.societe, v ? 2.1 : 2.3, {ff:F.gilda, caps:true, ls:.7, al:'c', fill:p.surC, max:v ? 38 : 50}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 50, VW, VH), X = VW/2, d = dyN(), yb = 66;
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.3}) + ecailles(c, g.url, 6.6, -1, yb, VW + 2, VH - yb + 1, .17) + ligne(0, yb, VW, yb, g.url, .5)
      + T(X, 12, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:p.orS, max:46})
      + T(X, 25, f.nom, 3.9, {ff:F.gilda, al:'c', fill:p.surC, max:47}) + T(X, 29.4 + d*.8, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orS, max:46})
      + coords(f, X, 61.4, {al:'c', haut:true, pas:3.25, s:1.66, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + ecailles(c, g.url, Math.max(6, Math.min(10, h/2.4)), x, y, w, h, .2); }});

/* arlequin : losanges ton sur ton et filets d'argent */
function arlequin(c, g, x, y, w, h, s=6.4){ const id = uid('ar'), k = s*1.35;
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${r2(s)}" height="${r2(k)}"><rect width="${r2(s)}" height="${r2(k)}" fill="${c}"/>`
    + `<path d="M${r2(s/2)} 0L${r2(s)} ${r2(k/2)}L${r2(s/2)} ${r2(k)}L0 ${r2(k/2)}Z" fill="${clair(c, .07)}"/><path d="M0 0L${r2(s)} ${r2(k)}M${r2(s)} 0L0 ${r2(k)}" stroke="${g}" stroke-width=".13"/></pattern></defs>`
    + `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Arlequin', ['avocat', 'conseil', 'informatique', 'auto'], '#10245A|#C3C9D3', F.cinzel, {fam:'Velours & Art déco',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y0 = 12.5, bh = 30.5 + d;
    return `<defs>${g.defs}</defs>` + arlequin(c, g.url, 0, 0, W, H) + aplat(c, W, bh, 0, y0) + ligne(0, y0, W, y0, g.url, .45) + ligne(0, y0 + bh, W, y0 + bh, g.url, .45)
      + ligne(0, y0 + 1.1, W, y0 + 1.1, g.url, .14) + ligne(0, y0 + bh - 1.1, W, y0 + bh - 1.1, g.url, .14)
      + T(W/2, y0 + 9.4, f.nom, 3.3, {ff:F.cinzel, caps:true, ls:.7, al:'c', fill:p.surC, max:72})
      + T(W/2, y0 + 13.6 + d*.5, f.fonction, 1.55, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:p.orS, max:66})
      + rangee(f, ['tel', 'email'], W/2, y0 + 21 + d*.6, {al:'c', s:1.7, w:400, fill:p.surC2, sep:p.orG, max:74})
      + rangee(f, ['site', 'adresse'], W/2, y0 + 21 + d*.6 + 3.4*kp(), {al:'c', s:1.7, w:400, fill:p.surC2, sep:p.orG, max:74}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 15 : 12.5, cy = v ? 34 : 22;
    const los2 = (r, e, fill) => `<path d="M${r2(Z.W/2)} ${r2(cy - r)}L${r2(Z.W/2 + r*.82)} ${r2(cy)}L${r2(Z.W/2)} ${r2(cy + r)}L${r2(Z.W/2 - r*.82)} ${r2(cy)}Z" fill="${fill}" stroke="${g.url}" stroke-width="${e}"/>`;
    return `<defs>${g.defs}</defs>` + arlequin(c, g.url, 0, 0, Z.W, Z.H) + los2(R, .42, c) + los2(R - 1.3, .15, 'none')
      + embleme(f, Z.W/2, cy, R*.42, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cinzel})
      + aplat(c, Z.W, v ? 12 : 9, 0, cy + R + (v ? 4 : 3)) + ligne(0, cy + R + (v ? 4 : 3), Z.W, cy + R + (v ? 4 : 3), g.url, .35) + ligne(0, cy + R + (v ? 16 : 12), Z.W, cy + R + (v ? 16 : 12), g.url, .35)
      + T2(Z.W/2, cy + R + (v ? 10.6 : 8.2), f.societe, v ? 2.1 : 2.3, {ff:F.cinzel, caps:true, ls:.6, al:'c', fill:p.surC, max:Z.W - 12}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), y0 = 21, bh = 46 + d*2;
    return `<defs>${g.defs}</defs>` + arlequin(c, g.url, 0, 0, VW, VH) + aplat(c, VW, bh, 0, y0) + ligne(0, y0, VW, y0, g.url, .45) + ligne(0, y0 + bh, VW, y0 + bh, g.url, .45)
      + T(X, y0 + 9, f.nom, 3, {ff:F.cinzel, caps:true, ls:.5, al:'c', fill:p.surC, max:47}) + T(X, y0 + 13.2 + d*.5, f.fonction, 1.48, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orS, max:46})
      + los(X, y0 + 17.6 + d*.6, .55, g.url) + coords(f, X, y0 + bh - 4.6, {al:'c', haut:true, pas:3.25, s:1.66, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + arlequin(c, g.url, x, y, w, h, Math.max(5, h/3)); }});

/* ===================== 5. HÉRITAGE TUNISIEN ===================== */
/* étoile à huit branches (khatam : deux carrés croisés) */
const etoile8 = (cx, cy, R, k=.7654, rot=0) => { let d = ''; for (let i = 0; i < 16; i++) { const r = i % 2 ? R*k : R, t = -Math.PI/2 + rot + i*Math.PI/8; d += (i ? 'L' : 'M') + r2(cx + r*Math.cos(t)) + ' ' + r2(cy + r*Math.sin(t)); } return d + 'Z'; };
/* zellige : étoiles à huit branches et rosaces aux croisements */
function zellige(c, g, x, y, w, h, s=9, ox=x, oy=y){ const id = uid('zl'), R = s/2;
  const ros = (cx, cy) => `<path d="${etoile8(cx, cy, s*.2, .7654, Math.PI/8)}" fill="none" stroke="${g}" stroke-width=".15"/>` + cercle(cx, cy, s*.05, null, 0, g);
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(ox)}" y="${r2(oy)}" width="${r2(s)}" height="${r2(s)}"><rect width="${r2(s)}" height="${r2(s)}" fill="${c}"/>`
    + `<path d="${etoile8(R, R, R*.98, .7654, Math.PI/8)}" fill="none" stroke="${g}" stroke-width=".2"/><path d="${etoile8(R, R, R*.6, .7654, Math.PI/8)}" fill="none" stroke="${g}" stroke-width=".13"/>` + los(R, R, s*.06, g)
    + ros(0, 0) + ros(s, 0) + ros(0, s) + ros(s, s) + `</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
function medaillonEtoile(f, cx, cy, R, c, a, g, sombre){
  return `<path d="${etoile8(cx, cy, R, .7654, Math.PI/8)}" fill="${c}" stroke="${g}" stroke-width=".38"/><path d="${etoile8(cx, cy, R*.88, .7654, Math.PI/8)}" fill="none" stroke="${g}" stroke-width=".14"/>`
    + cercle(cx, cy, R*.6, g, .2) + embleme(f, cx, cy, R*.45, {c, a, sombre:true, g, encre:g, cadre:'nu', ff:F.gilda}); }
carte('Étoile de zellige', ['restaurant', 'commerce', 'conseil', 'medical'], '#0E2A47|#C9A45C', F.gilda, {fam:'Héritage tunisien',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.25}) + medaillonEtoile(f, 17.5, H/2, 11.5, c, a, g.url)
      + ligne(33, 9, 33, H - 9, g.url, .22) + T(38, 12, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orS, max:41})
      + T(38, 21.4, f.nom, 4.3, {ff:F.gilda, fill:p.surC, max:41}) + T(38, 25.8 + d, f.fonction, 2.45, {ff:F.cormorant, w:500, it:true, fill:p.orS, max:41})
      + coords(f, 38, 47.4, {haut:true, pas:3.25, s:1.68, w:400, fill:p.surC2, max:41}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 14 : 12, cy = v ? 34 : 22.5, bw = v ? 44 : 58;
    return `<defs>${g.defs}</defs>` + zellige(c, g.url, 0, 0, Z.W, Z.H, 9, Z.W/2 - 4.5, cy - 4.5)
      + medaillonEtoile(f, Z.W/2, cy, R, c, a, g.url)
      + aplat(c, bw, v ? 11 : 8.4, (Z.W - bw)/2, cy + R + 3) + `<rect x="${r2((Z.W - bw)/2)}" y="${r2(cy + R + 3)}" width="${bw}" height="${v ? 11 : 8.4}" fill="none" stroke="${g.url}" stroke-width=".3"/>`
      + T2(Z.W/2, cy + R + (v ? 8.9 : 7.6), f.societe, v ? 2.1 : 2.3, {ff:F.gilda, caps:true, ls:.7, al:'c', fill:p.surC, max:bw - 6}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.3}) + medaillonEtoile(f, X, 20, 11, c, a, g.url)
      + T(X, 41, f.nom, 3.9, {ff:F.gilda, al:'c', fill:p.surC, max:47}) + T(X, 45.4 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orS, max:46})
      + `<path d="${etoile8(X, 50.6 + d, 1.1, .7654, Math.PI/8)}" fill="${g.url}"/>` + coords(f, X, 77.2, {al:'c', haut:true, pas:3.25, s:1.66, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + zellige(c, g.url, x, y, w, h, Math.max(7, Math.min(12, h/2))); }});

/* porte de Sidi Bou Saïd : arc outrepassé, clous dessinant arcs, cercle et losange */
function porte(cx, yb, dw, ht, fill, g, clou, o={}){
  const phi = 25*Math.PI/180, r = dw/2/Math.cos(phi), ya = yb - ht + r, ys = ya + r*Math.sin(phi);
  const P0 = (k) => `M${r2(cx - dw/2*k)} ${r2(yb)}V${r2(ya + r*k*Math.sin(phi))}A${r2(r*k)} ${r2(r*k)} 0 1 1 ${r2(cx + dw/2*k)} ${r2(ya + r*k*Math.sin(phi))}V${r2(yb)}Z`;
  let s = (o.cadre !== false ? `<path d="${P0(1.12)}" fill="none" stroke="${g}" stroke-width=".35"/>` : '') + `<path d="${P0(1)}" fill="${fill}" stroke="${g}" stroke-width=".22"/>`;
  const pt = (x, y, rr=.3) => cercle(x, y, rr, null, 0, clou);
  for (let i = 0; i <= 16; i++) { const t = Math.PI + phi*.2 - (Math.PI + phi*.4)*i/16 + 0; s += pt(cx + r*.84*Math.cos(Math.PI - phi*.1 + (Math.PI + phi*.2)*i/16), ya - r*.84*Math.sin(Math.PI - phi*.1 + (Math.PI + phi*.2)*i/16)); }
  const rc = dw*.2, yc = ya + r*.15; for (let i = 0; i < 14; i++) { const t = i/14*2*Math.PI; s += pt(cx + rc*Math.cos(t), yc + rc*Math.sin(t), .26); }
  s += pt(cx, yc, .42);
  const yl = (ys + yb)/2 + 2.2, hl = Math.min(dw*.42, (yb - ys)*.3); for (let i = 0; i < 4; i++) { const k = i/4;
    s += pt(cx - dw*.32*(1 - k) , yl - hl*k) + pt(cx + dw*.32*(1 - k), yl - hl*k) + pt(cx - dw*.32*(1 - k), yl + hl*k) + pt(cx + dw*.32*(1 - k), yl + hl*k); }
  s += pt(cx, yl - hl) + pt(cx, yl + hl) + pt(cx, yl, .4);
  for (let y = ys + 1.5; y < yb - 1; y += 2.1) s += pt(cx - dw*.41, y, .24) + pt(cx + dw*.41, y, .24);
  return {svg:s, cy:yc}; }
carte('Porte bleue', ['restaurant', 'commerce', 'beaute', 'medical'], '#1C4F8C|#D2B470', F.cormorant, {fam:'Héritage tunisien',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, 30, H), d = dyN(), pr = porte(17, 50.5, 18, 45, c, g.url, g.url);
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + pr.svg
      + T(33, 12.2, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:46})
      + T(33, 21.8, f.nom, 5, {ff:F.cormorant, w:600, fill:p.encre, max:46}) + T(33, 26.2 + d, f.fonction, 1.5, {ff:F.tenor, caps:true, ls:.55, fill:p.orP, max:46})
      + coords(f, 33, 47.6, {haut:true, pas:3.25, s:1.72, fill:p.encre2, max:46, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, pr = porte(Z.W/2, v ? 62 : 44, v ? 26 : 20, v ? 54 : 39, fonce(c, .12), g.url, g.url);
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + pr.svg + cercle(Z.W/2, pr.cy, v ? 4.2 : 3.4, null, 0, fonce(c, .12))
      + embleme(f, Z.W/2, pr.cy, v ? 3.4 : 2.7, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T2(Z.W/2, v ? 73 : 50.4, f.societe, v ? 2.4 : 2.3, {ff:F.cormorant, w:600, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14, bas:true}, 3.2); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 45), X = VW/2, d = dyN(), pr = porte(X, 42, 17, 36, c, g.url, g.url);
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + pr.svg
      + T(X, 52, f.nom, 4.5, {ff:F.cormorant, w:600, al:'c', fill:p.encre, max:47}) + T(X, 56.4 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:46})
      + coords(f, X, 79, {al:'c', haut:true, pas:3.2, s:1.64, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); let s = `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y);
    for (let xx = x + 3; xx < x + w; xx += 3.2) s += cercle(xx, y + h - 2.2, .32, null, 0, g.url) + cercle(xx + 1.6, y + 2.2, .32, null, 0, g.url);
    return s + ligne(x, y + 3.6, x + w, y + 3.6, g.url, .25) + ligne(x, y + h - 3.6, x + w, y + h - 3.6, g.url, .25); }});

/* arcade de Kairouan : arcs outrepassés sur colonnes */
function arcade(x0, yb, w, h, nb, g, e=.22){ const aw = w/nb, phi = 30*Math.PI/180, r = aw*.42/Math.cos(phi); let s = ligne(x0 - 1, yb, x0 + w + 1, yb, g, .35) + ligne(x0 - 1, yb - h - .9, x0 + w + 1, yb - h - .9, g, .3);
  for (let i = 0; i < nb; i++) { const cx = x0 + aw*(i + .5), ya = yb - h + r + .4, ys = ya + r*Math.sin(phi), dw = aw*.84;
    s += `<path d="M${r2(cx - dw/2)} ${r2(yb)}V${r2(ys)}A${r2(r)} ${r2(r)} 0 1 1 ${r2(cx + dw/2)} ${r2(ys)}V${r2(yb)}" fill="none" stroke="${g}" stroke-width="${e}"/>`
      + `<path d="M${r2(cx - dw/2 + .8)} ${r2(yb)}V${r2(ys + .4)}A${r2(r - .8)} ${r2(r - .8)} 0 1 1 ${r2(cx + dw/2 - .8)} ${r2(ys + .4)}V${r2(yb)}" fill="none" stroke="${g}" stroke-width=".12"/>`;
    for (let k = 1; k < 12; k++) { const t = Math.PI + phi - (Math.PI + 2*phi)*k/12; s += ligne(cx + (r - .8)*Math.cos(t), ya - (r - .8)*Math.sin(t), cx + r*Math.cos(t), ya - r*Math.sin(t), g, .12); }
    if (i) s += `<rect x="${r2(x0 + aw*i - .7)}" y="${r2(ys - .7)}" width="1.4" height=".6" fill="${g}"/>`; }
  return s; }
carte('Kairouan', ['restaurant', 'conseil', 'commerce', 'agriculture'], '#3B2A20|#C9A563', F.marcellus, {fam:'Héritage tunisien',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, 20), d = dyN(), y2 = 47.6;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + arcade(4.5, 15.2, 76, 10.4, 8, g.url)
      + T(W/2, 25.8, f.nom, 3.45, {ff:F.marcellus, caps:true, ls:.75, al:'c', fill:p.encre, max:70})
      + T(W/2, 30.4 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.45*kp(), {al:'c', s:1.7, fill:p.encre2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.7, fill:p.encre2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, nb = v ? 3 : 5, w = v ? 41 : 63, yb = v ? 50 : 36;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + arcade((Z.W - w)/2, yb, w, v ? 30 : 22, nb, g.url, .3)
      + embleme(f, Z.W/2, yb - (v ? 11 : 8), v ? 4.4 : 3.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.marcellus})
      + T2(Z.W/2, yb + (v ? 10 : 7.6), f.societe, v ? 2.3 : 2.4, {ff:F.marcellus, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14}, 3.2)
      + T(Z.W/2, yb + (v ? 17 : 11.8) + apres(), f.site || f.email, 1.55, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 30), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + arcade(5, 24, 45, 16, 3, g.url)
      + T(X, 37.6, f.nom, 3.2, {ff:F.marcellus, caps:true, ls:.55, al:'c', fill:p.encre, max:47}) + T(X, 42.2 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.4, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h), p = P(c, a); return `<defs>${g.defs}</defs>` + aplat(p.ivoire, w, h, x, y) + arcade(x + 2, y + h - 1.2, w - 4, h - 3.4, Math.max(3, Math.round(w/(h*.9))), g.url); }});

/* jasmin : fleur à cinq pétales pointus, boutons et tige */
function fleurJ(cx, cy, r, trait, fond, rot=0){ let s = '';
  for (let i = 0; i < 5; i++) { const t = rot + i*2*Math.PI/5, ux = Math.cos(t), uy = Math.sin(t), vx = -uy, vy = ux, L = r, w = r*.42;
    const P1 = [cx + ux*L*.35 + vx*w, cy + uy*L*.35 + vy*w], P2 = [cx + ux*L*.9 + vx*w*.55, cy + uy*L*.9 + vy*w*.55], T0 = [cx + ux*L, cy + uy*L], Q2 = [cx + ux*L*.9 - vx*w*.55, cy + uy*L*.9 - vy*w*.55], Q1 = [cx + ux*L*.35 - vx*w, cy + uy*L*.35 - vy*w];
    s += `<path d="M${r2(cx)} ${r2(cy)}C${r2(P1[0])} ${r2(P1[1])} ${r2(P2[0])} ${r2(P2[1])} ${r2(T0[0])} ${r2(T0[1])}C${r2(Q2[0])} ${r2(Q2[1])} ${r2(Q1[0])} ${r2(Q1[1])} ${r2(cx)} ${r2(cy)}Z" fill="${fond}" stroke="${trait}" stroke-width="${r2(Math.max(.12, r*.05))}"/>`; }
  return s + cercle(cx, cy, r*.16, null, 0, trait); }
function bouton(x, y, ang, L, trait, fond){ const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux, w = L*.2;
  return `<path d="M${r2(x)} ${r2(y)}C${r2(x + ux*L*.5 + vx*w)} ${r2(y + uy*L*.5 + vy*w)} ${r2(x + ux*L*.95 + vx*w*.4)} ${r2(y + uy*L*.95 + vy*w*.4)} ${r2(x + ux*L)} ${r2(y + uy*L)}C${r2(x + ux*L*.95 - vx*w*.4)} ${r2(y + uy*L*.95 - vy*w*.4)} ${r2(x + ux*L*.5 - vx*w)} ${r2(y + uy*L*.5 - vy*w)} ${r2(x)} ${r2(y)}Z" fill="${fond}" stroke="${trait}" stroke-width=".14"/>`; }
function feuille(x, y, ang, L, fill, nerv){ const ux = Math.cos(ang), uy = Math.sin(ang), vx = -uy, vy = ux, w = L*.17;
  return `<path d="M${r2(x)} ${r2(y)}Q${r2(x + ux*L*.5 + vx*w*2)} ${r2(y + uy*L*.5 + vy*w*2)} ${r2(x + ux*L)} ${r2(y + uy*L)}Q${r2(x + ux*L*.5 - vx*w*2)} ${r2(y + uy*L*.5 - vy*w*2)} ${r2(x)} ${r2(y)}Z" fill="${fill}"/>`
    + (nerv ? ligne(x + ux*L*.12, y + uy*L*.12, x + ux*L*.82, y + uy*L*.82, nerv, .09) : ''); }
/* brin de jasmin le long d'une courbe (P0 → P3) */
function brinJasmin(P0, P1, P2, P3, trait, fond, feuilleC, R){
  const B = (t) => [0, 1].map(k => (1 - t)**3*P0[k] + 3*(1 - t)**2*t*P1[k] + 3*(1 - t)*t*t*P2[k] + t**3*P3[k]);
  let s = `<path d="M${r2(P0[0])} ${r2(P0[1])}C${r2(P1[0])} ${r2(P1[1])} ${r2(P2[0])} ${r2(P2[1])} ${r2(P3[0])} ${r2(P3[1])}" fill="none" stroke="${trait}" stroke-width=".22"/>`, fl = '';
  [.12, .3, .5, .7, .86].forEach((t, i) => { const [x, y] = B(t), [x2, y2] = B(t + .02), ang = Math.atan2(y2 - y, x2 - x), sd = i % 2 ? 1 : -1;
    s += feuille(x, y, ang + sd*.75, R*1.15, feuilleC, null);
    const fx = x + Math.cos(ang - sd*.9)*R*1.1, fy = y + Math.sin(ang - sd*.9)*R*1.1; s += ligne(x, y, fx, fy, trait, .14);
    fl += i % 3 === 1 ? bouton(fx, fy, ang - sd*.9, R*.95, trait, fond) : fleurJ(fx, fy, R*(.75 + (i % 2)*.2), trait, fond, i*.6); });
  const [xe, ye] = P3; return s + fl + fleurJ(xe, ye, R, trait, fond, .3); }
function semisJasmin(c, g, x, y, w, h, s=17){ const id = uid('ja'); let t = '';
  [[.22, .26, 1, .3], [.72, .18, .78, 1.1], [.5, .66, .95, 2], [.06, .8, .7, .7], [.92, .7, .62, 1.6]].forEach(([u, v, k, r], i) => {
    t += feuille(u*s, v*s, r + 2.4, s*.13*k, melange(c, '#ffffff', .22), null) + fleurJ(u*s, v*s, s*.12*k, g, clair(c, .92), r); });
  t += bouton(s*.36, s*.9, -1.2, s*.1, g, clair(c, .92)) + bouton(s*.84, s*.42, 2.1, s*.09, g, clair(c, .92));
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${s}" height="${s}"><rect width="${s}" height="${s}" fill="${c}"/>${t}</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Brin de jasmin', ['beaute', 'medical', 'restaurant', 'commerce'], '#0F3D3E|#C8A96B', F.italiana, {fam:'Héritage tunisien',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 50, 0, W, 40), d = dyN(), fe = clair(a, .55);
    return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', W, H) + brinJasmin([W + 2, 46], [74, 34], [80, 14], [63, 7.5], g.url, '#FFFFFF', fe, 2.6)
      + T(7, 12, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:46})
      + T(7, 22.4, f.nom, 4.3, {ff:F.italiana, caps:true, ls:.35, fill:p.encre, max:50}) + T(7, 27 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:46})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.72, fill:p.encre2, max:48}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 13 : 11, cy = v ? 36 : 23;
    return `<defs>${g.defs}</defs>` + semisJasmin(c, g.url, 0, 0, Z.W, Z.H) + cercle(Z.W/2, cy, R, g.url, .45, c) + cercle(Z.W/2, cy, R - 1.1, g.url, .15)
      + embleme(f, Z.W/2, cy, R*.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.italiana})
      + aplat(c, v ? 44 : 56, v ? 11 : 8.2, (Z.W - (v ? 44 : 56))/2, cy + R + 2.6)
      + T2(Z.W/2, cy + R + (v ? 8.6 : 7.4), f.societe, v ? 2.3 : 2.5, {ff:F.italiana, caps:true, ls:.6, al:'c', fill:p.surC, max:v ? 40 : 52}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 40), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', VW, VH) + brinJasmin([-2, 30], [14, 34], [30, 6], [44, 12], g.url, '#FFFFFF', clair(a, .55), 2.6)
      + T(X, 46, f.nom, 3.8, {ff:F.italiana, caps:true, ls:.3, al:'c', fill:p.encre, max:47}) + T(X, 50.6 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.6, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + semisJasmin(c, g.url, x, y, w, h, Math.max(13, Math.min(20, h*.8))); }});

/* rameau d'olivier : feuilles dorées alternées et olives */
function rameau(P0, P1, P2, P3, g, olive, nerv, k=1){
  const B = (t) => [0, 1].map(i => (1 - t)**3*P0[i] + 3*(1 - t)**2*t*P1[i] + 3*(1 - t)*t*t*P2[i] + t**3*P3[i]);
  let s = `<path d="M${r2(P0[0])} ${r2(P0[1])}C${r2(P1[0])} ${r2(P1[1])} ${r2(P2[0])} ${r2(P2[1])} ${r2(P3[0])} ${r2(P3[1])}" fill="none" stroke="${g}" stroke-width="${r2(.3*k)}"/>`;
  for (let i = 0; i < 11; i++) { const t = .06 + i*.087, [x, y] = B(t), [x2, y2] = B(t + .01), an = Math.atan2(y2 - y, x2 - x), sd = i % 2 ? 1 : -1, L = (4.6 + (i % 3)*.8)*k*(1 - t*.35);
    s += feuille(x, y, an + sd*.62, L, g, nerv);
    if (i % 4 === 2) s += `<ellipse cx="${r2(x + Math.cos(an - sd*1.2)*1.5*k)}" cy="${r2(y + Math.sin(an - sd*1.2)*1.5*k)}" rx="${r2(.72*k)}" ry="${r2(.98*k)}" transform="rotate(${r2(an*57.3)} ${r2(x + Math.cos(an - sd*1.2)*1.5*k)} ${r2(y + Math.sin(an - sd*1.2)*1.5*k)})" fill="${olive}"/>`; }
  const [xe, ye] = P3, [xa, ya] = B(.99); return s + feuille(xe, ye, Math.atan2(ye - ya, xe - xa), 4*k, g, nerv); }
carte('Rameau d’olivier', ['agriculture', 'avocat', 'conseil', 'restaurant'], '#2F3B24|#C2A465', F.cormorant, {fam:'Héritage tunisien',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, 30, H), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + rameau([5, 52], [3, 36], [10, 16], [19, 6], g.url, fonce(c, .05), clair(a, .45))
      + T(29, 12.4, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:50})
      + T(29, 22, f.nom, 5, {ff:F.cormorant, w:600, fill:p.encre, max:50}) + T(29, 26.4 + d, f.fonction, 1.5, {ff:F.tenor, caps:true, ls:.55, fill:p.orP, max:50})
      + coords(f, 29, 47.6, {haut:true, pas:3.25, s:1.72, fill:p.encre2, max:50, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 34 : 22, R = v ? 15 : 13;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H)
      + rameau([Z.W/2 - 1.5, cy + R + 1], [Z.W/2 - R*1.25, cy + R*.6], [Z.W/2 - R*1.25, cy - R*.7], [Z.W/2 - R*.35, cy - R*1.05], g.url, clair(a, .25), fonce(a, .3), .78)
      + rameau([Z.W/2 + 1.5, cy + R + 1], [Z.W/2 + R*1.25, cy + R*.6], [Z.W/2 + R*1.25, cy - R*.7], [Z.W/2 + R*.35, cy - R*1.05], g.url, clair(a, .25), fonce(a, .3), .78)
      + embleme(f, Z.W/2, cy, R*.42, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T2(Z.W/2, cy + R + (v ? 10 : 8.2), f.societe, v ? 2.6 : 2.6, {ff:F.cormorant, w:600, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14}, 3.4); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 40), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + rameau([6, 34], [16, 36], [30, 22], [48, 9], g.url, fonce(c, .05), clair(a, .45))
      + T(X, 46.5, f.nom, 4.5, {ff:F.cormorant, w:600, al:'c', fill:p.encre, max:47}) + T(X, 50.8 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.6, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h), p = P(c, a); return `<defs>${g.defs}</defs>` + aplat(p.ivoire, w, h, x, y) + rameau([x + w - 3, y + h - 1], [x + w - h*.4, y + h*.6], [x + w - h*1.4, y + h*.4], [x + w - h*2.2, y + h*.35], g.url, fonce(c, .05), clair(a, .45), Math.min(1.2, h/22)); }});

/* ===================== 6. HÉRITAGE : MOSAÏQUES & ARTISANAT ===================== */
/* mosaïque de Carthage : tesselles posées le long d'une grecque et de deux filets */
function tesselles(pts, t, cols, R){ let s = '';
  for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L/(t*1.22))), an = Math.atan2(y2 - y1, x2 - x1)*57.3;
    for (let k = 0; k < n; k++) { const u = (k + .5)/n, x = x1 + (x2 - x1)*u, y = y1 + (y2 - y1)*u, j = (R() - .5)*.12*t, col = cols[Math.floor(R()*cols.length)];
      s += `<rect x="${r2(x - t/2 + j)}" y="${r2(y - t/2 - j)}" width="${r2(t*(.9 + R()*.12))}" height="${r2(t*(.9 + R()*.1))}" fill="${col}" transform="rotate(${r2(an + (R() - .5)*7)} ${r2(x)} ${r2(y)})"/>`; } }
  return s; }
function frisePunique(x, y, w, u, c, cols, seed){ const R = alea(seed), t = u*.52, h = 2*u, pts = [];
  let s = aplat(c, w, h + 2.4*t, x, y - 1.2*t);
  for (let px = x - 4*u; px < x + w + 4*u; px += 4*u) pts.push([px, y + h], [px, y], [px + 3*u, y], [px + 3*u, y + u], [px + u, y + u], [px + u, y + h], [px + 4*u, y + h]);
  return clip(rectP(x, y - 1.2*t, w, h + 2.4*t), s + tesselles(pts, t, cols, R)); }
const colsMosaique = (a, c) => [a, clair(a, .22), fonce(a, .12), clair(a, .5), melange(a, '#A0522D', .35)];
function medaillonMosaique(cx, cy, R, c, a, seed){ const Rr = alea(seed), cols = colsMosaique(a, c), t = .62; let s = cercle(cx, cy, R + .6, null, 0, c);
  for (let r = R; r > R*.46; r -= t*1.25) { const n = Math.round(2*Math.PI*r/(t*1.2)), ring = (Math.round((R - r)/(t*1.25)) % 3), cc = ring === 1 ? [clair(a, .7), '#F4EFE4'] : cols;
    for (let i = 0; i < n; i++) { const th = i/n*2*Math.PI, x = cx + r*Math.cos(th), y = cy + r*Math.sin(th);
      s += `<rect x="${r2(x - t/2)}" y="${r2(y - t/2)}" width="${r2(t*.92)}" height="${r2(t*.92)}" fill="${cc[Math.floor(Rr()*cc.length)]}" transform="rotate(${r2(th*57.3 + (Rr() - .5)*8)} ${r2(x)} ${r2(y)})"/>`; } }
  return s; }
carte('Carthage', ['restaurant', 'commerce', 'conseil', 'btp'], '#3A2418|#CDA35E', F.cinzel, {fam:'Mosaïques & artisanat',
  recto:(f, c, a) => { const p = P(c, a), d = dyN(), cols = colsMosaique(a, c), y2 = 41.4;
    return aplat(p.ivoire, W, H) + frisePunique(0, 4.4, W, 1.55, c, cols, 3) + frisePunique(0, H - 7.5, W, 1.55, c, cols, 9)
      + T(W/2, 18.6, f.nom, 3.3, {ff:F.cinzel, caps:true, ls:.7, al:'c', fill:p.encre, max:72})
      + T(W/2, 23.2 + d, f.fonction, 1.52, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:p.orP, max:66}) + los(W/2, 27 + d, .55, p.orP)
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.4*kp(), {al:'c', s:1.68, fill:p.encre2, sep:p.orP, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.68, fill:p.encre2, sep:p.orP, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), v = Z.H > Z.W, R = v ? 15 : 12.6, cy = v ? 34 : 22.6;
    return velours(c, Z.W, Z.H) + medaillonMosaique(Z.W/2, cy, R, c, a, v ? 21 : 13) + cercle(Z.W/2, cy, R*.44, null, 0, c)
      + embleme(f, Z.W/2, cy, R*.34, {c, a, sombre:true, encre:clair(a, .2), cadre:'nu', ff:F.cinzel})
      + T2(Z.W/2, cy + R + (v ? 9.5 : 8.2), f.societe, v ? 2.1 : 2.3, {ff:F.cinzel, caps:true, ls:.6, al:'c', fill:p.surC, max:Z.W - 14}, 3.1)
      + (v ? T(Z.W/2, cy + R + 16 + apres(), f.site || f.email, 1.55, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}) : ''); },
  rectoV:(f, c, a) => { const p = P(c, a), X = VW/2, d = dyN(), cols = colsMosaique(a, c);
    return aplat(p.ivoire, VW, VH) + frisePunique(0, 4.4, VW, 1.5, c, cols, 5) + frisePunique(0, VH - 7.4, VW, 1.5, c, cols, 11)
      + T(X, 28, f.nom, 3, {ff:F.cinzel, caps:true, ls:.5, al:'c', fill:p.encre, max:47}) + T(X, 32.4 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:46})
      + los(X, 36.4 + d, .55, p.orP) + coords(f, X, 70.6, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => frisePunique(x, y + h/2 - 1.6, w, 1.6, c, colsMosaique(a, c), 17) + aplat(c, w, 1.2, x, y) + aplat(c, w, 1.2, x, y + h - 1.2)});

/* moucharabieh : perles tournées et croisillons */
function moucharabieh(c, g, x, y, w, h, s=3.2){ const id = uid('mo'), q = s/2;
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${r2(s)}" height="${r2(s)}"><rect width="${r2(s)}" height="${r2(s)}" fill="${c}"/>`
    + ligne(0, q - .28, s, q - .28, g, .11) + ligne(0, q + .28, s, q + .28, g, .11) + ligne(q - .28, 0, q - .28, s, g, .11) + ligne(q + .28, 0, q + .28, s, g, .11)
    + `<ellipse cx="${r2(q)}" cy="${r2(q)}" rx="${r2(s*.21)}" ry="${r2(s*.21)}" fill="${c}" stroke="${g}" stroke-width=".14"/>` + cercle(q, q, s*.08, null, 0, g)
    + los(0, 0, s*.15, g) + los(s, 0, s*.15, g) + los(0, s, s*.15, g) + los(s, s, s*.15, g) + `</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Fenêtre moucharabieh', ['restaurant', 'conseil', 'btp', 'commerce'], '#2A1C14|#C9A063', F.marcellus, {fam:'Mosaïques & artisanat',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 45, 0, W, H), d = dyN(), x0 = 55, w0 = 24;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.3}) + clip(`<path d="${archeP(x0, 5.5, w0, 44)}"/>`, moucharabieh(c, g.url, x0, 5.5, w0, 44))
      + `<path d="${archeP(x0, 5.5, w0, 44)}" fill="none" stroke="${g.url}" stroke-width=".25"/><path d="${archeP(x0 - 1.2, 4.3, w0 + 2.4, 45.2)}" fill="none" stroke="${g.url}" stroke-width=".4"/>`
      + T(7, 12, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orS, max:42})
      + T(7, 21.4, f.nom, 3.3, {ff:F.marcellus, caps:true, ls:.45, fill:p.surC, max:43}) + T(7, 26 + d, f.fonction, 2.45, {ff:F.cormorant, w:500, it:true, fill:p.orS, max:42})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.68, w:400, fill:p.surC2, max:42}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 13 : 11, cy = v ? 35 : 22.5;
    return `<defs>${g.defs}</defs>` + moucharabieh(c, g.url, 0, 0, Z.W, Z.H) + `<path d="${octo(Z.W/2, cy, R)}" fill="${c}" stroke="${g.url}" stroke-width=".45"/><path d="${octo(Z.W/2, cy, R - 1.2)}" fill="none" stroke="${g.url}" stroke-width=".15"/>`
      + embleme(f, Z.W/2, cy, R*.55, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.marcellus})
      + aplat(c, v ? 44 : 56, v ? 11 : 8.4, (Z.W - (v ? 44 : 56))/2, cy + R + 2.8) + T2(Z.W/2, cy + R + (v ? 8.7 : 7.6), f.societe, v ? 2.2 : 2.35, {ff:F.marcellus, caps:true, ls:.6, al:'c', fill:p.surC, max:v ? 40 : 52}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 45), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.7}) + clip(`<path d="${archeP(13, 6, 29, 33)}"/>`, moucharabieh(c, g.url, 13, 6, 29, 33))
      + `<path d="${archeP(13, 6, 29, 33)}" fill="none" stroke="${g.url}" stroke-width=".25"/><path d="${archeP(11.8, 4.8, 31.4, 34.2)}" fill="none" stroke="${g.url}" stroke-width=".4"/>`
      + T(X, 48.6, f.nom, 3.1, {ff:F.marcellus, caps:true, ls:.4, al:'c', fill:p.surC, max:47}) + T(X, 53 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orS, max:46})
      + coords(f, X, 78.4, {al:'c', haut:true, pas:3.2, s:1.64, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + moucharabieh(c, g.url, x, y, w, h, Math.max(3, Math.min(5, h/5))); }});

/* mergoum : losanges à crochets et dents de scie, en deux tons */
function mergoum(x, y, w, h, c, a, fond){ const id = uid('mg'), u = h*.9, m = h/2; let t = `<rect width="${r2(u)}" height="${r2(h)}" fill="${fond}"/>`;
  t += `<path d="M0 ${r2(m)}L${r2(u/2)} ${r2(h*.08)}L${r2(u)} ${r2(m)}L${r2(u/2)} ${r2(h*.92)}Z" fill="${c}"/><path d="M${r2(u*.2)} ${r2(m)}L${r2(u/2)} ${r2(h*.28)}L${r2(u*.8)} ${r2(m)}L${r2(u/2)} ${r2(h*.72)}Z" fill="${a}"/>`
    + `<path d="M${r2(u*.36)} ${r2(m)}L${r2(u/2)} ${r2(h*.42)}L${r2(u*.64)} ${r2(m)}L${r2(u/2)} ${r2(h*.58)}Z" fill="${fond}"/>`
    + [0, u].map(xx => `<path d="M${r2(xx - u*.12)} ${r2(m)}h${r2(u*.08)}v${r2(-h*.1)}h${r2(u*.08)}v${r2(h*.2)}h${r2(-u*.08)}v${r2(-h*.1)}Z" fill="${a}"/>`).join('');
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${r2(u)}" height="${r2(h)}">${t}</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
function dents(x, y, w, s, col, bas){ let d = `M${r2(x)} ${r2(y)}`; for (let xx = x; xx < x + w; xx += s) d += `L${r2(xx + s/2)} ${r2(y + (bas ? s*.6 : -s*.6))}L${r2(xx + s)} ${r2(y)}`; return `<path d="${d}Z" fill="${col}"/>`; }
carte('Kilim', ['commerce', 'restaurant', 'agriculture', 'beaute'], '#4A1C17|#D3A04F', F.tenor, {fam:'Mosaïques & artisanat',
  recto:(f, c, a) => { const p = P(c, a), d = dyN(), hb = 9, ab = lisible(a, p.ivoire, 1.6);
    return aplat(p.ivoire, W, H) + aplat(c, W, hb + 3.4) + mergoum(0, 1.7, W, hb, p.ivoire, ab, c) + dents(0, hb + 3.4, W, 2.2, c, true)
      + T(7, 20.6, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.7, fill:p.orP, max:60})
      + T(7, 27.6, f.nom, 3.2, {ff:F.tenor, caps:true, ls:.6, fill:p.encre, max:68}) + T(7, 32 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:64})
      + coords(f, 7, 48.2, {haut:true, pas:3.25, s:1.7, fill:p.encre2, max:56, etiq:{fill:p.orP, ff:F.tenor}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), v = Z.H > Z.W, hb = v ? 10 : 9, yb = Z.H/2 - hb/2;
    return velours(c, Z.W, Z.H) + aplat(p.ivoire, Z.W, hb + 3.6, 0, yb - 1.8) + mergoum(0, yb, Z.W, hb, c, a, p.ivoire) + dents(0, yb - 1.8, Z.W, 2.2, p.ivoire, false) + dents(0, yb + hb + 1.8, Z.W, 2.2, p.ivoire, true)
      + embleme(f, Z.W/2, yb - (v ? 12 : 9.5), v ? 5 : 4.2, {c, a, sombre:true, encre:clair(a, .1), cadre:'losange', ff:F.tenor})
      + T2(Z.W/2, yb + hb + (v ? 12 : 9.6), f.societe, v ? 2.1 : 2.1, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.surC, max:Z.W - 14}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), X = VW/2, d = dyN(), hb = 9, ab = lisible(a, p.ivoire, 1.6);
    return aplat(p.ivoire, VW, VH) + aplat(c, VW, hb + 3.4) + mergoum(0, 1.7, VW, hb, p.ivoire, ab, c) + dents(0, hb + 3.4, VW, 2.2, c, true)
      + T(X, 25, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.7, al:'c', fill:p.orP, max:46})
      + T(X, 36, f.nom, 3, {ff:F.tenor, caps:true, ls:.45, al:'c', fill:p.encre, max:47}) + T(X, 40.6 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.8, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const p = P(c, a); return aplat(c, w, h, x, y) + mergoum(x, y + h*.15, w, h*.7, p.ivoire, a, c); }});

/* qallaline : carreau de céramique de Tunis (fleur à quatre pétales, quarts de cercle aux coins) */
function qallaline(x, y, w, h, s, c, a, fond){ const id = uid('qa'), q = s/2, r = s*.22;
  const pet = (ang) => { const ux = Math.cos(ang), uy = Math.sin(ang); return `<path d="M${r2(q)} ${r2(q)}Q${r2(q + ux*s*.3 - uy*s*.17)} ${r2(q + uy*s*.3 + ux*s*.17)} ${r2(q + ux*s*.36)} ${r2(q + uy*s*.36)}Q${r2(q + ux*s*.3 + uy*s*.17)} ${r2(q + uy*s*.3 - ux*s*.17)} ${r2(q)} ${r2(q)}Z" fill="${a}" stroke="${c}" stroke-width=".13"/>`; };
  const t = `<rect width="${r2(s)}" height="${r2(s)}" fill="${fond}"/>` + [0, s].map(xx => [0, s].map(yy => cercle(xx, yy, r, c, .14, c) + cercle(xx, yy, r*.55, null, 0, a)).join('')).join('')
    + [0, 1, 2, 3].map(i => pet(Math.PI/4 + i*Math.PI/2)).join('') + [0, 1, 2, 3].map(i => { const an = i*Math.PI/2; return cercle(q + Math.cos(an)*s*.3, q + Math.sin(an)*s*.3, s*.045, null, 0, c); }).join('')
    + cercle(q, q, s*.07, null, 0, c) + `<rect x=".08" y=".08" width="${r2(s - .16)}" height="${r2(s - .16)}" fill="none" stroke="${c}" stroke-width=".12"/>`;
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${r2(s)}" height="${r2(s)}">${t}</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Qallaline', ['restaurant', 'commerce', 'beaute', 'medical'], '#1D4E6B|#D9B44A', F.gilda, {fam:'Mosaïques & artisanat',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), cw = 12.6, x0 = W - cw;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + qallaline(x0, -1.6, cw, H + 3.2, cw/2, c, clair(a, .05), '#FBF8F0') + ligne(x0 - .3, 0, x0 - .3, H, c, .5) + ligne(x0 - 1.3, 0, x0 - 1.3, H, g.url, .2)
      + T(7, 12, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:54})
      + T(7, 21.6, f.nom, 4.4, {ff:F.gilda, fill:p.encre, max:58}) + T(7, 26 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:56})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.72, fill:p.encre2, max:58, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 16 : 13.5, cy = Z.H/2;
    return `<defs>${g.defs}</defs>` + qallaline(Z.W/2 - 5, cy - 5, Z.W, Z.H, 10, c, clair(a, .05), '#FBF8F0').replace(`x="${r2(Z.W/2 - 5)}" y="${r2(cy - 5)}" width="${r2(Z.W)}"`, `x="0" y="0" width="${r2(Z.W)}"`)
      + cercle(Z.W/2, cy, R + 1.2, c, .5, p.ivoire) + cercle(Z.W/2, cy, R, g.url, .25)
      + embleme(f, Z.W/2, cy - R*.32, R*.28, {c, a, g:g.url, encre:c, cadre:'nu', ff:F.gilda})
      + T2(Z.W/2, cy + R*.3, f.societe, v ? 2.3 : 2.2, {ff:F.gilda, caps:true, ls:.5, al:'c', fill:p.encre, max:R*1.7}, 2.9)
      + T(Z.W/2, cy + R*.3 + (T2.lignes > 1 ? 1.45 : 0)*kp() + 4.2*kp() + apres(), f.site || '', 1.45, {ls:.1, al:'c', fill:p.orP, max:R*1.5}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), hb = 13.4;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + qallaline(-1.4, 0, VW + 3, hb, hb/2, c, clair(a, .05), '#FBF8F0') + ligne(0, hb + .3, VW, hb + .3, c, .5) + ligne(0, hb + 1.3, VW, hb + 1.3, g.url, .2)
      + T(X, 25.6, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:p.orP, max:46})
      + T(X, 36, f.nom, 4.1, {ff:F.gilda, al:'c', fill:p.encre, max:47}) + T(X, 40.4 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + coords(f, X, 78, {al:'c', haut:true, pas:3.25, s:1.66, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => qallaline(x, y, w, h, Math.max(8, Math.min(14, h/2)), c, clair(a, .05), '#FBF8F0')});

/* calligraphie : carte bilingue, français à gauche, arabe à droite */
carte('Calligraphie d’or', ['avocat', 'medical', 'conseil', 'commerce'], '#1E2B3A|#C49A52', F.bodoni, {fam:'Mosaïques & artisanat', arabe:true,
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), xm = W/2;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + ligne(xm, 8, xm, 21.5, g.url, .22) + ligne(xm, 33.5, xm, 47, g.url, .22)
      + `<path d="${etoile8(xm, 27.5, 3.4, .7654, Math.PI/8)}" fill="none" stroke="${g.url}" stroke-width=".28"/>` + `<path d="${etoile8(xm, 27.5, 1.6, .7654, Math.PI/8)}" fill="${g.url}"/>`
      + T(6.5, 13.4, f.nom, 3.3, {ff:F.bodoni, w:500, fill:p.encre, max:33.5}) + T(6.5, 17.8 + d, f.fonction, 1.4, {ff:F.tenor, caps:true, ls:.4, fill:p.orP, max:32})
      + T(6.5, 22.4 + d, f.societe, 1.4, {ff:F.tenor, caps:true, ls:.4, fill:p.encre2, max:32})
      + coords(f, 6.5, 47.6, {haut:true, pas:3.2, s:1.62, fill:p.encre2, max:32, cles:['tel', 'email', 'site']})
      + TA(W - 6.5, 15, f.nom_ar, 3.9, {ff:F.ruqaa, w:700, fill:p.encre, max:33.5}) + TA(W - 6.5, 20.8 + d, f.fonction_ar, 2.5, {ff:F.amiri, w:700, fill:p.orP, max:33.5})
      + TA(W - 6.5, 26 + d*2.2, f.societe_ar, 2.3, {ff:F.amiri, fill:p.encre2, max:33.5}) + TA(W - 6.5, 47.4, f.adresse_ar, 2.3, {ff:F.amiri, fill:p.encre2, max:32}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 40 : 26;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<path d="${etoile8(Z.W/2, cy - (v ? 17 : 13.5), 3, .7654, Math.PI/8)}" fill="none" stroke="${g.url}" stroke-width=".28"/>`
      + TA(Z.W/2, cy + 2, f.societe_ar || f.nom_ar, v ? 7.4 : 8.4, {ff:F.ruqaa, w:700, al:'c', fill:g.url, max:Z.W - 12})
      + sepLos(Z.W/2, cy + (v ? 8.6 : 8.4), 18, g.url, .22, .55)
      + T2(Z.W/2, cy + (v ? 14.6 : 14), f.societe, 2.1, {ff:F.bodoni, w:500, caps:true, ls:.8, al:'c', fill:p.surC, max:Z.W - 14}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH)
      + TA(X, 15.4, f.nom_ar, 4.6, {ff:F.ruqaa, w:700, al:'c', fill:p.encre, max:46}) + TA(X, 21.2 + d, f.fonction_ar, 2.5, {ff:F.amiri, w:700, al:'c', fill:p.orP, max:46})
      + ligne(6, 28 + d, X - 4.4, 28 + d, g.url, .22) + `<path d="${etoile8(X, 28 + d, 2.6, .7654, Math.PI/8)}" fill="none" stroke="${g.url}" stroke-width=".26"/>` + ligne(X + 4.4, 28 + d, VW - 6, 28 + d, g.url, .22)
      + T(X, 38 + d, f.nom, 3.7, {ff:F.bodoni, w:500, al:'c', fill:p.encre, max:47}) + T(X, 42.4 + d*1.4, f.fonction, 1.4, {ff:F.tenor, caps:true, ls:.45, al:'c', fill:p.orP, max:46})
      + coords(f, X, 74.6, {al:'c', haut:true, pas:3.2, s:1.62, fill:p.encre2, max:47, cles:['tel', 'email', 'site']})
      + TA(X, 80, f.adresse_ar, 2.2, {ff:F.amiri, al:'c', fill:p.encre2, max:46}); },
  mat:matIvoire});

/* ===================== 7. ÉPURE (minimal de luxe) ===================== */
const disqueOr = (cx, cy, r, a) => { const g = dore(a, cx - r, cy - r, cx + r, cy + r); return `<defs>${g.defs}</defs>` + cercle(cx, cy, r, null, 0, g.url); };
carte('Point d’or', ['conseil', 'informatique', 'avocat', 'beaute'], '#16181D|#C8A45E', F.tenor, {fam:'Épure',
  recto:(f, c, a) => { const p = P(c, a), d = dyN();
    return aplat('#FFFFFF', W, H) + disqueOr(11.8, 12.8, 4.8, a)
      + T(W - 7, 13.8, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, al:'d', fill:p.orP, max:50})
      + T(7, 42.4 - d, f.nom, 2.85, {ff:F.tenor, caps:true, ls:.85, fill:p.encre, max:40}) + T(7, 47.2, f.fonction, 1.42, {caps:true, w:500, ls:.5, fill:p.orP, max:38})
      + coords(f, 50, 47.2, {haut:true, pas:3.2, s:1.62, fill:p.encre2, max:30}); },
  verso:(f, c, a, Z) => { const p = P(c, a), v = Z.H > Z.W, cy = v ? 38 : 23.5;
    return velours(c, Z.W, Z.H) + disqueOr(Z.W/2, cy, v ? 8 : 7, a)
      + T2(Z.W/2, cy + (v ? 19 : 16.2), f.societe, v ? 2.1 : 2.2, {ff:F.tenor, caps:true, ls:1.1, al:'c', fill:p.surC, max:Z.W - 14}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), d = dyN();
    return aplat('#FFFFFF', VW, VH) + disqueOr(11.5, 13, 4.8, a) + T(6, 30, f.societe, 1.34, {ff:F.tenor, caps:true, ls:.8, fill:p.orP, max:44})
      + T(6, 54.6 - d, f.nom, 2.7, {ff:F.tenor, caps:true, ls:.6, fill:p.encre, max:44}) + T(6, 59, f.fonction, 1.4, {caps:true, w:500, ls:.45, fill:p.orP, max:44})
      + coords(f, 6, 79, {haut:true, pas:3.2, s:1.6, fill:p.encre2, max:44}); },
  mat:(c, a, x, y, w, h) => aplat('#FFFFFF', w, h, x, y) + disqueOr(x + w - h*.5 - 2, y + h/2, h*.28, a)});

/* nom posé à la verticale le long du bord gauche */
const tourne = (x, y, contenu) => `<g transform="rotate(-90 ${r2(x)} ${r2(y)})">${contenu}</g>`;
carte('Verticale', ['avocat', 'conseil', 'beaute', 'informatique'], '#1D1D22|#B9965B', F.bodoni, {fam:'Épure',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H);
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + tourne(11.2, H/2, T(11.2, H/2, f.nom, 3.1, {ff:F.bodoni, w:500, caps:true, ls:1, al:'c', fill:p.encre, max:45}))
      + tourne(15.4, H/2, T(15.4, H/2, f.fonction, 1.38, {ff:F.tenor, caps:true, ls:.55, al:'c', fill:p.orP, max:45})) + ligne(18.4, 6, 18.4, H - 6, g.url, .3)
      + T(W - 6.5, 11.6, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, al:'d', fill:p.orP, max:56})
      + coords(f, W - 6.5, 47.8, {al:'d', haut:true, pas:3.2, s:1.66, fill:p.encre2, max:56}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + ligne(Z.W - 11, 6, Z.W - 11, Z.H - 6, g.url, .3)
      + tourne(Z.W - 7, Z.H/2, T(Z.W - 7, Z.H/2, f.societe, 1.9, {ff:F.bodoni, w:500, caps:true, ls:1, al:'c', fill:p.surC, max:Z.H - 12}))
      + embleme(f, (Z.W - 11)/2, Z.H/2, v ? 7.4 : 7, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'double', ff:F.bodoni}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH);
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + tourne(10.6, VH/2, T(10.6, VH/2, f.nom, 3.1, {ff:F.bodoni, w:500, caps:true, ls:1, al:'c', fill:p.encre, max:73}))
      + tourne(14.8, VH/2, T(14.8, VH/2, f.fonction, 1.38, {ff:F.tenor, caps:true, ls:.55, al:'c', fill:p.orP, max:73})) + ligne(17.8, 6, 17.8, VH - 6, g.url, .3)
      + T(VW - 5.5, 12, f.societe, 1.3, {ff:F.tenor, caps:true, ls:.7, al:'d', fill:p.orP, max:30})
      + coords(f, VW - 5.5, 79, {al:'d', haut:true, pas:3.2, s:1.58, fill:p.encre2, max:31}); },
  mat:matIvoire});

/* fil d'or : un seul trait qui entre par la gauche, fait une boucle, souligne le nom et ressort à droite */
function filBoucle(x0, x, y, x1, yf, g, e=.3, k=1){ const q = (v) => r2(v);
  return `<path d="M${q(x0)} ${q(y + 4.5*k)}C${q(x - 6*k)} ${q(y + 3.6*k)} ${q(x + 1.2*k)} ${q(y + .2*k)} ${q(x + 1.2*k)} ${q(y - 3.4*k)}C${q(x + 1.2*k)} ${q(y - 6.4*k)} ${q(x - 3.6*k)} ${q(y - 6.4*k)} ${q(x - 3.6*k)} ${q(y - 3.2*k)}`
    + `C${q(x - 3.6*k)} ${q(y - .2*k)} ${q(x + 2*k)} ${q(y + .4*k)} ${q(x + 9*k)} ${q(y + .3*k)}C${q((x + x1)/2)} ${q(y + .1*k)} ${q(x1 - 6*k)} ${q(y - .1*k)} ${q(x1)} ${q(y - .2*k)}C${q(x1 + 5*k)} ${q(y - .3*k)} ${q(x1 + 8*k)} ${q(yf + 2*k)} ${q(x1 + 12*k)} ${q(yf)}" fill="none" stroke="${g}" stroke-width="${e}" stroke-linecap="round"/>`; }
carte('Fil d’or', ['beaute', 'conseil', 'restaurant', 'commerce'], '#1F2430|#C6A05A', F.cormorant, {fam:'Épure',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), yl = 27.6 + d*.6, y2 = 47.4;
    return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', W, H) + filBoucle(-2, 14.5, yl, 70, yl - 9, g.url)
      + T(W/2, 10.8, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.85, al:'c', fill:p.orP, max:66})
      + T(W/2, 24.4, f.nom, 5.2, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.encre, max:56}) + T(W/2, 32.6 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.65, al:'c', fill:p.orP, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.4*kp(), {al:'c', s:1.66, fill:p.encre2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.66, fill:p.encre2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 38 : 24, R = v ? 8 : 7;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + filBoucle(-2, Z.W*(v ? .16 : .19), cy + R + (v ? 14.4 : 12.6), Z.W*(v ? .74 : .76), cy + R + 2, g.url, .3, v ? .8 : .9)
      + embleme(f, Z.W/2, cy, R*.7, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T(Z.W/2, cy + R + (v ? 12.4 : 10.8), f.societe, v ? 2.6 : 2.7, {ff:F.cormorant, w:600, caps:true, ls:.6, al:'c', fill:p.surC, max:Z.W*(v ? .62 : .58)}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), yl = 40 + d*.6;
    return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', VW, VH) + filBoucle(-2, 8.5, yl, 44, yl - 8, g.url, .3, .85)
      + T(X, 14, f.societe, 1.34, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:p.orP, max:46})
      + T(X, 36.6, f.nom, 4.6, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.encre, max:40}) + T(X, 45 + d, f.fonction, 1.4, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:46})
      + coords(f, X, 77.6, {al:'c', haut:true, pas:3.2, s:1.62, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat('#FFFFFF', w, h, x, y) + filBoucle(x - 2, x + 14, y + h*.62, x + w - 20, y + h*.3, g.url, .4, Math.min(1.3, h/14)); }});

carte('Bloc', ['informatique', 'btp', 'transport', 'auto'], '#13294B|#C5A15B', F.gilda, {fam:'Épure',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), b = 24;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + aplat(c, b, b, W - b, 0) + ligne(W - b - 1, 0, W - b - 1, b + 1, g.url, .3) + ligne(W - b - 1, b + 1, W, b + 1, g.url, .3)
      + embleme(f, W - b/2, b/2, 6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.gilda})
      + T(7, 12, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:45})
      + T(7, 21.6, f.nom, 4.4, {ff:F.gilda, fill:p.encre, max:46}) + T(7, 26 + d, f.fonction, 2.45, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:46})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.7, fill:p.encre2, max:62, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, b = v ? 26 : 22, cy = v ? 34 : 21;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + aplat(p.ivoire, b, b, Z.W/2 - b/2, cy - b/2) + `<rect x="${r2(Z.W/2 - b/2 - 1.2)}" y="${r2(cy - b/2 - 1.2)}" width="${b + 2.4}" height="${b + 2.4}" fill="none" stroke="${g.url}" stroke-width=".3"/>`
      + embleme(f, Z.W/2, cy, b*.28, {c, a, g:g.url, encre:c, cadre:'nu', ff:F.gilda})
      + T2(Z.W/2, cy + b/2 + (v ? 10 : 8), f.societe, v ? 2.3 : 2.4, {ff:F.gilda, caps:true, ls:.6, al:'c', fill:p.surC, max:Z.W - 14}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), d = dyN(), b = 26;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + aplat(c, b, b) + ligne(b + 1, 0, b + 1, b + 1, g.url, .3) + ligne(0, b + 1, b + 1, b + 1, g.url, .3)
      + embleme(f, b/2, b/2, 6.4, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.gilda})
      + T(6, 39, f.societe, 1.34, {ff:F.tenor, caps:true, ls:.8, fill:p.orP, max:44})
      + T(6, 48, f.nom, 4.1, {ff:F.gilda, fill:p.encre, max:44}) + T(6, 52.4 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, fill:p.orP, max:44})
      + coords(f, 6, 79, {haut:true, pas:3.2, s:1.64, fill:p.encre2, max:44, etiq:{fill:p.orP}}); },
  mat:(c, a, x, y, w, h) => { const p = P(c, a); return aplat(p.ivoire, w, h, x, y) + aplat(c, h, h, x + w - h, y); }});

carte('Grand nom', ['beaute', 'avocat', 'conseil', 'restaurant'], '#2A2530|#BC9A62', F.italiana, {fam:'Épure',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), y2 = 46.8;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + `<rect x="3.5" y="3.5" width="${W - 7}" height="${H - 7}" fill="none" stroke="${g.url}" stroke-width=".2"/>`
      + T(W/2, 11.4, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.9, al:'c', fill:p.orP, max:64})
      + T2(W/2, 25.6, f.nom, 6.4, {ff:F.italiana, caps:true, ls:.45, al:'c', fill:p.encre, max:72}, 6.6)
      + T(W/2, 33.4 + d*1.2 + apres(), f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.65, al:'c', fill:p.orP, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.4*kp(), {al:'c', s:1.64, fill:p.encre2, sep:g.url, max:70})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.64, fill:p.encre2, sep:g.url, max:70}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<rect x="3.5" y="3.5" width="${r2(Z.W - 7)}" height="${r2(Z.H - 7)}" fill="none" stroke="${g.url}" stroke-width=".2"/>`
      + T2(Z.W/2, Z.H/2, f.societe, v ? 4 : 4.4, {ff:F.italiana, caps:true, ls:.5, al:'c', fill:p.surC, max:Z.W - 14}, 5.4)
      + T(Z.W/2, Z.H/2 + (v ? 9 : 7.8) + apres(), f.site || f.email, 1.55, {ls:.25, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + `<rect x="3.5" y="3.5" width="${VW - 7}" height="${VH - 7}" fill="none" stroke="${g.url}" stroke-width=".2"/>`
      + T(X, 13, f.societe, 1.32, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:p.orP, max:44})
      + T2(X, 37, f.nom, 5.6, {ff:F.italiana, caps:true, ls:.35, al:'c', fill:p.encre, max:44}, 6)
      + T(X, 46 + d*1.2 + apres(), f.fonction, 1.4, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:44})
      + coords(f, X, 76.6, {al:'c', haut:true, pas:3.2, s:1.6, fill:p.encre2, max:44}); },
  mat:matIvoire});

/* ===================== 8. LIGNES & RELIEFS ===================== */
function ondesC(cx, cy, r0, r1, pas, g, op0=.95, op1=.2){ let s = ''; const n = Math.round((r1 - r0)/pas);
  for (let i = 0; i <= n; i++) s += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r0 + i*pas)}" fill="none" stroke="${g}" stroke-width=".16" stroke-opacity="${r2(op0 + (op1 - op0)*i/n)}"/>`;
  return s; }
carte('Ondes d’or', ['informatique', 'conseil', 'medical', 'transport'], '#0C2233|#BFA06A', F.tenor, {fam:'Lignes & reliefs',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 40, 0, W, 40), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.3, cy:.7}) + clip(rectP(0, 0, W, H), ondesC(W + 6, -8, 6, 52, 2.3, g.url))
      + T(7, 32.4 - d, f.nom, 3.1, {ff:F.tenor, caps:true, ls:.7, fill:p.surC, max:46}) + T(7, 36.8, f.fonction, 1.45, {caps:true, w:500, ls:.5, fill:p.orS, max:42})
      + rangee(f, ['tel', 'email'], 7, 48 - 3.3*kp(), {s:1.62, w:400, fill:p.surC2, sep:p.orG, max:72})
      + rangee(f, ['site', 'adresse'], 7, 48, {s:1.62, w:400, fill:p.surC2, sep:p.orG, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 36 : 24;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + clip(rectP(0, 0, Z.W, Z.H), ondesC(Z.W/2, cy, 8.5, v ? 52 : 50, 2.3, g.url, .9, .1)) + cercle(Z.W/2, cy, 7.6, g.url, .35, c)
      + embleme(f, Z.W/2, cy, 5.2, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.tenor})
      + aplat(c, v ? 44 : 54, v ? 10 : 8, (Z.W - (v ? 44 : 54))/2, cy + (v ? 15 : 12.4)) + T2(Z.W/2, cy + (v ? 21 : 17.6), f.societe, 2, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:v ? 40 : 50}, 2.9); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 20, 0, VW, 50), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cx:.3, cy:.7}) + clip(rectP(0, 0, VW, VH), ondesC(VW + 4, -6, 6, 48, 2.3, g.url))
      + T(6, 55 - d, f.nom, 2.9, {ff:F.tenor, caps:true, ls:.55, fill:p.surC, max:44}) + T(6, 59.4, f.fonction, 1.42, {caps:true, w:500, ls:.45, fill:p.orS, max:44})
      + coords(f, 6, 79.4, {haut:true, pas:3.15, s:1.58, w:400, fill:p.surC2, max:44}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + clip(rectP(x, y, w, h), ondesC(x + w + 4, y - 4, 4, Math.max(w*.35, h*1.4), 2.4, g.url)); }});

/* topographie : lignes de niveau autour de deux reliefs */
function topo(cx, cy, n, pas, seed, g, op=.8){ const R = alea(seed), ph = [R()*6, R()*6, R()*6], k1 = .14 + R()*.08; let s = '';
  for (let i = 1; i <= n; i++) { const r0 = i*pas, pts = [];
    for (let j = 0; j < 72; j++) { const t = j/72*2*Math.PI, r = r0*(1 + k1*Math.sin(2*t + ph[0] + i*.08) + .09*Math.sin(3*t + ph[1] - i*.05) + .05*Math.sin(5*t + ph[2])); pts.push([cx + r*Math.cos(t), cy + r*Math.sin(t)*.82]); }
    pts.push(pts[0], pts[1], pts[2]); s += `<path d="${lisse(pts)}" fill="none" stroke="${g}" stroke-width="${i % 5 ? .13 : .24}" stroke-opacity="${r2(op*(1 - i/(n*1.6)))}"/>`; }
  return s; }
carte('Lignes de niveau', ['btp', 'agriculture', 'informatique', 'transport'], '#102435|#C2A46A', F.tenor, {fam:'Lignes & reliefs',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 30, 0, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, W, H) + clip(rectP(0, 0, W, H), topo(70, 20, 15, 2.6, 3, g.url) + topo(84, 58, 6, 2.6, 8, g.url, .5)) + voile(c, 0, .7, W, H, .92)
      + T(7, 12, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, fill:p.orS, max:44})
      + T(7, 21, f.nom, 3, {ff:F.tenor, caps:true, ls:.6, fill:p.surC, max:46}) + T(7, 25.4 + d, f.fonction, 1.45, {caps:true, w:500, ls:.5, fill:p.orS, max:44})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.66, w:400, fill:p.surC2, max:44, etiq:{fill:p.orS, ff:F.tenor}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 34 : 22;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + clip(rectP(0, 0, Z.W, Z.H), topo(Z.W/2, cy, 16, 2.4, 5, g.url, .85))
      + cercle(Z.W/2, cy, 6.4, g.url, .35, c) + embleme(f, Z.W/2, cy, 4.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.tenor})
      + aplat(c, v ? 44 : 56, v ? 10 : 8, (Z.W - (v ? 44 : 56))/2, cy + (v ? 24 : 18.4)) + T2(Z.W/2, cy + (v ? 30 : 23.6), f.societe, 2, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:v ? 40 : 52}, 2.9); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 45), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH) + clip(rectP(0, 0, VW, VH), topo(36, 16, 13, 2.6, 11, g.url)) + voile(c, 1, .35, VW, VH, .95, true)
      + T(6, 52, f.nom, 2.85, {ff:F.tenor, caps:true, ls:.5, fill:p.surC, max:44}) + T(6, 56.4 + d, f.fonction, 1.42, {caps:true, w:500, ls:.45, fill:p.orS, max:44})
      + coords(f, 6, 79.4, {haut:true, pas:3.15, s:1.6, w:400, fill:p.surC2, max:44}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + clip(rectP(x, y, w, h), topo(x + w*.75, y + h*.4, Math.round(h/2.2), 2.6, 13, g.url)); }});

/* guilloché de titre : rubans d'ondes entrelacées sur toute la carte */
function rubansG(x, y, w, h, col, pas=5.4, e=.1){ let s = '';
  for (let yy = y + pas/2; yy < y + h + pas; yy += pas) for (let k = 0; k < 4; k++) { let d = '';
    for (let i = 0; i <= 120; i++) { const xx = x - 1 + (w + 2)*i/120; d += (i ? 'L' : 'M') + r2(xx) + ' ' + r2(yy + pas*.34*Math.sin(xx/(w/9.5)*Math.PI*2 + k*Math.PI/2)); }
    s += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${e}"/>`; }
  return clip(rectP(x, y, w, h), s); }
carte('Certificat', ['avocat', 'conseil', 'commerce', 'medical'], '#1B2A41|#B8955A', F.bodoni, {fam:'Lignes & reliefs',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), x0 = 8.5, y0 = 9.5;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + rubansG(0, 0, W, H, clair(a, .4)) + aplat('#FFFFFF', W - 2*x0, H - 2*y0, x0, y0)
      + `<rect x="${x0}" y="${y0}" width="${W - 2*x0}" height="${H - 2*y0}" fill="none" stroke="${c}" stroke-width=".3"/><rect x="${x0 + 1}" y="${y0 + 1}" width="${W - 2*x0 - 2}" height="${H - 2*y0 - 2}" fill="none" stroke="${g.url}" stroke-width=".16"/>`
      + T(W/2, 16.2, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, al:'c', fill:p.orP, max:60})
      + T(W/2, 24.4, f.nom, 3.2, {ff:F.bodoni, w:500, caps:true, ls:.85, al:'c', fill:p.encre, max:62})
      + T(W/2, 28.8 + d*.6, f.fonction, 2.35, {ff:F.bodoni, it:true, al:'c', fill:p.orP, max:58})
      + rangee(f, ['tel', 'email'], W/2, 41.2 - 3.25*kp(), {al:'c', s:1.6, fill:p.encre2, sep:g.url, max:64})
      + rangee(f, ['site', 'adresse'], W/2, 41.2, {al:'c', s:1.6, fill:p.encre2, sep:g.url, max:64}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, bw = v ? 39 : 55, bh = v ? 40 : 27;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + rubansG(0, 0, Z.W, Z.H, clair(c, .22), 5.4, .12) + aplat(c, bw, bh, (Z.W - bw)/2, (Z.H - bh)/2)
      + `<rect x="${r2((Z.W - bw)/2)}" y="${r2((Z.H - bh)/2)}" width="${bw}" height="${bh}" fill="none" stroke="${g.url}" stroke-width=".35"/><rect x="${r2((Z.W - bw)/2 + 1)}" y="${r2((Z.H - bh)/2 + 1)}" width="${bw - 2}" height="${bh - 2}" fill="none" stroke="${g.url}" stroke-width=".14"/>`
      + embleme(f, Z.W/2, Z.H/2 - (v ? 7 : 4.8), v ? 5 : 3.8, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.bodoni})
      + T2(Z.W/2, Z.H/2 + (v ? 6.5 : 5.2), f.societe, v ? 2.1 : 2.2, {ff:F.bodoni, w:500, caps:true, ls:.8, al:'c', fill:p.surC, max:bw - 6}, 3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), x0 = 6, y0 = 8;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + rubansG(0, 0, VW, VH, clair(a, .4)) + aplat('#FFFFFF', VW - 2*x0, VH - 2*y0, x0, y0)
      + `<rect x="${x0}" y="${y0}" width="${VW - 2*x0}" height="${VH - 2*y0}" fill="none" stroke="${c}" stroke-width=".3"/><rect x="${x0 + 1}" y="${y0 + 1}" width="${VW - 2*x0 - 2}" height="${VH - 2*y0 - 2}" fill="none" stroke="${g.url}" stroke-width=".16"/>`
      + T(X, 17, f.societe, 1.3, {ff:F.tenor, caps:true, ls:.7, al:'c', fill:p.orP, max:38})
      + T(X, 33, f.nom, 2.9, {ff:F.bodoni, w:500, caps:true, ls:.6, al:'c', fill:p.encre, max:39}) + T(X, 37.6 + d*.6, f.fonction, 2.2, {ff:F.bodoni, it:true, al:'c', fill:p.orP, max:38})
      + coords(f, X, 71.4, {al:'c', haut:true, pas:3.15, s:1.56, fill:p.encre2, max:39}); },
  mat:(c, a, x, y, w, h) => { const p = P(c, a); return aplat(p.ivoire, w, h, x, y) + rubansG(x, y, w, h, clair(a, .4)); }});

/* vagues : faisceau de fils d'or ondulés */
function faisceau(x0, x1, y, n, amp, per, g, e=.15){ let s = '';
  for (let k = 0; k < n; k++) { let d = ''; for (let i = 0; i <= 100; i++) { const x = x0 + (x1 - x0)*i/100, t = (x - x0)/per*2*Math.PI;
      d += (i ? 'L' : 'M') + r2(x) + ' ' + r2(y + k*.62 + amp*(1 + k*.05)*Math.sin(t + k*.13) + amp*.35*Math.sin(t*.47 + 1.3 - k*.05)); }
    s += `<path d="${d}" fill="none" stroke="${g}" stroke-width="${e}" stroke-opacity="${r2(1 - Math.abs(k - n/2)/n)}"/>`; }
  return s; }
carte('Soie', ['beaute', 'commerce', 'restaurant', 'transport'], '#0E1F2E|#C9A764', F.bodoni, {fam:'Lignes & reliefs',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 30, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cy:.3}) + clip(rectP(0, 0, W, H), faisceau(-2, W + 2, 41.5, 16, 3.4, 52, g.url))
      + T(7, 13.8, f.nom, 4.4, {ff:F.bodoni, w:500, fill:p.surC, max:38}) + T(7, 18.4 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.55, fill:p.orS, max:38})
      + T(7, 23.2 + d, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.55, fill:p.surC2, max:38})
      + coords(f, W - 7, 10.6, {al:'d', pas:3.15, s:1.6, w:400, fill:p.surC2, max:30}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, ym = Z.H/2 + (v ? 6 : 3);
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + clip(rectP(0, 0, Z.W, Z.H), faisceau(-2, Z.W + 2, ym, 16, v ? 3 : 3.2, v ? 40 : 52, g.url))
      + T2(Z.W/2, ym - (v ? 14 : 11), f.societe, v ? 2.5 : 2.7, {ff:F.bodoni, w:500, caps:true, ls:.8, al:'c', fill:p.surC, max:Z.W - 14}, 3.4)
      + T(Z.W/2, ym + (v ? 20 : 17.4) + apres(), f.site || f.email, 1.55, {ls:.25, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 40, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.3}) + clip(rectP(0, 0, VW, VH), faisceau(-2, VW + 2, 67, 14, 2.8, 40, g.url))
      + T(X, 15, f.nom, 4, {ff:F.bodoni, w:500, al:'c', fill:p.surC, max:46}) + T(X, 19.6 + d, f.fonction, 1.42, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orS, max:46})
      + T(X, 24.4 + d, f.societe, 1.32, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.surC2, max:46})
      + coords(f, X, 33.4 + d, {al:'c', pas:3.2, s:1.62, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(c, w, h, x, y) + clip(rectP(x, y, w, h), faisceau(x - 2, x + w + 2, y + h*.3, 12, h*.12, Math.max(40, w/3.5), g.url)); }});

/* cannelures : verre cannelé (bandes verticales en relief) */
function cannelures(c, x, y, w, h, pas=1.7){ const id = uid('cn'), gid = uid('cg');
  return `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${fonce(c, .32)}"/><stop offset=".35" stop-color="${clair(c, .2)}"/><stop offset=".6" stop-color="${clair(c, .08)}"/><stop offset="1" stop-color="${fonce(c, .38)}"/></linearGradient>`
    + `<pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${pas}" height="${r2(h)}"><rect width="${pas}" height="${r2(h)}" fill="url(#${gid})"/></pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Cannelures', ['informatique', 'auto', 'conseil', 'btp'], '#1A1D24|#C9A866', F.tenor, {fam:'Lignes & reliefs',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, W, H), d = dyN(), bw = 30.6;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.7}) + cannelures(c, 0, 0, bw, H) + ligne(bw + .2, 0, bw + .2, H, g.url, .45)
      + embleme(f, bw/2, H/2, 5.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.tenor})
      + T(37, 13, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.8, fill:p.orS, max:42})
      + T(37, 21.6, f.nom, 3, {ff:F.tenor, caps:true, ls:.55, fill:p.surC, max:42}) + T(37, 26 + d, f.fonction, 1.45, {caps:true, w:500, ls:.45, fill:p.orS, max:42})
      + coords(f, 37, 47.6, {haut:true, pas:3.25, s:1.64, w:400, fill:p.surC2, max:42}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, bw = v ? 39 : 54, bh = v ? 26 : 19;
    return `<defs>${g.defs}</defs>` + cannelures(c, 0, 0, Z.W, Z.H) + aplat(c, bw, bh, (Z.W - bw)/2, (Z.H - bh)/2)
      + `<rect x="${r2((Z.W - bw)/2)}" y="${r2((Z.H - bh)/2)}" width="${bw}" height="${bh}" fill="none" stroke="${g.url}" stroke-width=".35"/>`
      + T2(Z.W/2, Z.H/2 - (v ? 1 : .2), f.societe, v ? 2.2 : 2.4, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:bw - 6}, 3)
      + T(Z.W/2, Z.H/2 + (v ? 7 : 5.6) + apres(), f.site || f.email, 1.5, {ls:.2, w:400, al:'c', fill:p.orS, max:bw - 6}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), bh = 33;
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.7}) + cannelures(c, 0, 0, VW, bh) + ligne(0, bh + .2, VW, bh + .2, g.url, .45)
      + embleme(f, X, bh/2, 6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.tenor})
      + T(X, 44, f.nom, 2.9, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.surC, max:47}) + T(X, 48.4 + d, f.fonction, 1.42, {caps:true, w:500, ls:.45, al:'c', fill:p.orS, max:46})
      + coords(f, X, 78.6, {al:'c', haut:true, pas:3.15, s:1.6, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => cannelures(c, x, y, w, h, 2.2)});

/* ===================== 9. FORMES NOBLES ===================== */
function medaille(cx, cy, R, c, g){ let s = cercle(cx, cy, R, null, 0, c) + cercle(cx, cy, R - .9, g, .35) + cercle(cx, cy, R - 1.9, g, .14), n = Math.round(2*Math.PI*(R - 3)/1.3);
  for (let i = 0; i < n; i++) { const t = i/n*2*Math.PI; s += cercle(cx + (R - 3)*Math.cos(t), cy + (R - 3)*Math.sin(t), .27, null, 0, g); }
  return s + cercle(cx, cy, R - 4.1, g, .14); }
carte('Médaille', ['avocat', 'conseil', 'commerce', 'medical'], '#1B2A3A|#C6A25E', F.cormorant, {fam:'Formes nobles',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 55, 0, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + clip(rectP(0, 0, W, H), medaille(83, H/2, 23, c, g.url))
      + embleme(f, 72.6, H/2, 5.8, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T(7, 12.4, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:46})
      + T(7, 22, f.nom, 5, {ff:F.cormorant, w:600, fill:p.encre, max:48}) + T(7, 26.4 + d, f.fonction, 1.5, {ff:F.tenor, caps:true, ls:.55, fill:p.orP, max:46})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.7, fill:p.encre2, max:48, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 16.5 : 14.4, cy = v ? 35 : 22.6;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + medaille(Z.W/2, cy, R, c, g.url) + embleme(f, Z.W/2, cy, R*.46, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T2(Z.W/2, cy + R + (v ? 9.6 : 7.6), f.societe, v ? 2.6 : 2.6, {ff:F.cormorant, w:600, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14}, 3.3); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 30), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + clip(rectP(0, 0, VW, VH), medaille(X, -2, 25, c, g.url))
      + embleme(f, X, 11.6, 5.8, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T(X, 41.5, f.nom, 4.6, {ff:F.cormorant, w:600, al:'c', fill:p.encre, max:47}) + T(X, 45.8 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.orP, max:46})
      + T(X, 50.2 + d, f.societe, 1.34, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:p.encre2, max:46})
      + coords(f, X, 78, {al:'c', haut:true, pas:3.2, s:1.64, fill:p.encre2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h), p = P(c, a); return `<defs>${g.defs}</defs>` + aplat(p.ivoire, w, h, x, y) + clip(rectP(x, y, w, h), medaille(x + w + h*.25, y + h/2, h*.9, c, g.url)); }});

carte('Biais', ['btp', 'transport', 'auto', 'informatique'], '#14263C|#C9A45C', F.bodoni, {fam:'Formes nobles',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 45, 15, W, H), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + `<path d="M49 ${H}L${W} 17V${H}Z" fill="${c}"/>` + ligne(46.6, H + .5, W + .5, 14.3, g.url, .4)
      + embleme(f, 74.5, 42.5, 4.8, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.bodoni})
      + T(7, 12.4, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.85, fill:p.orP, max:50})
      + T(7, 21.4, f.nom, 4.4, {ff:F.bodoni, w:500, fill:p.encre, max:56}) + T(7, 26 + d, f.fonction, 1.48, {ff:F.tenor, caps:true, ls:.55, fill:p.orP, max:52})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.7, fill:p.encre2, max:38, etiq:{fill:p.orP}}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, tw = Z.W*.5, th = Z.H*.66;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<path d="M0 0H${r2(tw)}L0 ${r2(th)}Z" fill="${p.ivoire}"/>` + ligne(tw + 2.2, -.5, -.5, th + 2.3*th/tw, g.url, .4)
      + embleme(f, tw*.28, th*.27, v ? 5 : 4.4, {c, a, g:g.url, encre:c, cadre:'nu', ff:F.bodoni})
      + T(Z.W - 6.5, Z.H - (v ? 13 : 10.6), f.societe, v ? 2.2 : 2.4, {ff:F.bodoni, w:500, caps:true, ls:.7, al:'d', fill:p.surC, max:Z.W*.72})
      + T(Z.W - 6.5, Z.H - (v ? 8.6 : 6.6), f.site || f.email, 1.55, {ls:.2, w:400, al:'d', fill:p.orS, max:Z.W*.72}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 40, 40, VH), d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + `<path d="M0 46L${VW} ${VH}H0Z" fill="${c}"/>` + ligne(-.5, 43.4, VW + .5, VH - 2.2, g.url, .4)
      + embleme(f, 11.5, 72.5, 4.6, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'simple', ff:F.bodoni})
      + T(6, 12.6, f.societe, 1.34, {ff:F.tenor, caps:true, ls:.8, fill:p.orP, max:44})
      + T(6, 21.6, f.nom, 4.1, {ff:F.bodoni, w:500, fill:p.encre, max:44}) + T(6, 26 + d, f.fonction, 1.44, {ff:F.tenor, caps:true, ls:.5, fill:p.orP, max:44})
      + coords(f, 6, 33.6 + d, {pas:3.15, s:1.62, fill:p.encre2, max:44}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h), p = P(c, a); return `<defs>${g.defs}</defs>` + aplat(p.ivoire, w, h, x, y) + `<path d="M${r2(x + w - h*1.6)} ${r2(y + h)}L${r2(x + w)} ${r2(y)}V${r2(y + h)}Z" fill="${c}"/>`; }});

/* hexagone : alvéoles et cadre à six pans (pointe à plat) */
const hexP = (cx, cy, R) => { let d = ''; for (let i = 0; i < 6; i++) { const t = i*Math.PI/3; d += (i ? 'L' : 'M') + r2(cx + R*Math.cos(t)) + ' ' + r2(cy + R*Math.sin(t)); } return d + 'Z'; };
function alveoles(c, g, x, y, w, h, r=3.2, op=.5){ const id = uid('hx'), tw = 3*r, th = Math.sqrt(3)*r;
  const hx = (cx, cy) => `<path d="${hexP(cx, cy, r*.94)}" fill="none" stroke="${g}" stroke-width=".14" stroke-opacity="${op}"/>`;
  return `<defs><pattern id="${id}" patternUnits="userSpaceOnUse" x="${r2(x)}" y="${r2(y)}" width="${r2(tw)}" height="${r2(th)}"><rect width="${r2(tw)}" height="${r2(th)}" fill="${c}"/>${hx(0, 0) + hx(tw, 0) + hx(1.5*r, th/2) + hx(0, th) + hx(tw, th)}</pattern></defs><rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="url(#${id})"/>`; }
carte('Hexagone', ['informatique', 'medical', 'btp', 'conseil'], '#11303A|#C7A86A', F.tenor, {fam:'Formes nobles',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 50, 0, W, H), d = dyN(), cx = 72, cy = H/2;
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.75}) + clip(rectP(0, 0, W, H), `<path d="${hexP(cx, cy, 19)}" fill="none" stroke="${g.url}" stroke-width=".4"/><path d="${hexP(cx, cy, 17.6)}" fill="none" stroke="${g.url}" stroke-width=".14"/>`
        + [[cx - 25.5, cy - 14.7], [cx - 25.5, cy + 14.7], [cx - 34, cy]].map(([x, y]) => `<path d="${hexP(x, y, 4.2)}" fill="none" stroke="${g.url}" stroke-width=".18" stroke-opacity=".7"/>`).join(''))
      + embleme(f, cx, cy, 7, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.tenor})
      + T(7, 12.4, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, fill:p.orS, max:30})
      + T(7, 21.6, f.nom, 3, {ff:F.tenor, caps:true, ls:.55, fill:p.surC, max:34}) + T(7, 26 + d, f.fonction, 1.42, {caps:true, w:500, ls:.45, fill:p.orS, max:32})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.64, w:400, fill:p.surC2, max:34}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 14 : 12, cy = v ? 34 : 22.4;
    return `<defs>${g.defs}</defs>` + alveoles(c, g.url, 0, 0, Z.W, Z.H) + `<path d="${hexP(Z.W/2, cy, R)}" fill="${c}" stroke="${g.url}" stroke-width=".45"/><path d="${hexP(Z.W/2, cy, R - 1.3)}" fill="none" stroke="${g.url}" stroke-width=".15"/>`
      + embleme(f, Z.W/2, cy, R*.5, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.tenor})
      + aplat(c, v ? 44 : 56, v ? 10 : 8, (Z.W - (v ? 44 : 56))/2, cy + R + (v ? 3 : 2.4)) + T2(Z.W/2, cy + R + (v ? 9 : 7.4), f.societe, 2.05, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:v ? 40 : 52}, 2.9); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 40), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.25}) + `<path d="${hexP(X, 21, 14)}" fill="none" stroke="${g.url}" stroke-width=".4"/><path d="${hexP(X, 21, 12.7)}" fill="none" stroke="${g.url}" stroke-width=".14"/>`
      + embleme(f, X, 21, 6.4, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.tenor})
      + T(X, 46, f.nom, 2.9, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.surC, max:47}) + T(X, 50.4 + d, f.fonction, 1.42, {caps:true, w:500, ls:.45, al:'c', fill:p.orS, max:46})
      + coords(f, X, 78.4, {al:'c', haut:true, pas:3.15, s:1.6, w:400, fill:p.surC2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + alveoles(c, g.url, x, y, w, h, Math.max(3, h/6), .6); }});

/* blason : écu, monogramme et lauriers */
const ecu = (cx, y0, w, h) => `M${r2(cx - w/2)} ${r2(y0)}H${r2(cx + w/2)}V${r2(y0 + h*.5)}C${r2(cx + w/2)} ${r2(y0 + h*.8)} ${r2(cx + w*.18)} ${r2(y0 + h*.92)} ${r2(cx)} ${r2(y0 + h)}C${r2(cx - w*.18)} ${r2(y0 + h*.92)} ${r2(cx - w/2)} ${r2(y0 + h*.8)} ${r2(cx - w/2)} ${r2(y0 + h*.5)}Z`;
function blason(f, cx, y0, w, h, c, a, g, fond, sombre){ const k = w/12;
  return rameau([cx - 1.2*k, y0 + h + 1.2*k], [cx - w*1.05, y0 + h*.95], [cx - w*1.02, y0 + h*.1], [cx - w*.55, y0 - h*.12], g, sombre ? clair(a, .2) : fonce(a, .25), sombre ? fonce(a, .3) : clair(a, .5), .5*k)
    + rameau([cx + 1.2*k, y0 + h + 1.2*k], [cx + w*1.05, y0 + h*.95], [cx + w*1.02, y0 + h*.1], [cx + w*.55, y0 - h*.12], g, sombre ? clair(a, .2) : fonce(a, .25), sombre ? fonce(a, .3) : clair(a, .5), .5*k)
    + `<path d="${ecu(cx, y0, w, h)}" fill="${fond}" stroke="${g}" stroke-width="${r2(.36*k)}"/><path d="${ecu(cx, y0 + .9*k, w - 1.8*k, h - 1.9*k)}" fill="none" stroke="${g}" stroke-width="${r2(.14*k)}"/>`
    + embleme(f, cx, y0 + h*.43, w*.3, {c, a, sombre, g, encre:sombre ? g : c, cadre:'nu', ff:F.marcellus}); }
carte('Armoiries', ['avocat', 'conseil', 'agriculture', 'restaurant'], '#1E2433|#C4A060', F.marcellus, {fam:'Formes nobles',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 25, 0, 60, 25), d = dyN(), y2 = 47.4;
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, W, H) + blason(f, W/2, 4.6, 10.4, 12.4, c, a, g.url, p.ivoire, false)
      + T(W/2, 26.6, f.nom, 3.25, {ff:F.marcellus, caps:true, ls:.7, al:'c', fill:p.encre, max:70})
      + T(W/2, 31.2 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:64})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.4*kp(), {al:'c', s:1.66, fill:p.encre2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.66, fill:p.encre2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, w = v ? 18 : 15.4, h = w*1.2, y0 = v ? 16 : 7.4;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + blason(f, Z.W/2, y0, w, h, c, a, g.url, c, true)
      + T2(Z.W/2, y0 + h + (v ? 11.6 : 9.6), f.societe, v ? 2.3 : 2.4, {ff:F.marcellus, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14}, 3.2)
      + T(Z.W/2, y0 + h + (v ? 18.6 : 14) + apres(), f.site || f.email, 1.55, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 35), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + aplat(p.ivoire, VW, VH) + blason(f, X, 9, 13.4, 16, c, a, g.url, p.ivoire, false)
      + T(X, 40, f.nom, 3, {ff:F.marcellus, caps:true, ls:.5, al:'c', fill:p.encre, max:47}) + T(X, 44.4 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:p.orP, max:46})
      + T(X, 49 + d, f.societe, 1.34, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:p.encre2, max:46})
      + coords(f, X, 78, {al:'c', haut:true, pas:3.2, s:1.62, fill:p.encre2, max:47}); },
  mat:matIvoire});

/* cachet : nom de la société gravé sur l'anneau, emblème au centre */
function cachet(f, cx, cy, R, c, a, g, txt){
  const rt = R*.7, id = uid('cc'), t = String(txt || f.societe || '').toUpperCase(), circ = 2*Math.PI*rt, n = Math.max(6, t.length);
  const s = Math.min(R*.2, circ*.78/(n*(.69 + .3))), est = n*(s*.69 + s*.3);
  return `<defs><path id="${id}" d="M${r2(cx)} ${r2(cy + rt)}A${r2(rt)} ${r2(rt)} 0 1 1 ${r2(cx)} ${r2(cy - rt)}A${r2(rt)} ${r2(rt)} 0 1 1 ${r2(cx)} ${r2(cy + rt)}"/></defs>`
    + cercle(cx, cy, R, g, .42, c) + cercle(cx, cy, R - .9, g, .14) + cercle(cx, cy, R*.62, g, .2)
    + `<text font-family="${F.tenor}" font-size="${r2(s)}" fill="${lisible(clair(a, .12), c, 4.6)}" letter-spacing="${r2(s*.3)}"${est > circ*.8 ? ` textLength="${r2(circ*.8)}" lengthAdjust="spacingAndGlyphs"` : ''}><textPath href="#${id}" startOffset="50%" text-anchor="middle">${ESC(t)}</textPath></text>`
    + `<path d="${etoile8(cx, cy + rt + s*.32, s*.42, .55)}" fill="${g}"/>` + embleme(f, cx, cy, R*.44, {c, a, sombre:true, g, encre:g, cadre:'nu', ff:F.tenor}); }
carte('Cachet', ['avocat', 'restaurant', 'commerce', 'agriculture'], '#2B1E1A|#C9A463', F.tenor, {fam:'Formes nobles',
  recto:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, 40, H), d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, W, H, {cx:.25}) + cachet(f, 18, H/2, 12.4, c, a, g.url)
      + T(37, 21, f.nom, 3.05, {ff:F.tenor, caps:true, ls:.55, fill:p.surC, max:42}) + T(37, 25.4 + d, f.fonction, 1.44, {caps:true, w:500, ls:.45, fill:p.orS, max:42})
      + coords(f, 37, 47.4, {haut:true, pas:3.25, s:1.64, w:400, fill:p.surC2, max:42}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, R = v ? 19 : 17, cy = v ? 37 : 24.4;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + cachet(f, Z.W/2, cy, R, c, a, g.url)
      + T(Z.W/2, cy + R + (v ? 9 : 6.8), f.site || f.email, 1.6, {ls:.25, w:400, al:'c', fill:p.orS, max:Z.W - 14}); },
  rectoV:(f, c, a) => { const p = P(c, a), g = dore(a, 0, 0, VW, 40), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + velours(c, VW, VH, {cy:.25}) + cachet(f, X, 21, 13.4, c, a, g.url)
      + T(X, 46.4, f.nom, 2.9, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:p.surC, max:47}) + T(X, 50.8 + d, f.fonction, 1.42, {caps:true, w:500, ls:.45, al:'c', fill:p.orS, max:46})
      + coords(f, X, 78.4, {al:'c', haut:true, pas:3.15, s:1.6, w:400, fill:p.surC2, max:47}); },
  mat:matFilets});

/* ===================== 10. PASTELS PRÉCIEUX ===================== */
carte('Poudre', ['beaute', 'medical', 'commerce', 'restaurant'], '#4A2C3A|#C99A85', F.italiana, {fam:'Pastels précieux',
  recto:(f, c, a) => { const p = P(c, a), fond = melange(a, '#ffffff', .8), g = dore(a, 15, 0, 70, H), d = dyN(), y2 = 45.2, at = lisible(fonce(a, .4), fond, 4.6);
    return `<defs>${g.defs}</defs>` + aplat(fond, W, H) + `<path d="${archeO(W/2, H + 1, 52, 50.4)}" fill="none" stroke="${g.url}" stroke-width=".32"/><path d="${archeO(W/2, H + 1, 49.6, 48)}" fill="none" stroke="${g.url}" stroke-width=".14"/>`
      + embleme(f, W/2, 13.4, 3.6, {c, a, g:g.url, encre:at, cadre:'simple', ff:F.italiana})
      + T(W/2, 26.2, f.nom, 3.9, {ff:F.italiana, caps:true, ls:.5, al:'c', fill:c, max:46})
      + T(W/2, 31 + d, f.fonction, 2.5, {ff:F.cormorant, w:500, it:true, al:'c', fill:at, max:44})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.35*kp(), {al:'c', s:1.62, fill:c, sep:g.url, max:46})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.62, fill:c, sep:g.url, max:46}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, w = v ? 40 : 40, h = v ? 66 : 46;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + `<path d="${archeO(Z.W/2, (Z.H + h)/2, w, h)}Z" fill="none" stroke="${g.url}" stroke-width=".32"/><path d="${archeO(Z.W/2, (Z.H + h)/2 - 1.2, w - 2.4, h - 2.4)}Z" fill="none" stroke="${g.url}" stroke-width=".14"/>`
      + T2(Z.W/2, Z.H/2 + (v ? 4 : 3.4), f.societe, v ? 2.9 : 3, {ff:F.italiana, caps:true, ls:.5, al:'c', fill:p.surC, max:w - 8}, 3.8)
      + T(Z.W/2, Z.H/2 + (v ? 12 : 10.4) + apres(), f.site || f.email, 1.5, {ls:.2, al:'c', fill:p.orS, max:w - 6}); },
  rectoV:(f, c, a) => { const p = P(c, a), fond = melange(a, '#ffffff', .8), g = dore(a, 0, 0, VW, VH), X = VW/2, d = dyN(), at = lisible(fonce(a, .4), fond, 4.6);
    return `<defs>${g.defs}</defs>` + aplat(fond, VW, VH) + `<path d="${archeO(X, VH - 5, 43, 75)}Z" fill="none" stroke="${g.url}" stroke-width=".32"/><path d="${archeO(X, VH - 6.2, 40.6, 72.6)}Z" fill="none" stroke="${g.url}" stroke-width=".14"/>`
      + embleme(f, X, 22, 4.2, {c, a, g:g.url, encre:at, cadre:'simple', ff:F.italiana})
      + T(X, 38, f.nom, 3.5, {ff:F.italiana, caps:true, ls:.35, al:'c', fill:c, max:37}) + T(X, 42.6 + d, f.fonction, 2.3, {ff:F.cormorant, w:500, it:true, al:'c', fill:at, max:36})
      + coords(f, X, 73.4, {al:'c', haut:true, pas:3.15, s:1.56, fill:c, max:37}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(melange(a, '#ffffff', .8), w, h, x, y) + ligne(x, y + h - 1.4, x + w, y + h - 1.4, g.url, .35); }});

/* eucalyptus : tige souple et feuilles rondes par paires */
function eucalyptus(P0, P1, P2, P3, tige, fe, trait, k=1){
  const B = (t) => [0, 1].map(i => (1 - t)**3*P0[i] + 3*(1 - t)**2*t*P1[i] + 3*(1 - t)*t*t*P2[i] + t**3*P3[i]);
  let s = `<path d="M${r2(P0[0])} ${r2(P0[1])}C${r2(P1[0])} ${r2(P1[1])} ${r2(P2[0])} ${r2(P2[1])} ${r2(P3[0])} ${r2(P3[1])}" fill="none" stroke="${tige}" stroke-width="${r2(.26*k)}"/>`;
  for (let i = 0; i < 9; i++) { const t = .08 + i*.1, [x, y] = B(t), [x2, y2] = B(t + .01), an = Math.atan2(y2 - y, x2 - x), r = (2.5 - i*.17)*k;
    [-1, 1].forEach(sd => { const ox = x + Math.cos(an + sd*1.35)*r*.86, oy = y + Math.sin(an + sd*1.35)*r*.86;
      s += `<ellipse cx="${r2(ox)}" cy="${r2(oy)}" rx="${r2(r)}" ry="${r2(r*.82)}" transform="rotate(${r2(an*57.3)} ${r2(ox)} ${r2(oy)})" fill="${fe}" stroke="${trait}" stroke-width="${r2(.13*k)}"/>`; }); }
  return s; }
carte('Sauge', ['beaute', 'agriculture', 'medical', 'restaurant'], '#2E4A3E|#B8975A', F.cormorant, {fam:'Pastels précieux',
  recto:(f, c, a) => { const p = P(c, a), fond = melange(c, '#ffffff', .74), g = dore(a, 0, 0, 30, H), d = dyN(), tx2 = lisible(fonce(c, .1), fond, 7);
    return `<defs>${g.defs}</defs>` + aplat(fond, W, H) + eucalyptus([7, 56], [2, 40], [16, 20], [12, 3], g.url, melange(c, '#ffffff', .52), g.url)
      + T(29, 12.4, f.societe, 1.38, {ff:F.tenor, caps:true, ls:.85, fill:tx2, max:50})
      + T(29, 22, f.nom, 5, {ff:F.cormorant, w:600, fill:tx2, max:50}) + T(29, 26.4 + d, f.fonction, 1.48, {ff:F.tenor, caps:true, ls:.55, fill:tx2, max:50})
      + coords(f, 29, 47.6, {haut:true, pas:3.25, s:1.7, w:400, fill:tx2, max:50}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 36 : 22;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H)
      + eucalyptus([Z.W/2 - 1, cy + (v ? 20 : 17)], [Z.W/2 - (v ? 20 : 22), cy + 8], [Z.W/2 - (v ? 18 : 22), cy - 10], [Z.W/2 - 6, cy - (v ? 19 : 16)], g.url, melange(c, '#ffffff', .12), g.url, .8)
      + eucalyptus([Z.W/2 + 1, cy + (v ? 20 : 17)], [Z.W/2 + (v ? 20 : 22), cy + 8], [Z.W/2 + (v ? 18 : 22), cy - 10], [Z.W/2 + 6, cy - (v ? 19 : 16)], g.url, melange(c, '#ffffff', .12), g.url, .8)
      + embleme(f, Z.W/2, cy, v ? 5.6 : 5, {c, a, sombre:true, g:g.url, encre:g.url, cadre:'nu', ff:F.cormorant})
      + T2(Z.W/2, cy + (v ? 29 : 24.4), f.societe, v ? 2.4 : 2.5, {ff:F.cormorant, w:600, caps:true, ls:.6, al:'c', fill:p.surC, max:Z.W - 14}, 3.2); },
  rectoV:(f, c, a) => { const p = P(c, a), fond = melange(c, '#ffffff', .74), g = dore(a, 0, 0, VW, 35), X = VW/2, d = dyN(), tx2 = lisible(fonce(c, .1), fond, 7);
    return `<defs>${g.defs}</defs>` + aplat(fond, VW, VH) + eucalyptus([-1, 30], [14, 34], [32, 26], [52, 6], g.url, melange(c, '#ffffff', .52), g.url, .9)
      + T(X, 45.6, f.nom, 4.6, {ff:F.cormorant, w:600, al:'c', fill:tx2, max:47}) + T(X, 50 + d, f.fonction, 1.45, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:tx2, max:46})
      + coords(f, X, 78, {al:'c', haut:true, pas:3.2, s:1.64, w:400, fill:tx2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(melange(c, '#ffffff', .74), w, h, x, y) + clip(rectP(x, y, w, h), eucalyptus([x + w - 2, y + h + 2], [x + w - h*.6, y + h*.6], [x + w - h*1.2, y + h*.5], [x + w - h*2, y + h*.25], g.url, melange(c, '#ffffff', .52), g.url, Math.min(1.1, h/22))); }});

carte('Sable', ['restaurant', 'beaute', 'commerce', 'agriculture'], '#4B2E22|#B97A4B', F.gilda, {fam:'Pastels précieux',
  recto:(f, c, a) => { const p = P(c, a), fond = melange(a, '#ffffff', .76), g = dore(a, 20, 30, 65, H), d = dyN(), tx2 = lisible(c, fond, 7), at = lisible(fonce(a, .35), fond, 4.6);
    return `<defs>${g.defs}</defs>` + aplat(fond, W, H) + `<path d="M${W/2 - 9.5} ${H}A9.5 9.5 0 0 1 ${W/2 + 9.5} ${H}Z" fill="${g.url}"/>`
      + [12.6, 15.6, 18.4].map((r, i) => `<path d="M${r2(W/2 - r)} ${H}A${r} ${r} 0 0 1 ${r2(W/2 + r)} ${H}" fill="none" stroke="${g.url}" stroke-width="${[.34, .2, .14][i]}"/>`).join('')
      + T(W/2, 10.6, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, al:'c', fill:at, max:64})
      + T(W/2, 18.6, f.nom, 4.3, {ff:F.gilda, al:'c', fill:tx2, max:70}) + T(W/2, 23 + d, f.fonction, 2.45, {ff:F.cormorant, w:500, it:true, al:'c', fill:at, max:62})
      + rangee(f, ['tel', 'email'], W/2, 29.4 + d, {al:'c', s:1.62, fill:tx2, sep:g.url, max:72})
      + rangee(f, ['site', 'adresse'], W/2, 29.4 + d + 3.3*kp(), {al:'c', s:1.62, fill:tx2, sep:g.url, max:72}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 34 : 21.6;
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + cercle(Z.W/2, cy, 6.4, null, 0, g.url)
      + [9.2, 11.8, 14.2].map((r, i) => cercle(Z.W/2, cy, r, g.url, [.34, .2, .14][i])).join('')
      + embleme(f, Z.W/2, cy, 4.2, {c, a, g:g.url, encre:fonce(c, .1), cadre:'nu', ff:F.gilda, mono:true})
      + T2(Z.W/2, cy + (v ? 24 : 21.6), f.societe, v ? 2.3 : 2.4, {ff:F.gilda, caps:true, ls:.7, al:'c', fill:p.surC, max:Z.W - 14}, 3.1)
      + (v ? T(Z.W/2, cy + 31 + apres(), f.site || f.email, 1.5, {ls:.2, w:400, al:'c', fill:p.orS, max:Z.W - 14}) : ''); },
  rectoV:(f, c, a) => { const p = P(c, a), fond = melange(a, '#ffffff', .76), g = dore(a, 0, 55, VW, VH), X = VW/2, d = dyN(), tx2 = lisible(c, fond, 7), at = lisible(fonce(a, .35), fond, 4.6);
    return `<defs>${g.defs}</defs>` + aplat(fond, VW, VH) + `<path d="M${X - 9} ${VH}A9 9 0 0 1 ${X + 9} ${VH}Z" fill="${g.url}"/>`
      + [12, 14.8, 17.4].map((r, i) => `<path d="M${r2(X - r)} ${VH}A${r} ${r} 0 0 1 ${r2(X + r)} ${VH}" fill="none" stroke="${g.url}" stroke-width="${[.34, .2, .14][i]}"/>`).join('')
      + T(X, 13, f.societe, 1.32, {ff:F.tenor, caps:true, ls:.8, al:'c', fill:at, max:46})
      + T(X, 24, f.nom, 4, {ff:F.gilda, al:'c', fill:tx2, max:47}) + T(X, 28.4 + d, f.fonction, 2.35, {ff:F.cormorant, w:500, it:true, al:'c', fill:at, max:46})
      + coords(f, X, 37 + d, {al:'c', pas:3.2, s:1.6, fill:tx2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(melange(a, '#ffffff', .76), w, h, x, y) + `<path d="M${r2(x + w - h*1.2)} ${r2(y + h)}A${r2(h*.7)} ${r2(h*.7)} 0 0 1 ${r2(x + w - h*1.2 + h*1.4)} ${r2(y + h)}Z" fill="${g.url}"/>`; }});

carte('Horizon', ['transport', 'conseil', 'informatique', 'medical'], '#1F3A5F|#AEB8C6', F.tenor, {fam:'Pastels précieux',
  recto:(f, c, a) => { const p = P(c, a), fond = melange(c, '#ffffff', .86), g = dore(a, 45, 5, W, 45), d = dyN(), tx2 = lisible(c, fond, 7);
    return `<defs>${g.defs}</defs>` + aplat(fond, W, H) + clip(rectP(0, 0, W, H), cercle(67, 24, 15.5, g.url, .35) + cercle(67, 24, 12.4, g.url, .14) + cercle(67, 24, 9, null, 0, c))
      + ligne(40, 33, W, 33, g.url, .4) + aplat(fond, W - 40, H - 33.2, 40, 33.2)
      + T(7, 12.4, f.societe, 1.36, {ff:F.tenor, caps:true, ls:.85, fill:tx2, max:30})
      + T(7, 21.6, f.nom, 3, {ff:F.tenor, caps:true, ls:.55, fill:tx2, max:46}) + T(7, 26 + d, f.fonction, 1.44, {caps:true, w:500, ls:.45, fill:tx2, max:40})
      + coords(f, 7, 47.6, {haut:true, pas:3.25, s:1.66, w:400, fill:tx2, max:62}); },
  verso:(f, c, a, Z) => { const p = P(c, a), g = dore(a, 0, 0, Z.W, Z.H), v = Z.H > Z.W, cy = v ? 34 : 22, yh = cy + (v ? 8 : 6.6);
    return `<defs>${g.defs}</defs>` + velours(c, Z.W, Z.H) + cercle(Z.W/2, cy, v ? 15 : 13, g.url, .35) + cercle(Z.W/2, cy, v ? 8.6 : 7.6, null, 0, g.url)
      + ligne(0, yh, Z.W, yh, g.url, .4) + aplat(c, Z.W, Z.H - yh - .2, 0, yh + .2)
      + T2(Z.W/2, yh + (v ? 13 : 10.6), f.societe, v ? 2.2 : 2.3, {ff:F.tenor, caps:true, ls:1, al:'c', fill:p.surC, max:Z.W - 14}, 3.1); },
  rectoV:(f, c, a) => { const p = P(c, a), fond = melange(c, '#ffffff', .86), g = dore(a, 0, 0, VW, 40), X = VW/2, d = dyN(), tx2 = lisible(c, fond, 7);
    return `<defs>${g.defs}</defs>` + aplat(fond, VW, VH) + cercle(X, 19, 12.5, g.url, .35) + cercle(X, 19, 10, g.url, .14) + cercle(X, 19, 7.2, null, 0, c) + ligne(0, 26.5, VW, 26.5, g.url, .4) + aplat(fond, VW, 7, 0, 26.7)
      + T(X, 42, f.nom, 2.9, {ff:F.tenor, caps:true, ls:.5, al:'c', fill:tx2, max:47}) + T(X, 46.4 + d, f.fonction, 1.42, {caps:true, w:500, ls:.45, al:'c', fill:tx2, max:46})
      + T(X, 50.8 + d, f.societe, 1.32, {ff:F.tenor, caps:true, ls:.6, al:'c', fill:tx2, max:46})
      + coords(f, X, 78, {al:'c', haut:true, pas:3.2, s:1.62, w:400, fill:tx2, max:47}); },
  mat:(c, a, x, y, w, h) => { const g = dore(a, x, y, x + w, y + h); return `<defs>${g.defs}</defs>` + aplat(melange(c, '#ffffff', .86), w, h, x, y) + cercle(x + w - h*.9, y + h*.62, h*.32, null, 0, c) + aplat(melange(c, '#ffffff', .86), h*.8, h*.4, x + w - h*1.3, y + h*.62) + ligne(x, y + h*.62, x + w, y + h*.62, g.url, .4); }});

/* nacre : fond irisé (rose, bleu, vert d'eau, champagne) */
function nacre(w, h, seed){ const R = alea(seed), cols = ['#F2D7E2', '#D6E4F4', '#D9F0E6', '#F3E8D2', '#E6DAF2']; let s = aplat('#FBFAF8', w, h);
  cols.forEach((col, i) => { const g = uid('na'), cx = R()*w, cy = R()*h, r = Math.max(w, h)*(.45 + R()*.3);
    s += `<defs><radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}"><stop offset="0" stop-color="${col}" stop-opacity=".95"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs><rect width="${r2(w)}" height="${r2(h)}" fill="url(#${g})"/>`; });
  return s; }
const irise = (x1, y1, x2, y2) => { const g = uid('ir'); return {url:`url(#${g})`, defs:`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}"><stop offset="0" stop-color="#B98AA4"/><stop offset=".3" stop-color="#8FA6C8"/><stop offset=".55" stop-color="#8EBBA8"/><stop offset=".8" stop-color="#C4A46E"/><stop offset="1" stop-color="#B08AB8"/></linearGradient>`}; };
carte('Nacre', ['beaute', 'medical', 'conseil', 'commerce'], '#2C2F3A|#B4A9C6', F.bodoni, {fam:'Pastels précieux',
  recto:(f, c, a) => { const p = P(c, a), g = irise(0, 0, W, H), d = dyN(), y2 = 46.8;
    return `<defs>${g.defs}</defs>` + nacre(W, H, 3) + `<rect x="3.6" y="3.6" width="${W - 7.2}" height="${H - 7.2}" fill="none" stroke="${g.url}" stroke-width=".25"/>`
      + embleme(f, W/2, 12.4, 3.8, {c, a, g:g.url, encre:g.url, cadre:'double', ff:F.bodoni})
      + T(W/2, 25, f.nom, 3.4, {ff:F.bodoni, w:500, caps:true, ls:1, al:'c', fill:c, max:70})
      + T(W/2, 29.8 + d, f.fonction, 2.45, {ff:F.bodoni, it:true, al:'c', fill:melange(c, '#ffffff', .2), max:62})
      + rangee(f, ['tel', 'email'], W/2, y2 - 3.4*kp(), {al:'c', s:1.64, fill:c, sep:g.url, max:70})
      + rangee(f, ['site', 'adresse'], W/2, y2, {al:'c', s:1.64, fill:c, sep:g.url, max:70}); },
  verso:(f, c, a, Z) => { const v = Z.H > Z.W, L = lettre(f), s = v ? 34 : 30, cy = v ? 40 : 28, g = irise(Z.W/2 - s/2, cy - s/2, Z.W/2 + s/2, cy + s/2);
    return `<defs>${g.defs}</defs>` + nacre(Z.W, Z.H, v ? 11 : 7) + `<text x="${r2(Z.W/2)}" y="${r2(cy + s*.18)}" font-family="${F.pinyon}" font-size="${r2(s)}" text-anchor="middle" fill="${g.url}" class="deco">${L}</text>`
      + T2(Z.W/2, cy + s*.18 + (v ? 10 : 9), f.societe, 2, {ff:F.tenor, caps:true, ls:1, al:'c', fill:c, max:Z.W - 14}, 3); },
  rectoV:(f, c, a) => { const g = irise(0, 0, VW, VH), X = VW/2, d = dyN();
    return `<defs>${g.defs}</defs>` + nacre(VW, VH, 5) + `<rect x="3.6" y="3.6" width="${VW - 7.2}" height="${VH - 7.2}" fill="none" stroke="${g.url}" stroke-width=".25"/>`
      + embleme(f, X, 18, 4.6, {c, a, g:g.url, encre:g.url, cadre:'double', ff:F.bodoni})
      + T(X, 37, f.nom, 3.05, {ff:F.bodoni, w:500, caps:true, ls:.7, al:'c', fill:c, max:44}) + T(X, 41.6 + d, f.fonction, 2.3, {ff:F.bodoni, it:true, al:'c', fill:melange(c, '#ffffff', .2), max:44})
      + coords(f, X, 76.4, {al:'c', haut:true, pas:3.15, s:1.6, fill:c, max:44}); },
  mat:(c, a, x, y, w, h) => `<g transform="translate(${r2(x)} ${r2(y)})">${nacre(w, h, 9)}</g>`});


const DECOR = {'Sceau d’or':'bandeau', 'Éventail':'bandeau', 'Gravure Art déco':'cadre', 'Initiale d’or':'colonne', 'Lignes d’or':'colonne', 'Bodoni':'pied', 'Cartouche':'bandeau', 'Filigrane':'bandeau',
  'Signature':'pied', 'Portique':'colonne', 'Carrare':'bandeau', 'Nero':'bandeau', 'Verde':'colonne', 'Arche de marbre':'bandeau', 'Rosé':'bandes', 'Émeraude déco':'bandeau', 'Rayonnement':'coin',
  'Arcs':'coin_bas', 'Écailles':'pied', 'Arlequin':'bandes', 'Étoile de zellige':'colonne', 'Porte bleue':'bandeau', 'Kairouan':'bandeau', 'Brin de jasmin':'colonne', 'Rameau d’olivier':'pied', 'Carthage':'bandes',
  'Fenêtre moucharabieh':'colonne_d', 'Kilim':'bandeau', 'Qallaline':'colonne', 'Calligraphie d’or':'pied', 'Point d’or':'bandeau', 'Verticale':'colonne', 'Fil d’or':'pied', 'Bloc':'bandeau', 'Grand nom':'cadre',
  'Ondes d’or':'bandeau', 'Lignes de niveau':'bandeau', 'Certificat':'cadre', 'Soie':'pied', 'Cannelures':'colonne', 'Médaille':'bandeau', 'Biais':'pied', 'Hexagone':'colonne', 'Armoiries':'bandeau',
  'Cachet':'bandeau', 'Poudre':'pied', 'Sauge':'colonne', 'Sable':'pied', 'Horizon':'bandeau', 'Nacre':'bandes'};
window.MOTEUR_EXCEPTION = {FX, CX, HZ, VZ, larg, T, P,
  cartes:() => CX.map(d => ({nom:d.nom, fam:d.fam, style:'exception', vedette:true, metiers:d.metiers, teinte:d.teinte, police:d.police, decor:DECOR[d.nom] || 'bandeau', arabe:!!d.arabe,
    recto:(f, c, a) => d.recto(f, c, a), verso:(f, c, a) => d.verso(f, c, a, HZ), rectoV:(f, c, a) => d.rectoV(f, c, a), versoV:(f, c, a) => d.verso(f, c, a, VZ),
    matiere:(c, a, x, y, w, h) => d.mat(c, a, x, y, w, h)}))};
})();
/* EXCEPTION>> */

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

const NC_DATA = {"L1":[["nu+pile",0,"avocat","078"],["bande_h_logo+split",2,"medical","103"],["bande_b_coords+ligne",3,"medical","009"],["bande_g_logo+pile",4,"medical","075"],["bande_d_logo+pile",5,"medical","101"],["echarpe+pile",6,"btp","158"],["coin_plie+pile",7,"medical","014"],["escalier+centre",0,"btp","043"],["demi_soleil+split",1,"medical","029"],["pilule_logo+centre",2,"medical","050"],["cadre_l+haut_bas",3,"avocat","077"],["hexa_logo+pile",5,"medical","210"],["vague_g+pile",6,"medical","114"],["points_d+pile",7,"medical","078"],["double_bande+haut_bas",0,"medical","068"],["ruban+centre",1,"avocat","044"],["arc_coin+pile",2,"medical","075"],["barres_v+pile",3,"conseil","012"],["cercles_d+haut_bas",4,"medical","040"],["bande_texte_v+pile",5,"avocat","085"],["chevron_g+centre",6,"conseil","075"],["fenetre+pile",7,"conseil","080"],["ligne_mediane+haut_bas",0,"avocat","076"],["nu+haut_bas",1,"avocat","004"],["bande_h_logo+ligne",3,"medical","002"],["echarpe+icones",4,"conseil","088"],["coin_plie+droite",5,"conseil","066"],["demi_soleil+ligne",6,"restaurant","097"],["cadre_l+centre",7,"avocat","069"],["mosaique+droite",0,"informatique","014"],["points_d+haut_bas",1,"informatique","076"],["double_bande+centre",2,"avocat","029"],["arc_coin+icones",4,"medical","075"],["barres_v+haut_bas",5,"avocat","037"],["cercles_d+centre",6,"medical","050"],["bande_texte_v+haut_bas",7,"medical","085"],["nu+centre",0,"conseil","071"],["coin_plie+icones",2,"avocat","066"],["cadre_l+split",3,"btp","008"],["points_d+centre",4,"medical","078"],["double_bande+split",5,"restaurant","059"],["barres_v+centre",6,"btp","010"],["cercles_d+nom_bas",7,"medical","040"],["bande_texte_v+droite",0,"beaute","085"],["cadre_l+ligne",3,"medical","008"],["barres_v+droite",4,"avocat","200"],["nu+split",5,"avocat","192"],["barres_v+nom_bas",7,"medical","085"],["nu+nom_bas",0,"avocat","037"],["nu+ligne",2,"conseil","002"]],"L2":[["P01","008"],["P02","109"],["P04","077"],["P05","081"],["P06","007"],["P07","063"],["P09","172"],["P10","071"],["P11","101"],["P12","086"],["P13","073"],["P14","061"],["P15","063"],["P16","071"],["P17","011"],["P18","210"],["P20","111"],["P21","068"],["P22","072"],["P23","080"],["P24","108"],["P25","016"],["P26","081"],["P28","063"],["P30","002"],["P31","096"],["P32","071"],["P33","090"],["P34","109"],["P35","090"],["P36","092"],["P37","086"],["P38","074"],["P39","111"],["P40","207"],["P42","172"],["P44","071"],["P47","210"],["P48","092"],["P49","080"],["P50","074"],["P51","012"],["P53","172"],["P54","091"],["P55","069"],["P56","002"],["P57","172"],["P58","029"],["P59","021"],["P60","108"]],"L3":[["compo:soleil_coupe+pile",0,"medical","014"],["compo:lune_bas+pile",1,"avocat","029"],["compo:demi_soleil+centre_court",2,"conseil","029"],["compo:diagonale+pile",3,"restaurant","079"],["compo:grand_triangle+pile",4,"beaute","172"],["compo:coin_concentrique+pile",0,"btp","070"],["compo:arcs_coin+haut_bas",1,"commerce","076"],["compo:confettis+centre",2,"auto","069"],["compo:trois_cercles+haut_bas",3,"transport","040"],["compo:frise_haut+haut_bas",4,"informatique","014"],["compo:decoupe+deux_lignes",0,"agriculture","079"],["compo:bande_evidee+deux_lignes",1,"medical","030"],["compo:pilule_nom+coords_bas",2,"avocat","105"],["compo:demis_faces+centre",3,"conseil","042"],["compo:losange_coupe+haut_bas",4,"restaurant","040"],["compo:points_coin+haut_bas_court",0,"beaute","033"],["compo:barres+centre",1,"btp","158"],["compo:zigzag+pile_court",2,"commerce","015"],["compo:cercle_partage+pile",3,"auto","200"],["compo:triangles_opposes+centre",4,"transport","069"],["compo:disque_logo+centre_sans_logo",0,"informatique","203"],["compo:pixels+deux_lignes",1,"agriculture","066"],["compo:cercles_croissants+nom_bas",2,"medical","014"],["compo:grand_anneau+pile",3,"avocat","172"],["compo:quart_bas+haut_court2",4,"conseil","005"],["compo:carres_decales+deux_lignes",0,"restaurant","024"],["compo:demi_suspendu+nom_bas",1,"beaute","014"],["compo:pyramide+droite",2,"btp","029"],["compo:festons+haut_bas",3,"commerce","032"],["compo:socle_festonne+coords_socle",4,"auto","106"],["compo:equerres+haut_bas",0,"transport","069"],["compo:eventail+droite",1,"informatique","102"],["compo:panneau_cercles+droite",2,"agriculture","101"],["compo:damier+haut_bas",3,"medical","032"],["compo:anneaux+haut_bas_court",4,"avocat","076"],["compo:triangle_haut+centre_sans_logo2",0,"conseil","203"],["compo:bande_mediane+autour_bande",1,"restaurant","082"],["compo:colonne_formes+haut_bas",2,"beaute","037"],["compo:coins_ronds+centre",3,"btp","069"],["compo:vague_bas+haut_bas_court",4,"commerce","009"],["compo:losanges_grille+haut_bas",0,"auto","076"],["compo:bandes_obliques+pile_etroit",1,"transport","172"],["droite+pastilles+droite",2,"informatique","069"],["gauche+bauhaus+pile",3,"agriculture","003"],["coin+pastilles+haut_bas",4,"medical","034"],["coin+bauhaus+droite",0,"avocat","024"],["coin+bauhaus+nom_bas",1,"conseil","034"],["coin+bauhaus+icones",2,"restaurant","034"],["coin_bas+pastilles+pile",3,"beaute","029"],["coin_bas+arches+haut_bas",4,"btp","009"],["coin_bas+bauhaus+centre",0,"commerce","075"],["coin_bas+bauhaus+nom_bas",1,"auto","209"],["coin_bas+bauhaus+icones",2,"transport","209"],["liseré_d+losanges+pile",3,"informatique","172"],["liseré_d+bauhaus+haut_bas",4,"agriculture","040"],["liseré_d+bauhaus+droite",0,"medical","030"],["liseré_d+bauhaus+nom_bas",1,"avocat","040"],["liseré_d+arches+icones",2,"conseil","040"],["liseré_g+bauhaus+pile",3,"restaurant","085"],["liseré_g+bauhaus+nom_bas",4,"beaute","085"],["liseré_g+bauhaus+icones",0,"btp","085"],["deux_coins+bauhaus+pile",1,"commerce","069"],["deux_coins+bauhaus+droite",2,"auto","069"],["equerre+bauhaus+haut_bas",3,"transport","039"],["equerre+bauhaus+centre",4,"informatique","029"],["colonne+bauhaus+split",0,"agriculture","061"],["compo:coin_concentrique+haut_bas",1,"medical","070"],["compo:arcs_coin+deux_lignes",2,"avocat","005"],["compo:trois_cercles+centre",3,"conseil","050"],["compo:frise_haut+centre",4,"restaurant","021"],["compo:bande_evidee+droite",0,"beaute","030"],["compo:demis_faces+haut_bas",1,"btp","040"],["compo:losange_coupe+centre",2,"commerce","050"],["compo:barres+droite",3,"auto","069"],["compo:zigzag+haut_bas_court",4,"informatique","035"],["compo:triangles_opposes+icones",0,"medical","069"],["compo:pixels+haut_bas",1,"avocat","066"],["compo:cercles_croissants+haut_bas",2,"conseil","086"],["compo:grand_anneau+haut_bas",3,"restaurant","040"],["compo:pyramide+deux_lignes",4,"beaute","029"],["compo:festons+deux_lignes",0,"btp","042"],["compo:eventail+deux_lignes",1,"commerce","075"],["compo:damier+deux_lignes",2,"medical","042"],["compo:anneaux+centre_court",3,"avocat","013"],["compo:colonne_formes+deux_lignes",4,"conseil","006"],["compo:vague_bas+centre_court",0,"restaurant","009"],["compo:losanges_grille+droite",1,"beaute","134"],["compo:coin_concentrique+centre",2,"btp","070"],["compo:trois_cercles+nom_bas",3,"commerce","040"],["compo:demis_faces+nom_bas",4,"medical","032"],["compo:losange_coupe+droite",0,"avocat","064"],["compo:zigzag+centre_court",1,"conseil","015"],["compo:pixels+droite",2,"restaurant","066"],["compo:festons+centre",3,"medical","042"],["compo:vague_bas+pile_court",4,"conseil","019"],["compo:losange_coupe+nom_bas",0,"restaurant","040"],["compo:grand_anneau+droite",1,"medical","069"],["compo:festons+nom_bas",2,"conseil","042"],["compo:grand_anneau+nom_bas",3,"medical","040"],["compo:colonne_formes+droite",4,"medical","134"]],"L4":[["medecin-generaliste","medaillon",0,0,"medical","192",0],["medecin-generaliste","capitales",0,1,"medical","071",1],["medecin-generaliste","frise",0,2,"medical","075",2],["medecin-generaliste","lune",1,3,"medical","065",3],["medecin-generaliste","fenetre",0,4,"medical","080",0],["medecin-generaliste","filigrane",1,5,"medical","134",1],["medecin-generaliste","bandeau",0,0,"medical","002",2],["medecin-generaliste","coin_sombre",1,1,"medical","086",3],["medecin-generaliste","lettrine",0,2,"medical","007",0],["medecin-generaliste","filigrane_centre",0,3,"medical","002",1],["dentiste","losange",1,1,"medical","051",1],["dentiste","embleme",0,2,"medical","209",2],["dentiste","tete_sombre",0,3,"medical","103",3],["dentiste","diagonale",0,4,"medical","022",0],["dentiste","nuit",1,5,"medical","063",1],["dentiste","cadre_motif",0,0,"medical","164",2],["dentiste","ivoire",0,1,"medical","071",3],["dentiste","sceau_registre",1,2,"medical","095",0],["dentiste","plinthe",0,3,"medical","029",1],["dentiste","arche",1,4,"medical","092",2],["cardiologue","colonne",0,2,"medical","085",2],["cardiologue","ecusson",0,3,"medical","111",3],["cardiologue","medaillon",0,4,"medical","192",0],["cardiologue","capitales",0,5,"medical","071",1],["cardiologue","frise",0,0,"medical","075",2],["cardiologue","lune",0,1,"medical","088",3],["cardiologue","fenetre",1,2,"medical","111",0],["cardiologue","filigrane",0,3,"medical","172",1],["cardiologue","bandeau",1,4,"medical","002",2],["cardiologue","coin_sombre",0,5,"medical","070",3],["pediatre","filigrane_centre",0,3,"medical","002",3],["pediatre","panneau",0,4,"medical","090",0],["pediatre","losange",1,5,"medical","051",1],["pediatre","embleme",0,0,"medical","209",2],["pediatre","tete_sombre",0,1,"medical","103",3],["pediatre","diagonale",0,2,"medical","022",0],["pediatre","nuit",1,3,"medical","063",1],["pediatre","cadre_motif",0,4,"medical","175",2],["pediatre","ivoire",0,5,"medical","164",3],["pediatre","sceau_registre",1,0,"medical","095",0],["gynecologue","arche",0,4,"medical","111",0],["gynecologue","geant",1,5,"medical","020",1],["gynecologue","colonne",0,0,"medical","085",2],["gynecologue","ecusson",0,1,"medical","111",3],["gynecologue","medaillon",0,2,"medical","192",0],["gynecologue","capitales",0,3,"medical","071",1],["gynecologue","frise",0,4,"medical","075",2],["gynecologue","lune",0,5,"medical","088",3],["gynecologue","fenetre",1,0,"medical","111",0],["gynecologue","filigrane",0,1,"medical","172",1],["ophtalmologue","coin_sombre",0,5,"medical","070",1],["ophtalmologue","lettrine",1,0,"medical","051",2],["ophtalmologue","filigrane_centre",0,1,"medical","002",3],["ophtalmologue","panneau",1,2,"medical","003",0],["ophtalmologue","losange",0,3,"medical","111",1],["ophtalmologue","embleme",1,4,"medical","209",2],["ophtalmologue","tete_sombre",0,5,"medical","103",3],["ophtalmologue","diagonale",1,0,"medical","011",0],["ophtalmologue","nuit",0,1,"medical","063",1],["ophtalmologue","cadre_motif",0,2,"medical","175",2],["dermatologue","sceau_registre",0,0,"medical","111",2],["dermatologue","plinthe",0,1,"medical","029",3],["dermatologue","arche",0,2,"medical","111",0],["dermatologue","geant",1,3,"medical","020",1],["dermatologue","colonne",0,4,"medical","085",2],["dermatologue","ecusson",0,5,"medical","111",3],["dermatologue","medaillon",0,0,"medical","192",0],["dermatologue","capitales",0,1,"medical","071",1],["dermatologue","frise",0,2,"medical","075",2],["dermatologue","lune",0,3,"medical","088",3],["orl","filigrane",1,1,"medical","134",3],["orl","bandeau",0,2,"medical","002",0],["orl","coin_sombre",0,3,"medical","070",1],["orl","lettrine",1,4,"medical","051",2],["orl","filigrane_centre",0,5,"medical","002",3],["orl","panneau",1,0,"medical","003",0],["orl","losange",0,1,"medical","007",1],["orl","embleme",1,2,"medical","209",2],["orl","tete_sombre",0,3,"medical","103",3],["orl","diagonale",1,4,"medical","011",0],["kinesitherapeute","cadre_motif",0,2,"medical","175",0],["kinesitherapeute","ivoire",0,3,"medical","164",1],["kinesitherapeute","sceau_registre",1,4,"medical","095",2],["kinesitherapeute","plinthe",0,5,"medical","029",3],["kinesitherapeute","arche",1,0,"medical","064",0],["kinesitherapeute","geant",0,1,"medical","010",1],["kinesitherapeute","colonne",1,2,"medical","020",2],["kinesitherapeute","ecusson",0,3,"medical","111",3],["kinesitherapeute","medaillon",0,4,"medical","192",0],["kinesitherapeute","capitales",0,5,"medical","164",1],["psychiatre","lune",1,3,"medical","065",1],["psychiatre","fenetre",0,4,"medical","080",2],["psychiatre","filigrane",1,5,"medical","134",3],["psychiatre","bandeau",0,0,"medical","002",0],["psychiatre","coin_sombre",0,1,"medical","070",1],["psychiatre","lettrine",1,2,"medical","051",2],["psychiatre","filigrane_centre",0,3,"medical","002",3],["psychiatre","panneau",1,4,"medical","003",0],["psychiatre","losange",0,5,"medical","111",1],["psychiatre","embleme",1,0,"medical","209",2],["laboratoire","diagonale",1,4,"medical","011",2],["laboratoire","nuit",0,5,"medical","063",3],["laboratoire","cadre_motif",0,0,"medical","164",0],["laboratoire","ivoire",0,1,"medical","164",1],["laboratoire","sceau_registre",1,2,"medical","095",2],["laboratoire","plinthe",0,3,"medical","029",3],["laboratoire","arche",1,4,"medical","064",0],["laboratoire","geant",0,5,"medical","010",1],["laboratoire","colonne",1,0,"medical","020",2],["laboratoire","ecusson",0,1,"medical","111",3],["radiologie","capitales",0,5,"medical","071",3],["radiologie","frise",0,0,"medical","075",0],["radiologie","lune",0,1,"medical","088",1],["radiologie","fenetre",1,2,"medical","111",2],["radiologie","filigrane",0,3,"medical","172",3],["radiologie","bandeau",1,4,"medical","002",0],["radiologie","coin_sombre",0,5,"medical","070",1],["radiologie","lettrine",0,0,"medical","111",2],["radiologie","filigrane_centre",0,1,"medical","002",3],["radiologie","panneau",0,2,"medical","090",0],["pharmacie","embleme",0,0,"medical","209",0],["pharmacie","tete_sombre",0,1,"medical","103",1],["pharmacie","diagonale",1,2,"medical","011",2],["pharmacie","nuit",0,3,"medical","063",3],["pharmacie","cadre_motif",0,4,"medical","175",0],["pharmacie","ivoire",0,5,"medical","071",1],["pharmacie","sceau_registre",1,0,"medical","095",2],["pharmacie","plinthe",0,1,"medical","029",3],["pharmacie","arche",1,2,"medical","092",0],["pharmacie","geant",0,3,"medical","010",1],["infirmier","ecusson",0,1,"medical","111",1],["infirmier","medaillon",0,2,"medical","001",2],["infirmier","capitales",0,3,"medical","071",3],["infirmier","frise",0,4,"medical","075",0],["infirmier","lune",0,5,"medical","088",1],["infirmier","fenetre",1,0,"medical","111",2],["infirmier","filigrane",0,1,"medical","172",3],["infirmier","bandeau",1,2,"medical","002",0],["infirmier","coin_sombre",0,3,"medical","070",1],["infirmier","lettrine",0,4,"medical","111",2],["sage-femme","panneau",1,2,"medical","003",2],["sage-femme","losange",0,3,"medical","111",3],["sage-femme","embleme",1,4,"medical","209",0],["sage-femme","tete_sombre",0,5,"medical","103",1],["sage-femme","diagonale",0,0,"medical","022",2],["sage-femme","nuit",0,1,"medical","063",3],["sage-femme","cadre_motif",0,2,"medical","164",0],["sage-femme","ivoire",0,3,"medical","164",1],["sage-femme","sceau_registre",0,4,"medical","111",2],["sage-femme","plinthe",0,5,"medical","029",3],["clinique","geant",0,3,"medical","010",3],["clinique","colonne",1,4,"medical","020",0],["clinique","ecusson",0,5,"medical","111",1],["clinique","medaillon",0,0,"medical","192",2],["clinique","capitales",0,1,"medical","071",3],["clinique","frise",0,2,"medical","075",0],["clinique","lune",0,3,"medical","088",1],["clinique","fenetre",1,4,"medical","111",2],["clinique","filigrane",0,5,"medical","172",3],["clinique","bandeau",1,0,"medical","002",0],["opticien","lettrine",1,4,"medical","051",0],["opticien","filigrane_centre",0,5,"medical","002",1],["opticien","panneau",1,0,"medical","003",2],["opticien","losange",0,1,"medical","111",3],["opticien","embleme",1,2,"medical","209",0],["opticien","tete_sombre",0,3,"medical","103",1],["opticien","diagonale",0,4,"medical","022",2],["opticien","nuit",0,5,"medical","063",3],["opticien","cadre_motif",0,0,"medical","008",0],["opticien","ivoire",0,1,"medical","071",1],["veterinaire","plinthe",0,5,"medical","029",1],["veterinaire","arche",1,0,"medical","064",2],["veterinaire","geant",0,1,"medical","010",3],["veterinaire","colonne",0,2,"medical","085",0],["veterinaire","ecusson",1,3,"medical","080",1],["veterinaire","medaillon",0,4,"medical","192",2],["veterinaire","capitales",0,5,"medical","071",3],["veterinaire","frise",0,0,"medical","075",0],["veterinaire","lune",1,1,"medical","065",1],["veterinaire","fenetre",0,2,"medical","080",2],["avocat","bandeau",1,0,"avocat","002",0],["avocat","coin_sombre",0,1,"avocat","070",1],["avocat","lettrine",1,2,"avocat","051",2],["avocat","filigrane_centre",0,3,"avocat","002",3],["avocat","panneau",1,4,"avocat","003",0],["avocat","losange",0,5,"avocat","111",1],["avocat","embleme",1,0,"avocat","209",2],["avocat","tete_sombre",0,1,"avocat","103",3],["avocat","diagonale",0,2,"avocat","022",0],["avocat","nuit",0,3,"avocat","063",1],["notaire","ivoire",0,1,"avocat","071",1],["notaire","sceau_registre",1,2,"avocat","095",2],["notaire","plinthe",0,3,"avocat","029",3],["notaire","arche",1,4,"avocat","092",0],["notaire","geant",0,5,"avocat","010",1],["notaire","colonne",0,0,"avocat","085",2],["notaire","ecusson",1,1,"avocat","080",3],["notaire","medaillon",0,2,"avocat","001",0],["notaire","capitales",0,3,"avocat","071",1],["notaire","frise",0,4,"avocat","075",2],["huissier","fenetre",0,2,"avocat","080",2],["huissier","filigrane",0,3,"avocat","172",3],["huissier","bandeau",0,4,"avocat","002",0],["huissier","coin_sombre",1,5,"avocat","086",1],["huissier","lettrine",0,0,"avocat","007",2],["huissier","filigrane_centre",0,1,"avocat","002",3],["huissier","panneau",0,2,"avocat","090",0],["huissier","losange",1,3,"avocat","051",1],["huissier","embleme",0,4,"avocat","209",2],["huissier","tete_sombre",0,5,"avocat","103",3],["conseil-juridique","nuit",0,3,"avocat","063",3],["conseil-juridique","cadre_motif",0,4,"avocat","175",0],["conseil-juridique","ivoire",0,5,"avocat","175",1],["conseil-juridique","sceau_registre",1,0,"avocat","095",2],["conseil-juridique","plinthe",0,1,"avocat","029",3],["conseil-juridique","arche",1,2,"avocat","064",0],["conseil-juridique","geant",0,3,"avocat","010",1],["conseil-juridique","colonne",0,4,"avocat","085",2],["conseil-juridique","ecusson",1,5,"avocat","080",3],["conseil-juridique","medaillon",0,0,"avocat","192",0],["expert-comptable","frise",0,0,"conseil","075",0],["expert-comptable","lune",0,1,"conseil","088",1],["expert-comptable","fenetre",0,2,"conseil","080",2],["expert-comptable","filigrane",0,3,"conseil","172",3],["expert-comptable","bandeau",0,4,"conseil","002",0],["expert-comptable","coin_sombre",1,5,"conseil","086",1],["expert-comptable","lettrine",0,0,"conseil","007",2],["expert-comptable","filigrane_centre",0,1,"conseil","002",3],["expert-comptable","panneau",0,2,"conseil","090",0],["expert-comptable","losange",1,3,"conseil","051",1],["assurance","tete_sombre",0,1,"conseil","103",1],["assurance","diagonale",0,2,"conseil","022",2],["assurance","nuit",1,3,"conseil","063",3],["assurance","cadre_motif",0,4,"conseil","002",0],["assurance","ivoire",0,5,"conseil","175",1],["assurance","sceau_registre",0,0,"conseil","111",2],["assurance","plinthe",0,1,"conseil","029",3],["assurance","arche",0,2,"conseil","111",0],["assurance","geant",1,3,"conseil","092",1],["assurance","colonne",0,4,"conseil","085",2],["immobilier","medaillon",0,2,"conseil","192",2],["immobilier","capitales",0,3,"conseil","071",3],["immobilier","frise",0,4,"conseil","075",0],["immobilier","lune",0,5,"conseil","088",1],["immobilier","fenetre",0,0,"conseil","080",2],["immobilier","filigrane",0,1,"conseil","172",3],["immobilier","bandeau",0,2,"conseil","002",0],["immobilier","coin_sombre",1,3,"conseil","086",1],["immobilier","lettrine",0,4,"conseil","007",2],["immobilier","filigrane_centre",0,5,"conseil","002",3],["agence-voyage","losange",0,3,"conseil","111",3],["agence-voyage","embleme",0,4,"conseil","209",0],["agence-voyage","tete_sombre",0,5,"conseil","103",1],["agence-voyage","diagonale",0,0,"conseil","022",2],["agence-voyage","nuit",1,1,"conseil","063",3],["agence-voyage","cadre_motif",0,2,"conseil","175",0],["agence-voyage","ivoire",0,3,"conseil","175",1],["agence-voyage","sceau_registre",0,4,"conseil","111",2],["agence-voyage","plinthe",0,5,"conseil","029",3],["agence-voyage","arche",0,0,"conseil","111",0],["formation","colonne",0,4,"conseil","085",0],["formation","ecusson",1,5,"conseil","080",1],["formation","medaillon",0,0,"conseil","192",2],["formation","capitales",0,1,"conseil","071",3],["formation","frise",0,2,"conseil","075",0],["formation","lune",1,3,"conseil","065",1],["formation","fenetre",0,4,"conseil","080",2],["formation","filigrane",1,5,"conseil","134",3],["formation","bandeau",0,0,"conseil","002",0],["formation","coin_sombre",0,1,"conseil","070",1],["association","filigrane_centre",0,5,"conseil","002",1],["association","panneau",1,0,"conseil","003",2],["association","losange",0,1,"conseil","111",3],["association","embleme",0,2,"conseil","209",0],["association","tete_sombre",0,3,"conseil","103",1],["association","diagonale",0,4,"conseil","022",2],["association","nuit",1,5,"conseil","063",3],["association","cadre_motif",0,0,"conseil","175",0],["association","ivoire",0,1,"conseil","071",1],["association","sceau_registre",0,2,"conseil","111",2],["bureau-etudes","arche",0,0,"conseil","074",2],["bureau-etudes","geant",1,1,"conseil","020",3],["bureau-etudes","colonne",0,2,"conseil","085",0],["bureau-etudes","ecusson",1,3,"conseil","080",1],["bureau-etudes","medaillon",0,4,"conseil","001",2],["bureau-etudes","capitales",0,5,"conseil","071",3],["bureau-etudes","frise",0,0,"conseil","075",0],["bureau-etudes","lune",1,1,"conseil","065",1],["bureau-etudes","fenetre",0,2,"conseil","080",2],["bureau-etudes","filigrane",1,3,"conseil","134",3],["restaurant","coin_sombre",1,0,"restaurant","086",0],["restaurant","lettrine",0,1,"restaurant","111",1],["restaurant","filigrane_centre",0,2,"restaurant","002",2],["restaurant","panneau",0,3,"restaurant","090",3],["restaurant","losange",1,4,"restaurant","051",0],["restaurant","embleme",0,5,"restaurant","209",1],["restaurant","tete_sombre",0,0,"restaurant","103",2],["restaurant","diagonale",1,1,"restaurant","011",3],["restaurant","nuit",0,2,"restaurant","063",0],["restaurant","cadre_motif",0,3,"restaurant","008",1],["cafe","sceau_registre",0,1,"restaurant","111",1],["cafe","plinthe",0,2,"restaurant","029",2],["cafe","arche",0,3,"restaurant","111",3],["cafe","geant",1,4,"restaurant","092",0],["cafe","colonne",0,5,"restaurant","085",1],["cafe","ecusson",1,0,"restaurant","080",2],["cafe","medaillon",0,1,"restaurant","001",3],["cafe","capitales",0,2,"restaurant","071",0],["cafe","frise",0,3,"restaurant","075",1],["cafe","lune",1,4,"restaurant","065",2],["patisserie","filigrane",1,2,"restaurant","134",2],["patisserie","bandeau",0,3,"restaurant","002",3],["patisserie","coin_sombre",1,4,"restaurant","086",0],["patisserie","lettrine",0,5,"restaurant","111",1],["patisserie","filigrane_centre",0,0,"restaurant","002",2],["patisserie","panneau",0,1,"restaurant","090",3],["patisserie","losange",1,2,"restaurant","051",0],["patisserie","embleme",0,3,"restaurant","209",1],["patisserie","tete_sombre",0,4,"restaurant","103",2],["patisserie","diagonale",1,5,"restaurant","011",3],["traiteur","cadre_motif",0,3,"restaurant","175",3],["traiteur","ivoire",0,4,"restaurant","071",0],["traiteur","sceau_registre",0,5,"restaurant","111",1],["traiteur","plinthe",0,0,"restaurant","029",2],["traiteur","arche",0,1,"restaurant","111",3],["traiteur","geant",0,2,"restaurant","010",0],["traiteur","colonne",1,3,"restaurant","020",1],["traiteur","ecusson",0,4,"restaurant","111",2],["traiteur","medaillon",0,5,"restaurant","192",3],["traiteur","capitales",0,0,"restaurant","071",0],["fast-food","lune",1,4,"restaurant","065",0],["fast-food","fenetre",0,5,"restaurant","080",1],["fast-food","filigrane",1,0,"restaurant","134",2],["fast-food","bandeau",0,1,"restaurant","002",3],["fast-food","coin_sombre",1,2,"restaurant","086",0],["fast-food","lettrine",0,3,"restaurant","007",1],["fast-food","filigrane_centre",0,4,"restaurant","002",2],["fast-food","panneau",0,5,"restaurant","090",3],["fast-food","losange",1,0,"restaurant","051",0],["fast-food","embleme",0,1,"restaurant","209",1],["hotel","diagonale",0,5,"restaurant","022",1],["hotel","nuit",1,0,"restaurant","063",2],["hotel","cadre_motif",0,1,"restaurant","071",3],["hotel","ivoire",0,2,"restaurant","071",0],["hotel","sceau_registre",0,3,"restaurant","111",1],["hotel","plinthe",0,4,"restaurant","029",2],["hotel","arche",0,5,"restaurant","074",3],["hotel","geant",0,0,"restaurant","010",0],["hotel","colonne",1,1,"restaurant","020",1],["hotel","ecusson",0,2,"restaurant","111",2],["alimentation","capitales",0,0,"commerce","071",0],["alimentation","frise",0,1,"commerce","075",1],["alimentation","lune",0,2,"commerce","088",2],["alimentation","fenetre",1,3,"commerce","111",3],["alimentation","filigrane",0,4,"commerce","172",0],["alimentation","bandeau",1,5,"commerce","002",1],["alimentation","coin_sombre",0,0,"commerce","070",2],["alimentation","lettrine",1,1,"commerce","051",3],["alimentation","filigrane_centre",0,2,"commerce","002",0],["alimentation","panneau",1,3,"commerce","003",1],["boutique","embleme",0,1,"commerce","209",1],["boutique","tete_sombre",0,2,"commerce","103",2],["boutique","diagonale",0,3,"commerce","022",3],["boutique","nuit",1,4,"commerce","063",0],["boutique","cadre_motif",0,5,"commerce","175",1],["boutique","ivoire",0,0,"commerce","164",2],["boutique","sceau_registre",0,1,"commerce","111",3],["boutique","plinthe",0,2,"commerce","029",0],["boutique","arche",0,3,"commerce","111",1],["boutique","geant",0,4,"commerce","010",2],["bijouterie","ecusson",1,2,"commerce","080",2],["bijouterie","medaillon",0,3,"commerce","192",3],["bijouterie","capitales",0,4,"commerce","071",0],["bijouterie","frise",0,5,"commerce","075",1],["bijouterie","lune",0,0,"commerce","088",2],["bijouterie","fenetre",1,1,"commerce","111",3],["bijouterie","filigrane",0,2,"commerce","172",0],["bijouterie","bandeau",1,3,"commerce","002",1],["bijouterie","coin_sombre",0,4,"commerce","070",2],["bijouterie","lettrine",1,5,"commerce","064",3],["grossiste","panneau",0,3,"commerce","090",3],["grossiste","losange",0,4,"commerce","111",0],["grossiste","embleme",1,5,"commerce","141",1],["grossiste","tete_sombre",0,0,"commerce","103",2],["grossiste","diagonale",1,1,"commerce","011",3],["grossiste","nuit",0,2,"commerce","063",0],["grossiste","cadre_motif",0,3,"commerce","175",1],["grossiste","ivoire",0,4,"commerce","071",2],["grossiste","sceau_registre",1,5,"commerce","095",3],["grossiste","plinthe",0,0,"commerce","029",0],["librairie","geant",1,4,"commerce","020",0],["librairie","colonne",0,5,"commerce","085",1],["librairie","ecusson",1,0,"commerce","080",2],["librairie","medaillon",0,1,"commerce","192",3],["librairie","capitales",0,2,"commerce","071",0],["librairie","frise",0,3,"commerce","075",1],["librairie","lune",0,4,"commerce","088",2],["librairie","fenetre",1,5,"commerce","111",3],["librairie","filigrane",0,0,"commerce","172",0],["librairie","bandeau",1,1,"commerce","002",1],["fleuriste","lettrine",0,5,"commerce","111",1],["fleuriste","filigrane_centre",0,0,"commerce","002",2],["fleuriste","panneau",0,1,"commerce","090",3],["fleuriste","losange",0,2,"commerce","111",0],["fleuriste","embleme",1,3,"commerce","209",1],["fleuriste","tete_sombre",0,4,"commerce","103",2],["fleuriste","diagonale",1,5,"commerce","011",3],["fleuriste","nuit",0,0,"commerce","063",0],["fleuriste","cadre_motif",0,1,"commerce","164",1],["fleuriste","ivoire",0,2,"commerce","164",2],["services-informatiques","plinthe",0,0,"informatique","029",0],["services-informatiques","arche",1,1,"informatique","064",1],["services-informatiques","geant",0,2,"informatique","010",2],["services-informatiques","colonne",1,3,"informatique","020",3],["services-informatiques","ecusson",0,4,"informatique","111",0],["services-informatiques","medaillon",0,5,"informatique","192",1],["services-informatiques","capitales",0,0,"informatique","071",2],["services-informatiques","frise",0,1,"informatique","075",3],["services-informatiques","lune",0,2,"informatique","088",0],["services-informatiques","fenetre",0,3,"informatique","080",1],["agence-web","bandeau",0,1,"informatique","002",1],["agence-web","coin_sombre",1,2,"informatique","086",2],["agence-web","lettrine",0,3,"informatique","111",3],["agence-web","filigrane_centre",0,4,"informatique","002",0],["agence-web","panneau",0,5,"informatique","090",1],["agence-web","losange",0,0,"informatique","111",2],["agence-web","embleme",1,1,"informatique","209",3],["agence-web","tete_sombre",0,2,"informatique","103",0],["agence-web","diagonale",1,3,"informatique","011",1],["agence-web","nuit",0,4,"informatique","063",2],["telephonie","ivoire",0,2,"informatique","164",2],["telephonie","sceau_registre",1,3,"informatique","095",3],["telephonie","plinthe",0,4,"informatique","029",0],["telephonie","arche",1,5,"informatique","064",1],["telephonie","geant",0,0,"informatique","010",2],["telephonie","colonne",1,1,"informatique","020",3],["telephonie","ecusson",0,2,"informatique","111",0],["telephonie","medaillon",0,3,"informatique","192",1],["telephonie","capitales",0,4,"informatique","071",2],["telephonie","frise",0,5,"informatique","075",3],["photographe","fenetre",1,3,"informatique","111",3],["photographe","filigrane",0,4,"informatique","172",0],["photographe","bandeau",1,5,"informatique","002",1],["photographe","coin_sombre",0,0,"informatique","070",2],["photographe","lettrine",1,1,"informatique","051",3],["photographe","filigrane_centre",0,2,"informatique","002",0],["photographe","panneau",1,3,"informatique","003",1],["photographe","losange",0,4,"informatique","111",2],["photographe","embleme",0,5,"informatique","209",3],["photographe","tete_sombre",0,0,"informatique","103",0]]};
const NC_SM = {"medecin-generaliste":"Médecin généraliste","dentiste":"Dentiste","cardiologue":"Cardiologue","pediatre":"Pédiatre","gynecologue":"Gynécologue","ophtalmologue":"Ophtalmologue","dermatologue":"Dermatologue","orl":"ORL","kinesitherapeute":"Kinésithérapeute","psychiatre":"Psychiatre, psychologue","laboratoire":"Laboratoire d’analyses","radiologie":"Radiologie, IRM, scanner","pharmacie":"Pharmacie","infirmier":"Infirmier, soins","sage-femme":"Sage-femme","clinique":"Clinique","opticien":"Opticien","veterinaire":"Vétérinaire","avocat":"Avocat","notaire":"Notaire","huissier":"Huissier de justice","conseil-juridique":"Conseil juridique","expert-comptable":"Expert-comptable","assurance":"Assurance","immobilier":"Agence immobilière","agence-voyage":"Agence de voyages","formation":"École, formation","association":"Association","bureau-etudes":"Bureau d’études, consultant","transport-marchandises":"Transport de marchandises","transit":"Transitaire, logistique","taxi-louage":"Taxi, louage","demenagement":"Déménagement","livraison":"Livraison, coursier","entreprise-batiment":"Entreprise de bâtiment","architecte":"Architecte","electricien":"Électricien","plombier":"Plombier","menuiserie":"Menuiserie, aluminium","peinture-decoration":"Peinture, décoration","materiaux":"Matériaux, quincaillerie","restaurant":"Restaurant","cafe":"Café, salon de thé","patisserie":"Pâtisserie, boulangerie","traiteur":"Traiteur, événements","fast-food":"Fast-food, pizzeria","hotel":"Hôtel","alimentation":"Alimentation générale","boutique":"Boutique de vêtements","bijouterie":"Bijouterie","grossiste":"Grossiste, distribution","librairie":"Librairie, papeterie","fleuriste":"Fleuriste","garage-mecanique":"Mécanique auto","carrosserie":"Carrosserie, peinture auto","pieces-auto":"Pièces auto, pneus","location-voiture":"Location de voitures","auto-ecole":"Auto-école","lavage-auto":"Lavage auto","coiffure":"Salon de coiffure","esthetique":"Institut de beauté, spa","parfumerie":"Parfumerie, cosmétiques","salle-sport":"Salle de sport, bien-être","services-informatiques":"Services informatiques","agence-web":"Agence web, communication","telephonie":"Téléphonie, multiservices","photographe":"Photographe, vidéaste","exploitation-agricole":"Exploitation agricole","huilerie":"Huilerie, huile d’olive","dattes":"Dattes, produits du terroir","elevage":"Élevage","pepiniere":"Pépinière, jardinage","apiculture":"Apiculture, miel"};

const NC_POL1 = [PF, MS, POLICES.cormorant, POLICES.lora, POLICES.raleway, POLICES.poppins, POLICES.baskerville, POLICES.josefin];
const NC_PAL2 = [['#0F1E33','#B8955A'],['#5A1A26','#C2A060'],['#123B33','#B39A5B'],['#161616','#B87333']];
function ncTourne(hex, deg, l){ const h = parseInt(hex.slice(1), 16); let r = (h>>16&255)/255, g = (h>>8&255)/255, b = (h&255)/255;
  const mx = Math.max(r,g,b), mn = Math.min(r,g,b), L = (mx+mn)/2, d = mx-mn; let H = 0, S = d ? d/(1-Math.abs(2*L-1)) : 0;
  if (d) H = mx === r ? ((g-b)/d)%6 : mx === g ? (b-r)/d+2 : (r-g)/d+4; H = ((H*60 + deg) % 360 + 360) % 360; const L2 = Math.min(.82, Math.max(.25, L + (l||0)));
  const C = (1-Math.abs(2*L2-1))*S, X = C*(1-Math.abs((H/60)%2-1)), m0 = L2-C/2, [a1,b1,c1] = H<60?[C,X,0]:H<120?[X,C,0]:H<180?[0,C,X]:H<240?[0,X,C]:H<300?[X,0,C]:[C,0,X];
  return '#' + [a1,b1,c1].map(v => Math.round((v+m0)*255).toString(16).padStart(2,'0')).join(''); }
function versoNouveau(d){
  return (f, c, a) => { const W = CW, H = CH, sm = d.specialites && d.specialites[0], g = 'vn' + d.nom.replace(/\W/g, '');
    const embleme = f.logo ? logo(f, W/2 - 8, H/2 - 14, 16, c, c) : sm ? MOTEUR_METIERS.motif(sm, W/2 - 8, H/2 - 14, 16, a, 3.6) : monogramme(f, W/2, H/2 - 6, 8, a, {initiales:true});
    return `<rect width="${W}" height="${H}" fill="${c}"/><rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="none" stroke="${a}" stroke-width=".25"/>` + embleme
      + tc(W/2, H/2 + 10, (f.societe || '').toUpperCase(), 2.6, {ff:d.style === 'geo' ? POLICES.montserrat : POLICES.cormorant, w:600, anchor:'middle', fill:'#fff', ls:.8, max:66})
      + tc(W/2, H/2 + 14.5, f.site || f.email || '', 1.9, {anchor:'middle', fill:melange(a, '#ffffff', .25), max:66}); };
}
const NOUVELLES_CARTES = (() => {
  const L = [], combos1 = Object.fromEntries(MOTEUR.combinaisons().map(x => [x.id, x])), combosG = Object.fromEntries(MOTEUR_GEO.combinaisons().map(x => [x.id, x]));
  NC_DATA.L1.forEach(([id, p, met, ass], i) => L.push({nom:'Formes ' + (i+1), style:'formes', metiers:[met], assortiDe:ass, police:NC_POL1[p], recto:(f, c, a) => MOTEUR.dessiner(combos1[id], f, c, a, NC_POL1[p])}));
  NC_DATA.L2.forEach(([id, ass], i) => { const t = MOTEUR_PREMIUM.T.find(x => x.id === id), [c0, a0] = NC_PAL2[i % 4];
    L.push({nom:'Premium ' + (i+1), style:'luxe', metiers:t.metiers, teinte:c0 + '|' + a0, assortiDe:ass, recto:(f, c, a) => t.dessin(f, c, a)}); });
  NC_DATA.L3.forEach(([id, st, met, ass], i) => { const pals = MOTEUR_GEO.PALETTES[met], pal0 = pals[(i + 1) % pals.length];
    L.push({nom:'Géométrie ' + (i+1), style:'geo', metiers:[met], teinte:pal0[0] + '|' + pal0[1], assortiDe:ass, motifGeo:combosG[id].motif,
      palV:(c, a) => (c === pal0[0] && a === pal0[1]) ? pal0 : [c, a, ncTourne(a, 38, .06), ncTourne(c, -42, .18)],
      recto:(f, c, a) => { const pal = (c === pal0[0] && a === pal0[1]) ? pal0 : [c, a, ncTourne(a, 38, .06), ncTourne(c, -42, .18)];
        return MOTEUR_GEO.dessiner(combosG[id], f, pal, {...MOTEUR_GEO.STYLES[st], acc:melange(c, '#000000', .05)}); }}); });
  const vus = {};
  NC_DATA.L4.forEach(([sm, mise, mir, p, fam, ass, q]) => { const k = (vus[sm] = (vus[sm] || 0) + 1), [c0, a0] = MOTEUR_METIERS.PAL[fam][q];
    L.push({nom:(NC_SM[sm] || sm) + ' ' + k, style:'identite', metiers:[fam], specialites:[sm], teinte:c0 + '|' + a0, assortiDe:ass, police:MOTEUR_METIERS.POL[p],
      recto:(f, c, a) => MOTEUR_METIERS.dessiner({mise, miroir:!!mir}, f, c, a, sm, MOTEUR_METIERS.POL[p])}); });
  L.push(...MOTEUR_EXCEPTION.cartes());   // collection Exception : 50 cartes très haut de gamme, dessinées recto, verso et vertical
  return L.map(d => ({...d, nouveau:true, verso: d.verso || versoNouveau(d)}));
})();
CARTES.push(...NOUVELLES_CARTES.map((d, i) => ({...d, id:'c' + String(CARTES.length + i + 1).padStart(3, '0')})));
/* Cartes de visite VERTICALES (55 × 85 mm) : une version verticale pour chacune des 869 premières cartes (la collection Exception a ses propres verticales).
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
  if (S.mat) return S.mat(x, y, w, h);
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
const HAB_STYLE = {exception:'or', simple:'uni', moderne:'degrade', couleur:'formes', prestige:'or', creatif:'formes', signature:'uni', sante:'or', eco:'uni', formes:'formes', luxe:'or', geo:'tuiles', identite:'motif'};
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
  if (d.matiere) S.mat = (x, y, w, h) => d.matiere(c, a, x, y, w, h);
  if (st === 'geo') { S.pal = d.palV ? d.palV(c, a) : [c, a, melange(a, '#ffffff', .4), melange(c, '#ffffff', .3)]; S.motifGeo = d.motifGeo || MOTIFS_GEO[num % MOTIFS_GEO.length]; }
  return S;
}
/* la mise en page verticale d'une carte : tournante, pour que deux cartes voisines ne se ressemblent pas */
const SUR_BLANC = ['tete', 'cadre', 'arche', 'medaillon', 'bandes', 'filigrane', 'fenetre', 'lettrine'];   // le texte reste sur fond blanc (pack éco : une seule encre)
const miseDe = (d) => { const num = parseInt(String(d.id || '').replace(/\D/g, ''), 10) || 0; if (d.miseV) return MISES.find(m => m.id === d.miseV);
  if (d.style === 'eco') return MISES.find(m => m.id === SUR_BLANC[num % SUR_BLANC.length]);
  return MISES[(num * 7 + Math.floor(num / 16)) % MISES.length]; };
function recto(d, f, c, a) {
  if (d.rectoV) return d.rectoV(f, c, a);
  const S = identite(d, c, a), dor = ['or', 'motif'].includes(S.hab) ? or(a) : null;
  S.g = dor ? dor.url : a;
  return (dor ? `<defs>${dor.defs}</defs>` : '') + `<rect width="${W}" height="${H}" fill="#fff"/>` + miseDe(d).d(f, S);
}
/* versos verticaux : assorti (habillage + emblème), QR code, arabe, blanc */
function verso(type, d, f, c, a) {
  if (type === 'assorti' && d.versoV) return d.versoV(f, c, a);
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

const ENTETES = CARTES.filter(d => !d.nouveau).map((d, i) => {
  let cfg;
  if (d.style === 'moderne') { const k = i - 10, mi = Math.floor(k/10), de = k % 10; const D = DECORS_A4[de], Mi = MISES_A4[mi]; cfg = {...Mi, ...D, pied: D.pied || Mi.pied}; }
  else cfg = (SPEC_ENTETE[d.style] || {})[d.nom] || {tete:'gauche', pied:'ligne'};
  return {id:'e'+d.id.slice(1), nom:d.nom, style:d.style, metiers:d.metiers, cfg, page:pageEntete(cfg)};
});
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
  medical:["ordonnances", "certificats", "entetes", "enveloppes", "fiches", "blocs", "chemises", "depliants", "pochettes", "etiquettes", "flyers", "affiches", "garanties", "boncadeaux", "sousmain", "calpoche"],
  transport:["entetes", "enveloppes", "chemises", "colis", "depliants", "flyers", "affiches", "calpoche"],
  btp:["entetes", "enveloppes", "chemises", "blocs", "flyers", "depliants", "autocollants", "affiches", "calpoche"],
  restaurant:["blocs", "entetes", "enveloppes", "menus", "depliants", "flyers", "chevalets", "sets", "boncadeaux", "etiquettes", "chemises", "bandes", "portecartes", "accroches", "tombola", "calpoche"],
  commerce:["entetes", "enveloppes", "blocs", "flyers", "affiches", "etiquettes", "boncadeaux", "garanties", "colis", "depliants", "chemises", "calpoche", "sousmain"],
  auto:["entetes", "enveloppes", "chemises", "flyers", "autocollants", "etiqcles", "garanties", "depliants", "attestations", "affiches", "calpoche"],
  beaute:["blocs", "entetes", "enveloppes", "boncadeaux", "flyers", "depliants", "etiquettes", "affiches", "calpoche"],
  conseil:["entetes", "enveloppes", "chemises", "blocs", "depliants", "flyers", "affiches", "attestations", "sousmain", "calpoche"],
  informatique:["entetes", "enveloppes", "chemises", "blocs", "depliants", "flyers", "garanties", "autocollants", "affiches", "boncadeaux", "sousmain", "calpoche"],
  avocat:["entetes", "enveloppes", "chemises", "blocs", "sousmain"],
  agriculture:["entetes", "enveloppes", "etiquettes", "flyers", "depliants", "colis", "calpoche"]};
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
  const num = parseInt(d.id.slice(1), 10), cle = (d.decor && DECORS[d.decor] ? d.decor : DECOR_DE[MOTEUR_VERTICAL.miseDe(d).id]) || 'bandeau', D = DECORS[cle], T = TETES[cle];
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

/* les nouveaux styles déclinés rejoignent les en-têtes : tous les imprimés de leur métier en dérivent */
ENTETES.push(...CARTES.filter(d => d.nouveau).map(d => ({d, ps:DECLINAISONS.produitsDe(d)})).filter(x => x.ps.length).map(({d, ps}) => { const cfg = DECLINAISONS.cfgNouveau(d);
  return {id:'e'+d.id.slice(1), nom:d.nom, style:d.style, metiers:d.metiers, cfg, page:pageEntete(cfg), nouveau:true, produits:ps, specialites:d.specialites}; }));
const pourProduit = (k) => (d) => !d.nouveau || d.produits.includes(k);   // un style nouveau n'existe que sur les produits de son métier

/* ============ Enveloppes 11 × 22 cm : 20 designs, polices variées, dont 10 bilingues français / arabe ============
   Impression dans le haut de l'enveloppe, à 10 mm des bords ; le bas reste libre pour l'adresse du destinataire. */
const EW = 220, EH = 110, EM = 10;
const fondEnv = () => `<rect width="${EW}" height="${EH}" fill="#fff"/>`;
const ar = (x, y, t, size, o={}) => txtAr(x, y, t, size, {...o, ff:POLICES[o.ffa] || POLICES.amiri});
function blocFr(f, c, a, x, y, o={}) {
  const ff = POLICES[o.ff] || MS, an = o.anchor, aT = lisible(a);
  return tc(x, y, o.maj ? maj(f.societe) : f.societe, o.t || 5.4, {ff, w:o.w||700, fill:c, anchor:an, ls:o.maj?0.8:0, max:o.max||80})
    + tc(x, y+5, f.activite, 2.9, {ff:o.ff2 ? POLICES[o.ff2] : MS, it:o.it, fill:aT, anchor:an, max:o.max||80})
    + tc(x, y+10, f.adresse, 2.6, {fill:'#555', anchor:an, max:o.max||80})
    + tc(x, y+14.2, [f.tel, f.email].filter(Boolean).join('  ·  '), 2.5, {fill:'#555', anchor:an, max:o.max||80});
}
function blocAr(f, c, a, x, y, o={}) {
  const aT = lisible(a);
  const an = o.anchor || 'end';
  return ar(x, y, f.societe_ar, o.t || 5.8, {bold:true, fill:c, ffa:o.ffa, max:o.max||80, anchor:an}) + ar(x, y+5.4, f.activite_ar, 3.2, {fill:aT, ffa:o.ffa, max:o.max||80, anchor:an}) + ar(x, y+10.6, f.adresse_ar, 2.9, {fill:'#555', ffa:o.ffa, max:o.max||80, anchor:an});
}
/* Enveloppe assortie : le motif de l'en-tête, réduit et gardé à l'intérieur de la marge de 10 mm (enveloppe déjà fabriquée : rien au bord) */
const EK = 0.45;
function enveloppeAssortie(cfg) {
  return (f, c, a) => {
    const id = uid(), Z = {W:(EW-2*EM)/EK, H:(EH-2*EM)/EK, M:PM, env:true};   // env : le bas de l'enveloppe reste libre pour l'adresse
    let s = fondEnv() + `<defs><clipPath id="${id}"><rect x="${EM}" y="${EM}" width="${EW-2*EM}" height="${EH-2*EM}"/></clipPath></defs>`;
    if (cfg.orn && !cfg.envSans) s += `<g clip-path="url(#${id})"><g transform="translate(${EM} ${EM}) scale(${EK})">${cfg.orn(c, a, f, Z)}</g></g>`;
    const z = {h:0, g:0, d:0, ...(cfg.zone||{})}, ff = POLICES[cfg.ff] || MS, aT = lisible(a);
    const dy = cfg.envDy != null ? cfg.envDy : (cfg.tete === 'bande' ? (cfg.bande||0) : 0) + z.h + (cfg.y0 ? cfg.y0 - 16 : 0);
    const x0 = EM + 4 + z.g*EK, y0 = EM + 4 + dy*EK, larg = Math.min(110, EW - 2*EM - 8 - z.d*EK - 20);
    const nomSoc = cfg.maj || cfg.tete === 'grand' ? maj(f.societe) : f.societe, ls = cfg.maj || cfg.tete === 'grand' ? 0.6 : 0;
    if (cfg.tete === 'centre') {
      const cx = EW/2;
      return s + logo(f, cx-7, y0, 14, c) + tc(cx, y0+20, nomSoc, 5, {ff, w:700, fill:c, anchor:'middle', ls, max:120})
        + tc(cx, y0+24.6, f.activite, 2.7, {fill:aT, anchor:'middle', max:120}) + tc(cx, y0+29, [f.adresse, f.tel].filter(Boolean).join('   ·   '), 2.4, {fill:'#555', anchor:'middle', max:130});
    }
    return s + logo(f, x0, y0, 16, c) + tc(x0+20, y0+6, nomSoc, cfg.tete === 'grand' ? 6 : 5.6, {ff, w:cfg.tete === 'grand' ? (cfg.w||600) : 700, fill:c, ls, max:larg})
      + tc(x0+20, y0+10.8, f.activite, 2.9, {fill:aT, max:larg}) + tc(x0+20, y0+15.6, f.adresse, 2.6, {fill:'#555', max:larg})
      + tc(x0+20, y0+19.8, [f.tel, f.email].filter(Boolean).join('   ·   '), 2.45, {fill:'#555', max:larg});
  };
}
/* Bilingue : français à gauche, arabe à droite, logo au centre — composition symétrique, marges égales */
const ENV_BI = [
  {nom:'Bilingue classique', ff:'playfair', ffa:'amiri', d:(f,c,a) => logo(f, EW/2-9, EM, 18, c) + blocFr(f, c, a, EM, EM+5, {ff:'playfair', max:80}) + blocAr(f, c, a, EW-EM, EM+5, {ffa:'amiri', max:80})},
  {nom:'Bilingue filet central', ff:'montserrat', ffa:'cairo', d:(f,c,a) => `<rect x="${EW/2-0.2}" y="${EM}" width="0.4" height="26" fill="${a}"/>` + blocFr(f, c, a, EW/2-6, EM+5, {ff:'montserrat', anchor:'end', max:88}) + blocAr(f, c, a, EW/2+6, EM+5, {ffa:'cairo', max:88, anchor:'start'}) + logo(f, EM, EM, 14, c)},
  {nom:'Bilingue bandeau', ff:'poppins', ffa:'tajawal', d:(f,c,a) => `<rect x="${EM}" y="${EM}" width="${EW-2*EM}" height="2.4" fill="${c}"/><rect x="${EW/2-15}" y="${EM+2.4}" width="30" height="1" fill="${a}"/>` + logo(f, EW/2-8, EM+7, 16, c) + blocFr(f, c, a, EM, EM+11, {ff:'poppins', max:80}) + blocAr(f, c, a, EW-EM, EM+11, {ffa:'tajawal', max:80})},
  {nom:'Bilingue Kufi', ff:'josefin', ffa:'reemkufi', d:(f,c,a) => logo(f, EW/2-9, EM, 18, c) + `<rect x="${EW/2-30}" y="${EM+22}" width="60" height="0.3" fill="${c}"/>` + blocFr(f, c, a, EM, EM+5, {ff:'josefin', maj:true, t:5, max:76}) + blocAr(f, c, a, EW-EM, EM+5, {ffa:'reemkufi', max:76})},
  {nom:'Bilingue élégant', ff:'cormorant', ffa:'messiri', d:(f,c,a) => { const g = uid(); return dorure(g, a) + logo(f, EW/2-8, EM, 16, c) + tc(EW/2, EM+22, '✦', 3, {anchor:'middle', fill:`url(#${g})`}) + blocFr(f, c, a, EM, EM+5, {ff:'cormorant', t:6.2, w:600, max:80}) + blocAr(f, c, a, EW-EM, EM+5, {ffa:'messiri', max:80}); }},
  {nom:'Bilingue moderne', ff:'raleway', ffa:'kufi', d:(f,c,a) => `<rect x="${EM}" y="${EM}" width="0.9" height="20" fill="${a}"/><rect x="${EW-EM-0.9}" y="${EM}" width="0.9" height="20" fill="${a}"/>` + logo(f, EW/2-8, EM, 16, c) + blocFr(f, c, a, EM+4, EM+5, {ff:'raleway', w:600, max:76}) + blocAr(f, c, a, EW-EM-4, EM+5, {ffa:'kufi', t:5, max:76})},
  {nom:'Bilingue coins', ff:'lora', ffa:'amiri', d:(f,c,a) => `<path d="M${EM} ${EM}H${EM+18}L${EM} ${EM+12}Z" fill="${c}"/><path d="M${EW-EM} ${EM}H${EW-EM-18}L${EW-EM} ${EM+12}Z" fill="${c}"/>` + logo(f, EW/2-8, EM, 16, c) + blocFr(f, c, a, EM+6, EM+12, {ff:'lora', max:74}) + blocAr(f, c, a, EW-EM-6, EM+12, {ffa:'amiri', max:74})},
  {nom:'Bilingue Changa', ff:'oswald', ffa:'changa', d:(f,c,a) => logo(f, EW/2-9, EM, 18, c) + blocFr(f, c, a, EM, EM+5, {ff:'oswald', w:500, maj:true, t:5.6, max:80}) + blocAr(f, c, a, EW-EM, EM+5, {ffa:'changa', max:80}) + `<rect x="${EM}" y="${EH-EM-0.6}" width="${EW-2*EM}" height="0.6" fill="${a}"/>`},
  {nom:'Bilingue sceau', ff:'cinzel', ffa:'amiri', d:(f,c,a) => `<circle cx="${EW/2}" cy="${EM+11}" r="11" fill="${c}"/><circle cx="${EW/2}" cy="${EM+11}" r="8.6" fill="none" stroke="${a}" stroke-width="0.35"/>` + tc(EW/2, EM+13.4, initiales(f), 6.5, {f:'pf', w:700, anchor:'middle', fill:'#fff'}) + blocFr(f, c, a, EM, EM+5, {ff:'cinzel', w:600, t:4.8, max:80}) + blocAr(f, c, a, EW-EM, EM+5, {ffa:'amiri', max:80})},
  {nom:'Bilingue Almarai', ff:'poppins', ffa:'almarai', d:(f,c,a) => `<rect x="${EM}" y="${EM}" width="${EW-2*EM}" height="30" rx="2" fill="${c}" fill-opacity=".05"/><rect x="${EM}" y="${EM+30}" width="${EW-2*EM}" height="0.5" fill="${c}"/>` + logo(f, EW/2-8, EM+3, 16, c) + blocFr(f, c, a, EM+4, EM+8, {ff:'poppins', w:600, max:80}) + blocAr(f, c, a, EW-EM-4, EM+8, {ffa:'almarai', max:80})},
];
const ENVELOPPES = [
  ...ENTETES.filter(pourProduit('enveloppes')).map(d => ({id:'v'+d.id.slice(1), nom:d.nom, style:d.style, metiers:d.metiers, specialites:d.specialites, env:enveloppeAssortie(d.cfg)})),
  ...ENV_BI.map((d,i) => ({id:'v'+String(301+i), nom:d.nom, style:'bilingue', bilingue:true, metiers:[['conseil','commerce','transport'],['medical','beaute','agriculture'],['btp','auto','informatique'],['restaurant','beaute','conseil']][i%4], env:(f,c,a) => fondEnv() + d.d(f,c,a)})),
];

/* ============ Chemises à rabat : même identité que la carte, l'en-tête et l'enveloppe ============
   Format unique A4 : fermée 22 × 32 cm (44 × 32 ouverte). Impression recto (couverture) et verso (dos) uniquement : intérieur et rabat non imprimés, sans fente. */
const FMT_CHEMISE = {A4:{W:220, H:320, nom:'A4', d:'Fermée 22 × 32 cm, pour feuilles A4'}, FICHE:{W:220, H:310, nom:'Fiche', d:'Pliée 22 × 31 cm'}};
function faceChemise(cfg, face, fmt, fondCouleur) {
  return (f, c, a) => {
    const F = FMT_CHEMISE[fmt] || FMT_CHEMISE.A4, k = F.W / 220, W = 220, H = F.H / k, M = 20;
    const ff = POLICES[cfg.ff] || MS, aT = lisible(a), Z = {W, H, M};
    const nomSoc = cfg.maj || cfg.tete === 'grand' ? maj(f.societe) : f.societe, ls = cfg.maj || cfg.tete === 'grand' ? 1.2 : 0;
    const bas = cfg.pied === 'bande' ? (cfg.piedH || 14) : 0;
    let s = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    if (face === 'couverture' && fondCouleur) {
      const g = uid(), cy = H * 0.4;
      s += `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${melange(c,'#ffffff',.08)}"/><stop offset="1" stop-color="${melange(c,'#000000',.3)}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${g})"/>`;
      s += cfg.orn ? cfg.orn(a, melange(c,'#ffffff',.2), f, Z) : '';
      s += logo(f, W/2-17, cy-17, 34, c, c) + tc(W/2, cy+36, nomSoc, 11, {ff, w:700, anchor:'middle', fill:'#fff', ls, max:W-2*M-10})
        + `<rect x="${W/2-12}" y="${cy+43}" width="24" height="0.8" fill="${a}"/>` + tc(W/2, cy+52, f.activite, 4.6, {anchor:'middle', fill:melange(a,'#ffffff',.35), max:W-2*M})
        + tc(W/2, H - 22, f.site || f.tel, 3.6, {anchor:'middle', fill:'#ffffffcc', ls:0.4, max:W-2*M});
    } else if (face === 'couverture') {
      s += cfg.orn ? cfg.orn(c, a, f, Z) : '';
      const cy = H * 0.38;
      s += logo(f, W/2-17, cy-17, 34, c) + tc(W/2, cy+36, nomSoc, 11, {ff, w:cfg.w && cfg.tete === 'grand' ? cfg.w : 700, anchor:'middle', fill:c, ls, max:W-2*M-10})
        + `<rect x="${W/2-12}" y="${cy+43}" width="24" height="0.8" fill="${a}"/>` + tc(W/2, cy+52, f.activite, 4.6, {anchor:'middle', fill:aT, max:W-2*M})
        + tc(W/2, H - (bas ? bas/2 - 1.5 : 22), f.site || f.tel, 3.6, {anchor:'middle', fill: bas ? '#fff' : '#555', ls:0.4, max:W-2*M});
    } else if (face === 'dos') {
      s += cfg.orn ? `<g transform="translate(${W} 0) scale(-1 1)">${cfg.orn(c, a, f, Z)}</g>` : '';
      const y = H * 0.62, coul = '#444';
      s += logo(f, W/2-11, y-30, 22, c) + tc(W/2, y, nomSoc, 6, {ff, w:700, anchor:'middle', fill:c, ls, max:W-2*M})
        + [f.adresse, [f.tel, f.email].filter(Boolean).join('   ·   '), f.site, f.mf ? 'MF ' + f.mf : ''].filter(Boolean).map((t,i) => tc(W/2, y+9+i*5.2, t, 3.3, {anchor:'middle', fill:i===3?'#888':coul, max:W-2*M})).join('');
    }
    return k === 1 ? s : `<g transform="scale(${k})">${s}</g>`;
  };
}
const CHEMISES = ENTETES.filter(d => d.style !== 'eco').filter(pourProduit('chemises')).map(d => ({id:'h'+d.id.slice(1), nom:d.nom, style:d.style, metiers:d.metiers, specialites:d.specialites, cfg:d.cfg}));
const PRIX_CHEMISES_A4 = {1000:2500, 2000:4600, 3000:6600};   // A4, pelliculage mat ou brillant compris

/* ============ Ordonnances A5 bilingues : même identité que la carte, l'en-tête, l'enveloppe et la chemise ============
   La page est composée à l'échelle A4 (mêmes décors que l'en-tête) puis réduite au format A5 (148 × 210 mm, même proportion).
   Français à gauche, arabe à droite, logo au centre ou à gauche selon le modèle. */
const OW = 148, OH = 210, OK = OW / PW;
const AR_DE = {playfair:'amiri', cormorant:'amiri', lora:'amiri', baskerville:'amiri', dmserif:'amiri', cinzel:'amiri', montserrat:'tajawal', poppins:'tajawal', raleway:'tajawal', josefin:'tajawal', oswald:'changa'};
/* Découpe un texte libre en lignes (retours à la ligne du client respectés) */
function coupeLignes(txt, maxCar){
  const L = []; if (!txt) return L;
  for (const para of txt.split(/\r?\n/)) { if (!para.trim()) { L.push(''); continue; } let cur = '';
    for (const w of para.split(/\s+/)) { if (cur && (cur + ' ' + w).length > maxCar) { L.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
    L.push(cur); }
  return L;
}
const CERT_FR_DEF = 'Je soussigné(e), Docteur ......................................\ncertifie avoir examiné ce jour M. / Mme ......................................\net que son état de santé nécessite un repos de ...... jours à compter du ................\n\nCertificat délivré pour servir et valoir ce que de droit.';
const CERT_AR_DEF = 'أنا الممضي(ة) أسفله، الدكتور(ة) ......................................\nأشهد أنني فحصت اليوم السيد(ة) ......................................\nوأن حالته الصحية تستوجب راحة لمدة ...... أيام ابتداء من ................\n\nسلمت هذه الشهادة للإدلاء بها عند الحاجة.';
function pageOrdonnance(cfg, doc) {
  return (f, c, a) => {
    const z = {h:0, g:0, d:0, b:0, ...(cfg.zone||{})}, x0 = PM + z.g, x1 = PW - PM - z.d, ff = POLICES[cfg.ff] || MS, ffa = cfg.ffa || AR_DE[cfg.ff] || 'cairo', aT = lisible(a);
    const t = cfg.tete || 'gauche', bande = t === 'bande', aGauche = t === 'gauche' || bande;
    const blanc = bande ? '#fff' : null;
    let s = fondA4() + (cfg.orn ? cfg.orn(c, a, f, {W:PW, H:PH, M:PM}) : '');
    /* En-tête : français / arabe */
    let y0 = bande ? cfg.bande/2 - 7 : (cfg.y0 || 16) + z.h, xf = x0, larg;
    if (aGauche) { s += logo(f, x0, y0 + (bande ? -2 : 0), bande ? 18 : 20, c, bande ? c : null); xf = x0 + (bande ? 23 : 25); larg = (x1 - xf) / 2 - 4; }
    else { s += logo(f, (x0 + x1)/2 - 10, y0, 20, c); larg = (x1 - x0) / 2 - 16; }
    const yN = y0 + (bande ? 4.5 : 7);
    s += tc(xf, yN, cfg.maj ? maj(f.nom) : f.nom, 6.4, {ff, w:700, fill:blanc || c, ls:cfg.maj ? 0.6 : 0, max:larg})
      + tc(xf, yN + 6, f.fonction, 3.6, {fill:blanc ? '#ffffffd9' : aT, max:larg})
      + (bande ? '' : tc(xf, yN + 11.2, f.societe, 3, {fill:'#555', max:larg}));
    s += ar(x1, yN + 0.4, f.nom_ar, 7, {bold:true, fill:blanc || c, ffa, max:larg})
      + ar(x1, yN + 6.4, f.fonction_ar, 4.2, {fill:blanc ? '#ffffffd9' : aT, ffa, max:larg})
      + (bande ? '' : ar(x1, yN + 11.8, f.societe_ar, 3.5, {fill:'#555', ffa, max:larg}));
    /* Date, titre, patient */
    const yR = (bande ? cfg.bande + 8 : y0 + 27) + (cfg.ordoDy || 0);
    s += `<rect x="${x0}" y="${yR}" width="${x1-x0}" height="0.3" fill="${c}" fill-opacity=".55"/><rect x="${PW/2-9}" y="${yR-0.4}" width="18" height="1.1" fill="${a}"/>`;
    const pts = (xa, xb, y) => `<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="#9a958a" stroke-width="0.3" stroke-dasharray="0.6 1.2"/>`;
    s += tc(x0, yR + 11, 'Tunis, le', 3.6, {fill:'#444'}) + pts(x0 + 17*ECH_TEXTE, x0 + 58, yR + 11.4)
      + ar(x1, yR + 11, 'تونس في', 4.2, {fill:'#444', ffa}) + pts(x1 - 56, x1 - 16*ECH_TEXTE, yR + 11.4);
    const cert = doc === 'certificat';
    s += tc(PW/2, yR + 25, cert ? 'CERTIFICAT MÉDICAL' : 'ORDONNANCE', 5.4, {ff, w:600, anchor:'middle', fill:c, ls:cert ? 1.6 : 2.2})
      + ar(PW/2, yR + 33, cert ? 'شهادة طبية' : 'وصفة طبية', 5.4, {ffa, anchor:'middle', fill:aT});
    if (!cert) s += tc(x0, yR + 46, 'Nom et prénom', 3.4, {fill:'#444'}) + pts(x0 + 25*ECH_TEXTE, x1 - 25*ECH_TEXTE, yR + 46.4) + ar(x1, yR + 46, 'الاسم واللقب', 4, {fill:'#444', ffa});
    else if (f.cert_mode === 'libre' && (f.cert_langue === 'ar' ? (f.cert_ar || '').trim() : (f.cert_fr || '').trim())) {
      /* Texte écrit par le médecin, dans UNE seule langue (6 déc. 2026) : toute la largeur de la page */
      const enAr = f.cert_langue === 'ar', texte = (enAr ? f.cert_ar : f.cert_fr).trim(), yT = yR + 50, lh = 6.4;
      const L = coupeLignes(texte, Math.floor((x1 - x0) / (enAr ? 1.75 : 1.55)));
      const yMax = PH - 44 - z.b, n = Math.min(L.length, Math.floor((yMax - 18 - yT) / lh) + 1);
      L.slice(0, n).forEach((l, i) => { s += enAr ? ar(x1, yT + i * lh, l, 4.1, {fill:'#222', ffa}) : tc(x0, yT + i * lh, l, 3.6, {fill:'#222'}); });
      const yS = Math.min(yMax, yT + n * lh + 12);
      s += enAr ? ar(x1, yS, 'الإمضاء والختم', 3.8, {fill:aT, ffa}) : tc(x0, yS, 'Signature et cachet', 3.2, {fill:aT, it:true});
    }
    else {
      /* Texte proposé, dans UNE seule langue (français par défaut, arabe au choix), lignes à compléter sur toute la largeur */
      const enAr = f.cert_langue === 'ar', pas = 11, yT = yR + 50;
      const FR = [['Je soussigné(e), Docteur', 1], ['certifie avoir examiné ce jour M. / Mme', 1], ['et que son état de santé nécessite un repos de', 1, 'jours'], ['à compter du', 1], ['Certificat délivré pour servir et valoir ce que de droit.', 0]];
      const AR = [['أنا الممضي(ة) أسفله، الدكتور(ة)', 1], ['أشهد أنني فحصت اليوم السيد(ة)', 1], ['وأن حالته الصحية تستوجب راحة لمدة', 1, 'أيام'], ['ابتداء من', 1], ['سلمت هذه الشهادة للإدلاء بها عند الحاجة.', 0]];
      if (!enAr) FR.forEach(([t, l, fin], i) => { const y = yT + i * pas, w = t.length * 1.85 + 1;
        s += tc(x0, y, t, 3.6, {fill:'#333'}) + (l ? pts(x0 + w + 1.5, x1 - (fin ? 12 : 0), y + 0.4) + (fin ? tc(x1, y, fin, 3.6, {fill:'#333', anchor:'end'}) : '') : ''); });
      else AR.forEach(([t, l, fin], i) => { const y = yT + i * pas, w = t.length * 1.72 + 2;
        s += ar(x1, y, t, 4.2, {fill:'#333', ffa}) + (l ? pts(x0 + (fin ? 12 : 0), x1 - w - 1.5, y + 0.4) + (fin ? ar(x0, y, fin, 4.2, {fill:'#333', ffa, anchor:'start'}) : '') : ''); });
      const yS = yT + 5 * pas + 14;
      s += enAr ? ar(x1, yS, 'الإمضاء والختم', 3.8, {fill:aT, ffa}) : tc(x0, yS, 'Signature et cachet', 3.2, {fill:aT, it:true});
    }
    /* Pied : adresse en français à gauche, en arabe à droite */
    if (cfg.pied === 'bande' && cfg.piedH) {
      const y = PH - cfg.piedH/2 + 1.2;
      s += tc(PM, y, [f.adresse, f.tel].filter(Boolean).join('  ·  '), 2.9, {fill:'#fff', max:(PW-2*PM)/2-4})
        + ar(PW - PM, y + 0.2, f.adresse_ar, 3.3, {fill:'#fff', ffa, max:(PW-2*PM)/2-4});
    } else {
      const x1 = PW - PM - (cfg.piedD ?? z.d), yb = PH - 14 - z.b, l = (x1 - x0) / 2 - 3;
      s += `<rect x="${x0}" y="${yb-6}" width="${x1-x0}" height="0.3" fill="${cfg.filet || c}" fill-opacity=".7"/>`
        + tc(x0, yb, f.adresse, 2.9, {fill:'#555', max:l}) + tc(x0, yb + 4.4, [f.tel, f.site].filter(Boolean).join('  ·  '), 2.8, {fill:'#555', max:l})
        + ar(x1, yb + 0.2, f.adresse_ar, 3.3, {fill:'#555', ffa, max:l}) + tc(x1, yb + 4.4, f.tel, 2.8, {fill:'#555', anchor:'end', max:l});
    }
    return `<rect width="${OW}" height="${OH}" fill="#fff"/><g transform="scale(${OK})">${s}</g>`;
  };
}
const ORDO_FIX = {'Angle':{zone:{d:0}, piedD:62}, 'Ondes':{zone:{b:26}}};   // décors du bas qui gêneraient le pied en A5
const ORDONNANCES = ENTETES.filter(pourProduit('ordonnances')).map(d => { const cfg = {...d.cfg, ...(ORDO_FIX[d.nom] || {})}; return {id:'o'+d.id.slice(1), nom:d.nom, style:d.style, metiers:['medical', ...d.metiers.filter(m => m !== 'medical')], specialites:d.specialites, cfg, page:pageOrdonnance(cfg, 'ordonnance')}; });
const CERTIFICATS = ORDONNANCES.map(d => ({...d, id:'k'+d.id.slice(1), page:pageOrdonnance(d.cfg, 'certificat')}));
const PRIX_ORDO_1C = {1000:70, 2000:129, 3000:179};   // ordonnances et certificats hors pack éco, quadri compris (décision de Khemais, 29/11/2026)

/* ============ Fiches patients : chemise 44 × 31 cm pliée en 22 × 31, sans rabat ============
   Extérieur : face (médecin + cases du patient) et dos. Intérieur en option : fiche du patient et tableau Date / Observations. */
const FW = 220, FH = 310;
function faceFiche(cfg, face, cols) {
  return (f, c, a) => {
    if (face === 'dos') return faceChemise(cfg, 'dos', 'FICHE', false)(f, c, a);
    const ff = POLICES[cfg.ff] || MS, ffa = cfg.ffa || AR_DE[cfg.ff] || 'cairo', aT = lisible(a), M = 20;
    const pts = (xa, xb, y) => `<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="#9a958a" stroke-width="0.3" stroke-dasharray="0.6 1.2"/>`;
    const champ = (x0, x1, y, fr, arb, wf, wa) => tc(x0, y, fr, 3.6, {fill:'#444'}) + pts(x0 + wf*ECH_TEXTE, x1 - wa*ECH_TEXTE, y + 0.4) + ar(x1, y, arb, 4.2, {fill:'#444', ffa});
    if (face === 'couverture') {
      let s = `<rect width="${FW}" height="${FH}" fill="#fff"/>` + (cfg.orn ? cfg.orn(c, a, f, {W:FW, H:FH, M}) : '');
      const cy = 74;
      s += logo(f, FW/2 - 14, cy - 44, 28, c)
        + tc(FW/2, cy, f.nom, 8, {ff, w:700, anchor:'middle', fill:c, max:FW - 2*M - 10}) + ar(FW/2, cy + 9, f.nom_ar, 7, {bold:true, ffa, anchor:'middle', fill:c, max:FW - 2*M - 10})
        + tc(FW/2, cy + 17, f.fonction, 4.2, {anchor:'middle', fill:aT, max:FW - 2*M}) + ar(FW/2, cy + 23.5, f.fonction_ar, 4.6, {ffa, anchor:'middle', fill:aT, max:FW - 2*M});
      const yB = 140;
      s += `<rect x="${M+6}" y="${yB}" width="${FW-2*M-12}" height="62" rx="3" fill="${c}" fill-opacity=".035" stroke="${c}" stroke-opacity=".35" stroke-width="0.4"/>`
        + tc(FW/2, yB + 12, 'FICHE PATIENT', 5.4, {ff, w:600, anchor:'middle', fill:c, ls:2}) + ar(FW/2, yB + 19.5, 'ملف المريض', 5, {ffa, anchor:'middle', fill:aT})
        + `<rect x="${FW/2-8}" y="${yB+23}" width="16" height="0.8" fill="${a}"/>`
        + champ(M + 12, FW - M - 12, yB + 36, 'Nom et prénom', 'الاسم واللقب', 25, 23)
        + champ(M + 12, FW - M - 12, yB + 47, 'Date de naissance', 'تاريخ الولادة', 31, 23)
        + champ(M + 12, FW - M - 12, yB + 58, 'N° de dossier', 'رقم الملف', 23, 17);
      const bas = cfg.pied === 'bande' ? (cfg.piedH || 14) : 0;
      s += tc(FW/2, FH - (bas ? bas/2 - 1.5 : 22), [f.tel, f.adresse].filter(Boolean).join('   ·   '), 3.4, {anchor:'middle', fill: bas ? '#fff' : '#555', max:FW - 2*M});
      return s;
    }
    /* Pages 2 et 3 (intérieur, ouvert à plat 44 × 31 cm) : un grand tableau sur chaque page.
       Colonnes modifiables : titre en français et/ou en arabe ; 2 colonnes, ou 3 si le client en ajoute une. */
    const W = 2*FW, m = 14, C = (cols && cols.length ? cols : COLS_FICHE).slice(0, 3);
    const larg = (x0, x1) => { const L = x1 - x0, fixe = C.length === 3 ? [30, 0, 52] : [32, 0]; fixe[1] = L - fixe.reduce((t,v) => t + v, 0); return fixe; };
    const table = (x0, x1, y0) => {
      const hT = 11, yF = FH - 14, n = Math.floor((yF - y0 - hT) / 9), pas = (yF - y0 - hT) / n, ws = larg(x0, x1);
      let t = `<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${hT}" fill="${c}"/><rect x="${x0}" y="${y0+hT}" width="${x1-x0}" height="0.8" fill="${a}"/>`;
      let x = x0;
      C.forEach((col, i) => { const w = ws[i], seul = !col.fr || !col.ar;
        if (col.fr) t += tc(seul ? x + w/2 : x + 3, y0 + 7.2, col.fr, 3.6, {w:700, fill:'#fff', anchor: seul ? 'middle' : null, max: seul ? w - 4 : w/2 - 3});
        if (col.ar) t += ar(seul ? x + w/2 : x + w - 3, y0 + 7.4, col.ar, 4.1, {bold:true, ffa, fill:'#fff', anchor: seul ? 'middle' : 'end', max: seul ? w - 4 : w/2 - 3});
        if (i) t += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0+hT+n*pas}" stroke="${c}" stroke-opacity=".35" stroke-width="0.35"/>`;
        x += w; });
      for (let i = 1; i <= n; i++) t += `<line x1="${x0}" y1="${y0+hT+i*pas}" x2="${x1}" y2="${y0+hT+i*pas}" stroke="${c}" stroke-opacity=".22" stroke-width="0.3"/>`;
      return t + `<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${hT+n*pas}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="0.4"/>`;
    };
    let s = `<rect width="${W}" height="${FH}" fill="#fff"/><line x1="${FW}" y1="0" x2="${FW}" y2="${FH}" stroke="#c9c4b8" stroke-width="0.4" stroke-dasharray="3 2"/>`;
    s += tc(m, 12, f.nom, 3.4, {ff, w:700, fill:c, max:90}) + ar(W - m, 12.2, f.nom_ar, 3.8, {bold:true, ffa, fill:c, max:90})
      + tc(FW - m, 12, 'Page 2', 2.6, {fill:'#9a958a', anchor:'end'}) + tc(FW + m, 12, 'Page 3', 2.6, {fill:'#9a958a'});
    s += table(m, FW - m, 17) + table(FW + m, W - m, 17);
    return s;
  };
}
const COLS_FICHE = [{fr:'Date', ar:'التاريخ'}, {fr:'Observations', ar:'الملاحظات'}];
const FICHES = ORDONNANCES.map(d => ({...d, id:'f'+d.id.slice(1)}));
const PRIX_FICHES = {350:{500:363, 1000:625, 2000:1100}, 170:{500:192.5, 1000:315, 2000:590}};   // 1 couleur, extérieur seul (0,726 / 0,625 et 0,385 / 0,3125 DT l'unité)
const PRIX_FICHES_4C = {350:{500:420, 1000:700}, 170:{500:350, 1000:545}};   // quadri (prix validés par Khemais le 29/11/2026)
/* ============ Blocs-notes A5 et A6 : la composition de l'en-tête A4, réduite (même proportion), avec des lignes ============ */
const BLOC_FMT = {A4:{W:210, H:297, k:1, d:'21 × 29,7 cm'}, A5:{W:148, H:210, k:148/210, d:'14,8 × 21 cm'}, A6:{W:105, H:148, k:0.5, d:'10,5 × 14,8 cm'}};
const REGLES = {lignes:'lignes', pointilles:'pointillés', blanc:'sans lignes'};
function pageBloc(cfg, fmt) {
  return (f, c, a, regle = 'lignes') => {
    const F = BLOC_FMT[fmt] || BLOC_FMT.A5, petit = F === BLOC_FMT.A6;
    const z = {h:0, g:0, d:0, b:0, ...(cfg.zone||{})}, x0 = PM + z.g, x1 = PW - PM - z.d, y0 = (cfg.y0 || 16) + z.h, t = cfg.tete || 'gauche';
    let s = fondA4() + (cfg.orn ? cfg.orn(c, a, f, {W:PW, H:PH, M:PM}) : '') + teteEntete(f, c, a, cfg, x0, x1, y0);
    const yH = t === 'bande' ? cfg.bande + 14 : t === 'centre' ? y0 + 48 : y0 + 32;
    let yB;
    if (petit) {   // A6 : pied réduit au téléphone et à l'e-mail, en plus gros pour rester lisible
      const bande = cfg.pied === 'bande' && cfg.piedH, yP = bande ? PH - cfg.piedH/2 + 1.8 : PH - 14 - z.b;
      s += (bande ? '' : `<rect x="${x0}" y="${yP-8}" width="${x1-x0}" height="0.4" fill="${cfg.filet || c}"/>`)
        + tc((x0+x1)/2, yP, [f.tel, f.email].filter(Boolean).join('   ·   '), 5, {anchor:'middle', fill: bande ? '#fff' : '#555', max:x1-x0});
      yB = (bande ? PH - cfg.piedH : yP - 8) - 8;
    } else {
      s += piedEntete(f, c, a, cfg, x0, x1, PH - 12 - z.b);
      yB = (cfg.pied === 'bande' && cfg.piedH ? PH - cfg.piedH : PH - 12 - z.b - (cfg.pied === 'colonnes' ? 13 : 11)) - 8;
    }
    const pas = petit ? 12 : 9;
    if (regle === 'pointilles') for (let y = yH + pas; y <= yB; y += pas) s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${c}" stroke-opacity=".38" stroke-width="${petit ? 0.95 : 0.7}" stroke-linecap="round" stroke-dasharray="0.01 ${petit ? 2.6 : 2}"/>`;
    else if (regle !== 'blanc') for (let y = yH + pas; y <= yB; y += pas) s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${c}" stroke-opacity=".2" stroke-width="${petit ? 0.6 : 0.4}"/>`;
    return `<rect width="${F.W}" height="${F.H}" fill="#fff"/><g transform="scale(${F.k})">${s}</g>`;
  };
}
const PRIX_BLOCS = {'A4':{50:{'mono':{50:220.0,100:410.0,200:780.0,500:1900.0},'quadri':{50:330.0,100:580.0,200:1060.0,500:2550.0}},100:{'mono':{50:340.0,100:660.0,200:1280.0,500:3150.0},'quadri':{50:510.0,100:940.0,200:1780.0,500:4350.0}}},'A5':{50:{'mono':{50:140.0,100:250.0,200:460.0,500:1100.0},'quadri':{50:225.0,100:360.0,200:640.0,500:1450.0}},100:{'mono':{50:205.0,100:380.0,200:740.0,500:1800.0},'quadri':{50:320.0,100:550.0,200:1020.0,500:2400.0}}},'A6':{50:{'mono':{50:100.0,100:170.0,200:300.0,500:750.0},'quadri':{50:170.0,100:250.0,200:420.0,500:950.0}},100:{'mono':{50:135.0,100:240.0,200:460.0,500:1100.0},'quadri':{50:220.0,100:360.0,200:620.0,500:1450.0}}}};   // HT
const BLOCS = ENTETES.filter(pourProduit('blocs')).map(d => ({id:'b'+d.id.slice(1), nom:d.nom, style:d.style, metiers:d.metiers, specialites:d.specialites, cfg:d.cfg, pages:{A4:pageBloc(d.cfg, 'A4'), A5:pageBloc(d.cfg, 'A5'), A6:pageBloc(d.cfg, 'A6')}}));
const fmtBloc = (e) => BLOC_FMT[e.fmtBloc] ? e.fmtBloc : 'A5';
const facesDe = (P, e) => typeof P.faces === 'function' ? P.faces(e) : P.faces;

/* ============ 10 designs de carnets : en-tête + pied, le corps dépend du document ============ */
const FMT = {A6:[105,148], A5:[148,210], A4:[210,297]};
/* PERTINENCE:debut */ const PERTINENCE = {"familles":{"medical":{"p":["ordonnances","certificats","cartes","entetes","enveloppes","fiches","blocs","chemises","carnets","depliants","pochettes","etiquettes","flyers","affiches","garanties","boncadeaux","sousmain","calpoche"],"c":["recu","devis","facture","bc"]},"transport":{"p":["carnets","cartes","entetes","enveloppes","chemises","colis","depliants","flyers","affiches","calpoche"],"c":["bl","facture","mission","recu","devis"]},"btp":{"p":["cartes","entetes","enveloppes","chemises","carnets","blocs","flyers","depliants","autocollants","affiches","calpoche"],"c":["devis","facture","bl","bc","intervention","recu"]},"restaurant":{"p":["carnets","cartes","blocs","entetes","enveloppes","menus","depliants","flyers","chevalets","sets","boncadeaux","etiquettes","chemises","bandes","portecartes","accroches","tombola","calpoche"],"c":["salle","facture","recu","bl","devis","bc"]},"commerce":{"p":["carnets","cartes","entetes","enveloppes","blocs","flyers","affiches","etiquettes","boncadeaux","garanties","colis","depliants","chemises","calpoche","sousmain"],"c":["facture","bl","bc","recu","devis"]},"auto":{"p":["carnets","cartes","entetes","enveloppes","chemises","flyers","autocollants","etiqcles","garanties","depliants","attestations","affiches","calpoche"],"c":["reparation","devis","facture","recu","bl","bc"]},"beaute":{"p":["cartes","blocs","entetes","enveloppes","carnets","boncadeaux","flyers","depliants","etiquettes","affiches","calpoche"],"c":["recu","facture"]},"conseil":{"p":["cartes","entetes","enveloppes","chemises","blocs","carnets","depliants","flyers","affiches","attestations","sousmain","calpoche"],"c":["facture","recu","devis"]},"informatique":{"p":["cartes","entetes","enveloppes","chemises","blocs","carnets","depliants","flyers","garanties","autocollants","affiches","boncadeaux","sousmain","calpoche"],"c":["intervention","devis","facture","bl","recu"]},"avocat":{"p":["entetes","cartes","enveloppes","chemises","blocs","carnets","sousmain"],"c":["recu","facture","devis"]},"agriculture":{"p":["cartes","entetes","enveloppes","carnets","etiquettes","flyers","depliants","colis","calpoche"],"c":["bl","facture","recu","bc","devis"]}},"specialites":{"medecin-generaliste":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","blocs","chemises","carnets","sousmain","calpoche"],"c":["recu"]},"dentiste":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","chemises","blocs","carnets","sousmain","calpoche"],"c":["recu","devis"]},"cardiologue":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","chemises","carnets","sousmain","calpoche"],"c":["recu"]},"pediatre":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","blocs","carnets","sousmain","calpoche"],"c":["recu"]},"gynecologue":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","chemises","carnets","sousmain","calpoche"],"c":["recu"]},"ophtalmologue":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","carnets","sousmain","calpoche"],"c":["recu"]},"dermatologue":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","carnets","sousmain","calpoche"],"c":["recu"]},"orl":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","carnets","sousmain","calpoche"],"c":["recu"]},"kinesitherapeute":{"f":"medical","p":["fiches","cartes","depliants","entetes","enveloppes","blocs","carnets","sousmain","calpoche"],"c":["recu"]},"psychiatre":{"f":"medical","p":["ordonnances","certificats","fiches","cartes","entetes","enveloppes","carnets","sousmain","calpoche"],"c":["recu"]},"laboratoire":{"f":"medical","p":["entetes","enveloppes","depliants","cartes","chemises","blocs","carnets","calpoche"],"c":["recu","facture"]},"radiologie":{"f":"medical","p":["pochettes","depliants","entetes","enveloppes","cartes","carnets","calpoche"],"c":["recu","facture"]},"pharmacie":{"f":"medical","p":["cartes","entetes","etiquettes","flyers","enveloppes","blocs","carnets","calpoche"],"c":["facture","bc","recu"]},"infirmier":{"f":"medical","p":["fiches","cartes","entetes","enveloppes","carnets","calpoche"],"c":["recu"]},"sage-femme":{"f":"medical","p":["fiches","cartes","entetes","enveloppes","carnets","calpoche"],"c":["recu"]},"clinique":{"f":"medical","p":["entetes","enveloppes","pochettes","depliants","affiches","ordonnances","certificats","fiches","chemises","cartes","blocs","carnets","sousmain","calpoche"],"c":["facture","recu","bc"]},"opticien":{"f":"medical","p":["cartes","entetes","garanties","flyers","boncadeaux","enveloppes","blocs","carnets","calpoche"],"c":["facture","devis","bc","recu"]},"veterinaire":{"f":"medical","p":["ordonnances","certificats","etiquettes","fiches","cartes","entetes","enveloppes","carnets","sousmain","calpoche"],"c":["recu","facture"]},"avocat":{"f":"avocat","p":["entetes","enveloppes","chemises","cartes","blocs","carnets","sousmain"],"c":["recu","facture"]},"notaire":{"f":"avocat","p":["entetes","enveloppes","chemises","cartes","blocs","carnets","sousmain"],"c":["recu","facture"]},"huissier":{"f":"avocat","p":["entetes","enveloppes","chemises","cartes","carnets","sousmain"],"c":["recu","facture"]},"conseil-juridique":{"f":"avocat","p":["entetes","enveloppes","chemises","cartes","blocs","carnets","sousmain"],"c":["facture","devis"]},"expert-comptable":{"f":"conseil","p":["entetes","enveloppes","depliants","chemises","cartes","blocs","carnets","sousmain","calpoche"],"c":["facture","recu"]},"assurance":{"f":"conseil","p":["entetes","enveloppes","depliants","flyers","chemises","cartes","blocs","carnets","sousmain","calpoche"],"c":["recu"]},"immobilier":{"f":"conseil","p":["cartes","entetes","affiches","depliants","flyers","enveloppes","chemises","blocs","carnets","sousmain","calpoche"],"c":["recu"]},"agence-voyage":{"f":"conseil","p":["cartes","entetes","depliants","flyers","affiches","enveloppes","chemises","blocs","carnets","sousmain","calpoche"],"c":["facture","devis","recu"]},"formation":{"f":"conseil","p":["entetes","enveloppes","attestations","depliants","flyers","affiches","chemises","cartes","blocs","carnets","sousmain","calpoche"],"c":["recu","facture"]},"association":{"f":"conseil","p":["entetes","enveloppes","affiches","flyers","attestations","cartes","blocs","carnets","sousmain","calpoche"],"c":["recu"]},"bureau-etudes":{"f":"conseil","p":["entetes","enveloppes","depliants","chemises","cartes","blocs","carnets","sousmain","calpoche"],"c":["devis","facture"]},"transport-marchandises":{"f":"transport","p":["carnets","cartes","colis","depliants","entetes","enveloppes","chemises","calpoche"],"c":["bl","facture","mission","recu"]},"transit":{"f":"transport","p":["carnets","entetes","colis","depliants","enveloppes","chemises","cartes","calpoche"],"c":["bl","facture","devis"]},"taxi-louage":{"f":"transport","p":["carnets","cartes","calpoche"],"c":["recu"]},"demenagement":{"f":"transport","p":["carnets","cartes","flyers","colis","affiches","entetes","enveloppes","calpoche"],"c":["devis","facture","bl","recu"]},"livraison":{"f":"transport","p":["carnets","cartes","colis","flyers","entetes","enveloppes","calpoche"],"c":["bl","recu","facture"]},"entreprise-batiment":{"f":"btp","p":["carnets","entetes","depliants","enveloppes","chemises","cartes","blocs","calpoche"],"c":["devis","facture","bl","bc","intervention"]},"architecte":{"f":"btp","p":["entetes","enveloppes","depliants","chemises","cartes","blocs","carnets","calpoche"],"c":["facture","devis"]},"electricien":{"f":"btp","p":["carnets","cartes","autocollants","flyers","entetes","enveloppes","calpoche"],"c":["intervention","devis","facture"]},"plombier":{"f":"btp","p":["carnets","cartes","autocollants","flyers","entetes","enveloppes","calpoche"],"c":["intervention","devis","facture"]},"menuiserie":{"f":"btp","p":["carnets","cartes","flyers","depliants","entetes","enveloppes","calpoche"],"c":["devis","facture","bl"]},"peinture-decoration":{"f":"btp","p":["carnets","cartes","flyers","entetes","enveloppes","calpoche"],"c":["devis","facture","intervention"]},"materiaux":{"f":"btp","p":["carnets","cartes","flyers","depliants","affiches","entetes","enveloppes","blocs","calpoche"],"c":["bl","facture","bc","devis","recu"]},"restaurant":{"f":"restaurant","p":["carnets","cartes","menus","chevalets","sets","depliants","flyers","boncadeaux","blocs","entetes","enveloppes","calpoche"],"c":["salle","facture","recu"]},"cafe":{"f":"restaurant","p":["carnets","cartes","menus","chevalets","sets","flyers","blocs","calpoche"],"c":["salle","recu"]},"patisserie":{"f":"restaurant","p":["carnets","cartes","etiquettes","depliants","flyers","blocs","entetes","calpoche"],"c":["facture","bl","recu"]},"traiteur":{"f":"restaurant","p":["carnets","cartes","depliants","menus","flyers","etiquettes","entetes","enveloppes","chemises","calpoche"],"c":["devis","facture","recu"]},"fast-food":{"f":"restaurant","p":["carnets","cartes","chevalets","depliants","sets","flyers","menus","calpoche"],"c":["salle","recu"]},"hotel":{"f":"restaurant","p":["entetes","enveloppes","bandes","portecartes","accroches","tombola","chevalets","menus","sets","depliants","boncadeaux","cartes","blocs","chemises","carnets","calpoche"],"c":["facture","recu","bc"]},"alimentation":{"f":"commerce","p":["carnets","cartes","flyers","affiches","etiquettes","calpoche","sousmain"],"c":["facture","bl","bc","recu"]},"boutique":{"f":"commerce","p":["cartes","carnets","boncadeaux","flyers","affiches","blocs","calpoche","sousmain"],"c":["facture","recu"]},"bijouterie":{"f":"commerce","p":["cartes","carnets","garanties","boncadeaux","flyers","entetes","enveloppes","calpoche","sousmain"],"c":["facture","recu"]},"grossiste":{"f":"commerce","p":["carnets","entetes","colis","depliants","flyers","enveloppes","cartes","chemises","calpoche","sousmain"],"c":["facture","bl","bc","devis","recu"]},"librairie":{"f":"commerce","p":["carnets","cartes","flyers","affiches","etiquettes","blocs","entetes","calpoche","sousmain"],"c":["facture","bl","bc","recu"]},"fleuriste":{"f":"commerce","p":["cartes","carnets","boncadeaux","flyers","etiquettes","calpoche","sousmain"],"c":["facture","recu"]},"garage-mecanique":{"f":"auto","p":["carnets","cartes","autocollants","etiqcles","flyers","entetes","enveloppes","chemises","calpoche"],"c":["reparation","devis","facture","recu"]},"carrosserie":{"f":"auto","p":["carnets","cartes","etiqcles","flyers","entetes","enveloppes","chemises","calpoche"],"c":["reparation","devis","facture"]},"pieces-auto":{"f":"auto","p":["carnets","cartes","garanties","autocollants","flyers","entetes","enveloppes","calpoche"],"c":["facture","bl","bc","devis","recu"]},"location-voiture":{"f":"auto","p":["carnets","cartes","flyers","depliants","entetes","enveloppes","chemises","calpoche"],"c":["recu","facture"]},"auto-ecole":{"f":"auto","p":["carnets","cartes","attestations","flyers","affiches","entetes","enveloppes","chemises","calpoche"],"c":["recu"]},"lavage-auto":{"f":"auto","p":["cartes","carnets","flyers","calpoche"],"c":["recu"]},"coiffure":{"f":"beaute","p":["cartes","carnets","boncadeaux","flyers","blocs","calpoche"],"c":["recu"]},"esthetique":{"f":"beaute","p":["cartes","carnets","boncadeaux","depliants","blocs","entetes","calpoche"],"c":["recu"]},"parfumerie":{"f":"beaute","p":["cartes","carnets","boncadeaux","etiquettes","flyers","blocs","calpoche"],"c":["facture","recu"]},"salle-sport":{"f":"beaute","p":["cartes","carnets","flyers","affiches","depliants","entetes","enveloppes","calpoche"],"c":["recu"]},"services-informatiques":{"f":"informatique","p":["entetes","enveloppes","garanties","autocollants","depliants","cartes","chemises","carnets","blocs","sousmain","calpoche"],"c":["intervention","devis","facture","bl"]},"agence-web":{"f":"informatique","p":["entetes","enveloppes","depliants","flyers","cartes","chemises","blocs","carnets","sousmain","calpoche"],"c":["devis","facture"]},"telephonie":{"f":"informatique","p":["cartes","carnets","garanties","flyers","affiches","sousmain","calpoche"],"c":["intervention","facture","recu"]},"photographe":{"f":"informatique","p":["cartes","entetes","boncadeaux","depliants","flyers","enveloppes","chemises","carnets","sousmain","calpoche"],"c":["devis","facture","recu"]},"exploitation-agricole":{"f":"agriculture","p":["carnets","cartes","etiquettes","entetes","enveloppes","calpoche"],"c":["bl","facture","recu"]},"huilerie":{"f":"agriculture","p":["carnets","cartes","etiquettes","depliants","flyers","entetes","enveloppes","calpoche"],"c":["recu","bl","facture"]},"dattes":{"f":"agriculture","p":["carnets","cartes","etiquettes","colis","entetes","enveloppes","calpoche"],"c":["bl","facture","bc"]},"elevage":{"f":"agriculture","p":["carnets","cartes","calpoche"],"c":["bl","facture","recu"]},"pepiniere":{"f":"agriculture","p":["carnets","cartes","etiquettes","flyers","calpoche"],"c":["facture","devis","bl","recu"]},"apiculture":{"f":"agriculture","p":["cartes","carnets","etiquettes","flyers","calpoche"],"c":["facture","recu"]}}}; /* PERTINENCE:fin */
let specialite = null, tousProduits = false, docChoisi = false;
/* Produits et documents utiles au métier choisi (tout reste accessible par « Tous les produits ») */
const produitsUtiles = (met) => { const S = specialite && PERTINENCE.specialites[specialite]; if (S && S.f === met) return S.p; const F = PERTINENCE.familles[met]; return F ? F.p : Object.keys(PRODUITS); };
const docsUtiles = (met) => { const S = specialite && PERTINENCE.specialites[specialite]; if (S && S.f === met && S.c.length) return S.c; const F = PERTINENCE.familles[met]; return F && F.c.length ? F.c : Object.keys(DOCS); };
const DOCS = {facture:'Facture', bl:'Bon de livraison', bc:'Bon de commande', devis:'Devis', recu:'Reçu', mission:'Ordre de mission', reparation:'Ordre de réparation', intervention:'Bon d’intervention', salle:'Bon de commande en salle'};
const TITRES = {bl:'BON DE LIVRAISON', bc:'BON DE COMMANDE', facture:'FACTURE', devis:'DEVIS', recu:'REÇU', mission:'ORDRE DE MISSION', reparation:'ORDRE DE RÉPARATION', intervention:'BON D’INTERVENTION', salle:'BON DE COMMANDE'};
/* Chaque design reçoit g = {W,H,k,m,f,c,type,num} et renvoie {s, bas (début du corps), x (marge gauche du corps), pied (hauteur réservée en bas), serif} */
const infos = (g, x, y, o={}) => { const {k,f} = g, a = o.anchor, fill = o.fill || '#444', max = o.max || g.W*0.5;
  return txt(x, y, f.activite, 3*k, {fill, anchor:a, max}) + txt(x, y+3.9*k, f.adresse, 2.8*k, {fill, anchor:a, max}) + txt(x, y+7.8*k, [f.tel, f.email].filter(Boolean).join(' · '), 2.8*k, {fill, anchor:a, max:max*1.1}) + txt(x, y+11.5*k, f.mf ? 'MF : '+f.mf : '', 2.6*k, {fill: o.fill || '#666', anchor:a}); };
const numero = (g, x, y, o={}) => g.num == null ? '' : txt(x, y, 'N° '+g.num, 4*g.k, {bold:true, anchor:o.anchor||'end', fill:o.fill||'#C0392B'});
const CARNETS_BASE = [
  {id:'bandeau', nom:'Bandeau', metiers:['transport','commerce','btp'], entete(g){ const {W,k,m,f,c,type} = g, L = 20*k;
    let s = logo(f, m, m, L, c) + txt(m+L+3*k, m+5.5*k, f.societe, 4.8*k, {bold:true, max:W-2*m-L-3*k}) + infos(g, m+L+3*k, m+10*k);
    const y = m + 26*k;
    s += `<rect x="${m}" y="${y}" width="${W-2*m}" height="${9.5*k}" rx="${1.5*k}" fill="${c}"/>` + txt(m+3*k, y+6.6*k, TITRES[type], 4.4*k, {bold:true, fill:'#fff', ls:0.3*k}) + numero(g, W-m-3*k, y+6.6*k, {fill:'#fff'});
    return {s, bas:y+9.5*k, x:m}; }},
  {id:'cadre', nom:'Cadre numéro', metiers:['conseil','commerce','informatique'], entete(g){ const {W,k,m,f,c,type} = g, L = 18*k;
    let s = logo(f, m, m, L, c) + txt(m+L+3*k, m+5.5*k, f.societe, 4.6*k, {bold:true, fill:c, max:W*0.45}) + infos(g, m+L+3*k, m+10*k, {max:W*0.42});
    s += txt(W-m, m+6*k, TITRES[type], 4.6*k, {bold:true, anchor:'end', fill:c, ls:0.2*k, max:W*0.38});
    s += `<rect x="${W-m-30*k}" y="${m+9*k}" width="${30*k}" height="${8*k}" rx="${1*k}" fill="none" stroke="${c}" stroke-width="${0.35*k}"/>` + numero(g, W-m-15*k, m+14.6*k, {anchor:'middle'});
    const y = m + 25*k; s += `<rect x="${m}" y="${y}" width="${W-2*m}" height="${0.8*k}" fill="${c}"/>`;
    return {s, bas:y+1*k, x:m, tableau:'leger'}; }},
  {id:'lateral', nom:'Bande latérale', metiers:['auto','transport','btp'], entete(g){ const {W,H,k,m,f,c,type} = g, L = 18*k, x0 = m + 2*k;
    let s = `<rect width="${5*k}" height="${H}" fill="${c}"/>` + logo(f, x0, m, L, c) + txt(x0+L+3*k, m+5.5*k, f.societe, 4.6*k, {bold:true, max:W*0.5}) + infos(g, x0+L+3*k, m+10*k);
    const y = m + 25*k;
    s += txt(x0, y+5*k, TITRES[type], 5*k, {bold:true, fill:c, ls:0.2*k, max:W*0.6}) + numero(g, W-m, y+5*k) + `<rect x="${x0}" y="${y+7.5*k}" width="${W-m-x0}" height="${0.4*k}" fill="${c}"/>`;
    return {s, bas:y+8*k, x:x0}; }},
  {id:'centre', nom:'Centré', metiers:['medical','restaurant','agriculture'], entete(g){ const {W,k,m,f,c,type} = g, L = 16*k;
    let s = logo(f, W/2-L/2, m, L, c) + txt(W/2, m+L+5.5*k, f.societe, 4.8*k, {bold:true, anchor:'middle', max:W-2*m});
    s += txt(W/2, m+L+9.8*k, [f.activite, f.adresse].filter(Boolean).join(' · '), 2.8*k, {anchor:'middle', fill:'#555', max:W-2*m});
    s += txt(W/2, m+L+13.6*k, [f.tel, f.email, f.mf ? 'MF '+f.mf : ''].filter(Boolean).join(' · '), 2.6*k, {anchor:'middle', fill:'#555', max:W-2*m});
    const y = m + L + 21*k, lt = 34*k;
    s += `<rect x="${m}" y="${y-1.4*k}" width="${(W-2*m-lt*1.9)/2}" height="${0.5*k}" fill="${c}"/><rect x="${W-m-(W-2*m-lt*1.9)/2}" y="${y-1.4*k}" width="${(W-2*m-lt*1.9)/2}" height="${0.5*k}" fill="${c}"/>`;
    s += txt(W/2, y, TITRES[type], 4.6*k, {bold:true, anchor:'middle', fill:c, ls:0.5*k, max:lt*1.7}) + numero(g, W/2, y+6*k, {anchor:'middle'});
    return {s, bas:y+8*k, x:m}; }},
  {id:'vague', nom:'Vague', metiers:['restaurant','beaute','commerce'], entete(g){ const {W,k,m,f,c,type} = g, h = 34*k, L = 17*k;
    let s = `<path d="M0 0H${W}V${h-8*k}C${W*0.7} ${h+4*k} ${W*0.35} ${h-14*k} 0 ${h-2*k}Z" fill="${c}"/>`;
    s += logo(f, m, m, L, c, c) + txt(m+L+4*k, m+6*k, f.societe, 5*k, {bold:true, fill:'#fff', max:W*0.5}) + txt(m+L+4*k, m+10.5*k, f.activite, 3*k, {fill:'#ffffffd9', max:W*0.5});
    s += txt(W-m, m+6*k, TITRES[type], 4.4*k, {bold:true, anchor:'end', fill:'#fff', max:W*0.4}) + numero(g, W-m, m+12*k, {fill:'#fff'});
    s += txt(m, h+5*k, [f.adresse, f.tel, f.email].filter(Boolean).join(' · '), 2.7*k, {fill:'#555', max:W-2*m}) + txt(m, h+9*k, f.mf ? 'MF : '+f.mf : '', 2.6*k, {fill:'#666'});
    return {s, bas:h+10*k, x:m}; }},
  {id:'bloc', nom:'Bloc titre', metiers:['informatique','conseil','transport'], entete(g){ const {W,k,m,f,c,type} = g, L = 17*k, bw = W*0.4;
    let s = `<rect x="${W-bw}" y="0" width="${bw}" height="${m+24*k}" fill="${c}"/>`;
    s += txt(W-m, m+8*k, TITRES[type], 4.6*k, {bold:true, anchor:'end', fill:'#fff', max:bw-2*m}) + numero(g, W-m, m+15*k, {fill:'#fff'}) + txt(W-m, m+20*k, 'Date : ...... / ...... / ..........', 2.8*k, {anchor:'end', fill:'#ffffffd9'});
    s += logo(f, m, m, L, c) + txt(m, m+L+5.5*k, f.societe, 4.4*k, {bold:true, max:W-bw-2*m}) + infos(g, m, m+L+9.5*k, {max:W-bw-2*m});
    return {s, bas:m+L+22*k, x:m, sansDate:true}; }},
  {id:'souligne', nom:'Minimal', metiers:['conseil','medical','informatique'], entete(g){ const {W,k,m,f,c,type} = g;
    let s = txt(m, m+7*k, f.societe, 6.4*k, {bold:true, max:W*0.55}) + txt(m, m+12*k, f.activite, 3*k, {fill:c, max:W*0.55});
    s += logo(f, W-m-14*k, m, 14*k, c);
    s += txt(W-m, m+19*k, [f.adresse, f.tel].filter(Boolean).join(' · '), 2.6*k, {anchor:'end', fill:'#777', max:W-2*m}) + txt(W-m, m+22.6*k, [f.email, f.mf ? 'MF '+f.mf : ''].filter(Boolean).join(' · '), 2.6*k, {anchor:'end', fill:'#777', max:W-2*m});
    const y = m + 32*k;
    s += txt(m, y, TITRES[type], 4.6*k, {bold:true, ls:0.6*k, max:W*0.6}) + `<rect x="${m}" y="${y+2.2*k}" width="${16*k}" height="${1.2*k}" fill="${c}"/>` + numero(g, W-m, y);
    return {s, bas:y+4*k, x:m, tableau:'leger'}; }},
  {id:'diagonale', nom:'Diagonale', metiers:['btp','auto','transport'], entete(g){ const {W,k,m,f,c,type} = g, h = 30*k, L = 16*k;
    let s = `<path d="M0 0H${W*0.48}L${W*0.36} ${h}H0Z" fill="${c}"/><path d="M${W*0.5} 0H${W*0.53}L${W*0.41} ${h}H${W*0.38}Z" fill="${c}" fill-opacity=".35"/>`;
    s += logo(f, m, m, L, c, c) + txt(m, m+L+5*k, f.societe, 3.8*k, {bold:true, fill:'#fff', max:W*0.36-m});
    s += txt(W-m, m+5*k, TITRES[type], 4.4*k, {bold:true, anchor:'end', fill:c, max:W*0.42}) + numero(g, W-m, m+11*k);
    s += infos(g, W-m, m+16*k, {anchor:'end', max:W*0.42});
    return {s, bas:h+3*k, x:m}; }},
  {id:'classique', nom:'Classique', metiers:['medical','agriculture','conseil'], serif:true, entete(g){ const {W,k,m,f,c,type} = g, L = 15*k;
    let s = `<rect x="${m}" y="${m}" width="${W-2*m}" height="${0.8*k}" fill="${c}"/><rect x="${m}" y="${m+1.6*k}" width="${W-2*m}" height="${0.25*k}" fill="${c}"/>`;
    s += logo(f, m, m+5*k, L, c) + txt(m+L+4*k, m+11*k, f.societe, 5*k, {bold:true, serif:true, fill:c, max:W*0.45}) + txt(m+L+4*k, m+16*k, f.activite, 3*k, {serif:true, italic:true, fill:'#555', max:W*0.45});
    s += txt(W-m, m+10*k, f.adresse, 2.7*k, {anchor:'end', fill:'#555', max:W*0.36}) + txt(W-m, m+14*k, f.tel, 2.7*k, {anchor:'end', fill:'#555'}) + txt(W-m, m+18*k, f.email, 2.7*k, {anchor:'end', fill:'#555', max:W*0.36});
    const y = m + 24*k;
    s += `<rect x="${m}" y="${y}" width="${W-2*m}" height="${0.25*k}" fill="${c}"/><rect x="${m}" y="${y+0.9*k}" width="${W-2*m}" height="${0.8*k}" fill="${c}"/>`;
    s += txt(W/2, y+9*k, TITRES[type].charAt(0)+TITRES[type].slice(1).toLowerCase(), 5.4*k, {serif:true, bold:true, anchor:'middle'}) + numero(g, W-m, y+9*k);
    return {s, bas:y+11*k, x:m, tableau:'leger'}; }},
  {id:'piedcouleur', nom:'Pied de couleur', metiers:['commerce','restaurant','beaute'], entete(g){ const {W,H,k,m,f,c,type} = g, L = 18*k, h = 13*k;
    let s = logo(f, m, m, L, c) + txt(m+L+4*k, m+7.5*k, f.societe, 5.4*k, {bold:true, max:W*0.42}) + txt(m+L+4*k, m+12.5*k, f.activite, 3*k, {fill:c, max:W*0.42});
    s += `<rect x="${W-m-40*k}" y="${m+2*k}" width="${40*k}" height="${14*k}" rx="${2*k}" fill="${c}" fill-opacity=".1"/>` + txt(W-m-20*k, m+8*k, TITRES[type], 3.6*k, {bold:true, anchor:'middle', fill:c, max:36*k}) + numero(g, W-m-20*k, m+13.5*k, {anchor:'middle'});
    s += `<rect y="${H-h}" width="${W}" height="${h}" fill="${c}"/>` + txt(W/2, H-h+5.4*k, [f.adresse, f.tel].filter(Boolean).join('  ·  '), 2.8*k, {anchor:'middle', fill:'#fff', max:W-2*m}) + txt(W/2, H-h+9.4*k, [f.email, f.mf ? 'MF '+f.mf : ''].filter(Boolean).join('  ·  '), 2.6*k, {anchor:'middle', fill:'#ffffffd9', max:W-2*m});
    return {s, bas:m+L+5*k, x:m, pied:h}; }},
];
/* 10 en-têtes × 10 habillages = 100 modèles de carnets (6 déc. 2026). Le 1er habillage garde le modèle d'origine (même identifiant). */
const HABILLAGES_CARNET = [
  {id:'',          nom:'',            style:'couleur'},
  {id:'leger',     nom:'Tableau clair', style:'classiques'},
  {id:'contour',   nom:'Contour',     style:'classiques'},
  {id:'zebre',     nom:'Lignes alternées', style:'couleur'},
  {id:'arrondi',   nom:'Arrondi',     style:'elegants'},
  {id:'double',    nom:'Double cadre', style:'elegants'},
  {id:'lisere',    nom:'Liseré',      style:'couleur'},
  {id:'filet',     nom:'Filets',      style:'classiques'},
  {id:'pointille', nom:'Pointillés',  style:'classiques'},
  {id:'serif',     nom:'Romain',      style:'elegants'},
];
const CARNETS = CARNETS_BASE.flatMap(b => HABILLAGES_CARNET.map(h => ({...b, id: h.id ? b.id + '-' + h.id : b.id, nom: h.nom ? b.nom + ' · ' + h.nom : b.nom, style: h.style, hab: h.id, serif: h.id === 'serif' ? true : b.serif})));

function carnetSvg(design, type, fmt, f, c, num) {
  const [W,H] = FMT[fmt] || FMT.A5, k = W/148, m = 8*k;
  const g = {W, H, k, m, f, c, type, num: num === null ? null : (num || '0001')};   // null : carnet sans numéro
  const e = design.entete(g), xg = e.x, x2 = W - m, ser = !!design.serif, hab = design.hab || '';
  let s = `<rect width="${W}" height="${H}" fill="#fff"/>` + (hab === 'lisere' ? `<rect x="0" y="0" width="${2.6*k}" height="${H}" fill="${c}"/><rect x="${3.6*k}" y="0" width="${0.5*k}" height="${H}" fill="${c}" fill-opacity=".4"/>` : '') + e.s;
  let y = e.bas + 7*k;
  if (!e.sansDate) s += txt(xg, y, 'Date : ........ / ........ / ............', 3*k, {serif:ser});
  else y -= 3*k;
  if(window.TC28?.fieldBook[type])return {W,H,svg:s+TC28.documentBody(type,g,e,xg,x2,y)};
  if (type === 'salle') { y += 6*k; s += txt(xg, y, 'Table n° : ...........    Couverts : ...........    Serveur : .........................', 3*k, {serif:ser}); }
  else if (type !== 'recu' && type !== 'mission') { y += 6*k; s += txt(xg, y, (type==='bc'?'Fournisseur':'Client')+' : ..................................................................', 3*k, {max:x2-xg, serif:ser}); }
  if (type === 'reparation') {
    y += 6*k; s += txt(xg, y, 'Véhicule : ...............................    Immatriculation : .........................', 3*k, {serif:ser});
    y += 6*k; s += txt(xg, y, 'Kilométrage : ....................    Sortie prévue le : ...... / ...... / ..........', 3*k, {serif:ser});
    y += 6*k; s += txt(xg, y, 'Travaux demandés : .......................................................................', 3*k, {serif:ser});
    y += 6*k; s += txt(xg, y, '........................................................................................................', 3*k, {serif:ser});
  }
  if (type === 'intervention') {
    y += 6*k; s += txt(xg, y, 'Adresse d’intervention : .................................................................', 3*k, {serif:ser});
    y += 6*k; s += txt(xg, y, 'Arrivée : ..........    Départ : ..........    Intervenant : ...........................', 3*k, {serif:ser});
    y += 6*k; s += txt(xg, y, 'Travaux effectués : ......................................................................', 3*k, {serif:ser});
    y += 6*k; s += txt(xg, y, '........................................................................................................', 3*k, {serif:ser});
  }
  if (type === 'devis') s += txt(x2, y, 'Validité : 30 jours', 2.8*k, {anchor:'end', fill:'#444'});
  y += 5*k;
  const basCorps = H - m - (e.pied || 0) - 16*k;
  if (['bl','bc','facture','devis','reparation','intervention','salle'].includes(type)) {
    const cols = type==='bl' ? [['Réf.',0.15],['Désignation',0.6],['Quantité',0.25]]
               : type==='salle' ? [['Qté',0.13],['Désignation',0.65],['Prix',0.22]]
               : type==='reparation' ? [['Pièces et main-d’œuvre',0.52],['Qté',0.12],['P.U.',0.18],['Total',0.18]]
               : type==='intervention' ? [['Fournitures',0.52],['Qté',0.12],['P.U.',0.18],['Total',0.18]]
               : type==='bc' ? [['Réf.',0.13],['Désignation',0.47],['Qté',0.12],['P.U.',0.14],['Total',0.14]]
               : [['Désignation',0.52],['Qté',0.12],['P.U. HT',0.18],['Total HT',0.18]];
    const fin = (type==='facture'||type==='devis') ? basCorps - 24*k : ['reparation','intervention','salle'].includes(type) ? basCorps - 8*k : basCorps;
    const leger = hab === 'leger' || hab === 'filet' || (e.tableau === 'leger' && !['zebre','arrondi','double'].includes(hab)), vide = hab === 'contour' || hab === 'filet';
    const rx = hab === 'arrondi' ? 2.4*k : 0, lw = hab === 'contour' ? 0.6*k : 0.35*k;
    if (hab === 'zebre') for (let yy = y + 14*k, n = 0; yy < fin - 0.5; yy += 14*k, n++) s += `<rect x="${xg}" y="${yy}" width="${x2-xg}" height="${Math.min(7*k, fin-yy)}" fill="${c}" fill-opacity=".07"/>`;
    if (!vide) s += rx ? `<path d="M${xg} ${y+7*k}V${y+rx}Q${xg} ${y} ${xg+rx} ${y}H${x2-rx}Q${x2} ${y} ${x2} ${y+rx}V${y+7*k}Z" fill="${c}" fill-opacity="${leger?0.07:0.9}"/>`
                      : `<rect x="${xg}" y="${y}" width="${x2-xg}" height="${7*k}" fill="${c}" fill-opacity="${leger?0.07:0.9}"/>`;
    if (hab === 'filet') s += `<rect x="${xg}" y="${y}" width="${x2-xg}" height="${0.9*k}" fill="${c}"/><rect x="${xg}" y="${y+7*k}" width="${x2-xg}" height="${0.3*k}" fill="${c}"/><rect x="${xg}" y="${fin}" width="${x2-xg}" height="${0.9*k}" fill="${c}"/>`;
    else s += `<rect x="${xg}" y="${y}" width="${x2-xg}" height="${fin-y}" rx="${rx}" fill="none" stroke="${c}" stroke-width="${lw}"/>` + (hab === 'contour' ? `<line x1="${xg}" y1="${y+7*k}" x2="${x2}" y2="${y+7*k}" stroke="${c}" stroke-width="${lw}"/>` : '');
    if (hab === 'double') s += `<rect x="${xg-1.3*k}" y="${y-1.3*k}" width="${x2-xg+2.6*k}" height="${fin-y+2.6*k}" fill="none" stroke="${c}" stroke-width="${0.2*k}"/>`;
    let x = xg;
    cols.forEach(([nom,part],i) => { s += txt(x+2*k, y+4.8*k, nom, 2.8*k, {bold:true, fill: (leger||vide)?c:'#fff', serif:ser}); x += part*(x2-xg); if (i<cols.length-1) s += `<line x1="${x}" y1="${y + (hab === 'filet' ? 0.9*k : 0)}" x2="${x}" y2="${fin}" stroke="${hab === 'filet' ? '#cfcfcf' : c}" stroke-width="${0.25*k}"/>`; });
    s += hab === 'pointille' ? lignes(xg, x2, y+7*k, fin-1, 7*k, '#bdbdbd').replace(/stroke-width="0.2"/g, `stroke-width="0.25" stroke-dasharray="${0.8*k} ${0.8*k}"`) : lignes(xg, x2, y+7*k, fin-1, 7*k, '#cfcfcf');
    if (type==='facture'||type==='devis') {
      const bx = x2 - 0.38*(x2-xg);
      ['Total HT','FODEC 1 %','TVA 19 %','Timbre','Total TTC'].forEach((t,i)=>{ const yy = fin + 4.5*k*(i+1); s += txt(bx, yy, t, 2.8*k, {bold:i===4}) + txt(x2, yy, '..............', 2.8*k, {anchor:'end'}); });
      s += txt(xg, fin+6*k, 'Arrêté'+(type==='devis'?' le présent devis':' la présente facture')+' à la somme de :', 2.6*k, {fill:'#444', max:bx-xg-3*k}) + txt(xg, fin+11*k, '..................................................', 2.6*k, {fill:'#444', max:bx-xg-3*k});
    }
    if (['reparation','intervention','salle'].includes(type)) s += txt(x2, fin+5.5*k, (type==='reparation' ? 'Total estimé : ' : 'Total : ') + '..........................', 3*k, {bold:true, anchor:'end'});
  } else {
    const L = type === 'recu'
      ? ['Reçu de M. / Mme : ..........................................................................','La somme de : ...................................................................................','............................................................................................................','En règlement de : ...........................................................................','Mode de paiement :   □ Espèces    □ Chèque    □ Virement']
      : ['Nom et prénom : .......................................................................','Fonction : ....................................................................................','Destination : ...............................................................................','Objet de la mission : .................................................................','Départ le : ..............................  Retour le : ..............................','Moyen de transport : .................................................................'];
    L.forEach((t,i)=>{ s += txt(xg, y + 9*k*(i+1), t, 3.1*k, {max:x2-xg, serif:ser}); });
    if (type === 'recu') s += `<rect x="${x2-42*k}" y="${y+52*k}" width="${42*k}" height="${10*k}" rx="${1*k}" fill="none" stroke="${c}" stroke-width="${0.45*k}"/>` + txt(x2-40*k, y+58.5*k, 'Montant :', 3.1*k, {bold:true, fill:c});
  }
  const yS = H - m - (e.pied || 0) - 5*k;
  s += txt(xg, yS, type==='bc' ? 'Signature et cachet' : type==='mission' ? 'Signature du responsable' : type==='reparation' ? 'Bon pour accord, signature du client' : type==='salle' ? 'Merci de votre visite' : 'Signature du client', 2.8*k, {fill:'#444', serif:ser});
  s += txt(x2, yS, 'Cachet de la société', 2.8*k, {fill:'#444', anchor:'end', serif:ser});
  return {W, H, svg:s};
}

/* ============ Produits ============ */
const CHAMPS = {nom:'Nom et prénom', fonction:'Fonction', societe:'Société', tel:'Téléphone', email:'E-mail', site:'Site ou réseau', adresse:'Adresse', activite:'Activité', mf:'Matricule fiscal', nom_ar:'Nom en arabe', fonction_ar:'Fonction en arabe', societe_ar:'Société en arabe', adresse_ar:'Adresse en arabe', activite_ar:'Activité en arabe'};
