#!/usr/bin/env python3
"""Regroupe les feuilles de style des pages en un seul fichier par type de page (moins d'attente sur téléphone).
À relancer après toute modification d'un CSS de /commun/ :  python3 outils/regrouper-css.py
Les fichiers d'origine restent la référence ; /commun/lots/*.css sont générés."""
import re, os, glob, hashlib
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
BASE = ['charte-energetique.css', 'atelier-v9.css', 'edition.css', 'collection-v15.css', 'correctifs-v21.css']
FIN = ['atelier22.css', 'v24/accueil.css', 'v27/accueil.css', 'v26/studio.css', 'guides.css']
LOTS = {
    'pages': ['polices.css', 'site.css'] + BASE + ['guides.css'],
    'accueil-fr': ['polices.css', 'site.css'] + BASE + FIN,
    'accueil-ar': ['polices.css', 'site.css', 'rtl.css'] + BASE + FIN,
}
def lire(f):
    s = open(R + 'commun/' + f, encoding='utf8').read()
    d = '/commun/' + (os.path.dirname(f) + '/' if '/' in f else '')
    return re.sub(r'url\((["\']?)(?!/|data:|https?:|#)', lambda m: 'url(' + m.group(1) + d, s)
def mini(s):
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    return re.sub(r'\n\s*', '\n', s).strip()
os.makedirs(R + 'commun/lots', exist_ok=True)
V = {}
for n, l in LOTS.items():
    t = '/* Généré par outils/regrouper-css.py : ne pas modifier ici. Sources : %s */\n' % ', '.join(l) + '\n'.join(mini(lire(f)) for f in l) + '\n'
    open(R + 'commun/lots/%s.css' % n, 'w', encoding='utf8').write(t)
    V[n] = hashlib.sha1(t.encode()).hexdigest()[:8]
def poser(p, n):
    h0 = h = open(R + p, encoding='utf8').read()
    noms = '|'.join(re.escape(f) for f in LOTS[n])
    h = re.sub(r'<link (?:rel="stylesheet" href="/commun/(?:%s)(?:\?v=[^"]*)?"|href="/commun/(?:%s)(?:\?v=[^"]*)?" rel="stylesheet")\s*/?>\n?' % (noms, noms), '', h)
    h = re.sub(r'<link rel="stylesheet" href="/commun/lots/[^"]*">\n?', '', h)
    i = h.rindex('</style>', 0, h.index('</head>')) + 8 if n == 'pages' else h.index('<link rel="icon"')
    if n == 'pages':  # même place que les anciens liens : juste après le premier <style> de la page
        i = h.index('</style>') + 8
    h = h[:i] + '\n<link rel="stylesheet" href="/commun/lots/%s.css?v=%s">' % (n, V[n]) + h[i:]
    h = h.replace('/commun/v24/fonts/InstrumentSans-VF.woff2" as="font"', '/commun/polices/InstrumentSans-VF-web.woff2" as="font"')
    if h != h0: open(R + p, 'w', encoding='utf8').write(h)
k = 0
for l in ('', 'ar/'):
    poser(l + 'index.html', 'accueil-' + ('ar' if l else 'fr'))
    for d in ('metier', 'produits', 'guides'):
        for p in [l + d + '/index.html'] + glob.glob(l + d + '/*/index.html', root_dir=R):
            poser(p, 'pages'); k += 1
print(k, 'pages + 2 accueils', V)
