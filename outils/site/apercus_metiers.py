"""Captures des modèles du studio pour les pages métier : images/metiers/<famille>-<produit>[-<document>].webp
Usage : python3 apercus_metiers.py [http://127.0.0.1:8788]  → ne capture que les images manquantes."""
import asyncio, sys, os, io
from PIL import Image
from playwright.async_api import async_playwright
ici = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ici)
from metiers_data import FAMILLES, SPECIALITES
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8788'
dest = os.path.join(ici, '..', '..', 'images', 'metiers'); os.makedirs(dest, exist_ok=True)
def besoins():
    pages = [(k, f['produits'], f['carnets']) for k, f in FAMILLES.items()] + [(s['famille'], s['produits'], s['carnets']) for s in SPECIALITES]
    res = set()
    for k, prods, docs in pages:
        for p in prods[:4]:
            doc = docs[0] if p == 'carnets' and docs else ''
            res.add((k, p, doc, f"{FAMILLES[k]['slug']}-{p}" + (f'-{doc}' if doc else '')))
    return sorted(x for x in res if not os.path.exists(os.path.join(dest, x[3] + '.webp')))
async def main():
    a_faire = besoins(); print(len(a_faire), 'captures')
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        pg = await b.new_page(viewport={"width":1400,"height":1000}, device_scale_factor=1.5)
        await pg.add_init_script("for (const k of ['conception','studio']) localStorage.setItem('tc-visite:'+k,'1')")
        await pg.goto(BASE + '/conception/')
        for cle, prod, doc, nom in a_faire:
            logo = await pg.evaluate("(m)=>{const l=LOGOS.find(x=>x.metier===m&&x.style==='picto')||LOGOS.find(x=>x.metier===m);return 'base:'+l.id+':seul'}", cle)
            await pg.evaluate("(l)=>localStorage.setItem('tc-conception-v1', JSON.stringify({champs:{}, logo:l}))", logo)
            await pg.goto(f"{BASE}/conception/?metier={cle}&produit={prod}" + (f"&doc={doc}" if doc else '') + "#catalogue"); await pg.wait_for_timeout(1400)
            t = pg.locator('.tuile:not(.speciale)')
            if await t.count() == 0: print('aucun modèle', nom); continue
            await t.first.click(); await pg.wait_for_timeout(1700)
            im = Image.open(io.BytesIO(await pg.locator('#scene').screenshot())).convert('RGB'); im.thumbnail((960, 960))
            im.save(os.path.join(dest, nom + '.webp'), 'WEBP', quality=78, method=6); print(nom, im.size)
        await b.close()
asyncio.run(main())
