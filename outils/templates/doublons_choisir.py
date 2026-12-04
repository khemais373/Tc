import numpy as np, json, sys
S = np.load('/tmp/gen6/S.npy'); meta = json.load(open('/tmp/gen6/vign.json'))
seuil = float(sys.argv[1]) if len(sys.argv) > 1 else .88
RANG = ['exception', 'luxe', 'signature', 'sante', 'prestige', 'geo', 'formes', 'moderne', 'creatif', 'couleur', 'simple', 'identite']
ordre = sorted(range(len(meta)), key=lambda i: (RANG.index(meta[i][1]) if meta[i][1] in RANG else -1, i))
gardes, masques = [], {}
for i in ordre:
    if meta[i][1] in ('eco', 'exception'): gardes.append(i); continue
    proches = [k for k in gardes if S[i, k] >= seuil]
    if proches: masques[i] = max(proches, key=lambda k: S[i, k])
    else: gardes.append(i)
from collections import Counter
tot = Counter(m[1] for m in meta); mq = Counter(meta[i][1] for i in masques)
print('seuil', seuil, 'gardés', len(gardes), 'masqués', len(masques))
for st in tot: print(f'  {st:10s} {tot[st]:4d} -> {tot[st]-mq[st]:4d}')
json.dump({meta[i][0][1:]: meta[k][0][1:] for i, k in masques.items()}, open('/tmp/gen6/masques.json', 'w'))
