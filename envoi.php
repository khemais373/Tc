<?php
/* ============================================================
   ENVOI DES FORMULAIRES — techniccompo.tn
   Remplace Netlify Forms sur l'hébergement classique (PHP).
   Tous les formulaires du site arrivent ici, puis partent par mail.

   - Le destinataire est fixé ICI, jamais par le formulaire
     (sinon n'importe qui pourrait envoyer des mails à n'importe qui).
   - Les pages Scandar partent vers hello@scandar.tn, tout le reste
     vers hello@techniccompo.tn.
   - Pièces jointes acceptées : images et PDF, 10 Mo au total.
   - Design studio (form-name « conception », mode « commande ») :
       * « numero » : réserve d'abord un numéro de devis WEB-AAAA-xxxx ;
       * mail à Technic Compo : PDF de production + devis + logo ;
       * mail au client : aperçus filigranés + devis (jamais les PDF de production).
   - Formulaire classique  -> redirection vers /merci/
     Envoi par JavaScript   -> réponse JSON {ok:true}

   Côté hébergeur : la fonction mail() de PHP doit être active, et
   l'adresse hello@techniccompo.tn doit exister (SPF + DKIM du domaine).
   Limites d'envoi : voir .user.ini (16 Mo par fichier, 24 Mo par commande).
   L'hébergement limite par défaut à 2 Mo : sans ce réglage, les PDF lourds
   (sous-main, calendriers) n'arrivent pas.
   ============================================================ */

date_default_timezone_set('Africa/Tunis');

const EMAIL_TC      = 'hello@techniccompo.tn';
const EMAIL_SCANDAR = 'hello@scandar.tn';
const EXPEDITEUR    = 'hello@techniccompo.tn';   // doit appartenir au domaine du site
const MAX_FICHIERS  = 10 * 1024 * 1024;

const FORMULAIRES = [
  'demande-devis'      => [EMAIL_TC,      'Demande de devis — site'],
  'commande'           => [EMAIL_TC,      'Commande imprimés médicaux'],
  'commande-societes'  => [EMAIL_TC,      'Commande sociétés'],
  'devis-libre'        => [EMAIL_TC,      'Devis hors catalogue'],
  'devenir-partenaire' => [EMAIL_TC,      'Candidature partenaire'],
  'conception'         => [EMAIL_TC,      'Commande Design studio'],
  'demande-designer'   => [EMAIL_TC,      'Demande au designer'],
  'demande-scandar'    => [EMAIL_SCANDAR, 'Demande Scandar'],
  'commande-minisite'  => [EMAIL_SCANDAR, 'Commande mini-site (Scandar)'],
  'commande-scandar'   => [EMAIL_SCANDAR, 'Commande Scandar'],
];

/* Champs techniques à ne pas recopier dans le mail */
const IGNORES = ['form-name', 'destinataire', 'bot-field', 'bot-field-devis',
                 'bot-field-scandar', 'bot-field-sc', 'access_key', 'subject',
                 'from_name', 'replyto', 'redirect', 'cle', 'planches'];

function veut_json() {
  $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
  return strpos($accept, 'text/html') === false;   // fetch() n'annonce pas text/html
}
/* Version arabe du site : réponse et mail client en arabe */
function client_arabe() {
  if (isset($_POST['langue']) && in_array($_POST['langue'], ['ar', 'fr'], true)) return $_POST['langue'] === 'ar';
  return strpos((string)parse_url($_SERVER['HTTP_REFERER'] ?? '', PHP_URL_PATH), '/ar/') === 0;
}
function reponse($ok, $code = 200) {
  if (veut_json()) {
    http_response_code($ok ? 200 : $code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok]);
  } else {
    $p = client_arabe() ? '/ar' : '';
    header('Location: ' . $p . ($ok ? '/merci/' : '/?erreur=envoi'), true, 303);
  }
  exit;
}
function json_sortie($donnees, $code = 200) {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($donnees, JSON_UNESCAPED_UNICODE);
  exit;
}
/* Numéro de devis du Design studio : WEB-AAAA-XXXXXX (6 caractères faciles à dicter au téléphone).
   Calculé à partir de la clé de session envoyée par la page : un nouvel essai d'envoi garde le même numéro.
   Pas de 0, O, 1, I, ni de lettres qui se confondent à l'oral. */
function numero_studio($cle) {
  $cle = strtolower(trim((string)$cle));
  $graine = preg_match('/^[0-9a-f]{32,96}$/', $cle) ? 'tc-num:' . $cle : bin2hex(random_bytes(16));
  $h = hash('sha256', $graine, true); $lettres = 'ACEFHJKLMRTUVXY23456789'; $n = '';
  for ($i = 0; $i < 6; $i++) $n .= $lettres[ord($h[$i]) % strlen($lettres)];
  return 'WEB-' . date('Y') . '-' . $n;
}
/* Code promo : vérifié ici contre la liste de /commun/promo.js (empreintes PBKDF2), jamais cru sur parole.
   Mêmes réglages que dans promo.js : sel « tc-promo-v2 », 600 000 tours. */
function verifier_promo($code, $remise) {
  $code = preg_replace('/[^A-Z0-9]/', '', strtoupper((string)$code));
  if ($code === '') return '';
  if (strlen($code) > 40) return "⚠ CODE PROMO INCONNU — la remise ne doit PAS être accordée.";
  $js = @file_get_contents(__DIR__ . '/commun/promo.js');
  if ($js === false) return "CODE PROMO $code : liste introuvable sur le serveur, à vérifier à la main.";
  $h = hash_pbkdf2('sha256', $code, 'tc-promo-v2', 600000, 64);
  if (!preg_match("/'" . $h . "'\s*:\s*\{pct:(\d+),\s*fin:'([0-9-]{10})'/", $js, $m))
    return "⚠ CODE PROMO $code INCONNU — la remise ne doit PAS être accordée.";
  if ($m[2] < date('Y-m-d')) return "⚠ CODE PROMO $code EXPIRÉ depuis le {$m[2]} — la remise ne doit pas être accordée.";
  $annonce = (int)preg_replace('/\D/', '', (string)$remise);
  if ($annonce && $annonce !== (int)$m[1]) return "⚠ CODE PROMO $code valable pour {$m[1]} %, mais la commande annonce $annonce % — vérifier le total.";
  return "✔ Code promo $code vérifié : −{$m[1]} %, valable jusqu'au {$m[2]}.";
}
/* Ancien numéro séquentiel (WEB-AAAA-xxxx), gardé pour les formulaires qui n'envoient pas de clé */
function numero_web() {
  $dossier = is_writable(dirname(__DIR__)) ? dirname(__DIR__) : __DIR__;
  $fichier = $dossier . '/.tc-compteur-devis-web.json';
  $h = @fopen($fichier, 'c+');
  if (!$h) return 'WEB-' . date('Y') . '-' . str_pad((string)(time() % 10000), 4, '0', STR_PAD_LEFT);
  flock($h, LOCK_EX);
  $data = json_decode(stream_get_contents($h) ?: '{}', true) ?: [];
  $an = date('Y'); $n = (int)($data[$an] ?? 0) + 1; $data[$an] = $n;
  ftruncate($h, 0); rewind($h); fwrite($h, json_encode($data)); fflush($h);
  flock($h, LOCK_UN); fclose($h);
  return sprintf('WEB-%s-%04d', $an, $n);
}
/* Contrôles du Design studio (les mêmes que dans la page) */
function tel_tunisien($v) {   // un à trois numéros, séparés par « / »
  $a = array_filter(preg_split('~\s*(?:/|,|;|\bou\b|\bet\b)\s*~i', (string)$v), 'strlen');
  if (!$a || count($a) > 3) return false;
  foreach ($a as $n) {
    $n = preg_replace('/^(\+|00)216/', '', preg_replace('/[\s.\-()]/', '', $n));
    if (preg_match('/^[2-9]\d{7}$/', $n) !== 1) return false;
  }
  return true;
}
function mf_tunisien($v) {
  $v = trim((string)$v);
  return $v === '' || preg_match('~^\d{5,8}\s*/?\s*[A-Z](\s*/?\s*[A-Z]){0,3}(\s*/?\s*\d{3})?$~i', $v) === 1;
}
function mail_multipart($a, $sujet, $texte, $fichiers, $from_nom, $reply = '') {
  $entetes  = 'From: ' . entete_utf8($from_nom) . ' <' . EXPEDITEUR . ">\r\n";
  if ($reply) $entetes .= 'Reply-To: ' . propre($reply) . "\r\n";
  $entetes .= "MIME-Version: 1.0\r\n";
  if ($fichiers) {
    $frontiere = 'tc_' . bin2hex(random_bytes(12));
    $entetes .= "Content-Type: multipart/mixed; boundary=\"$frontiere\"\r\n";
    $corps  = "--$frontiere\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
            . chunk_split(base64_encode($texte)) . "\r\n";
    foreach ($fichiers as $f) {
      $corps .= "--$frontiere\r\nContent-Type: {$f['type']}; name=\"" . entete_utf8($f['nom']) . "\"\r\n"
              . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"" . entete_utf8($f['nom']) . "\"\r\n\r\n"
              . chunk_split(base64_encode($f['data'])) . "\r\n";
    }
    $corps .= "--$frontiere--";
  } else {
    $entetes .= "Content-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n";
    $corps = chunk_split(base64_encode($texte));
  }
  if (defined('TC_TEST_MAILS')) { file_put_contents(TC_TEST_MAILS, "TO: $a\nSUBJECT: $sujet\nHEADERS: $entetes\n\n$corps\n=====\n", FILE_APPEND); return true; }
  return @mail($a, entete_utf8($sujet), $corps, $entetes, '-f' . EXPEDITEUR);
}
function propre($v) {                                   // pas de retour à la ligne dans les en-têtes
  return trim(str_replace(["\r", "\n"], ' ', (string)$v));
}
function entete_utf8($texte) {
  return '=?UTF-8?B?' . base64_encode($texte) . '?=';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reponse(false, 405);

$nom_form = $_POST['form-name'] ?? '';

/* Anti-abus : 30 envois par adresse IP et par 10 minutes au plus */
(function () {
  $f = sys_get_temp_dir() . '/tc_envois_' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'inconnu');
  $e = is_file($f) ? json_decode((string) @file_get_contents($f), true) : null;
  if (!is_array($e) || time() - ($e['t'] ?? 0) > 600) $e = ['t' => time(), 'n' => 0];
  $e['n']++;
  @file_put_contents($f, json_encode($e), LOCK_EX);
  if ($e['n'] > (defined('TC_TEST_MAILS') ? 100000 : 30)) reponse(false, 429);
})();

/* Design studio : réservation du numéro de devis */
if ($nom_form === 'numero') {
  if (!empty($_POST['bot-field'])) json_sortie(['ok' => false], 400);
  json_sortie(['ok' => true, 'numero' => !empty($_POST['cle']) ? numero_studio($_POST['cle']) : numero_web()]);
}
if (!isset(FORMULAIRES[$nom_form])) reponse(false, 400);
[$destinataire, $objet] = FORMULAIRES[$nom_form];
if ($nom_form === 'conception' && ($_POST['mode'] ?? '') === 'designer') $objet = 'Design studio — à améliorer par le designer';

/* Robots : un champ piège rempli = on fait semblant d'avoir envoyé */
foreach (['bot-field', 'bot-field-devis', 'bot-field-scandar', 'bot-field-sc'] as $piege) {
  if (!empty($_POST[$piege])) reponse(true);
}

/* Design studio : contrôles serveur */
$studio_commande = ($nom_form === 'conception' && ($_POST['mode'] ?? '') === 'commande');
if ($nom_form === 'conception') {
  $erreurs = [];
  $n = trim((string)($_POST['nom'] ?? ''));
  if ($n === '' || mb_strlen($n) > 120) $erreurs['nom'] = 'Votre nom et prénom.';
  if (!filter_var(trim((string)($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL)) $erreurs['email'] = 'Une adresse e-mail valide.';
  if ($studio_commande) {
    if (!tel_tunisien($_POST['telephone'] ?? '')) $erreurs['telephone'] = 'Un numéro tunisien à 8 chiffres.';
    if (trim((string)($_POST['adresse'] ?? '')) === '') $erreurs['adresse'] = 'L’adresse de livraison.';
    if (trim((string)($_POST['ville'] ?? '')) === '') $erreurs['ville'] = 'La ville.';
    if (!mf_tunisien($_POST['mf'] ?? '')) $erreurs['mf'] = 'Format attendu : 1234567A/A/M/000.';
  }
  if ($erreurs) json_sortie(['ok' => false, 'erreurs' => $erreurs], 422);
  if ($studio_commande && !preg_match('/^WEB-\d{4}-[0-9A-Z]{4,6}$/D', (string)($_POST['numero'] ?? '')))
    $_POST['numero'] = !empty($_POST['cle']) ? numero_studio($_POST['cle']) : numero_web();
}

/* Corps du mail : tous les champs, dans l'ordre du formulaire */
$lignes = [];
foreach ($_POST as $cle => $valeur) {
  if (in_array($cle, IGNORES, true)) continue;
  if (is_array($valeur)) $valeur = implode(', ', $valeur);
  $valeur = trim((string)$valeur);
  if ($valeur === '') continue;
  $libelle = ucfirst(str_replace(['_', '-'], ' ', $cle));
  $lignes[] = (strpos($valeur, "\n") !== false)
    ? "$libelle :\n$valeur\n"
    : "$libelle : $valeur";
}
$ref = propre($_POST['reference'] ?? $_POST['etablissement'] ?? $_POST['nom'] ?? $_POST['client'] ?? '');
$sujet = $objet . ($studio_commande ? ' — ' . $_POST['numero'] : '') . ($ref !== '' ? ' — ' . mb_substr($ref, 0, 80) : '');
$promo = verifier_promo($_POST['code_promo'] ?? '', $_POST['remise_promo'] ?? '');
if ($promo !== '') array_unshift($lignes, $promo, '');
$texte = $sujet . "\n" . str_repeat('-', 40) . "\n\n" . implode("\n", $lignes)
       . "\n\n--\nEnvoyé depuis techniccompo.tn le " . date('d/m/Y à H:i') . "\n";

/* Pièces jointes : images et PDF uniquement */
$fichiers = [];          // mail à Technic Compo
$pour_client = [];       // mail au client (Design studio) : aperçus filigranés + devis
$non_recus = [];         // fichiers refusés (trop lourds) : la commande passe quand même, l'atelier est prévenu
$total = 0;
$types_ok = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'image/svg+xml', 'application/pdf'];
foreach ($_FILES as $cle_champ => $champ) {
  $noms = (array)$champ['name']; $tmps = (array)$champ['tmp_name'];
  $errs = (array)$champ['error']; $tailles = (array)$champ['size'];
  foreach ($noms as $i => $nom) {
    $err = $errs[$i] ?? UPLOAD_ERR_NO_FILE;
    if ($err !== UPLOAD_ERR_OK) { if ($err !== UPLOAD_ERR_NO_FILE) $non_recus[] = propre($nom); continue; }
    if (!is_uploaded_file($tmps[$i])) continue;
    $type = function_exists('mime_content_type') ? mime_content_type($tmps[$i]) : 'application/octet-stream';
    if (preg_match('/\.svg$/i', $nom) && in_array($type, ['text/xml', 'text/plain', 'text/html', 'image/svg', 'application/xml'], true)) {
      $contenu = file_get_contents($tmps[$i]);   // SVG (logo de base) : accepté seulement sans script
      if (stripos($contenu, '<svg') !== false && !preg_match('/<script|on\w+\s*=|javascript:/i', $contenu)) $type = 'image/svg+xml';
    }
    if (!in_array($type, $types_ok, true)) { $non_recus[] = propre($nom) . ' (format refusé)'; continue; }
    if ($total + $tailles[$i] > MAX_FICHIERS) { $non_recus[] = propre($nom); continue; }
    $total += $tailles[$i];
    $f = ['nom' => preg_replace('/[^\w.\- ]+/u', '_', basename($nom)) ?: 'fichier',
          'type' => $type, 'data' => file_get_contents($tmps[$i])];
    if ($cle_champ === 'apercus') { $pour_client[] = $f; continue; }   // jamais dans le mail de production
    if ($cle_champ === 'devis') $pour_client[] = $f;
    $fichiers[] = $f;
  }
}
if ($non_recus) $texte .= "\n⚠ FICHIERS NON REÇUS : " . implode(', ', $non_recus) . ". À demander au client ou à refaire à l'atelier.\n";
if (client_arabe()) $texte .= "\nLangue du client : arabe (demande faite sur la version arabe du site).\n";

/* Mail à Technic Compo */
$email_client = filter_var($_POST['email'] ?? $_POST['replyto'] ?? '', FILTER_VALIDATE_EMAIL);
$ok = mail_multipart($destinataire, $sujet, $texte, $fichiers, 'Site Technic Compo', $email_client ?: '');

/* Design studio : mail automatique au client (aperçus filigranés + devis) */
if ($ok && $studio_commande && $email_client) {
  $num = $_POST['numero'];
  $msg = "Bonjour " . propre($_POST['nom'] ?? '') . ",\n\n"
       . "Merci pour votre commande sur le Design studio de Technic Compo.\n\n"
       . "Vous trouverez ci-joint :\n"
       . "- l'aperçu de votre conception (filigrané, réservé à votre relecture) ;\n"
       . "- votre devis n° $num" . (!empty($_POST['total_ttc']) ? " (total " . propre($_POST['total_ttc']) . " TND TTC)" : '') . ".\n\n"
       . "Notre atelier vérifie vos fichiers et vous envoie le bon à tirer (BAT) par e-mail : rien n'est imprimé avant votre accord.\n"
       . "Une correction à faire ? Répondez simplement à ce mail.\n\n"
       . "Bien cordialement,\n\n"
       . "Technic Compo — Imprimerie offset\n"
       . "Coin Sidi Abdeljalil et Bkira, Bab Jedid, Tunis 1008\n"
       . "Tél. 24 678 721 / 21 730 367\n"
       . "hello@techniccompo.tn · techniccompo.tn\n";
  $sujet_client = "Votre conception Technic Compo — devis $num";
  if (client_arabe()) {
    $sujet_client = "تصميمك مع تكنيك كومبو — عرض السعر $num";
    $msg = "مرحباً " . propre($_POST['nom'] ?? '') . "،\n\n"
         . "شكراً على طلبيتك عبر استوديو التصميم لتكنيك كومبو.\n\n"
         . "تجد في المرفقات:\n"
         . "- معاينة تصميمك (بعلامة مائية، للمراجعة فقط)؛\n"
         . "- عرض السعر رقم $num" . (!empty($_POST['total_ttc']) ? " (المجموع " . propre($_POST['total_ttc']) . " د.ت باعتبار الأداءات)" : '') . ".\n\n"
         . "تراجع ورشتنا ملفاتك وترسل لك النسخة النهائية (BAT) عبر البريد الإلكتروني: لا نطبع شيئاً قبل موافقتك.\n"
         . "تريد تصحيح شيء؟ يكفي أن ترد على هذا البريد.\n\n"
         . "مع أطيب التحيات،\n\n"
         . "تكنيك كومبو — مطبعة أوفست\n"
         . "زاوية سيدي عبد الجليل وبكيرة، باب الجديد، تونس 1008\n"
         . "الهاتف: 24 678 721 / 21 730 367\n"
         . "hello@techniccompo.tn · techniccompo.tn\n";
  }
  mail_multipart($email_client, $sujet_client, $msg, $pour_client, 'Technic Compo', EXPEDITEUR);
}
if ($nom_form === 'conception' && veut_json()) json_sortie(['ok' => (bool)$ok, 'numero' => $_POST['numero'] ?? null], $ok ? 200 : 500);
reponse($ok, 500);
