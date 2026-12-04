import subprocess, json, base64, io, numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
subprocess.run(['sh','/tmp/imp/srv.sh'])
imgs, meta = [], []
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page()
    pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    pg.goto('http://127.0.0.1:8788/conception/?produit=cartes'); pg.wait_for_timeout(1500)
    n = pg.evaluate("PRODUITS.cartes.designs.length")
    for a in range(0, n, 100):
        r = pg.evaluate("""async ([a]) => { const out = [], W = 204, H = 132;
          for (const d of PRODUITS.cartes.designs.slice(a, a + 100)) {
            const x = dessin('cartes', d, {metier:'conseil', couleur:'#1A2238|#B08D57', verso:'assorti', sens:'h', champs:{}, logo:null}, 'recto');
            const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(enSvg(x, 1));
            try { await im.decode(); } catch(e) {}
            const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0,0,W,H); c.drawImage(im, 0, 0, W, H);
            out.push([d.id, d.style, d.nom, cv.toDataURL('image/png')]); }
          return out; }""", [a])
        for i, s, nm, u in r:
            meta.append([i, s, nm]); imgs.append(np.array(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')))
    br.close()
np.save('/tmp/gen6/vignc.npy', np.stack(imgs)); json.dump(meta, open('/tmp/gen6/vign.json', 'w'), ensure_ascii=False); print(len(imgs))
