import json, numpy as np
from PIL import Image, ImageDraw
R=[x for x in json.load(open('masques.json')) if 'f' in x]
def arr(k): return np.array([[int(c) for c in x[k]] for x in R],dtype=float).reshape(-1,110,170)
F,T=arr('f'),arr('t'); n=len(R)
def soft(M): return M.reshape(-1,22,5,34,5).mean(axis=(2,4))
def dist(S):
    D=np.zeros((n,n))
    for i in range(n):
        a=S[i]; D[i]=np.abs(S-a).sum(axis=(1,2))/(np.maximum(S,a).sum(axis=(1,2))+1e-9)
    return D
D=0.5*dist(soft(F))+0.5*dist(soft(T)); np.save('D2.npy',D)
def compter(t):
    keep=[]
    for i in range(n):
        if all(D[i,k]>=t for k in keep): keep.append(i)
    return keep
res={}
for t in (0.15,0.2,0.25,0.3,0.35,0.4):
    k=compter(t); by={}
    for i in k: by[R[i]['style']]=by.get(R[i]['style'],0)+1
    res[t]=(len(k),by); print(t,len(k),by)
json.dump({str(k):v for k,v in res.items()},open('comptes.json','w'))
iu=np.triu_indices(n,1); d=D[iu]; rng=np.random.default_rng(3)
def vign(i):
    a=np.ones((110,170,3))*255; a[F[i]>0]=[150,150,150]; a[T[i]>0]=[0,0,0]
    return Image.fromarray(a.astype('uint8'))
bands=((0,.15),(.15,.2),(.2,.25),(.25,.3),(.3,.35),(.35,.45))
W=4*(2*176+20)+90; H=len(bands)*125
im=Image.new('RGB',(W,H),'white'); dr=ImageDraw.Draw(im)
for r,(lo,hi) in enumerate(bands):
    sel=np.where((d>=lo)&(d<hi))[0]; dr.text((5,r*125+50),f"{lo:.2f}-{hi:.2f}\n({len(sel)})",fill='black')
    for c,x in enumerate(rng.choice(sel,min(4,len(sel)),replace=False) if len(sel) else []):
        i,j=iu[0][x],iu[1][x]; X=90+c*(2*176+20); Y=r*125+3
        im.paste(vign(i),(X,Y)); im.paste(vign(j),(X+176,Y)); dr.text((X,Y+112),f"{R[i]['id']} / {R[j]['id']}  {D[i,j]:.2f}",fill='red')
im.save('calibrage2.png')
