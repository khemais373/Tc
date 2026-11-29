"""Assemble le dictionnaire FR → AR à partir des lots de traduction (outils/site/traductions)."""
import json, os, glob, re
ici = os.path.dirname(os.path.abspath(__file__)); T = os.path.join(ici, 'traductions')
TAG = re.compile(r'\[/?\d+\]|\[br\]')
def charger():
    items = json.load(open(os.path.join(T, '_items.json')))
    D, M = {}, {}
    def ajouter(fr, ar):
        if fr == ar and not TAG.search(fr) and not re.search(r'[A-Za-zÀ-ÿ]{2}', fr): return
        cible = M if '#' in ''.join(p for j, p in enumerate(re.split(r'(\[/?\d+\]|\[br\])', fr)) if j % 2 == 0) else D
        cible[fr] = ar
    for f in sorted(glob.glob(os.path.join(T, 't*.json'))):
        for i, ar in json.load(open(f)).items(): ajouter(items[int(i)][1], ar)
    for f in sorted(glob.glob(os.path.join(T, 'x_*.json'))):
        for fr, ar in json.load(open(f)).items(): ajouter(fr, ar)
    for fr, ar in zip(json.load(open(os.path.join(T, '_modeles2.json'))), json.load(open(os.path.join(T, 'm2.json')))): ajouter(fr, ar)
    return D, M
def verifier(D, M):
    """Les balises [n] et le nombre de # doivent correspondre."""
    pb = []
    for dico in (D, M):
        for fr, ar in dico.items():
            if sorted(TAG.findall(fr)) != sorted(TAG.findall(ar)): pb.append(('balises', fr, ar))
            if dico is M and fr.count('#') != ar.count('#'): pb.append(('#', fr, ar))
    return pb
if __name__ == '__main__':
    D, M = charger(); pb = verifier(D, M)
    print(len(D), 'exacts', len(M), 'modèles', len(pb), 'problèmes')
    for p in pb[:30]: print(p)
