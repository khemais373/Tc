#!/usr/bin/env python3
"""Recopie le moteur de la collection « Exception » (outils/templates/moteur_exception.js) dans le studio
(conception/index.html), entre les repères /* <<EXCEPTION */ et /* EXCEPTION>> */.
La source fait foi : modifier moteur_exception.js, puis relancer ce script depuis la racine du site."""
import pathlib, re, sys

RACINE = pathlib.Path(__file__).resolve().parents[2]
PAGE = RACINE / 'conception' / 'index.html'
SOURCE = RACINE / 'outils' / 'templates' / 'moteur_exception.js'
DEBUT, FIN = '/* <<EXCEPTION */', '/* EXCEPTION>> */'

page, moteur = PAGE.read_text(encoding='utf-8'), SOURCE.read_text(encoding='utf-8').rstrip() + '\n'
bloc = f'{DEBUT}\n{moteur}{FIN}'
if DEBUT in page:
    page = re.sub(re.escape(DEBUT) + r'.*?' + re.escape(FIN), lambda m: bloc, page, count=1, flags=re.S)
else:   # première fois : juste après le moteur premium
    ancre = 'window.MOTEUR_PREMIUM = {T};\n})();\n'
    if ancre not in page:
        sys.exit('ancre introuvable : ' + ancre)
    page = page.replace(ancre, ancre + '\n' + bloc + '\n', 1)
PAGE.write_text(page, encoding='utf-8')
print('moteur Exception inséré :', len(moteur), 'signes')
