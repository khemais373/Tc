"""Écrit sitemap.xml : pages principales, pages métier, en français et en arabe (avec hreflang)."""
import os, sys
ici = os.path.dirname(os.path.abspath(__file__)); racine = os.path.normpath(os.path.join(ici, '..', '..')); sys.path.insert(0, ici)
from metiers_data import FAMILLES, SPECIALITES
SITE = 'https://techniccompo.tn'
pages = [('/', '1.0'), ('/medical/', '0.9'), ('/societes/', '0.9'), ('/scandar/', '0.9'), ('/scandar/commander/', '0.8'), ('/tarifs/', '0.9'), ('/conception/', '0.9'), ('/metier/', '0.9')]
pages += [(f'/metier/{f["slug"]}/', '0.8') for f in FAMILLES.values()]
pages += [(f'/metier/{s["slug"]}/', '0.7') for s in SPECIALITES if s['slug'] != FAMILLES[s['famille']]['slug']]
lignes = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for chemin, prio in pages:
    alt = f'<xhtml:link rel="alternate" hreflang="fr" href="{SITE}{chemin}"/><xhtml:link rel="alternate" hreflang="ar" href="{SITE}/ar{chemin}"/>'
    for url in (SITE + chemin, SITE + '/ar' + chemin):
        lignes.append(f'  <url><loc>{url}</loc><priority>{prio}</priority>{alt}</url>')
lignes.append('</urlset>')
open(os.path.join(racine, 'sitemap.xml'), 'w').write('\n'.join(lignes) + '\n')
print(len(pages) * 2, 'adresses')
