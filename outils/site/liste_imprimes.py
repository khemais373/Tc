"""Écrit la liste des imprimés utiles par métier (Markdown), à partir de metiers_data.py."""
import os, sys
ici = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ici)
from metiers_data import FAMILLES, SPECIALITES, PRODUITS, DOCS_CARNETS
NOMS = {k: v[0] for k, v in PRODUITS.items()}
def ligne(s):
    prods = [NOMS[p] for p in s['produits'] if p != 'carnets']
    carnets = ', '.join(DOCS_CARNETS[d][0].lower() if i else DOCS_CARNETS[d][0] for i, d in enumerate(s['carnets'])) or '—'
    aussi = ' ; '.join(s['autres']) or '—'
    return f"| {s['fr']} | {', '.join(prods)} | {carnets} | {aussi} |"
out = ['# Imprimés utiles par métier', '',
       'Liste établie le 29/11/2026 pour le site techniccompo.tn : chaque page métier et le studio ne proposent plus que ces imprimés.',
       'Dans le studio, le bouton « Tous les produits » donne toujours accès au catalogue complet.', '',
       '**Règles suivies**',
       '- Ordonnances, certificats et fiches patients : seulement pour ceux qui consultent et signent (médecins, dentistes, vétérinaires, clinique). Pas pour une pharmacie, un opticien, un laboratoire ou un centre de radiologie. Le kiné, l’infirmier et la sage-femme gardent les fiches de suivi, sans ordonnance ni certificat.',
       '- Avocats, notaires, huissiers, bureaux : papeterie de cabinet (en-têtes, enveloppes, chemises à rabat, cartes, blocs-notes) et reçus d’honoraires. Jamais d’ordonnance.',
       '- Carnets autocopiants : toujours avec le document qui correspond au métier. Trois nouveaux documents ont été ajoutés au studio : **ordre de réparation** (garages, carrosseries), **bon d’intervention** (électriciens, plombiers, informatique, téléphonie, bâtiment), **bon de commande en salle** (restaurants, cafés, fast-foods : table, couverts, serveur).',
       '- « Aussi chez Technic Compo » : imprimés hors studio, à proposer au devis (QR Scandar, pochettes d’imagerie, sous-main calendrier, dépliants…).', '']
for k, f in FAMILLES.items():
    out += [f"## {f['fr']}", '', f"Imprimés de la famille : {', '.join(NOMS[p] for p in f['produits'])}.", '',
            '| Métier | Imprimés conseillés | Carnets autocopiants | Aussi chez Technic Compo |', '|---|---|---|---|']
    out += [ligne(s) for s in SPECIALITES if s['famille'] == k] + ['']
open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/IMPRIMES_PAR_METIER.md', 'w').write('\n'.join(out) + '\n'); print('ok')
