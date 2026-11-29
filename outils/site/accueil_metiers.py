"""Insère (ou remplace) la section « Quel est votre métier ? » dans l'accueil, entre les marqueurs METIERS."""
import sys, os, json, subprocess, re
ici = os.path.dirname(os.path.abspath(__file__)); racine = os.path.join(ici, '..', '..')
sys.path.insert(0, ici)
from metiers_data import FAMILLES

def pictos(liste):
    return json.loads(subprocess.check_output(['node', os.path.join(ici, 'pictos_svg.js'), json.dumps(liste)]))

def section():
    cles = list(FAMILLES)
    svgs = pictos([[k, FAMILLES[k]['picto']] for k in cles])
    tuiles = ''.join(f'''<a class="mt" href="/metier/{FAMILLES[k]['slug']}/"><span class="mt-ic">{svg}</span><span class="mt-tx"><b>{FAMILLES[k]['fr']}</b><small>{FAMILLES[k]['resume']}</small></span></a>''' for k, svg in zip(cles, svgs))
    tuiles += '''<a class="mt mt-autre" href="/conception/#designer"><span class="mt-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span><span class="mt-tx"><b>Un autre métier</b><small>Notre designer s’en occupe</small></span></a>'''
    return f'''<!-- METIERS:debut -->
<section class="metiers-sec" id="metiers" aria-labelledby="metiers-titre">
  <div class="metiers-in">
    <div class="metiers-tete">
      <div>
        <h2 class="sec-title" id="metiers-titre">Quel est votre métier ?</h2>
        <p class="sec-sub">Tapez-le ou touchez votre domaine : vous voyez les imprimés qu’il vous faut, déjà prêts à personnaliser en ligne.</p>
      </div>
      <div class="rm" data-recherche-metier data-aide="Tapez votre métier, même avec une faute : « dentiste », « garage », « محامي »…" data-aide-etape="2"></div>
    </div>
    <div class="metiers-grille" data-aide="Ou touchez directement votre domaine pour voir ses imprimés" data-aide-etape="3">{tuiles}</div>
  </div>
</section>
<!-- METIERS:fin -->'''

CSS = '''<!-- METIERS-CSS:debut --><style>
.metiers-sec{border-bottom:1px solid var(--line);background:var(--paper)}
.metiers-in{max-width:1320px;margin:0 auto;padding:72px 40px 80px}
.metiers-tete{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:48px;align-items:end;margin-bottom:36px}
.metiers-tete .sec-sub{margin-top:12px}
.metiers-grille{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}
.mt{display:flex;flex-direction:column;gap:14px;padding:18px;border:1px solid var(--line);border-radius:18px;background:var(--card);min-height:150px;transition:border-color .15s ease,transform .16s cubic-bezier(.23,1,.32,1),box-shadow .2s ease}
.mt-ic{width:48px;height:48px;border-radius:14px;background:var(--paper2);color:var(--ink);display:grid;place-items:center;transition:background .15s ease,color .15s ease}
.mt-ic svg{width:32px;height:32px}
.mt-tx{display:flex;flex-direction:column;gap:4px}
.mt-tx b{font-size:.98rem;font-weight:600;line-height:1.25}
.mt-tx small{font-size:.8rem;color:var(--ink3);line-height:1.35}
.mt:active{transform:scale(.98)}
@media (hover:hover) and (pointer:fine){.mt:hover{border-color:var(--ink);transform:translateY(-2px);box-shadow:0 14px 28px -18px rgba(18,21,26,.45)}.mt:hover .mt-ic{background:var(--ink);color:#fff}}
.mt-autre{border-style:dashed;border-color:var(--line2);background:transparent}
.mt-autre .mt-ic svg{width:22px;height:22px}
@media(max-width:1180px){.metiers-grille{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:1020px){.metiers-in{padding:56px 22px 60px}.metiers-tete{grid-template-columns:1fr;gap:22px;align-items:start}}
@media(max-width:640px){.metiers-grille{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.mt{min-height:0;padding:12px 8px;gap:8px;align-items:center;text-align:center;border-radius:14px}.mt-ic{width:42px;height:42px}.mt-ic svg{width:28px;height:28px}.mt-tx b{font-size:.8rem}.mt-tx small{display:none}}
@media(max-width:360px){.metiers-grille{grid-template-columns:repeat(2,minmax(0,1fr))}}
.nav-outils{display:flex;align-items:center;gap:8px;margin-inline-start:16px}
@media(max-width:600px){.hero-cta{flex-direction:column;align-items:stretch}.hero-cta .btn{justify-content:center;width:100%}}
@media(max-width:1020px){.nav-outils{margin-inline-start:auto;margin-inline-end:10px}}
</style><!-- METIERS-CSS:fin -->'''

def remplacer(s, debut, fin, bloc, ancre, avant=True):
    if debut in s: return re.sub(re.escape(debut) + '.*?' + re.escape(fin), lambda m: bloc, s, flags=re.S)
    assert s.count(ancre) == 1, ancre
    return s.replace(ancre, bloc + '\n' + ancre if avant else ancre + '\n' + bloc)

p = os.path.join(racine, 'index.html'); s = open(p).read()
s = remplacer(s, '<!-- METIERS:debut -->', '<!-- METIERS:fin -->', section(), '<!-- ============ MARQUEE ============ -->')
s = remplacer(s, '<!-- METIERS-CSS:debut -->', '<!-- METIERS-CSS:fin -->', CSS, '</head>')
# outils communs : feuille, scripts, menu
if '/commun/site.css' not in s:
    s = s.replace('</head>', '<link rel="stylesheet" href="/commun/site.css">\n</head>', 1)
    s = s.replace('</body>', '<script src="/commun/pictos.js" defer></script>\n<script src="/commun/metiers.js" defer></script>\n<script src="/commun/site.js" defer></script>\n</body>', 1)
if 'class="nav-outils"' not in s:
    ancre = '  <button class="burger" id="burger" aria-label="Menu">'
    assert s.count(ancre) == 1
    s = s.replace(ancre, '''  <div class="nav-outils">
    <button type="button" class="btn-loupe" data-ouvrir-recherche aria-label="Rechercher votre métier" data-aide="Trouvez les imprimés de votre métier (raccourci : touche /)"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <a class="langue" data-langue href="/ar/" lang="ar" hreflang="ar" data-aide="Version arabe du site — النسخة العربية">ع</a>
  </div>
''' + ancre)
open(p, 'w').write(s); print('accueil OK')
