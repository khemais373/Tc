# Images de revue : une rangée par carte (recto, verso, vertical recto, vertical verso), rendue dans le vrai studio
import os
RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
POLICES_CSS = os.environ.get('POLICES_CSS', '/tmp/gen6/polices-ex.css')   # produit par exception_polices.py
import json, subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
subprocess.run(['sh','/tmp/imp/srv.sh'])
css = open(POLICES_CSS).read()
OUT = '/home/claude/revue-exception/img/'
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width':1500, 'height':900}, device_scale_factor=2)
    pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    pg.goto('http://127.0.0.1:8788/conception/?produit=cartes'); pg.add_style_tag(content=css); pg.wait_for_timeout(2000)
    infos = pg.evaluate("""() => PRODUITS.cartes.designs.filter(d => d.vedette).map(d => ({id:d.id, nom:d.nom, fam:d.fam, metiers:d.metiers, teinte:d.teinte}))""")
    json.dump(infos, open('/home/claude/revue-exception/cartes.json', 'w'), ensure_ascii=False)
    for i, c in enumerate(infos):
        pg.evaluate("""(id) => { const d = PRODUITS.cartes.designs.find(x => x.id === id), m = d.metiers[0];
          const r = (face, sens) => { const x = dessin('cartes', d, {metier:m, couleur:d.teinte, verso:'assorti', sens, champs:{}, logo:null}, face);
            const h = sens === 'v' ? 300 : 300*55/85, w = h*x.W/x.H; return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${x.W} ${x.H}" width="${w}" height="${h}" style="border-radius:3px;box-shadow:0 14px 28px -12px rgba(0,0,0,.45),0 2px 5px rgba(0,0,0,.18);flex:none">${x.svg}</svg>`; };
          document.body.innerHTML = `<div id="rg" style="display:flex;gap:26px;align-items:center;padding:28px 30px;background:#EDEAE3;width:max-content">${r('recto','h')}${r('verso','h')}${r('recto','v')}${r('verso','v')}</div>`; }""", c['id'])
        pg.wait_for_timeout(250)
        pg.locator('#rg').screenshot(path='/tmp/gen6/rg.png')
        im = Image.open('/tmp/gen6/rg.png').convert('RGB'); im = im.resize((im.width*2//3, im.height*2//3), Image.LANCZOS)
        im.save(OUT + c['id'] + '.webp', 'WEBP', quality=82, method=6)
    br.close()
import os; print(len(infos), 'cartes', sum(os.path.getsize(OUT + f) for f in os.listdir(OUT))//1024, 'Ko')
