import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2000)
    pg.add_script_tag(path='/home/claude/khemais373/tc/outils/templates/moteur_premium.js'); pg.add_script_tag(path='/tmp/gen/silh.js')
    r=pg.evaluate("""async()=>{ const f=textes('conseil',{},null); memo.taille=1; ECH_TEXTE=1; const out=[];
      for(const t of MOTEUR_PREMIUM.T){ let svg; try{ svg=t.dessin(f,'#1B3A8A','#B08D57'); }catch(e){ out.push({id:t.id,err:String(e)}); continue; } const m=await SILH(svg,CW,CH); out.push({id:t.id, fam:t.fam, f:m.formes, t:m.textes}); } return out; }""")
    print('erreurs page', errs[:3]); b.close()
json.dump(r,open('/tmp/gen2/premium_masques.json','w')); print(len(r), [x for x in r if 'err' in x])
