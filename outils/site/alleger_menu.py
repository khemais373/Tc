"""Allège la navigation (29/11/2026) : plus de liens vers Sociétés, Scandar Hôtel ni la page Scandar interne.
Un seul lien Scandar, vers https://scandar.tn/. Les pages restent en ligne (anciens liens et QR imprimés). Idempotent."""
import os, re
racine = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
PAGES = ['index.html', 'medical/index.html', 'tarifs/index.html', 'conception/index.html', 'partenaires/index.html', 'merci/index.html',
         'imagerie/index.html', 'laboratoires/index.html', 'societes/index.html', 'scandar/index.html', 'scandar/commander/index.html']
EXT = 'href="https://scandar.tn/" target="_blank" rel="noopener"'
for p in PAGES:
    f = os.path.join(racine, p); s = avant = open(f).read()
    # liens simples (barres de navigation, menu mobile, pieds de page) vers Sociétés et Scandar Hôtel : supprimés
    s = re.sub(r'[ \t]*<li><a href="/societes/"[^>]*>[^<]*</a></li>\n?', '', s)
    s = re.sub(r'[ \t]*<a href="/societes/"[^>]*>Sociétés</a>\n?', '', s)
    s = re.sub(r'[ \t]*<a href="/scandar/commander/"[^>]*>Scandar Hôtel</a>\n?', '', s)
    # tuile « Sociétés » de l'accueil
    s = re.sub(r'\s*<a class="esp reveal" href="/societes/">.*?</a>', '', s, flags=re.S)
    # tous les liens vers la page Scandar interne → scandar.tn (nouvel onglet)
    s = re.sub(r'href="/scandar/"(?: target="_blank")?(?: rel="noopener")?(?: class="on")?', EXT, s)
    s = s.replace(EXT + ' target="_blank" rel="noopener"', EXT)
    if s != avant: open(f, 'w').write(s); print('allégé', p)
# cinq tuiles « Nos espaces » sur une ligne en grand écran
f = os.path.join(racine, 'index.html'); s = open(f).read()
regle = '@media(min-width:1100px){.espaces-g{grid-template-columns:repeat(5,minmax(0,1fr))}}'
if regle not in s:
    s = s.replace('.espaces-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:22px}',
                  '.espaces-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:22px}\n' + regle, 1)
    open(f, 'w').write(s)
