"""Génère les pages métier : /metier/, /metier/<slug>/ et leurs versions arabes /ar/metier/…
python3 outils/site/pages_metiers.py"""
import os, sys, json, subprocess, html, urllib.parse
ici = os.path.dirname(os.path.abspath(__file__)); racine = os.path.normpath(os.path.join(ici, '..', '..'))
sys.path.insert(0, ici)
from metiers_data import FAMILLES, SPECIALITES, PRODUITS, DOCS_CARNETS, AUTRES_AR

SITE = 'https://techniccompo.tn'
from PIL import Image as _Im
def taille(chemin_web):
    try: return _Im.open(os.path.join(racine, chemin_web.lstrip('/'))).size
    except Exception: return (938, 960)
E = lambda s: html.escape(str(s), quote=True)

def pictos(liste):
    return json.loads(subprocess.check_output(['node', os.path.join(ici, 'pictos_svg.js'), json.dumps(liste)]))

def prix_txt(p, ar):
    nom, nom_ar, prix, qte, qte_ar = PRODUITS[p]
    if prix is None: return 'سعر حسب المقاس' if ar else 'Prix selon le format'
    v = (f'{prix:,.3f}'.rstrip('0').rstrip('.')).replace(',', ' ')
    if ar: return f'ابتداءً من {v.replace(".", ",").replace(" ", chr(160))} د.ت · {qte_ar}'
    return f'Dès {v.replace(".", ",")} DT HT · {qte}'

def lien_studio(ar, famille, prod, spe=None, doc=None):
    q = {'metier': famille, 'produit': prod}
    if doc: q['doc'] = doc
    if spe:
        q['specialite'] = spe['slug']
        q.update(activite=spe['activite'], fonction=spe['fonction'], activite_ar=spe['activite_ar'], fonction_ar=spe['fonction_ar'])
    return ('/ar' if ar else '') + '/conception/?' + urllib.parse.urlencode(q)

POLICES_FR = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;600&family=Instrument+Sans:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap" rel="stylesheet">'
POLICES_AR = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Instrument+Sans:wght@500;600&display=swap" rel="stylesheet">'

CSS = r'''
:root{--paper:#F7F5EF;--paper2:#EFECE3;--card:#fff;--ink:#12151A;--ink2:#3D434D;--ink3:#71767F;--line:#E1DDD1;--line2:#D2CDBF;--teal:#0BA894;--teal-dk:#087F71;--cyan:#00AEEF;--magenta:#EC008C;--yellow:#FFD400;--ease-out:cubic-bezier(.23,1,.32,1)}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:'Instrument Sans',system-ui,sans-serif;background:var(--paper);color:var(--ink);-webkit-font-smoothing:antialiased;line-height:1.5}
[dir=rtl] body{font-family:'IBM Plex Sans Arabic','Instrument Sans',system-ui,sans-serif}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%;height:auto}
h1,h2,h3{font-family:'Unbounded','IBM Plex Sans Arabic',sans-serif;letter-spacing:-.02em;font-weight:600}
[dir=rtl] h1,[dir=rtl] h2,[dir=rtl] h3{font-family:'Noto Kufi Arabic','IBM Plex Sans Arabic',sans-serif;letter-spacing:0;font-weight:700}
.cmjn{display:flex;height:4px}.cmjn i{flex:1}.cmjn i:nth-child(1){background:var(--cyan)}.cmjn i:nth-child(2){background:var(--magenta)}.cmjn i:nth-child(3){background:var(--yellow)}.cmjn i:nth-child(4){background:var(--ink)}
.page{max-width:1240px;margin:0 auto;padding:0 40px}
/* Menu */
.tete{position:sticky;top:0;z-index:300;background:rgba(247,245,239,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.tete .page{display:flex;align-items:center;gap:20px;height:66px}
.logo{display:flex;align-items:center;gap:10px;font-weight:600;font-size:1.02rem;white-space:nowrap}
.logo .badge{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:var(--ink);color:#fff;font:700 .78rem 'Unbounded',sans-serif;box-shadow:inset 0 -3px 0 var(--teal)}
.logo em{font-style:normal;color:var(--teal-dk)}
.menu{display:flex;gap:24px;margin-inline-start:auto;list-style:none;font-size:.9rem;font-weight:500;color:var(--ink2)}
.menu a{padding:6px 0}.menu a[aria-current]{color:var(--ink);box-shadow:inset 0 -2px 0 var(--ink)}
@media (hover:hover) and (pointer:fine){.menu a:hover{color:var(--ink)}}
.outils{display:flex;align-items:center;gap:8px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 20px;border-radius:100px;font-weight:600;font-size:.92rem;border:1.5px solid transparent;cursor:pointer;transition:transform .16s var(--ease-out),box-shadow .2s ease,background .15s ease}
.btn:active{transform:scale(.97)}
.btn-ink{background:var(--ink);color:#fff}.btn-teal{background:var(--teal);color:#04201C}.btn-ligne{border-color:var(--ink);color:var(--ink);background:transparent}
@media (hover:hover) and (pointer:fine){.btn-ink:hover,.btn-teal:hover{box-shadow:0 10px 24px -12px rgba(18,21,26,.55)}.btn-ligne:hover{background:#fff}}
.btn-petit{min-height:38px;padding:0 16px;font-size:.84rem}
/* Fil d'Ariane */
.ariane{font-size:.82rem;color:var(--ink3);padding:22px 0 0}.ariane ol{list-style:none;display:flex;flex-wrap:wrap;gap:6px}
.ariane li:not(:last-child)::after{content:'/';margin-inline-start:6px;color:var(--line2)}.ariane a{text-decoration:underline;text-underline-offset:3px}
/* En-tête de page */
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:center;padding:36px 0 72px}
.hero-ic{width:64px;height:64px;border-radius:18px;background:var(--ink);color:#fff;display:grid;place-items:center;margin-bottom:22px}.hero-ic svg{width:42px;height:42px}
.hero h1{font-size:clamp(2rem,4.2vw,3.2rem);line-height:1.08;max-width:16ch}
.hero p.intro{margin-top:18px;font-size:1.08rem;color:var(--ink2);max-width:52ch;line-height:1.6}
.hero .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.garanties{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:24px;list-style:none;font-size:.86rem;color:var(--ink2)}
.garanties li{display:flex;align-items:center;gap:7px}.garanties li::before{content:'';width:7px;height:7px;border-radius:2px;background:var(--teal)}
/* Feuilles en éventail : l'élément marquant de la page */
.eventail{position:relative;aspect-ratio:1/1;max-width:540px;width:100%;justify-self:center}
.eventail figure{position:absolute;border-radius:6px;overflow:hidden;box-shadow:0 30px 60px -30px rgba(18,21,26,.55),0 2px 6px rgba(18,21,26,.08);background:#fff;transition:transform .5s var(--ease-out)}
.eventail figure img{width:100%;height:auto}
.eventail .f1{width:58%;left:4%;top:12%;transform:rotate(-6deg)}
.eventail .f2{width:58%;right:4%;top:3%;transform:rotate(4deg)}
[dir=rtl] .eventail .f1{left:auto;right:2%;transform:rotate(6deg)}[dir=rtl] .eventail .f2{right:auto;left:2%;transform:rotate(-4deg)}
@media (hover:hover) and (pointer:fine){.eventail:hover .f1{transform:rotate(-9deg) translateX(-10px)}.eventail:hover .f2{transform:rotate(7deg) translateX(10px)}}
/* Sections */
.bloc{padding:72px 0;border-top:1px solid var(--line)}
.bloc h2{font-size:clamp(1.5rem,2.8vw,2.1rem);line-height:1.15}
.bloc .sous{margin-top:10px;color:var(--ink2);max-width:60ch}
.tete-bloc{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:32px;flex-wrap:wrap}
/* Produits */
.produits{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.prod{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:18px;overflow:hidden;transition:border-color .15s ease,transform .16s var(--ease-out)}
.prod-img{aspect-ratio:4/3.4;background:var(--paper2);overflow:hidden;display:grid;place-items:center;padding:14px}
.prod-img img{max-height:100%;max-width:100%;width:auto;height:auto;object-fit:contain;border-radius:3px;box-shadow:0 12px 24px -14px rgba(18,21,26,.5),0 1px 3px rgba(18,21,26,.08)}
.prod-tx{padding:16px 16px 18px;display:flex;flex-direction:column;gap:4px;flex:1}
.prod-tx b{font-size:1rem}.prod-tx span{font-size:.86rem;color:var(--ink3)}
.prod-tx .btn{margin-top:auto;align-self:flex-start}.prod-tx .prix{margin-bottom:14px}
@media (hover:hover) and (pointer:fine){.prod:hover{border-color:var(--ink);transform:translateY(-2px)}}
.autres-prod{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.autres-prod a{display:flex;flex-direction:column;gap:2px;padding:12px 16px;border:1px solid var(--line);border-radius:14px;background:var(--card);font-size:.9rem;min-width:200px}
.autres-prod a small{color:var(--ink3);font-size:.8rem}
@media (hover:hover) and (pointer:fine){.autres-prod a:hover{border-color:var(--ink)}}
.aussi{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.aussi li{padding:8px 13px;border-radius:100px;background:var(--paper2);font-size:.86rem}
.eco{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:20px;padding:18px 20px;border-radius:16px;background:var(--ink);color:#fff}
.eco p{max-width:62ch;font-size:.95rem}.eco b{color:#7FE3D3}
/* Étapes */
.etapes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;list-style:none;counter-reset:e}
.etapes li{padding:22px;border-radius:18px;background:var(--paper2);counter-increment:e}
.etapes li::before{content:counter(e);display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--ink);color:#fff;font-weight:600;margin-bottom:14px}
.etapes b{display:block;margin-bottom:6px}.etapes p{font-size:.92rem;color:var(--ink2)}
/* Logos */
.logos{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:40px;align-items:center}
.logos-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.logos-g span{aspect-ratio:1;border-radius:16px;background:var(--card);border:1px solid var(--line);display:grid;place-items:center;color:var(--ink)}
.logos-g span svg{width:56%;height:56%}
.logos-g span:nth-child(3n+1){background:var(--ink);color:#fff;border-color:var(--ink)}
/* FAQ */
.faq{max-width:820px}
.faq details{border-bottom:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;padding:18px 0;font-weight:600;display:flex;justify-content:space-between;gap:16px}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:'+';font-size:1.4rem;line-height:1;color:var(--ink3);transition:transform .2s var(--ease-out)}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq details p{padding:0 0 18px;color:var(--ink2);max-width:68ch}
/* Liens métiers */
.puces{display:flex;flex-wrap:wrap;gap:8px}
.puces a{padding:9px 14px;border:1px solid var(--line2);border-radius:100px;font-size:.88rem;font-weight:500;background:var(--card)}
.puces a[aria-current]{background:var(--ink);color:#fff;border-color:var(--ink)}
@media (hover:hover) and (pointer:fine){.puces a:hover{border-color:var(--ink)}}
/* Index des métiers */
.familles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.famille{padding:22px;border:1px solid var(--line);border-radius:20px;background:var(--card)}
.famille h2{font-size:1.15rem;display:flex;align-items:center;gap:12px;margin-bottom:14px}
.famille h2 span{width:44px;height:44px;border-radius:12px;background:var(--paper2);display:grid;place-items:center;flex:none}.famille h2 span svg{width:30px;height:30px}
.famille ul{list-style:none;display:flex;flex-wrap:wrap;gap:6px}
.famille ul a{display:inline-block;padding:6px 11px;border-radius:100px;background:var(--paper);font-size:.84rem}
@media (hover:hover) and (pointer:fine){.famille ul a:hover{background:var(--ink);color:#fff}.famille h2 a:hover{text-decoration:underline}}
.recherche-index{max-width:640px;margin:26px 0 8px}
/* Pied */
.pied{background:var(--ink);color:#C9CED6;margin-top:40px}
.pied .page{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:32px;padding:48px 40px}
.pied b{color:#fff;display:block;margin-bottom:10px}.pied a{display:block;padding:3px 0;font-size:.9rem}
@media (hover:hover) and (pointer:fine){.pied a:hover{color:#fff}}
.pied p{font-size:.9rem;line-height:1.6}
.pied .bas{grid-column:1/-1;border-top:1px solid #2A303A;padding-top:18px;font-size:.8rem;color:#8A909A}
/* Responsive */
@media(max-width:1100px){.produits{grid-template-columns:repeat(2,minmax(0,1fr))}.familles{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){.menu{display:none}.outils .btn{display:none}.outils{margin-inline-start:auto}.hero{grid-template-columns:1fr;gap:28px;padding:20px 0 48px}.eventail{max-width:420px;order:-1}.etapes{grid-template-columns:1fr}.logos{grid-template-columns:1fr;gap:24px}.pied .page{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.page{padding:0 18px}.bloc{padding:52px 0}.produits{gap:10px}.prod-tx{padding:12px}.prod-tx .btn{align-self:stretch}.familles{grid-template-columns:1fr}.hero .actions .btn{flex:1 1 100%}.pied .page{grid-template-columns:1fr;padding:36px 18px}.eventail{max-width:320px}}
@media(max-width:340px){.produits{grid-template-columns:1fr}}
@media(max-width:640px){.autres-prod a{flex:1 1 calc(50% - 10px);min-width:0}.prod-img{padding:8px}.prod-tx b{font-size:.9rem}.prod-tx span{font-size:.78rem}.hero-ic{width:52px;height:52px;margin-bottom:14px}.hero-ic svg{width:34px;height:34px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
'''

def textes(ar):
    if ar: return dict(
        metiers='المهن', studio='استوديو التصميم', tarifs='الأسعار', contact='اتصل بنا', devis='اطلب عرض سعر', accueil='الرئيسية',
        creer='صمّم مطبوعاتي في الاستوديو', designer='تحدث مع المصمم', personnaliser='خصّص', pack='الباقة المقترحة',
        pack_sous='اختر نموذجاً، اكتب نصوصك مرة واحدة، فتظهر على كل المطبوعات.', autres='مطبوعات أخرى',
        garanties=['ترى النتيجة قبل الطباعة (BAT)', 'بالفرنسية والعربية', 'التوصيل: 20 د.ت'],
        comment='كيف تجري الأمور؟', etapes=[('اختر نموذجاً', 'نماذج مصممة لمهنتك، بألوان قابلة للتغيير.'), ('اكتب نصوصك', 'اسمك ورقمك وعنوانك وشعارك تظهر على كل المطبوعات.'), ('صادق ثم نطبع', 'يتصل بك مكتبنا التجاري لتأكيد الطلب، ثم نطبع ونوصل.')],
        logo_t='ما عندكش شعار؟', logo_p='اختر واحداً من شعاراتنا الأساسية: رموز مرسومة لكل مهنة، تحمل اسمك أو أحرفك الأولى وألوان النموذج. مشمول مع طلبيتك.', logo_b='اختر شعاراً',
        faq='أسئلة متكررة', voisins='اختصاصات قريبة', tous='كل المهن', tous_t='مطبوعات لكل مهنة',
        tous_p='اختر مهنتك لترى المطبوعات التي تحتاجها، جاهزة للتخصيص على الخط.',
        pied_p='مطبعة أوفست بباب الجديد، تونس. دفاتر بنسخ، مطبوعات طبية، بطاقات زيارة ومطبوعات إدارية.',
        adresse='زاوية سيدي عبد الجليل وبقيرة، باب الجديد، تونس 1008', liens='روابط', joindre='اتصل بنا', droits='© 2026 تكنيك كومبو ش.ذ.م.م',
        eco_p='<b>الباقة الطبية الاقتصادية</b>: وصفات وشهائد بلون واحد ابتداءً من 50 د.ت للألف، وبطاقات ابتداءً من 50 د.ت.', eco_b='اكتشف الباقة الاقتصادية',
        ht='', langue='Français', langue_href='fr')
    return dict(
        metiers='Métiers', studio='Design studio', tarifs='Tarifs', contact='Contact', devis='Demander un devis', accueil='Accueil',
        creer='Créer mes imprimés dans le studio', designer='Parler à notre designer', personnaliser='Personnaliser', pack='Le pack conseillé',
        pack_sous='Choisissez un modèle, tapez vos textes une fois : ils passent sur tous les imprimés.', autres='Autres imprimés',
        garanties=['Vous voyez le résultat avant impression (BAT)', 'En français et en arabe', 'Livraison : 20 DT'],
        comment='Comment ça se passe ?', etapes=[('Choisissez un modèle', 'Des modèles pensés pour votre métier, aux couleurs modifiables.'), ('Tapez vos textes', 'Nom, téléphone, adresse et logo passent sur tous vos imprimés.'), ('Validez, on imprime', 'Notre service commercial vous appelle pour confirmer, puis nous imprimons et livrons.')],
        logo_t='Pas encore de logo ?', logo_p='Choisissez-en un parmi nos logos de base : des symboles dessinés pour chaque métier, avec votre nom ou vos initiales et les couleurs du modèle. Inclus avec votre commande.', logo_b='Choisir un logo',
        faq='Questions fréquentes', voisins='Métiers proches', tous='Tous les métiers', tous_t='Des imprimés pour chaque métier',
        tous_p='Choisissez votre métier pour voir les imprimés qu’il vous faut, prêts à personnaliser en ligne.',
        pied_p='Imprimerie offset à Bab Jedid, Tunis. Carnets autocopiants, imprimés médicaux, cartes de visite et papeterie.',
        adresse='Coin Sidi Abdeljalil et Bkira, Bab Jedid, Tunis 1008', liens='Liens', joindre='Nous joindre', droits='© 2026 Technic Compo SARL',
        eco_p='<b>Pack médical éco</b> : ordonnances et certificats en 1 couleur dès 61 DT les 1 000, cartes de visite dès 50 DT.', eco_b='Voir le pack éco',
        ht=' HT', langue='عربي', langue_href='ar')

def faq(ar, nom, famille_cle):
    nom_l = nom if ar else nom[0].lower() + nom[1:] if not nom.isupper() else nom
    if ar:
        q = [(f'كم تكلف مطبوعات {nom}؟', 'بطاقات الزيارة ابتداءً من 168 د.ت للألف، ورؤوس الرسائل ابتداءً من 210 د.ت للألف (دون احتساب الأداءات). السعر الدقيق يظهر في الاستوديو بمجرد اختيار الكمية. التوصيل 20 د.ت.'),
             ('ما عندي شعار، كيف أفعل؟', 'في الاستوديو، اضغط على «ما عنديش شعار: اختر شعاراً أساسياً». تختار رمزاً مرسوماً لمهنتك، فيأخذ اسمك وألوان النموذج. مشمول مع طلبيتك.'),
             ('هل أرى النتيجة قبل الطباعة؟', 'نعم. ترى كل مطبوع في الاستوديو، وتتحصل على نسخة بالبريد الإلكتروني (BAT). لا نطبع شيئاً قبل أن يتصل بك مكتبنا التجاري للتأكيد.'),
             ('هل يمكن أن تكون المطبوعات بالعربية؟', 'نعم. أغلب النماذج تقبل النص بالفرنسية والعربية، والوصفات والشهائد الطبية بلغتين.'),
             ('ما هي آجال التسليم؟', 'عادةً من 48 إلى 72 ساعة بعد تأكيد الطلب، مع التوصيل لكامل تراب الجمهورية.')]
        if famille_cle == 'medical': q.insert(1, ('هل عندكم عرض اقتصادي؟', 'نعم، الباقة الطبية الاقتصادية: وصفات وشهائد بلون واحد ابتداءً من 50 د.ت للألف، وبطاقات زيارة ابتداءً من 50 د.ت.'))
        return q
    q = [(f'Combien coûtent les imprimés pour {nom_l} ?', 'Les cartes de visite commencent à 168 DT HT les 1 000 et les en-têtes à 210 DT HT les 1 000. Le prix exact s’affiche dans le studio dès que vous choisissez la quantité. Livraison : 20 DT.'),
         ('Je n’ai pas de logo, comment faire ?', 'Dans le studio, touchez « Je n’ai pas de logo : choisir un logo de base ». Vous choisissez un symbole dessiné pour votre métier ; il prend votre nom et les couleurs du modèle. Inclus avec votre commande.'),
         ('Est-ce que je vois le résultat avant l’impression ?', 'Oui. Vous voyez chaque imprimé dans le studio et vous recevez un aperçu par e-mail (BAT). Rien n’est imprimé avant l’appel de notre service commercial.'),
         ('Mes imprimés peuvent-ils être en arabe ?', 'Oui. La plupart des modèles acceptent un texte en français et en arabe ; les ordonnances et certificats médicaux sont bilingues.'),
         ('Quel est le délai ?', 'Comptez en général 48 à 72 h après la confirmation de la commande, avec livraison partout en Tunisie.')]
    if famille_cle == 'medical': q.insert(1, ('Avez-vous une offre économique ?', 'Oui, le Pack médical éco : ordonnances et certificats en 1 couleur dès 61 DT les 1 000, cartes de visite dès 50 DT.'))
    return q

def entete(ar, T, actif=None):
    p = '/ar' if ar else ''
    loupe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    cur = lambda k: ' aria-current="page"' if actif == k else ''
    return f'''<div class="cmjn" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<header class="tete"><div class="page">
  <a class="logo" href="{p}/"><span class="badge">TC</span>Technic <em>Compo</em></a>
  <ul class="menu"><li><a href="{p}/metier/"{cur('metiers')}>{T['metiers']}</a></li><li><a href="{p}/conception/">{T['studio']}</a></li><li><a href="{p}/tarifs/">{T['tarifs']}</a></li><li><a href="{p}/#contact">{T['contact']}</a></li></ul>
  <div class="outils">
    <button type="button" class="btn-loupe" data-ouvrir-recherche aria-label="{E('ابحث عن مهنتك' if ar else 'Rechercher votre métier')}" data-aide="{E('اعثر على مطبوعات مهنتك' if ar else 'Trouvez les imprimés de votre métier (touche /)')}">{loupe}</button>
    <a class="langue" data-langue href="#" lang="{T['langue_href']}" data-aide="{E('Version française' if ar else 'Version arabe — النسخة العربية')}">{T['langue']}</a>
    <a class="btn btn-ink btn-petit" href="{p}/#envoyer-demande" data-aide="{E('سعر نهائي خلال ساعتين' if ar else 'Un prix ferme sous 2 h, sans engagement')}">{T['devis']}</a>
  </div>
</div></header>'''

def pied(ar, T):
    p = '/ar' if ar else ''
    return f'''<footer class="pied"><div class="page">
  <div><b>Technic Compo</b><p>{T['pied_p']}</p><p style="margin-top:10px">{T['adresse']}</p></div>
  <div><b>{T['liens']}</b><a href="{p}/metier/">{T['tous']}</a><a href="{p}/conception/">{T['studio']}</a><a href="{p}/medical/">{'المطبوعات الطبية' if ar else 'Imprimés médicaux'}</a><a href="{p}/tarifs/">{T['tarifs']}</a></div>
  <div><b>{T['joindre']}</b><a href="tel:+21624678721" dir="ltr">+216 24 678 721</a><a href="tel:+21621730367" dir="ltr">+216 21 730 367</a><a href="mailto:hello@techniccompo.tn">hello@techniccompo.tn</a></div>
  <p class="bas">{T['droits']} · <button type="button" class="aide-relancer" data-lancer-visite><b>?</b>{'أعد الجولة التعريفية' if ar else 'Revoir la visite guidée'}</button></p>
</div></footer>'''

def doc(ar, titre, desc, chemin, corps, jsonld, visite):
    lang, sens = ('ar', 'rtl') if ar else ('fr', 'ltr')
    fr_url, ar_url = SITE + chemin, SITE + '/ar' + chemin
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{sens}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(titre)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{ar_url if ar else fr_url}">
<link rel="alternate" hreflang="fr" href="{fr_url}"><link rel="alternate" hreflang="ar" href="{ar_url}"><link rel="alternate" hreflang="x-default" href="{fr_url}">
<meta property="og:title" content="{E(titre)}"><meta property="og:description" content="{E(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="{ar_url if ar else fr_url}"><meta property="og:locale" content="{'ar_TN' if ar else 'fr_TN'}">
<meta name="theme-color" content="#F7F5EF">
{POLICES_AR if ar else POLICES_FR}
<style>{CSS}</style>
<link rel="stylesheet" href="/commun/site.css">
<script type="application/ld+json">{json.dumps(jsonld, ensure_ascii=False)}</script>
</head>
<body data-barre="metier" data-visite="{visite}">
{corps}
<script src="/commun/pictos.js" defer></script>
<script src="/commun/metiers.js" defer></script>
<script src="/commun/site.js" defer></script>
</body>
</html>
'''

def page_metier(ar, cle, spe, svgs):
    F = FAMILLES[cle]; T = textes(ar); p = '/ar' if ar else ''
    est_famille = spe is None or spe['slug'] == F['slug']
    slug = F['slug'] if est_famille else spe['slug']
    nom = (spe['ar'] if ar else spe['fr']) if spe else (F['ar'] if ar else F['fr'])
    if spe and not est_famille: h1 = (f'مطبوعات {spe["ar"]}' if ar else f'Imprimés pour {spe["fr"][0].lower() + spe["fr"][1:] if spe["fr"] != "ORL" else "ORL"}')
    else: h1 = F['titre_ar'] if ar else F['titre']
    intro = F['intro_ar'] if ar else F['intro']
    if spe and not est_famille:
        intro = (f'كل مطبوعات {spe["ar"]}: ' if ar else f'Tous les imprimés pour {spe["fr"][0].lower() + spe["fr"][1:]} : ') + intro[0].lower() + intro[1:] if not ar else f'كل مطبوعات {spe["ar"]}. ' + intro
    source = spe if spe and not est_famille else F
    prods = source['produits']; docs = source['carnets']; principal = prods[0]
    doc0 = docs[0] if docs else None
    lien = lambda pr, d=None: lien_studio(ar, cle, pr, spe if spe and not est_famille else None, d or (doc0 if pr == 'carnets' else None))
    nom_prod = lambda pr: (PRODUITS[pr][1] if ar else PRODUITS[pr][0]) + ((' — ' + (DOCS_CARNETS[doc0][1] if ar else DOCS_CARNETS[doc0][0])) if pr == 'carnets' and doc0 else '')
    picto = svgs[('s', spe['slug']) if spe else ('f', cle)]
    # éventail : 2 premiers aperçus
    imgs = [f'/images/metiers/{F["slug"]}-{pr}' + (f'-{doc0}' if pr == 'carnets' and doc0 else '') + '.webp' for pr in prods[:4]]
    alt = lambda pr: (f'{PRODUITS[pr][1]} — نموذج {F["ar"]}' if ar else f'{PRODUITS[pr][0]} — modèle {F["fr"]}')
    eventail = f'''<div class="eventail" aria-hidden="true"><figure class="f1"><img src="{imgs[1]}" alt="" width="{taille(imgs[1])[0]}" height="{taille(imgs[1])[1]}" fetchpriority="high"></figure><figure class="f2"><img src="{imgs[0]}" alt="" width="{taille(imgs[0])[0]}" height="{taille(imgs[0])[1]}"></figure></div>'''
    cartes = ''.join(f'''<article class="prod"><div class="prod-img"><img src="{im}" alt="{E(alt(pr))}" loading="lazy" width="{taille(im)[0]}" height="{taille(im)[1]}"></div>
      <div class="prod-tx"><b>{nom_prod(pr)}</b><span class="prix">{prix_txt(pr, ar)}</span>
      <a class="btn btn-ligne btn-petit" href="{E(lien(pr))}" data-aide="{E('يفتح هذا المطبوع في الاستوديو، معبأً بمهنتك' if ar else 'Ouvre ce produit dans le studio, déjà rempli pour votre métier')}">{T['personnaliser']}</a></div></article>''' for pr, im in zip(prods[:4], imgs))
    autres = ''.join(f'<a href="{E(lien(pr))}"><b>{nom_prod(pr)}</b><small>{prix_txt(pr, ar)}</small></a>' for pr in prods[4:])
    # autres documents de carnet utiles à ce métier
    autres += ''.join(f'<a href="{E(lien("carnets", d))}"><b>{PRODUITS["carnets"][1] if ar else PRODUITS["carnets"][0]} — {DOCS_CARNETS[d][1] if ar else DOCS_CARNETS[d][0]}</b><small>{prix_txt("carnets", ar)}</small></a>' for d in docs[1:]) if 'carnets' in prods else ''
    liste_autres = source.get('autres') or ([a for s in SPECIALITES if s['famille'] == cle for a in s['autres']] if est_famille else [])
    liste_autres = list(dict.fromkeys(liste_autres))[:6]
    aussi = ''.join(f'<li>{E(AUTRES_AR[a] if ar else a)}</li>' for a in liste_autres)
    eco = f'<div class="eco"><p>{T["eco_p"]}</p><a class="btn btn-teal btn-petit" href="{p}/conception/?metier=medical&amp;produit=ordonnances&amp;style=eco">{T["eco_b"]}</a></div>' if 'ordonnances' in prods else ''
    etapes = ''.join(f'<li><b>{a}</b><p>{b}</p></li>' for a, b in T['etapes'])
    logos = ''.join(f'<span>{svgs[("l", cle, i)]}</span>' for i in range(8))
    Q = faq(ar, nom, cle if 'ordonnances' in prods else 'autre')
    faq_html = ''.join(f'<details{" open" if i == 0 else ""}><summary>{E(q)}</summary><p>{E(r)}</p></details>' for i, (q, r) in enumerate(Q))
    sp_fam = [s for s in SPECIALITES if s['famille'] == cle]
    puces = ''.join(f'<a href="{p}/metier/{s["slug"] if s["slug"] != F["slug"] else F["slug"]}/"{" aria-current=\"page\"" if spe and s["slug"] == spe["slug"] else ""}>{s["ar"] if ar else s["fr"]}</a>' for s in sp_fam)
    puces_f = ''.join(f'<a href="{p}/metier/{f["slug"]}/"{" aria-current=\"page\"" if k == cle and est_famille else ""}>{f["ar"] if ar else f["fr"]}</a>' for k, f in FAMILLES.items())
    fam_nom = F['ar'] if ar else F['fr']
    ariane = [(T['accueil'], f'{p}/'), (T['metiers'], f'{p}/metier/')] + ([] if est_famille else [(fam_nom, f'{p}/metier/{F["slug"]}/')]) + [(nom if not est_famille else fam_nom, None)]
    ariane_html = ''.join(f'<li>{"<a href=" + chr(34) + u + chr(34) + ">" + E(n) + "</a>" if u else "<span aria-current=" + chr(34) + "page" + chr(34) + ">" + E(n) + "</span>"}</li>' for n, u in ariane)
    corps = f'''{entete(ar, T, 'metiers')}
<main class="page">
  <nav class="ariane" aria-label="{'مسار التصفح' if ar else 'Fil d’Ariane'}"><ol>{ariane_html}</ol></nav>
  <section class="hero">
    <div>
      <div class="hero-ic">{picto}</div>
      <h1>{E(h1)}</h1>
      <p class="intro">{E(intro)}</p>
      <div class="actions">
        <a class="btn btn-ink" href="{E(lien(principal))}" data-aide="{E('يفتح الاستوديو بمطبوعات مهنتك: تكتب نصوصك وترى النتيجة حالاً' if ar else 'Ouvre le studio avec les imprimés de votre métier : vous tapez vos textes et voyez le résultat tout de suite')}" data-aide-etape="1">{T['creer']}</a>
        <a class="btn btn-ligne" href="{p}/conception/#designer" data-aide="{E('مصممنا يحضّر لك تصميماً على المقاس' if ar else 'Notre designer prépare une création sur mesure pour vous')}">{T['designer']}</a>
      </div>
      <ul class="garanties">{''.join(f'<li>{g}</li>' for g in T['garanties'])}</ul>
    </div>
    {eventail}
  </section>
  <section class="bloc" id="pack">
    <div class="tete-bloc"><div><h2>{T['pack']}</h2><p class="sous">{T['pack_sous']}</p></div></div>
    <div class="produits" data-aide="{E('كل بطاقة تفتح المطبوع في الاستوديو مع السعر' if ar else 'Chaque carte ouvre le produit dans le studio, avec son prix')}" data-aide-etape="2">{cartes}</div>
    {f'<h3 style="font-size:1rem;margin-top:28px">{T["autres"]}</h3><div class="autres-prod">{autres}</div>' if autres else ''}
    {f'<h3 style="font-size:1rem;margin-top:28px">{"وأيضاً عند تكنيك كومبو" if ar else "Aussi chez Technic Compo"}</h3><ul class="aussi">{aussi}</ul><p class="sous" style="font-size:.88rem">{"اطلبها في عرض السعر أو من مصممنا." if ar else "À demander dans le devis ou à notre designer."}</p>' if aussi else ''}
    {eco}
  </section>
  <section class="bloc"><h2 style="margin-bottom:24px">{T['comment']}</h2><ol class="etapes">{etapes}</ol></section>
  <section class="bloc logos">
    <div><h2>{T['logo_t']}</h2><p class="sous">{T['logo_p']}</p><a class="btn btn-ligne" style="margin-top:20px" href="{E(lien('cartes' if 'cartes' in prods else principal))}">{T['logo_b']}</a></div>
    <div class="logos-g" aria-hidden="true">{logos}</div>
  </section>
  <section class="bloc faq"><h2 style="margin-bottom:12px">{T['faq']}</h2>{faq_html}</section>
  <section class="bloc"><h2 style="font-size:1.2rem;margin-bottom:16px">{fam_nom} · {T['voisins']}</h2><div class="puces">{puces}</div>
    <h2 style="font-size:1.2rem;margin:32px 0 16px">{T['tous']}</h2><div class="puces">{puces_f}</div></section>
</main>
{pied(ar, T)}'''
    chemin = f'/metier/{slug}/'
    titre = (f'{h1} في تونس — بطاقات، رؤوس رسائل وأكثر | تكنيك كومبو' if ar else f'{h1} à Tunis — cartes, en-têtes et plus | Technic Compo')
    desc = intro[:155]
    jsonld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': SITE + (u or ('/ar' if ar else '') + chemin)} for i, (n, u) in enumerate(ariane)]},
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': r}} for q, r in Q]}]}
    return chemin, doc(ar, titre, desc, chemin, corps, jsonld, 'metier')

def page_index(ar, svgs):
    T = textes(ar); p = '/ar' if ar else ''
    blocs = ''
    for k, F in FAMILLES.items():
        lis = ''.join(f'<li><a href="{p}/metier/{s["slug"]}/">{s["ar"] if ar else s["fr"]}</a></li>' for s in SPECIALITES if s['famille'] == k and s['slug'] != F['slug'])
        blocs += f'<section class="famille"><h2><span>{svgs[("f", k)]}</span><a href="{p}/metier/{F["slug"]}/">{F["ar"] if ar else F["fr"]}</a></h2><ul>{lis}</ul></section>'
    corps = f'''{entete(ar, T, 'metiers')}
<main class="page">
  <nav class="ariane" aria-label="{'مسار التصفح' if ar else 'Fil d’Ariane'}"><ol><li><a href="{p}/">{T['accueil']}</a></li><li><span aria-current="page">{T['metiers']}</span></li></ol></nav>
  <section style="padding:30px 0 40px"><h1 style="font-size:clamp(1.9rem,4vw,3rem);max-width:18ch;line-height:1.1">{T['tous_t']}</h1><p class="sous" style="margin-top:14px;color:var(--ink2);max-width:58ch;font-size:1.05rem">{T['tous_p']}</p>
    <div class="rm recherche-index" data-recherche-metier data-aide="{E('اكتب مهنتك، حتى مع خطأ في الكتابة' if ar else 'Tapez votre métier, même avec une faute')}" data-aide-etape="1"></div></section>
  <div class="familles">{blocs}</div>
</main>
{pied(ar, T)}'''
    titre = 'مطبوعات لكل مهنة في تونس | تكنيك كومبو' if ar else 'Imprimés par métier à Tunis : santé, avocat, garage, restaurant… | Technic Compo'
    jsonld = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': titre, 'url': SITE + p + '/metier/'}
    return '/metier/', doc(ar, titre, T['tous_p'], '/metier/', corps, jsonld, 'metiers')

def main():
    demandes, cles = [], []
    for k, F in FAMILLES.items():
        demandes.append([k, F['picto'], 'currentColor', 5.5]); cles.append(('f', k))
        for i in range(8): demandes.append([k, i, 'currentColor', 5]); cles.append(('l', k, i))
    for s in SPECIALITES: demandes.append([s['famille'], s['picto'], 'currentColor', 5.5]); cles.append(('s', s['slug']))
    svgs = dict(zip(cles, pictos(demandes)))
    n = 0
    for ar in (False, True):
        pages = [page_index(ar, svgs)] + [page_metier(ar, k, None, svgs) for k in FAMILLES]
        pages += [page_metier(ar, s['famille'], s, svgs) for s in SPECIALITES if s['slug'] != FAMILLES[s['famille']]['slug']]
        for chemin, contenu in pages:
            d = os.path.join(racine, ('ar' if ar else '') + chemin.rstrip('/').replace('/', os.sep)) if not ar else os.path.join(racine, 'ar', chemin.strip('/'))
            if not ar: d = os.path.join(racine, chemin.strip('/'))
            os.makedirs(d, exist_ok=True); open(os.path.join(d, 'index.html'), 'w').write(contenu); n += 1
    print(n, 'pages métier')

if __name__ == '__main__': main()
