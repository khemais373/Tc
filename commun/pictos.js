/* Pictogrammes des métiers (repris de la logothèque du Design studio). Dessins originaux, grille de 100. */
(function(){
const f2 = (v) => +v.toFixed(2);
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


/* picto(métier, n°, couleur, épaisseur) → <svg> */
window.TC_PICTO = function(metier, n, couleur, w){
  const l = PICTOS_LOGO[metier] || PICTOS_LOGO.conseil, g = l[(n || 0) % l.length][1];
  return `<svg viewBox="12 12 76 76" aria-hidden="true" focusable="false">${g({s: couleur || 'currentColor', w: w || 5})}</svg>`;
};
window.TC_PICTOS = PICTOS_LOGO;
})();
