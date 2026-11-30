import json, numpy as np, collections, sys
T=float(sys.argv[1]) if len(sys.argv)>1 else 0.40
def sm(s): return np.array([int(c) for c in s],float).reshape(110,170).reshape(22,5,34,5).mean(axis=(1,3)).ravel()
EX=[x for x in json.load(open('/tmp/sil/masques.json')) if 'f' in x]
C1={x['id']:x for x in json.load(open('/tmp/gen/combos.json'))}
L1=[C1[t['moteur']] for t in json.load(open('/home/claude/revue-templates/templates.json'))]
P2={x['id']:x for x in json.load(open('/tmp/gen2/premium_masques.json'))}
L2=[P2[i] for i in json.load(open('/tmp/gen2/final.json'))]
G=json.load(open('/tmp/gen3/masques.json'))
ref=EX+L1+L2; nr=len(ref)
A=np.array([sm(x['f']) for x in ref+G]); B=np.array([sm(x['t']) for x in ref+G])
def d(i,idx):
    a=A[idx];b=B[idx]
    return .5*np.abs(a-A[i]).sum(1)/(np.maximum(a,A[i]).sum(1)+1e-9)+.5*np.abs(b-B[i]).sum(1)/(np.maximum(b,B[i]).sum(1)+1e-9)
keep=[]
for i in range(nr):
    if not keep or d(i,np.array(keep)).min()>=T: keep.append(i)
print('référence', len(keep))
par=collections.OrderedDict()
def cle(i):
    p=i.split('+'); return p[0] if p[0].startswith('compo:') else p[0]+'|'+p[2]
# compositions libres d'abord (plus variées), puis les tuiles
G_ordre=sorted(range(len(G)), key=lambda j: 0 if G[j]['id'].startswith('compo:') else 1)
for j in G_ordre: par.setdefault(cle(G[j]['id']),[]).append(nr+j)
pris=[]
while True:
    aj=False
    for k,l in par.items():
        while l:
            i=l.pop(0)
            if d(i,np.array(keep)).min()>=T: keep.append(i); pris.append(G[i-nr]['id']); aj=True; break
    if not aj: break
print('nouveaux', len(pris)); print(collections.Counter(x.split('+')[0] for x in pris))
json.dump(pris,open('/tmp/gen3/pris.json','w'))
