import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2000)
    pg.add_script_tag(path='/home/claude/khemais373/tc/outils/templates/moteur.js'); pg.add_script_tag(path='/tmp/gen/silh.js')
    r=pg.evaluate("""async()=>{ const f=textes('conseil',{},null); f.teinte='#1B3A8A|#B08D57'; memo.taille=1; ECH_TEXTE=1;
      const out=[]; for(const cmb of MOTEUR.combinaisons()){ const svg=MOTEUR.dessiner(cmb,f,'#1B3A8A','#B08D57'); const m=await SILH(svg,CW,CH); out.push({id:cmb.id, fam:cmb.d.fam, f:m.formes, t:m.textes}); } return out; }""")
    b.close()
json.dump(r,open('/tmp/gen/combos.json','w')); print(len(r))
