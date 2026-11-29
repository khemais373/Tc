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
