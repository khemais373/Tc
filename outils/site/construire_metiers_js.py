import json, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from metiers_data import FAMILLES, SPECIALITES
racine = os.path.join(os.path.dirname(__file__), '..', '..')
fam = [dict(cle=k, slug=v['slug'], fr=v['fr'], ar=v['ar'], picto=v['picto'], mots=' '.join(s['fr'] for s in SPECIALITES if s['famille']==k)) for k, v in FAMILLES.items()]
spe = [dict(slug=s['slug'], famille=s['famille'], fr=s['fr'], ar=s['ar'], picto=s['picto'], mots=s['mots']) for s in SPECIALITES]
js = '/* Généré par outils/site/construire_metiers_js.py — ne pas modifier à la main */\nwindow.TC_METIERS = ' + json.dumps(dict(familles=fam, specialites=spe), ensure_ascii=False, separators=(',',':')) + ';\n'
open(os.path.join(racine, 'commun', 'metiers.js'), 'w').write(js); print(len(js))
