/* Technic Compo — codes promo (20 déc. 2026)
   ------------------------------------------------------------------
   Les codes ne sont JAMAIS écrits ici, même en commentaire : ce fichier
   est public. On ne garde que leur empreinte lente (PBKDF2-SHA-256,
   600 000 tours, sel « tc-promo-v2 »), impossible à deviner en pratique
   pour un code tiré au hasard de 8 caractères.
   Pour ajouter, changer ou arrêter un code : demander à Claude, qui
   calcule l'empreinte et met à jour la liste CODES ci-dessous.
   envoi.php refait le même calcul : garder les deux réglages identiques.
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
    '5c519edf65de1ef59a7ab0628c25896a5c7cfaf0ed4137fd5b69b549404ce98e': {pct:15, fin:'2027-06-30', min:0, nom:'Clients 15 %'},
    'fe5311f170b819fc5f17092f9f0b7fecc1fa2be64821f8f54df77acfffeaa68c': {pct:20, fin:'2027-06-30', min:0, nom:'Pros 20 %'}
  };
  const CLE = 'tc-promo-v2';
  const ar = () => document.documentElement.lang === 'ar';
  const norm = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const aujourdhui = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  /* Empreinte lente du code, calculée par le navigateur (site en HTTPS) */
  async function empreinte(code){
    const te = new TextEncoder(), k = await crypto.subtle.importKey('raw', te.encode(norm(code)), 'PBKDF2', false, ['deriveBits']);
    const buf = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:te.encode('tc-promo-v2'), iterations:600000}, k, 256);
    return Array.from(new Uint8Array(buf), x => x.toString(16).padStart(2, '0')).join('');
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
    if (c.length > 40) return {ok:false, message:L('Ce code promo n’existe pas.','رمز التخفيض غير صحيح.')};
    let h; try { h = await empreinte(c); } catch (_) { return {ok:false, message:L('Vérification impossible sur ce navigateur. Indiquez le code dans vos remarques.','تعذّر التحقق على هذا المتصفح. اكتب الرمز في الملاحظات.')}; }
    const info = CODES[h];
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
