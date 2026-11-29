"""Captures des modèles du studio pour les pages métier : images/metiers/<famille>-<produit>.webp
Usage : python3 apercus_metiers.py http://127.0.0.1:8788"""
import asyncio, sys, os, io
from PIL import Image
from playwright.async_api import async_playwright
ici = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ici)
from metiers_data import FAMILLES
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8788'
dest = os.path.join(ici, '..', '..', 'images', 'metiers'); os.makedirs(dest, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width":1400,"height":1000}, device_scale_factor=1.5)
        await pg.goto(BASE + '/conception/')
        for cle, f in FAMILLES.items():
            logo = await pg.evaluate("(m)=>{const l=LOGOS.find(x=>x.metier===m&&x.style==='picto')||LOGOS.find(x=>x.metier===m);return 'base:'+l.id+':seul'}", cle)
            for prod in f['produits'][:4]:
                await pg.evaluate("(l)=>localStorage.setItem('tc-conception-v1', JSON.stringify({champs:{}, logo:l}))", logo)
                await pg.goto(f"{BASE}/conception/?metier={cle}&produit={prod}#catalogue"); await pg.wait_for_timeout(1500)
                tuiles = pg.locator('.tuile:not(.speciale)')
                if await tuiles.count() == 0: print('aucun modèle', cle, prod); continue
                await tuiles.first.click(); await pg.wait_for_timeout(1800)
                png = await pg.locator('#scene').screenshot()
                im = Image.open(io.BytesIO(png)).convert('RGB'); im.thumbnail((960, 960))
                im.save(os.path.join(dest, f"{f['slug']}-{prod}.webp"), 'WEBP', quality=78, method=6)
                print(f['slug'], prod, im.size)
        await b.close()
asyncio.run(main())
