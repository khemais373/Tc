/* Technic Compo — codes promo (20 déc. 2026)
   ------------------------------------------------------------------
   Les codes ne sont JAMAIS écrits en clair ici : on ne garde que leur
   empreinte SHA-256 (« tc-promo:CODE » en majuscules). Lire ce fichier
   ne donne donc pas les codes.
   Pour ajouter, changer ou arrêter un code : demander à Claude, qui
   calcule l'empreinte et met à jour la liste CODES ci-dessous.
     pct : remise en %      fin : dernier jour valable (AAAA-MM-JJ)
     min : commande minimum HT en DT (0 = pas de minimum)
     nom : libellé interne (visible dans le mail de commande)
   La remise s'applique sur les imprimés HT, avant FODEC et TVA ;
   la livraison n'est pas remisée. Rien n'est payé en ligne : chaque
   commande arrive par mail avec le code utilisé, l'atelier vérifie
   avant d'envoyer le BAT. */
(() => {
  'use strict';
  const CODES = {
    // CLIENT15-TC4M : clients, 15 %
    '43129c808d4138da73d586d752dc7a7f0eb32ba7e96c02365c278057d329326c': {pct:15, fin:'2027-06-30', min:0, nom:'Clients 15 %'},
    // PRO20-TC7K : agences et revendeurs, 20 %
    'f10e2f7fd420ec2ba2561bfea2ee50f843648edc09e28dc2292b30847bb2e851': {pct:20, fin:'2027-06-30', min:0, nom:'Pros 20 %'}
  };
  const CLE = 'tc-promo-v1';
  const ar = () => document.documentElement.lang === 'ar';
  const norm = (c) => String(c || '').toUpperCase().replace(/\s+/g, '').trim();
  const aujourdhui = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* SHA-256 : celui du navigateur, sinon une version de secours en JavaScript */
  function sha256Secours(msg){
    const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const b = Array.from(new TextEncoder().encode(msg)), l = b.length * 8;
    b.push(0x80); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(Math.floor(l / Math.pow(2, i * 8)) & 255);
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const r = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < b.length; o += 64) {
      const w = [];
      for (let i = 0; i < 16; i++) w[i] = (b[o + 4 * i] << 24) | (b[o + 4 * i + 1] << 16) | (b[o + 4 * i + 2] << 8) | b[o + 4 * i + 3];
      for (let i = 16; i < 64; i++) { const s0 = r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ (w[i - 15] >>> 3), s1 = r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ (w[i - 2] >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
      let [a, bb, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      H = H.map((x, i) => (x + [a, bb, c, d, e, f, g, h][i]) | 0);
    }
    return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  async function empreinte(code){
    const msg = 'tc-promo:' + norm(code);
    try {
      if (crypto?.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(msg));
        return Array.from(new Uint8Array(buf), x => x.toString(16).padStart(2, '0')).join('');
      }
    } catch (_) {}
    return sha256Secours(msg);
  }

  /* Anti-essais : 8 codes faux de suite → 10 minutes d'attente */
  const ESSAIS = 'tc-promo-essais';
  function bloque(){ try { const e = JSON.parse(sessionStorage.getItem(ESSAIS) || '{}'); return e.jusqu && Date.now() < e.jusqu ? e.jusqu : 0; } catch (_) { return 0; } }
  function rate(){ try { const e = JSON.parse(sessionStorage.getItem(ESSAIS) || '{}'); e.n = (e.n || 0) + 1; if (e.n >= 8) { e.jusqu = Date.now() + 600000; e.n = 0; } sessionStorage.setItem(ESSAIS, JSON.stringify(e)); } catch (_) {} }

  function lire(){ try { return JSON.parse(localStorage.getItem(CLE) || 'null'); } catch (_) { return null; } }
  function ecrire(v){ try { v ? localStorage.setItem(CLE, JSON.stringify(v)) : localStorage.removeItem(CLE); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent('tc-promo')); } catch (_) {} }

  /* Code actif (déjà validé) : revérifié à chaque lecture contre la liste et la date */
  function actif(){
    const v = lire(); if (!v || !v.h) return null;
    const c = CODES[v.h];
    if (!c || c.fin < aujourdhui()) { ecrire(null); return null; }
    return {code:v.code, pct:c.pct, min:c.min || 0, nom:c.nom, fin:c.fin};
  }
  async function valider(code){
    const L = (fr, a) => ar() ? a : fr;
    if (bloque()) return {ok:false, message:L('Trop d’essais. Réessayez dans quelques minutes.','محاولات كثيرة. أعد المحاولة بعد دقائق.')};
    const c = norm(code);
    if (!c) return {ok:false, message:L('Tapez votre code promo.','اكتب رمز التخفيض.')};
    const h = await empreinte(c), info = CODES[h];
    if (!info) { rate(); return {ok:false, message:L('Ce code promo n’existe pas.','رمز التخفيض غير صحيح.')}; }
    if (info.fin < aujourdhui()) return {ok:false, message:L('Ce code promo a expiré.','انتهت صلاحية هذا الرمز.')};
    ecrire({code:c, h});
    return {ok:true, promo:actif()};
  }
  function retirer(){ ecrire(null); }

  /* Remise sur un montant HT d'imprimés (millimes arrondis) ; 0 si le minimum n'est pas atteint */
  function remise(ht){
    const p = actif(); if (!p || !(ht > 0)) return 0;
    if (p.min && ht < p.min) return 0;
    return Math.round(ht * p.pct / 100 * 1000) / 1000;
  }
  function libelle(p){ p = p || actif(); return p ? 'Remise code promo ' + p.code + ' (−' + p.pct + ' %)' : ''; }

  window.TCPromo = {actif, valider, retirer, remise, libelle};
})();
