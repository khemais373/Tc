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
   Si possible : upload_max_filesize = 10M et post_max_size = 12M.
   ============================================================ */

require_once __DIR__.'/atelier/storage.php';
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
  'commande-panier'    => [EMAIL_TC,      'Commande panier — Design studio'],
  'demande-designer'   => [EMAIL_TC,      'Demande au designer'],
  'demande-scandar'    => [EMAIL_SCANDAR, 'Demande Scandar'],
  'commande-scandar'   => [EMAIL_SCANDAR, 'Commande Scandar'],
  'commande-minisite'  => [EMAIL_SCANDAR, 'Commande mini-site (Scandar)'],
];

/* Champs techniques à ne pas recopier dans le mail */
const IGNORES = ['form-name', 'destinataire', 'bot-field', 'bot-field-devis',
                 'bot-field-scandar', 'bot-field-sc', 'access_key', 'subject',
                 'from_name', 'replyto', 'redirect','cle','planches'];

function veut_json() {
  $accept = $_SERVER['HTTP_ACCEPT'] ?? '';
  return strpos($accept, 'text/html') === false;   // fetch() n'annonce pas text/html
}
/* Version arabe du site : réponse et mail client en arabe */
function client_arabe() {
  return (($_POST['langue'] ?? '') === 'ar') || strpos($_SERVER['HTTP_REFERER'] ?? '', '/ar/') !== false;
}
function reponse($ok, $code = 200) {
  if (veut_json()) {
    http_response_code($ok ? 200 : $code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['ok' => $ok]);
  } else {
    $p = client_arabe() ? '/ar' : '';
    header('Location: ' . ($ok ? $p . '/merci/' : $p . '/?erreur=envoi'), true, 303);
  }
  exit;
}
function json_sortie($donnees, $code = 200) {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($donnees, JSON_UNESCAPED_UNICODE);
  exit;
}
/* Numéro de devis du site, propre au site (WEB-AAAA-xxxx), compteur verrouillé hors du dossier public si possible */
/* Contrôles du Design studio (les mêmes que dans la page) */
function tel_tunisien($v) {
  $v = preg_replace('/[\s.\-()\/]/', '', (string)$v);
  $v = preg_replace('/^(\+|00)216/', '', $v);
  return preg_match('/^[2-9]\d{7}$/', $v) === 1;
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

/* Anti-abus (audit du 6 déc. 2026) : 30 envois par adresse IP et par 10 minutes au plus */
(function () {
  $f = sys_get_temp_dir() . '/tc_envois_' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'inconnu');
  $e = is_file($f) ? json_decode((string) @file_get_contents($f), true) : null;
  if (!is_array($e) || time() - ($e['t'] ?? 0) > 600) $e = ['t' => time(), 'n' => 0];
  $e['n']++;
  @file_put_contents($f, json_encode($e), LOCK_EX);
  if ($e['n'] > 30) reponse(false, 429);
})();

$nom_form = $_POST['form-name'] ?? '';

/* Design studio : réservation du numéro de devis */
if ($nom_form === 'numero') {
  if (!empty($_POST['bot-field'])) json_sortie(['ok' => false], 400);
  [$dir,$numero,$lock]=tc_receipt($_POST['cle']??'');
  json_sortie(['ok'=>true,'numero'=>$numero]);
}
if (!isset(FORMULAIRES[$nom_form])) reponse(false, 400);
[$destinataire, $objet] = FORMULAIRES[$nom_form];
if ($nom_form === 'conception' && ($_POST['mode'] ?? '') === 'designer') $objet = 'Design studio — à améliorer par le designer';
if ($nom_form === 'conception' && ($_POST['mode'] ?? '') === 'commande' && ($_POST['origine'] ?? '') === 'panier') $objet = 'Commande panier — Design studio';   // 13 déc. 2026 : le panier passe par le circuit complet (numéro, fichiers, devis)

/* Robots : un champ piège rempli = on fait semblant d'avoir envoyé */
foreach (['bot-field', 'bot-field-devis', 'bot-field-scandar', 'bot-field-sc'] as $piege) {
  if (!empty($_POST[$piege])) reponse(true);
}

/* Design studio : contrôles serveur */
$studio_commande = ($nom_form === 'conception' && ($_POST['mode'] ?? '') === 'commande');
$panier = ($nom_form === 'commande-panier');   // 12 déc. 2026 : panier du Design studio (plusieurs imprimés, une commande)
if ($nom_form === 'conception' || $panier) {
  $erreurs = [];
  $n = trim((string)($_POST['nom'] ?? ''));
  if ($n === '' || mb_strlen($n) > 120) $erreurs['nom'] = 'Votre nom et prénom.';
  if (!filter_var(trim((string)($_POST['email'] ?? '')), FILTER_VALIDATE_EMAIL)) $erreurs['email'] = 'Une adresse e-mail valide.';
  if ($studio_commande || $panier) {
    if (!tel_tunisien($_POST['telephone'] ?? '')) $erreurs['telephone'] = 'Un numéro tunisien à 8 chiffres.';
    if (trim((string)($_POST['adresse'] ?? '')) === '') $erreurs['adresse'] = 'L’adresse de livraison.';
    if (trim((string)($_POST['ville'] ?? '')) === '') $erreurs['ville'] = 'La ville.';
    if (!mf_tunisien($_POST['mf'] ?? '')) $erreurs['mf'] = 'Format attendu : 1234567A/A/M/000.';
  }
  if ($erreurs) json_sortie(['ok' => false, 'erreurs' => $erreurs], 422);
  if ($studio_commande) {
    [$dir,$numero,$lock]=tc_receipt($_POST['cle']??'');
    if (($_POST['numero']??'')!==$numero) json_sortie(['ok'=>false],409);
    if(is_file($dir.'/commande.json')) json_sortie(['ok'=>true,'numero'=>$numero,'etat'=>'reçue']);
  }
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
$texte = $sujet . "\n" . str_repeat('-', 40) . "\n\n" . implode("\n", $lignes)
       . "\n\n--\nEnvoyé depuis techniccompo.tn le " . date('d/m/Y à H:i') . "\n";

/* Pièces jointes : images et PDF uniquement */
$fichiers = [];          // mail à Technic Compo
$pour_client = [];       // mail au client (Design studio) : aperçus filigranés + devis
$total = 0;
$received=[];
$impression_non_recus = [];   // PDF d'impression refusés par le serveur (taille) : la commande passe quand même
$types_ok = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'image/svg+xml', 'application/pdf'];
foreach ($_FILES as $cle_champ => $champ) {
  $noms = (array)$champ['name']; $tmps = (array)$champ['tmp_name'];
  $errs = (array)$champ['error']; $tailles = (array)$champ['size'];
  foreach ($noms as $i => $nom) {
    if (($errs[$i] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
      if ($studio_commande && $cle_champ === 'fichiers') { if (($errs[$i] ?? 0) !== UPLOAD_ERR_NO_FILE) $impression_non_recus[] = (string)$nom; continue; }
      if($studio_commande)json_sortie(['ok'=>false],422);continue;}
    if (!is_uploaded_file($tmps[$i])) continue;
    $type = function_exists('mime_content_type') ? mime_content_type($tmps[$i]) : 'application/octet-stream';
    if (preg_match('/\.svg$/i', $nom) && in_array($type, ['text/xml', 'text/plain', 'text/html', 'image/svg', 'application/xml'], true)) {
      $contenu = file_get_contents($tmps[$i]);   // SVG (logo de base) : accepté seulement sans script
      if (stripos($contenu, '<svg') !== false && !preg_match('/<script|on\w+\s*=|javascript:/i', $contenu)) $type = 'image/svg+xml';
    }
    if (!in_array($type, $types_ok, true)) continue;
    if ($studio_commande && $cle_champ === 'fichiers' && $total + $tailles[$i] > MAX_FICHIERS) { $impression_non_recus[] = (string)$nom; continue; }
    $total += $tailles[$i];
    if ($total > MAX_FICHIERS) break 2;
    if($studio_commande && $cle_champ==='sources'){
      if($type!=='image/svg+xml' || !preg_match('/^face-[0-9]{1,3}\.svg$/D',$nom) || isset($received[$nom]))json_sortie(['ok'=>false],422);
      if(filesize($tmps[$i])>MAX_FICHIERS)json_sortie(['ok'=>false],422);
      tc_write($dir.'/'.$nom,file_get_contents($tmps[$i]));$received[$nom]=true;continue;
    }
    $f = ['nom' => preg_replace('/[^\w.\- ]+/u', '_', basename($nom)) ?: 'fichier',
          'type' => $type, 'data' => file_get_contents($tmps[$i])];
    if ($cle_champ === 'apercus') { $pour_client[] = $f; continue; }   // jamais dans le mail de production
    if ($cle_champ === 'devis') $pour_client[] = $f;
    $fichiers[] = $f;
  }
}
if($studio_commande){
  $pages=json_decode($_POST['planches']??'',true);
  if($total>MAX_FICHIERS || !is_array($pages)||!count($pages)||count($pages)!==count($received)||count($pour_client)!==count($pages)+1)
    json_sortie(['ok'=>false],422);
  $receiptFiles=array_column($pour_client,'type');
  if(count(array_filter($receiptFiles,function($type){return $type==='application/pdf';}))!==1)json_sortie(['ok'=>false],422);
  $seen=[];foreach($pages as $pg){
    if(!is_array($pg) || !is_string($pg['file']??null) || !is_string($pg['produit']??null)
       || !preg_match('/^[a-z0-9-]{1,40}$/D',$pg['produit']) || !is_numeric($pg['w']??null) || !is_numeric($pg['h']??null)
       || min($pg['w'],$pg['h'])<=0 || max($pg['w'],$pg['h'])>1200 || ($pg['source']??null)!=='vector'
       || !in_array($pg['bleed']??null,[0,5],true) || !in_array($pg['separations']??null,['quadri','controle-encres'],true))json_sortie(['ok'=>false],422);
    $name=$pg['file']??'';if(!isset($received[$name]) || isset($seen[$name]))json_sortie(['ok'=>false],422);$seen[$name]=true;
  }
  // Commit the complete request before attempting notifications.
  foreach(array_merge($fichiers,$pour_client) as $f)tc_write($dir.'/pj-'.$f['nom'],$f['data']);
  tc_write($dir.'/commande.json',json_encode(['numero'=>$numero,'date'=>date('c'),'pages'=>$pages,'demande'=>$texte,'email'=>$_POST['email'],'etat'=>'reçue — contrôle prépresse requis'],JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR));
}
if ($total > MAX_FICHIERS) $texte .= "\n(Certains fichiers dépassaient 10 Mo et n'ont pas été joints.)\n";
if ($impression_non_recus) $texte .= "\nATTENTION : PDF d'impression non reçus (trop lourds pour le serveur) : " . implode(', ', array_map('propre', $impression_non_recus)) . ". Les sources SVG sont dans le dossier de la commande.\n";

if (client_arabe()) $texte .= "\nLangue du client : arabe (commande passée sur la version arabe du site).\n";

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
       . "Notre atelier vérifiera vos fichiers et vous enverra le bon à tirer (BAT) par e-mail pour votre accord avant impression.\n"
       . "Une correction à faire ? Répondez simplement à ce mail.\n\n"
       . "Bien cordialement,\n\n"
       . "Technic Compo — Imprimerie offset\n"
       . "Coin Sidi Abdeljalil et Bkira, Bab Jedid, Tunis 1008\n"
       . "Tél. 24 678 721 / 21 730 367\n"
       . "hello@techniccompo.tn · techniccompo.tn\n";
  if (client_arabe()) {
    $msg = "مرحباً " . propre($_POST['nom'] ?? '') . "،\n\n"
         . "شكراً على طلبيتك عبر استوديو التصميم لتكنيك كومبو.\n\n"
         . "تجد في المرفقات:\n"
         . "- معاينة تصميمك (بعلامة مائية، للمراجعة فقط)؛\n"
         . "- عرض السعر رقم $num" . (!empty($_POST['total_ttc']) ? " (المجموع " . propre($_POST['total_ttc']) . " د.ت باعتبار الأداءات)" : '') . ".\n\n"
         . "سنراجع ملفاتك ونرسل لك نسخة الإثبات عبر البريد الإلكتروني للموافقة عليها قبل الطباعة.\n"
         . "تحب تصحح شيئاً؟ رد ببساطة على هذا البريد.\n\n"
         . "مع أطيب التحيات،\n\n"
         . "تكنيك كومبو — مطبعة أوفست\n"
         . "زاوية سيدي عبد الجليل وبقيرة، باب الجديد، تونس 1008\n"
         . "الهاتف: 24 678 721 / 21 730 367\n"
         . "hello@techniccompo.tn · techniccompo.tn\n";
    $clientMail=mail_multipart($email_client, "تصميمك مع تكنيك كومبو — عرض السعر $num", $msg, $pour_client, 'Technic Compo', EXPEDITEUR);
  } else {
    $clientMail=mail_multipart($email_client, "Votre conception Technic Compo — devis $num", $msg, $pour_client, 'Technic Compo', EXPEDITEUR);
  }
}
if($studio_commande){
  tc_write($dir.'/notification-client',!empty($clientMail)?'acceptée par mail()':'à relancer');
  tc_write($dir.'/notification-atelier',$ok?'acceptée par mail()':'à relancer');
  json_sortie(['ok'=>true,'numero'=>$numero,'etat'=>'reçue','notification'=>$ok]);
}
/* Panier : copie au client, avec les aperçus (jamais de fichiers de production) */
if ($ok && $panier && $email_client) {
  $apercus = array_values(array_filter($fichiers, function ($f) { return $f['type'] === 'image/jpeg' && preg_match('/^\d{2}-/', $f['nom']); }));
  $recap = trim((string)($_POST['panier'] ?? ''));
  $recap = preg_split('/\n\nTEXTES DU CLIENT/', $recap)[0];
  if (client_arabe()) {
    $msg = "مرحباً " . propre($_POST['nom'] ?? '') . "،\n\nشكراً على طلبيتك عبر استوديو التصميم لتكنيك كومبو.\n\n" . $recap
         . "\n\nسنراجع ملفاتك ونرسل لك نسخة الإثبات عبر البريد الإلكتروني للموافقة عليها قبل الطباعة.\nتحب تصحح شيئاً؟ رد ببساطة على هذا البريد.\n\nتكنيك كومبو — مطبعة أوفست\nالهاتف: 24 678 721 / 21 730 367\nhello@techniccompo.tn · techniccompo.tn\n";
    mail_multipart($email_client, 'طلبيتك مع تكنيك كومبو', $msg, $apercus, 'Technic Compo', EXPEDITEUR);
  } else {
    $msg = "Bonjour " . propre($_POST['nom'] ?? '') . ",\n\nMerci pour votre commande sur le Design studio de Technic Compo. En voici le récapitulatif :\n\n" . $recap
         . "\n\nNotre atelier vérifie vos fichiers et vous envoie le bon à tirer (BAT) par e-mail pour votre accord avant impression.\nUne correction à faire ? Répondez simplement à ce mail.\n\nBien cordialement,\n\nTechnic Compo — Imprimerie offset\nCoin Sidi Abdeljalil et Bkira, Bab Jedid, Tunis 1008\nTél. 24 678 721 / 21 730 367\nhello@techniccompo.tn · techniccompo.tn\n";
    mail_multipart($email_client, 'Votre commande Technic Compo', $msg, $apercus, 'Technic Compo', EXPEDITEUR);
  }
}
if ($panier && veut_json()) json_sortie(['ok' => (bool)$ok], $ok ? 200 : 500);
if ($nom_form === 'conception' && veut_json()) json_sortie(['ok' => (bool)$ok, 'numero' => $_POST['numero'] ?? null], $ok ? 200 : 500);
reponse($ok, 500);
