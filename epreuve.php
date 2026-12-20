<?php
/* ============================================================
   ÉPREUVE PARTAGÉE — techniccompo.tn (20 déc. 2026)
   Bouton « Partager ce design » du Design studio :
   - POST  epreuve=<image filigranée>  -> {"id": "<40 hexa>"}
   - GET   ?id=<40 hexa>                -> page qui affiche l'épreuve
   - GET   ?id=<40 hexa>&img=1          -> l'image seule
   Les épreuves sont gardées 14 jours puis effacées.
   Stockage hors du dossier public quand l'hébergement le permet.
   ============================================================ */

date_default_timezone_set('Africa/Tunis');
const DUREE   = 14 * 24 * 3600;
const TAILLE  = 3 * 1024 * 1024;      // 3 Mo par épreuve
const MAX_NB  = 3000;                  // garde-fou contre le remplissage du disque
const TYPES   = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];

function dossier() {
  $haut = dirname(__DIR__);
  $d = (is_dir($haut) && is_writable($haut)) ? $haut . '/tc-epreuves' : __DIR__ . '/epreuves-donnees';
  if (!is_dir($d)) {
    @mkdir($d, 0750, true);
    // si le dossier est dans le site : interdire l'accès direct
    if (strpos($d, __DIR__) === 0) @file_put_contents($d . '/.htaccess', "Require all denied\nDeny from all\n");
  }
  return $d;
}
function sortie_json($data, $code = 200) {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  header('Cache-Control: no-store');
  echo json_encode($data);
  exit;
}
function trouver($id) {
  if (!preg_match('/^[0-9a-f]{40}$/', $id)) return null;
  foreach (TYPES as $type => $ext) {
    $f = dossier() . "/$id.$ext";
    if (is_file($f)) {
      if (time() - filemtime($f) > DUREE) { @unlink($f); return null; }
      return [$f, $type];
    }
  }
  return null;
}
function nettoyer() {
  $fichiers = glob(dossier() . '/*.{jpg,png,webp}', GLOB_BRACE) ?: [];
  foreach ($fichiers as $f) if (time() - filemtime($f) > DUREE) @unlink($f);
  return count(glob(dossier() . '/*.{jpg,png,webp}', GLOB_BRACE) ?: []);
}

/* ---------- Dépôt d'une épreuve ---------- */
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
  $f = $_FILES['epreuve'] ?? null;
  if (!$f || ($f['error'] ?? 1) !== UPLOAD_ERR_OK || !is_uploaded_file($f['tmp_name'])) sortie_json(['ok' => false], 400);
  if ($f['size'] > TAILLE) sortie_json(['ok' => false, 'erreur' => 'trop lourd'], 413);
  $info = @getimagesize($f['tmp_name']);
  $type = $info['mime'] ?? '';
  if (!isset(TYPES[$type])) sortie_json(['ok' => false, 'erreur' => 'format'], 415);
  if (nettoyer() >= MAX_NB) sortie_json(['ok' => false, 'erreur' => 'plein'], 503);
  $id = bin2hex(random_bytes(20));
  if (!move_uploaded_file($f['tmp_name'], dossier() . "/$id." . TYPES[$type])) sortie_json(['ok' => false], 500);
  sortie_json(['ok' => true, 'id' => $id]);
}

/* ---------- Consultation ---------- */
$id = (string)($_GET['id'] ?? '');
$e = trouver($id);
if (!$e) {
  http_response_code(404);
  header('Content-Type: text/html; charset=utf-8');
  echo '<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1">'
     . '<title>Épreuve expirée — Technic Compo</title><body style="font-family:system-ui;padding:48px 20px;text-align:center;color:#12151a">'
     . '<h1 style="font-size:1.4rem">Cette épreuve n’est plus disponible</h1><p>Les épreuves partagées sont gardées 14 jours.</p>'
     . '<p><a href="/conception/" style="color:#0D6E6E">Ouvrir le Design studio</a></p></body></html>';
  exit;
}
[$fichier, $type] = $e;
if (!empty($_GET['img'])) {
  header('Content-Type: ' . $type);
  header('Content-Length: ' . filesize($fichier));
  header('Cache-Control: private, max-age=86400');
  header('X-Robots-Tag: noindex');
  readfile($fichier);
  exit;
}
$fin = date('d/m/Y', filemtime($fichier) + DUREE);
header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex');
?><!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Épreuve partagée — Technic Compo</title>
<meta property="og:title" content="Épreuve partagée — Technic Compo">
<meta property="og:image" content="https://techniccompo.tn/epreuve.php?id=<?= $id ?>&amp;img=1">
<style>body{margin:0;font-family:system-ui,sans-serif;background:#F0EBE3;color:#12151A}
main{max-width:900px;margin:0 auto;padding:28px 18px 48px;text-align:center}
img{max-width:100%;height:auto;border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.18);background:#fff}
a.btn{display:inline-block;margin-top:22px;background:#0D6E6E;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:600}
small{display:block;margin-top:14px;color:#5b6168}</style></head>
<body><main>
<p style="font-weight:700;letter-spacing:.04em">TECHNIC COMPO · DESIGN STUDIO</p>
<img src="/epreuve.php?id=<?= $id ?>&amp;img=1" alt="Épreuve du design (filigranée)">
<small>Épreuve filigranée, consultable jusqu’au <?= $fin ?>.</small>
<a class="btn" href="/conception/">Créer mon imprimé</a>
</main></body></html>
