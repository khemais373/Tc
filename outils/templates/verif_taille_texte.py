import json, sys
from playwright.sync_api import sync_playwright
JS = r"""
async ([pas, tailles]) => {
  const res = {};
  const host = document.createElement('div'); host.style.cssText='position:absolute;left:0;top:0;width:800px;opacity:0;pointer-events:none'; document.body.appendChild(host);
  function mesure(prod, d, face){
    const P = PRODUITS[prod]; const e = {metier:'conseil', champs:{}, logo:null, couleur: P.duo ? '#102A43|#C9A45C' : '#1B3A8A', verso:'assorti', doc:'bl', format:'A5', plis:'2', encre:'quadri', regle:'ligne', numero:'0001', fond:'couleur'};
    if (P.imp && IMPS[prod] && IMPS[prod].defauts) Object.assign(e, IMPS[prod].defauts);
    let r; try { r = dessin(prod, d, e, face); } catch(x) { return {err:String(x).slice(0,80)}; }
    host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.W} ${r.H}" width="800" height="${800*r.H/r.W}">${r.svg}</svg>`;
    const svg = host.firstChild, sb = svg.getBoundingClientRect();
    const B = [...svg.querySelectorAll('text')].filter(t => !t.closest('.emplacement-logo') && !t.closest('.repere') && !t.closest('defs') && t.textContent.trim()).map(t => t.getBoundingClientRect()).filter(b => b.width>0.5);
    let chev = 0, hors = 0;
    for (let i=0;i<B.length;i++){ const a=B[i];
      if (a.left < sb.left-1 || a.right > sb.right+1 || a.top < sb.top-1 || a.bottom > sb.bottom+1) hors++;
      for (let j=i+1;j<B.length;j++){ const b=B[j];
        const w=Math.min(a.right,b.right)-Math.max(a.left,b.left), h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
        if (w>0 && h>0) { const s=Math.min(a.width*a.height,b.width*b.height); if (w*h > 0.25*s) chev++; } } }
    return {chev, hors};
  }
  for (const prod of Object.keys(PRODUITS)) {
    const D = PRODUITS[prod].designs || []; res[prod] = {n:0, pires:{}};
    for (let k=0;k<D.length;k+= (['cartes','entetes','enveloppes'].includes(prod) ? 1 : pas)) {
      const d = D[k]; res[prod].n++;
      const base = (memo.taille = 1, mesure(prod, d));
      for (const t of tailles) { memo.taille = t; const m = mesure(prod, d);
        if (m.err) { (res[prod].err ||= []).push(d.id); continue; }
        const nouv = (m.chev - base.chev) + (m.hors - base.hors);
        if (nouv > 0) (res[prod].pires[t] ||= []).push(d.id + ':' + nouv); }
    }
    memo.taille = 1;
  }
  return res;
}"""
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1200,'height':900})
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2500)
    r=pg.evaluate(JS,[int(sys.argv[1]) if len(sys.argv)>1 else 5,[1.2,1.4]])
    b.close()
json.dump(r,open('/tmp/taille/res.json','w'),ensure_ascii=False)
for k,v in r.items():
    print(f"{k:14s} n={v['n']:4d}  +15%: {len(v['pires'].get('1.2',[])):3d}  +30%: {len(v['pires'].get('1.4',[])):3d}  err={len(v.get('err',[]))}")
