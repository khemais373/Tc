"""Ajoute aux pages françaises : fichiers communs, liens hreflang, lien « Métiers » et bouton de langue. Idempotent."""
import os, re
racine = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SITE = 'https://techniccompo.tn'
PAGES = ['index.html', 'medical/index.html', 'societes/index.html', 'tarifs/index.html', 'partenaires/index.html', 'merci/index.html',
         'scandar/index.html', 'scandar/commander/index.html', 'conception/index.html', 'imagerie/index.html', 'laboratoires/index.html']
def chemin_web(p): return '/' + p[:-len('index.html')]
for p in PAGES:
    f = os.path.join(racine, p); s = open(f).read(); w = chemin_web(p)
    if 'hreflang="ar"' not in s.split('</head>')[0]:
        s = s.replace('</head>', f'<link rel="alternate" hreflang="fr" href="{SITE}{w}"><link rel="alternate" hreflang="ar" href="{SITE}/ar{w}"><link rel="alternate" hreflang="x-default" href="{SITE}{w}">\n</head>', 1)
    if '/commun/site.css' not in s:
        s = s.replace('</head>', '<link rel="stylesheet" href="/commun/site.css">\n</head>', 1)
    if '/commun/site.js' not in s:
        s = s.replace('</body>', '<script src="/commun/pictos.js" defer></script>\n<script src="/commun/metiers.js" defer></script>\n<script src="/commun/site.js" defer></script>\n</body>', 1)
    # barre .tcnav des sous-pages
    m = re.search(r'<nav class="tcnav"[^>]*>.*?</nav>', s, re.S)
    if m and 'data-langue' not in m.group(0):
        nav = m.group(0)
        nav = re.sub(r'(<a class="home"[^>]*>.*?</a>)', r'\1\n  <a href="/metier/" data-aide="Trouvez les imprimés de votre métier">Métiers</a>', nav, count=1, flags=re.S)
        nav = nav.replace('</nav>', '  <a class="tc-langue" data-langue href="/ar/" lang="ar" data-aide="Version arabe du site — النسخة العربية">ع عربي</a>\n</nav>')
        s = s.replace(m.group(0), nav)
    open(f, 'w').write(s); print('ok', p)
# en-tête du studio : loupe + langue
f = os.path.join(racine, 'conception/index.html'); s = open(f).read()
ancre = '    <a class="btn btn-ink petit" href="#designer">Parler au designer</a>'
if 'class="outils-tete"' not in s and ancre in s:
    s = s.replace(ancre, '''    <span class="outils-tete"><button type="button" class="btn-loupe" data-ouvrir-recherche aria-label="Rechercher votre métier" data-aide="Trouvez les imprimés de votre métier (touche /)"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><a class="langue" data-langue href="/ar/conception/" lang="ar" data-aide="Version arabe — النسخة العربية">ع</a></span>
''' + ancre.replace('href="#designer">', 'href="#designer" data-aide="Notre designer crée ou refait votre logo et vos imprimés, avec proposition et prix par e-mail">'))
    s = s.replace('</style>\n</head>', '.outils-tete{display:flex;align-items:center;gap:8px;margin-inline-start:auto;margin-inline-end:10px}\n</style>\n</head>', 1)
    open(f, 'w').write(s); print('ok en-tête studio')
