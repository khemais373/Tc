import json, numpy as np, collections
def sm(s): return np.array([int(c) for c in s],float).reshape(110,170).reshape(22,5,34,5).mean(axis=(1,3)).ravel()
EX=[x for x in json.load(open('/tmp/sil/masques.json')) if 'f' in x]
C=json.load(open('/tmp/gen/combos.json'))
A=np.array([sm(x['f']) for x in EX+C]); B=np.array([sm(x['t']) for x in EX+C])
def d(i,idx):
    a=A[idx];b=B[idx]
    return .5*np.abs(a-A[i]).sum(1)/(np.maximum(a,A[i]).sum(1)+1e-9)+.5*np.abs(b-B[i]).sum(1)/(np.maximum(b,B[i]).sum(1)+1e-9)
ne=len(EX); T=0.40
# existants distincts d'abord
keep=[]
for i in range(ne):
    if not keep or d(i,np.array(keep)).min()>=T: keep.append(i)
base=len(keep)
# tour de rôle par découpage pour varier
par=collections.OrderedDict()
for j,c in enumerate(C): par.setdefault(c['id'].split('+')[0],[]).append(ne+j)
pris=[]; tour=0
while True:
    ajout=False
    for k,l in par.items():
        while l:
            i=l.pop(0)
            if d(i,np.array(keep)).min()>=T: keep.append(i); pris.append(C[i-ne]['id']); ajout=True; break
    if not ajout: break
print('existants', base, 'nouveaux', len(pris))
print(collections.Counter(x.split('+')[0] for x in pris))
json.dump(pris,open('/tmp/gen/pris.json','w'))
