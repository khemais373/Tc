# Image de la vitrine « Collection Exception » de l'accueil : un éventail de cartes sur fond de nuit
import os
RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
POLICES_CSS = os.environ.get('POLICES_CSS', '/tmp/gen6/polices-ex.css')   # produit par exception_polices.py
import subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
subprocess.run(['sh','/tmp/imp/srv.sh'])
css = open(POLICES_CSS).read()
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width':1500,'height':1200}, device_scale_factor=2)
    pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    pg.goto('http://127.0.0.1:8788/conception/?produit=cartes'); pg.add_style_tag(content=css); pg.wait_for_timeout(2000)
    pg.evaluate("""() => {
      const L = PRODUITS.cartes.designs.filter(d => d.vedette), D = (n) => L.find(d => d.nom === n);
      const carte = (n, face, x, y, rot, w, met) => { const d = D(n), m = met || d.metiers[0], e = {metier:m, couleur:d.teinte, verso:'assorti', sens:'h', champs:{}, logo:null};
        const r = dessin('cartes', d, e, face); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.W} ${r.H}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg);border-radius:4px;box-shadow:0 30px 50px -18px rgba(0,0,0,.75),0 4px 10px rgba(0,0,0,.4)">${r.svg}</svg>`; };
      const scene = document.createElement('div'); scene.id = 'scene';
      scene.style.cssText = 'position:absolute;left:0;top:0;width:1400px;height:1050px;overflow:hidden;background:radial-gradient(110% 90% at 60% 35%,#202838 0%,#0E131D 55%,#080B12 100%)';
      scene.innerHTML = [
        carte('Rayonnement', 'verso', -40, 40, -8, 470),
        carte('Porte bleue', 'recto', 430, -20, 4, 470),
        carte('Nacre', 'verso', 930, 30, -5, 470),
        carte('Carthage', 'recto', 120, 330, 5, 500),
        carte('Nero', 'verso', 640, 300, -3, 500),
        carte('Carrare', 'recto', -60, 650, -4, 470),
        carte('Sceau d’or', 'verso', 420, 640, 3, 520),
        carte('Étoile de zellige', 'verso', 960, 610, 7, 470),
        carte('Armoiries', 'recto', 1000, 330, -6, 430),
      ].join('');
      document.body.innerHTML = ''; document.body.appendChild(scene); }""")
    pg.wait_for_timeout(1200); pg.locator('#scene').screenshot(path='/tmp/gen6/vitrine.png'); br.close()
im = Image.open('/tmp/gen6/vitrine.png').convert('RGB'); print(im.size)
im = im.resize((1400, 1050), Image.LANCZOS); im.save(RACINE + '/images/accueil/collection-exception.webp', 'WEBP', quality=84, method=6)
import os; print(os.path.getsize(RACINE + '/images/accueil/collection-exception.webp')//1024, 'Ko')
