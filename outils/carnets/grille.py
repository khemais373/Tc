"""Grille de prix carnets autocopiants : coût de revient (script devis Technic Compo) × 1,40."""
import json, subprocess, sys, itertools, concurrent.futures as cf
S='/root/.claude/skills/synced/208c0663-1f44-42d6-ac7f-fa96440db371_90e88713-4617-414e-a527-31f74f52516b/devis-technic-compo/scripts'
QC=[50,100,200,300,500,1000]; QN=[50,100,200,300,500,1000,2000]
def run(fmt,plis,li,imp,num,q):
    coul=','.join(['4']+['1']*(plis-1)) if imp=='couleur' else ','.join(['1']*plis)
    a=['python3','devis.py','carnet','--carnets',str(q),'--liasses',str(li),'--plis',str(plis),'--format',fmt,'--couleurs',coul,'--perforation','--papier-prorata','--marge','40','--json']
    if num: a.append('--numerotage')
    r=json.loads(subprocess.run(a,cwd=S,capture_output=True,text=True).stdout)
    return (fmt,plis,li,imp,num,q), r['cout_unitaire'], r['prix_unitaire_ht']
jobs=[(f,p,l,i,n,q) for f in ('a6','a5','a4') for p in (2,3,4) for l in (25,50) for i in ('couleur','noir') for n in (True,False) for q in (QC if i=='couleur' else QN)]
out={}
with cf.ThreadPoolExecutor(8) as ex:
    for k,cu,pu in ex.map(lambda j: run(*j), jobs): out['|'.join(map(str,k))]=(round(cu,4),round(pu,3))
json.dump(out,open('/home/claude/carnets/grille.json','w'),indent=0)
print(len(out))
