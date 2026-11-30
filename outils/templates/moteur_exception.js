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
