# Vérifie : textes qui se chevauchent, marges, et textes posés sur une forme colorée (sauf texte blanc voulu)
import json, sys
from playwright.sync_api import sync_playwright
R=json.load(open(sys.argv[1])); css=open('/tmp/polices/polices64.css').read()
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(1200)
    pg.add_style_tag(content=css); pg.evaluate('document.fonts.ready')
    res=pg.evaluate("""async (R)=>{ const out=[]; for(const r of R){ const h=document.createElement('div'); h.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="850" height="550">${r.svg}</svg>`; document.body.appendChild(h);
      const sv=h.firstChild, sb=sv.getBoundingClientRect(), k=10; const T=[...sv.querySelectorAll('text')].filter(t=>t.textContent.trim()&&!t.closest('.emplacement-logo'));
      const B=T.map(t=>t.getBoundingClientRect()); const pb=[];
      B.forEach((a,i)=>{ const ml=(a.left-sb.left)/k, mr=(sb.right-a.right)/k, mt=(a.top-sb.top)/k, mb=(sb.bottom-a.bottom)/k; if(Math.min(ml,mr)<3.4||Math.min(mt,mb)<2.2) pb.push('bord:'+T[i].textContent.slice(0,18)+' '+Math.min(ml,mr,mt,mb).toFixed(1));
        for(let j=i+1;j<B.length;j++){const c=B[j]; const w=Math.min(a.right,c.right)-Math.max(a.left,c.left), hh=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top); if(w>0&&hh>0&&w*hh>0.15*Math.min(a.width*a.height,c.width*c.height)) pb.push(T[i].textContent.slice(0,14)+'<>'+T[j].textContent.slice(0,14));}});
      // fond sous chaque texte (sans les textes)
      const clone=sv.cloneNode(true); clone.querySelectorAll('text').forEach(t=>t.remove());
      const img=new Image(); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(clone)); await img.decode();
      const cv=document.createElement('canvas'); cv.width=850; cv.height=550; const g=cv.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,850,550); g.drawImage(img,0,0,850,550);
      T.forEach((t,i)=>{ const fill=(t.getAttribute('fill')||'').toLowerCase(); if(fill.startsWith('#fff')) return; const a=B[i]; const x=Math.max(0,a.left-sb.left), y=Math.max(0,a.top-sb.top+a.height*0.25), w=Math.min(850-x,a.width), hh=Math.max(1,a.height*0.5);
        const d=g.getImageData(x,y,Math.max(1,w),hh).data; let n=0,tot=0; for(let q=0;q<d.length;q+=16){ tot++; if(d[q]<235||d[q+1]<235||d[q+2]<235) n++; } if(tot && n/tot>0.10) pb.push('sur forme:'+t.textContent.slice(0,18)+' '+(100*n/tot).toFixed(0)+'%'); });
      h.remove(); if(pb.length) out.push([r.id,pb]); } return out; }""",R)
    b.close()
for x in res: print(x)
print('vérifiés',len(R),'avec problème',len(res))
