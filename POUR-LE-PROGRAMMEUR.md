# Technic Compo — note pour le développeur

Site statique, HTML/CSS/JS sans build. À déposer tel quel à la racine du domaine.
Aucune base de données, aucun compte utilisateur.

---

## 1. Ce qui est à faire côté serveur

### Adresses e-mail à créer

| Adresse | Reçoit |
|---|---|
| `hello@techniccompo.tn` | accueil, médical, Design studio |
| `hello@scandar.tn` | les deux pages Scandar |

Prévoir SPF et DKIM sur les deux domaines. Sans eux, un domaine neuf part en spam
et les demandes se perdent sans que personne s'en aperçoive.

### Les formulaires — déjà branchés sur `envoi.php`

Tous les formulaires du site envoient vers **`/envoi.php`** (à la racine), qui part par la
fonction `mail()` de PHP. Il n'y a **rien à brancher** : il suffit que l'hébergement exécute
PHP et que l'adresse **hello@techniccompo.tn** existe, avec SPF et DKIM sur le domaine.

| `form-name` | Page | Destinataire | Pièces jointes |
|---|---|---|---|
| `demande-devis` | `/` | hello@techniccompo.tn | non |
| `commande` | `/medical/` (médecins, laboratoires, imagerie) | hello@techniccompo.tn | **oui** — visuels |
| `conception` | `/conception/` (panier du Design studio) | hello@techniccompo.tn | **oui** — PDF, aperçus, devis, logo |
| `demande-scandar` | `/scandar/` | hello@scandar.tn | non |
| `commande-scandar` | `/scandar/commander/` | hello@scandar.tn | non |

- Le destinataire est fixé **dans `envoi.php`** ; le champ caché `destinataire` des pages est ignoré.
- Tous les champs reçus sont recopiés dans le mail, l'adresse du client est mise en « Répondre à ».
- Pièces jointes : images et PDF, 10 Mo au total. Régler si possible `upload_max_filesize = 10M`
  et `post_max_size = 12M` dans PHP.
- Robots : un champ piège rempli = rien n'est envoyé.
- Formulaire classique → redirection vers `/merci/` ; envoi par JavaScript → réponse JSON `{ok:true}`.

**Si `mail()` est désactivé chez l'hébergeur** : remplacer l'appel `mail()` en fin de fichier par
PHPMailer en SMTP authentifié avec le compte hello@techniccompo.tn. C'est le seul endroit à changer.

**Tester après mise en ligne** : envoyer chaque formulaire une fois et vérifier la réception
(pensez à regarder les indésirables).

Les attributs `data-netlify` restés dans le HTML ne gênent pas hors Netlify.

---

## 2. WhatsApp : le filet de sécurité

Chaque page a un chemin WhatsApp qui fonctionne **sans aucun backend** : le message
est construit en JavaScript et ouvert via `wa.me`, numéro **216 24 678 721**.

| Page | Où |
|---|---|
| `/` | sous le bouton d'envoi, et dans l'estimateur de prix |
| `/medical/` | écran de confirmation, et sur chaque commande de l'historique |
| `/laboratoires/` | sous le formulaire |
| `/imagerie/` | sous le formulaire |
| `/conception/` | fin de commande du panier |
| `/scandar/` | sous le formulaire |
| `/scandar/commander/` | bouton WhatsApp du récapitulatif |
| `/merci/` | lien de contact |

**Ce chemin ne doit jamais être retiré ni cassé.** Sur l'accueil, le médical et
Scandar, il se déclenche automatiquement si l'envoi par mail échoue : c'est ce qui
évite qu'une commande soit perdue en silence.

Limite connue : un lien `wa.me` ne peut pas joindre de fichier. Sur la page médicale,
les visuels sont donc enregistrés dans la galerie du téléphone avant l'ouverture de
WhatsApp, et le client les joint lui-même.

---

## 3. Mise à jour V30 (20 déc. 2026)

**Espace partenaire supprimé.** Les dossiers `/partenaires/` et `/ar/partenaires/` n'existent plus ;
l'ancienne adresse est redirigée vers le Design studio (`.htaccess`). Supprimer aussi
`/commun/prix-partenaires.php` s'il est encore sur le serveur. Les remises passent désormais
par des **codes promo**.

**Codes promo.** Liste dans `/commun/promo.js`, uniquement sous forme d'empreintes SHA-256
de `tc-promo:CODE` (le code en clair n'est jamais dans le site). Chaque commande envoie
`code_promo` et `remise_promo` ; `envoi.php` **revérifie le code** contre cette liste et écrit
en tête du mail « ✔ Code promo vérifié » ou « ⚠ CODE PROMO INCONNU / EXPIRÉ ».

**Numéros de devis du Design studio.** Format `WEB-AAAA-XXXXXXXXXXXXXXXX` (16 caractères
hexadécimaux), calculé à partir de la clé de session `cle` envoyée par la page : un nouvel essai
d'envoi garde le même numéro. L'ancien format séquentiel `WEB-AAAA-0001` reste accepté.

**Partage d'un design : `epreuve.php`.** Le bouton « Partager ce design » envoie une épreuve
filigranée (JPEG/PNG/WebP, 3 Mo max). Elle est rangée hors du dossier public si l'hébergement
le permet (`../tc-epreuves/`), sinon dans `epreuves-donnees/` protégé par son `.htaccess`, et
effacée après 14 jours. Le dossier doit être accessible en écriture par PHP.

**Mode essai retiré.** Plus de `test-guard.js` : les formulaires envoient vraiment.
Le site est ouvert à Google (robots.txt, plus de noindex sauf 404 et `/merci/`).

**Polices** hébergées sur le site (`/commun/polices.css`) : plus d'appel à Google Fonts.

**Référencement.** Pages produits `/produits/…` et `/ar/produits/…`, sitemap complet,
données structurées (entreprise locale, fil d'Ariane, FAQ, produits). À la mise en ligne :
déclarer `https://techniccompo.tn/sitemap.xml` dans Google Search Console.

---

## 4. Mise à jour V33 (27 déc. 2026) — référencement et vitesse

**Guides.** Nouveau dossier `/guides/` et `/ar/guides/` (10 guides + sommaire, dans les deux langues), reliés
aux pages produits, métiers, Tarifs et à l'accueil. Les prix cités viennent de `/tarifs/` : si la grille change,
mettre aussi à jour les guides et `/produits/carnets-autocopiants/`. Les guides juridiques portent une date de
vérification : les relire quand une loi de finances change.

**Pages métiers.** Bloc « Le conseil de l'imprimeur », différent pour chacun des 83 métiers.

**CSS regroupé.** L'accueil et les pages métiers, produits et guides chargent un seul fichier, `/commun/lots/*.css`.
Après toute modification d'un CSS de `/commun/`, relancer `python3 outils/regrouper-css.py`, sinon le changement
ne se voit pas sur ces pages. Le studio, Médical et Tarifs gardent leurs fichiers séparés.

**Polices légères.** `polices.css` utilise les fichiers `*-web.woff2` de `/commun/polices/`. Le studio et ses PDF
gardent les polices complètes de `/commun/v24/fonts/` : ne pas les supprimer.

**À la mise en ligne.** Déposer tout le contenu, `.htaccess` et `.user.ini` compris, puis déclarer
`https://techniccompo.tn/sitemap.xml` dans Google Search Console.

---

## 5. Mise à jour V34 (27 déc. 2026) — Hassan, l'assistant automatique

- **La bulle** : `/commun/hassan/` (`hassan.js`, `hassan.css`, `img/`, `savoir.json`). Elle est chargée par `/commun/site.js` sur toutes les pages, après l'affichage. Rien à installer sur le serveur, ni PHP, ni base de données.
- **Le cerveau** : un programme Cloudflare Workers, `assistant-technic-compo`, sur le compte Cloudflare de Technic Compo. Copie du code dans `outils/hassan/worker.js` (dossier non servi). Il n'accepte que `https://techniccompo.tn` et `https://www.techniccompo.tn`.
- **La commande préparée** : Hassan ouvre lui-même la page demandée. Pour le studio, il dépose produit, quantité, réglages et textes dans `sessionStorage` (`tc-commande`, 30 minutes, dans l'onglet seulement) ; `editeur22-fr.js` et `editeur22-ar.js` les relisent (fonctions `textesHassan` et `reglagesHassan`). Rien de personnel ne passe dans l'adresse de la page.
- **La vente** : `/commun/hassan/vente.js` (chargé seulement par le studio) ajoute les conseils de Hassan dans le panier et les relances. Tout est calculé avec les prix du studio, rien à mettre à jour. Pour le retirer : enlever la balise `vente.js` des deux pages `/conception/`.
- **La voix** : petits fichiers audio déjà enregistrés dans `/commun/hassan/voix/fr` et `/ar` (voix de synthèse Supertonic 3, licence OpenRAIL-M). Rien à installer sur le serveur, il doit seulement servir les `.mp3` en `audio/mpeg`. Après un changement de prix : relancer `outils/hassan/savoir.py` puis `outils/hassan/voix.py`. Si une phrase manque, Hassan la saute.
- **Les prix** : après un changement dans `tarifs/index.html`, relancer `python3 outils/hassan/savoir.py` puis mettre en ligne `commun/hassan/savoir.json`. Le programme relit ce fichier en 10 à 15 minutes. **Ce fichier doit être accessible en ligne**, sinon Hassan ne répond qu'avec ses boutons.
- **Couper Hassan partout** : mettre `HASSAN` à `''` dans `commun/site.js`. Sur une seule page : `<body data-hassan="non">`.
- **Limites** : 8 messages par minute et 40 par jour et par visiteur, 250 par jour au total. Au-delà, les boutons et WhatsApp prennent le relais.
- **Vie privée** : aucune discussion n'est enregistrée par le programme. Le compteur garde une empreinte de l'adresse du visiteur, effacée au premier message du lendemain.
- **Si une politique de sécurité (CSP) est ajoutée** : autoriser `https://assistant-technic-compo.scandar-test.workers.dev` dans `connect-src`.
- **Après la mise en ligne** : mettre `APERCU` à `false` dans le programme Cloudflare, pour fermer la page d'essai.

## 6. Divers

- La page `/tarifs/` est volontairement sans JavaScript : ne pas la convertir.
- `.htaccess` racine : HTTPS forcé, redirection www, anciennes adresses, fichiers internes bloqués, compression, cache.
- `_headers` ne sert que sur Netlify ; les deux fichiers peuvent cohabiter.
- Images du site dans `/images/`, celles du bon de commande Scandar dans
  `/scandar/commander/images/`. Ne pas renommer.
- Pas de redirection à prévoir depuis Netlify : l'adresse n'a jamais été donnée aux clients.
- Les grilles de prix sont en dur dans chaque page (constantes en haut de script).
  **Ne jamais les modifier sans accord écrit du gérant.**
- Aucune mention de matériel de production nulle part, y compris dans les attributs `alt`.

---

## Mise à jour du 20 déc. 2026 (V31)

- Page **Sociétés** supprimée (`/societes/` et `/ar/societes/`) : redirection 301 vers le Design studio (`/conception/`), dans `.htaccess` et `_redirects`. **Supprimer les dossiers `societes/` et `ar/societes/` sur le serveur.**
- Les formulaires `commande-societes` et `devis-libre` ne sont plus utilisés (envoi.php peut les garder, sans effet).
