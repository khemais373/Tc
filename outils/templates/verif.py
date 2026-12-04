import json
from playwright.sync_api import sync_playwright
R=json.load(open('/tmp/gen/rendus.json')); keep=[x['moteur'] for x in json.load(open('/home/claude/revue-templates/templates.json'))]
S=[r for r in R if r['id'] in keep]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(1500)
    res=pg.evaluate("""(S)=>S.map(r=>{ const h=document.createElement('div'); h.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="850">${r.svg}</svg>`; document.body.appendChild(h);
      const sv=h.firstChild, sb=sv.getBoundingClientRect(), k=850/85; const T=[...sv.querySelectorAll('text')].filter(t=>t.textContent.trim()&&!t.closest('.emplacement-logo'));
      const B=T.map(t=>t.getBoundingClientRect()); const pb=[];
      B.forEach((a,i)=>{ const ml=(a.left-sb.left)/k, mr=(sb.right-a.right)/k; if(ml<3.5||mr<3.5||(a.top-sb.top)/k<2.5||(sb.bottom-a.bottom)/k<2.5) pb.push('bord:'+T[i].textContent.slice(0,20)+' '+Math.min(ml,mr).toFixed(1));
        for(let j=i+1;j<B.length;j++){const b=B[j]; const w=Math.min(a.right,b.right)-Math.max(a.left,b.left), hh=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(w>0&&hh>0&&w*hh>0.2*Math.min(a.width*a.height,b.width*b.height)) pb.push(T[i].textContent.slice(0,15)+'<>'+T[j].textContent.slice(0,15));}});
      h.remove(); return [r.id,pb]; }).filter(x=>x[1].length)""",S)
    b.close()
for x in res: print(x)
print('vérifiés',len(S))
