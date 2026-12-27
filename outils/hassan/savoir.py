#!/usr/bin/env python3
"""Prépare les connaissances de Hassan (commun/hassan/savoir.json) à partir de la page Tarifs.
À relancer après chaque changement de prix :  python3 outils/hassan/savoir.py
Le programme Cloudflare relit ce fichier tout seul, il n'y a rien à redéployer."""
import re, json, glob, datetime
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from bs4 import BeautifulSoup
R = Path(__file__).resolve().parents[2]
net = lambda t: re.sub(r'\s+', ' ', t.replace('\u202f', ' ').replace('\xa0', ' ')).strip()
def nb(t):
    t = net(t).replace(' ', '').replace(',', '.')
    return float(t) if re.fullmatch(r'\d+(\.\d+)?', t) else None
lignes, carnets = [], []
s = BeautifulSoup((R / 'tarifs/index.html').read_text('utf8'), 'html.parser')
titre = sous = ''
for e in s.find_all(['h2', 'h3', 'table']):
    if e.name == 'h2': titre, sous = net(e.get_text(' ')), ''; continue
    if e.name == 'h3': sous = net(e.get_text(' ')); continue
    tete = [net(x.get_text(' ')) for x in e.find('tr').find_all('th')]
    for tr in e.find_all('tr')[1:]:
        txt, prix = [], {}
        for i, td in enumerate(tr.find_all('td')):
            h = tete[i] if i < len(tete) else ''
            if 'act' in (td.get('class') or []): continue
            for u in td.select('.u'): u.extract()
            v = net(td.get_text(' ')).replace(' prix pour la quantité indiquée en haut de colonne', ''); q = td.get('data-q') or h; n = nb(v.split('/')[0]); qn = nb(q)
            if h in ('Séparément', 'Remise', 'À l\'unité'): continue
            if n is not None and qn: prix[str(int(qn))] = n
            elif n is not None and h.startswith('Prix'): prix['prix'] = n; txt += ['par mois'] if 'mois' in v else []
            elif v and v != '—' and not v.startswith('prix pour'): txt.append(('quantité ' + v) if h == 'Quantité' else v)
        if not prix: continue
        a = tr.select_one('a[href^="/"]')
        carnet = 'Carnets autocopiants' in titre
        nom = ' — '.join(dict.fromkeys(txt))
        if carnet: nom = 'Carnet ' + nom + (' — noir' if 'noir' in sous.lower() or '1 couleur' in sous.lower() else ' — couleur')
        elif re.match(r'\d+ (Packs|Scandar|Papeterie d)', titre): nom = re.sub(r'^\d+ ', '', titre) + ' : ' + (sous + ' — ' if sous else '') + nom
        L = {'nom': nom, 'prix': prix}
        if a: L['lien'] = a['href']
        (carnets if carnet else lignes).append(L)
# La papeterie est listée deux fois dans la page (jusqu'à 3 000, puis jusqu'à 5 000) : on réunit les deux grilles.
def trouve(d): return next(L for L in lignes if L['nom'].startswith(d))
MEME = {'1 couleur': 'En-têtes de lettre', '2 couleurs': '', '4 couleurs': '', 'Cartes de visite quadri': 'Cartes de visite quadri', 'Enveloppes 11 × 22 sans': 'Enveloppes imprimées', 'Enveloppes 11 × 22 avec': 'Enveloppes à fenêtre'}
uni, avant = [], {}
for L in lignes:
    m = re.match(r"Papeterie d'entreprise : (.*)", L['nom'])
    if m:
        k = next((k for k in MEME if m.group(1).startswith(k)), None)
        if k is not None:
            if MEME[k]:
                C = trouve(MEME[k])
                for q, v in L['prix'].items():
                    assert C['prix'].get(q, v) == v, ('prix différents dans la page Tarifs', L, C)
                    C['prix'][q] = v
            continue
        L['nom'] = m.group(1)
    m = re.match(r'(Packs (?:laboratoires|imagerie)) : ([\d +]+) — (.*)', L['nom'])
    if m:                                              # le contenu n'est écrit que sur la première ligne de chaque pack
        c = m.group(3)
        if 'En-têtes' in c or 'en-têtes' in c: avant[m.group(1)] = c.split(' — ')[0]
        else: L['nom'] = f"{m.group(1)} : {m.group(2)} — {avant[m.group(1)]} — {c}"
    if L['nom'].startswith('Packs médecins : Cabinet'): L['nom'] = "Packs médecins : Cabinet — 3 000 ordonnances + 1 000 certificats + 500 fiches patients"
    if L['nom'].startswith('Packs médecins : Complet'): L['nom'] = "Packs médecins : Complet — 3 000 ordonnances + 1 000 certificats + 500 fiches patients + 1 000 cartes de visite quadri"
    if L['nom'].startswith('Pack') and 'lien' not in L: L['lien'] = '/medical/'
    if L['nom'].startswith('Scandar') and 'lien' not in L: L['lien'] = '/scandar/'
    uni.append(L)
for i, L in enumerate(uni): L['id'] = 'L%d' % (i + 1)
for i, L in enumerate(carnets): L['id'] = 'C%d' % (i + 1)
met = {}
DEVANT = {'hotel': ['portecartes', 'accroches', 'bandes', 'chevalets']}   # à proposer en premier pour ce métier
for f in sorted(glob.glob(str(R / 'metier/*/index.html'))):
    t = Path(f).read_text('utf8'); k = Path(f).parent.name
    q = [parse_qs(urlparse(x.replace('&amp;', '&')).query) for x in re.findall(r'href="(/conception/\?[^"]*)"', t)]
    m = [x['metier'][0] for x in q if 'metier' in x]; sp = [x['specialite'][0] for x in q if 'specialite' in x]
    p = list(dict.fromkeys(x['produit'][0] for x in q if 'produit' in x))
    p = DEVANT.get(k, []) + [x for x in p if x not in DEVANT.get(k, [])]
    f = {c: next((x[c][0] for x in q if c in x), '') for c in ('activite', 'fonction', 'activite_ar', 'fonction_ar')}
    if m: met[k] = {'f': {a: b for a, b in f.items() if b}, 'm': max(set(m), key=m.count), 's': sp[0] if sp else '', 'p': p}
gui = sorted(Path(f).parent.name for f in glob.glob(str(R / 'guides/*/index.html')))
o = {'maj': datetime.date.today().isoformat(), 'lignes': uni, 'carnets': carnets, 'metiers': met, 'guides': gui}
(R / 'commun/hassan/savoir.json').write_text(json.dumps(o, ensure_ascii=False, separators=(',', ':')), 'utf8')
print(len(uni), 'lignes ;', len(carnets), 'carnets ;', len(met), 'métiers ;', len(gui), 'guides')
