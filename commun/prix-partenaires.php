<?php
/* ============================================================
   Prix de l'espace partenaires — la vraie serrure.
   Les prix ne sont envoyés qu'avec le bon mot de passe ; la page
   /partenaires/ n'en contient aucun.
   Mot de passe : jamais écrit en clair. EMPREINTE = SHA-256 du mot
   de passe (pour le changer : echo -n 'nouveau' | sha256sum).
   Anti-essais : 8 mots de passe faux par adresse IP -> 15 min d'attente.
   ============================================================ */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Robots-Tag: noindex, nofollow');

const EMPREINTE = '158a323a7ba44870f23d96f1516dd70aa48e9a72db4ebb026b0a89e212a208ab';
const ESSAIS_MAX = 8;
const DUREE_BLOCAGE = 900;

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }

$ip = $_SERVER['REMOTE_ADDR'] ?? 'inconnu';
$fichier = sys_get_temp_dir() . '/tc_partenaires_' . hash('sha256', $ip);
$etat = is_file($fichier) ? json_decode((string) @file_get_contents($fichier), true) : null;
if (!is_array($etat) || time() - ($etat['t'] ?? 0) > DUREE_BLOCAGE) $etat = ['t' => time(), 'n' => 0];
if ($etat['n'] >= ESSAIS_MAX) { http_response_code(429); echo '{"ok":false,"attente":true}'; exit; }

$code = trim((string) ($_POST['code'] ?? ''));
if ($code === '' || !hash_equals(EMPREINTE, hash('sha256', $code))) {
  $etat['n']++;
  @file_put_contents($fichier, json_encode($etat), LOCK_EX);
  usleep(700000);
  http_response_code(403);
  echo '{"ok":false}';
  exit;
}
@unlink($fichier);

$prix = <<<'JSON'
{"PRIX":{"A5":{"2":{"40":{"20":{"f":4.65,"n":4.15},"50":{"f":3.5,"n":3.05},"100":{"f":3.15,"n":2.65}},"50":{"20":{"f":5.3,"n":4.75},"50":{"f":4.15,"n":3.6},"100":{"f":3.8,"n":3.25}}},"3":{"25":{"20":{"f":4.95,"n":4.6},"50":{"f":3.5,"n":3.15},"100":{"f":3.0,"n":2.65}},"30":{"20":{"f":5.45,"n":5.05},"50":{"f":3.95,"n":3.55},"100":{"f":3.45,"n":3.05}}},"4":{"20":{"20":{"f":5.55,"n":5.25},"50":{"f":3.8,"n":3.5},"100":{"f":3.2,"n":2.9}},"25":{"20":{"f":6.2,"n":5.85},"50":{"f":4.45,"n":4.1},"100":{"f":3.85,"n":3.45}}}},"A4":{"2":{"40":{"20":{"f":6.9,"n":6.4},"50":{"f":5.75,"n":5.3},"100":{"f":5.4,"n":4.9}},"50":{"20":{"f":8.1,"n":7.55},"50":{"f":7.0,"n":6.45},"100":{"f":6.6,"n":6.05}}},"3":{"25":{"20":{"f":7.05,"n":6.7},"50":{"f":5.6,"n":5.25},"100":{"f":5.15,"n":4.8}},"30":{"20":{"f":7.95,"n":7.55},"50":{"f":6.5,"n":6.1},"100":{"f":6.0,"n":5.6}}},"4":{"20":{"20":{"f":7.85,"n":7.55},"50":{"f":6.05,"n":5.75},"100":{"f":5.5,"n":5.15}},"25":{"20":{"f":9.05,"n":8.7},"50":{"f":7.3,"n":6.9},"100":{"f":6.7,"n":6.3}}}}},"SUR2C":{"20":30,"50":35,"100":45},"ENTETE":{"1":{"1000":90,"2000":165,"3000":240,"5000":390},"2":{"1000":110,"2000":200,"3000":290,"5000":470},"4":{"1000":185,"2000":260,"3000":335,"5000":485}},"ENV":{"0":{"1000":150,"2000":280,"3000":410,"5000":670},"1":{"1000":165,"2000":315,"3000":465,"5000":760}},"MED":{"ordo":{"1000":61,"2000":100,"3000":145,"5000":235},"certif":{"1000":61,"2000":100,"3000":145,"5000":235},"fiches":{"500":95,"1000":135,"2000":255}}}
JSON;
echo '{"ok":true,"prix":' . trim($prix) . '}';
