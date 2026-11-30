import os
RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
POLICES_CSS = os.environ.get('POLICES_CSS', '/tmp/gen6/polices-ex.css')   # produit par exception_polices.py
import json
from playwright.sync_api import sync_playwright
css=open(POLICES_CSS).read()
V={'Bodoni Moda':['400','500','600','i400','i500'],'Italiana':['400'],'Poiret One':['400'],'Tenor Sans':['400'],'Pinyon Script':['400'],'Gilda Display':['400'],'Marcellus':['400'],
 'Cormorant Garamond':['300','400','500','600','i400','i500'],'Cinzel':['400','600'],'Montserrat':['300','400','500','600'],'Playfair Display':['400','i400','600'],'Raleway':['300']}
CH="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,-'@&+/:()"
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.set_content('<style>'+css+'</style><svg id=s width=4000 height=200></svg>')
    r=pg.evaluate("""async ([V,CH])=>{ for (const [f,ws] of Object.entries(V)) for (const w of ws) { const it=w[0]==='i', ww=w.replace('i',''); try { await document.fonts.load(`${it?'italic':'normal'} ${ww} 100px '${f}'`, 'Abc'); } catch(e){} } await document.fonts.ready;
      const s=document.getElementById('s'); const out={};
      for (const [f,ws] of Object.entries(V)) { out[f]={}; for (const w of ws) { const it=w[0]==='i', ww=w.replace('i','');
        const m=(t)=>{ const e=document.createElementNS('http://www.w3.org/2000/svg','text'); e.setAttribute('font-family',`'${f}'`); e.setAttribute('font-size','1000'); e.setAttribute('font-weight',ww); e.setAttribute('font-style',it?'italic':'normal'); e.setAttribute('style','white-space:pre'); e.textContent=t; s.appendChild(e); const L=e.getComputedTextLength(); e.remove(); return L; };
        out[f][w] = [...CH].map(ch => Math.round(m('H'+ch+'H') - m('HH'))); } }
      return out; }""",[V,CH])
    b.close()
def b36(n):
    n=max(0,min(1295,n)); d='0123456789abcdefghijklmnopqrstuvwxyz'; return d[n//36]+d[n%36]
js={f:{w:''.join(b36(x) for x in arr) for w,arr in ws.items()} for f,ws in r.items()}
open('/tmp/gen6/chasses.json','w').write(json.dumps(js,separators=(',',':')))
print(len(json.dumps(js,separators=(',',':'))), 'octets'); print(r['Italiana']['400'][:26])
