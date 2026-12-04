import json, numpy as np
def sm(s): return np.array([int(c) for c in s],float).reshape(110,170).reshape(22,5,34,5).mean(axis=(1,3)).ravel()
EX=[x for x in json.load(open('/tmp/sil/masques.json')) if 'f' in x]
C={x['id']:x for x in json.load(open('/tmp/gen/combos.json'))}
L1=[C[t['moteur']] for t in json.load(open('/home/claude/revue-templates/templates.json'))]
P=json.load(open('/tmp/gen2/premium_masques.json'))
ref=EX+L1
A=np.array([sm(x['f']) for x in ref+P]); B=np.array([sm(x['t']) for x in ref+P])
def d(i,idx):
    a=A[idx];b=B[idx]
    return .5*np.abs(a-A[i]).sum(1)/(np.maximum(a,A[i]).sum(1)+1e-9)+.5*np.abs(b-B[i]).sum(1)/(np.maximum(b,B[i]).sum(1)+1e-9)
nr=len(ref); T=0.40
# référence : 101 existants distincts + 50 du lot 1
keep=[]
for i in range(nr):
    if not keep or d(i,np.array(keep)).min()>=T: keep.append(i)
print('référence distincte', len(keep))
res=[]
for j,p in enumerate(P):
    i=nr+j; dm=d(i,np.array(keep)); k=int(np.argmin(dm))
    q=keep[k]; near = ('existant '+EX[q]['id']) if q<len(EX) else (('lot1 '+L1[q-len(EX)]['id']) if q<nr else ('premium '+P[q-nr]['id']))
    ok = dm.min()>=T
    res.append((p['id'],round(float(dm.min()),3),near,ok))
    if ok: keep.append(i)
for r in res: print(r)
print('passent', sum(r[3] for r in res))
json.dump([r[0] for r in res if r[3]],open('/tmp/gen2/passent.json','w'))
