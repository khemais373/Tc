# Contrôle automatique de la collection Exception :
# débords (zone sûre 3,5 mm), chevauchements de textes, texte trop resserré, contraste réel (fond rendu sans texte)
# usage : python3 verif.py [teintes séparées par ,] [tailles] [stress 0/1]
import os
RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
POLICES_CSS = os.environ.get('POLICES_CSS', '/tmp/gen6/polices-ex.css')   # produit par exception_polices.py
import sys, json, subprocess
from playwright.sync_api import sync_playwright
subprocess.run(['sh','/tmp/imp/srv.sh'])
teintes = sys.argv[1].split(',') if len(sys.argv) > 1 and sys.argv[1] != '-' else [None]
tailles = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else [1, 1.2, 1.4]
stress = len(sys.argv) > 3 and sys.argv[3] == '1'
css = open(POLICES_CSS).read()
eng = open(RACINE + '/outils/templates/moteur_exception.js').read()
JS = r"""async ([teintes, tailles, stress]) => {
  const lum=(r,g,b)=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}; return .2126*f(r)+.7152*f(g)+.0722*f(b)};
  const hex=(h)=>{ h=(h||'').trim(); if(!h.startsWith('#')) return null; let x=h.slice(1); if(x.length<=4) x=x.split('').map(c=>c+c).join(''); return [parseInt(x.slice(0,2),16),parseInt(x.slice(2,4),16),parseInt(x.slice(4,6),16)]; };
  const host=document.createElement('div'); host.style.cssText='position:absolute;left:0;top:0;background:#fff'; document.body.innerHTML=''; document.body.appendChild(host);
  const out=[]; let n=0; const K=8;
  const L = MOTEUR_EXCEPTION.cartes();
  for (const [i, d] of L.entries()) for (const teinte of teintes) for (const taille of tailles) for (const face of ['recto','verso','rectoV','versoV']) {
    ECH_TEXTE = taille; ECH_REEL = 1;
    const f = textes(d.metiers[0], {}, null);
    if (stress) Object.assign(f, {nom:'Dr Mohamed Amine Ben Abdallah', fonction:'Chirurgien-dentiste, implantologie', societe:'Clinique dentaire Les Jasmins du Lac', email:'rendezvous@cliniquelesjasmins.tn', site:'www.cliniquelesjasmins.tn', adresse:'15 avenue Habib Bourguiba, 2045 Tunis', tel:'+216 71 000 000 / 98 000 000'});
    const T0 = teinte || d.teinte; f.teinte = T0; const [c, a] = T0.split('|');
    const v = face.endsWith('V'), W = v ? 55 : 85, H = v ? 85 : 55;
    let svgs; try { svgs = d[face](f, c, a); } catch(e) { out.push([i+1, d.nom, face, taille, T0, 'ERREUR ' + e.message]); continue; }
    host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W*K}" height="${H*K}">${svgs}</svg>`; n++;
    const svg = host.firstChild, R = svg.getBoundingClientRect();
    const texts = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim().length > 0);
    const B = texts.map(t => { const b = t.getBoundingClientRect(); return {t, x0:(b.left-R.left)/K, y0:(b.top-R.top)/K, x1:(b.right-R.left)/K, y1:(b.bottom-R.top)/K,
      deco: !!t.closest('.deco') || t.classList.contains('deco'), path: !!t.querySelector('textPath'), mono: t.classList.contains('mono'), s: +t.getAttribute('font-size') || 0, txt: t.textContent.slice(0, 28)}; });
    for (const b of B) { if (b.deco) continue;
      // les jambages et l'approche de la police débordent un peu de la boîte : tolérance 0,3 mm
      const m = Math.min(b.x0, W - b.x1, b.y0 + .6, H - b.y1 + .3);
      if (m < 3.2) out.push([i+1, d.nom, face, taille, T0, 'bord ' + m.toFixed(2) + ' mm', b.txt]);
      const tl = b.t.getAttribute('textLength'); if (tl) { const cl = b.t.cloneNode(true); cl.removeAttribute('textLength'); b.t.parentNode.appendChild(cl); const nat = cl.getComputedTextLength(); cl.remove();
        const r = +tl / nat; if (r < .78) out.push([i+1, d.nom, face, taille, T0, 'serré ' + r.toFixed(2), b.txt]); } }
    for (let p = 0; p < B.length; p++) for (let q = p + 1; q < B.length; q++) { const A = B[p], C = B[q];
      if (A.deco || C.deco || A.path || C.path) continue;
      const sh = (b) => { const h = b.y1 - b.y0; return [b.y0 + h*.2, b.y1 - h*.18]; }, [a0, a1] = sh(A), [c0, c1] = sh(C); const ix = Math.min(A.x1, C.x1) - Math.max(A.x0, C.x0), iy = Math.min(a1, c1) - Math.max(a0, c0);
      if (ix > .25 && iy > .35) out.push([i+1, d.nom, face, taille, T0, 'chevauche', A.txt + ' / ' + C.txt]); }
    // contraste : fond rendu sans les textes
    if (taille === tailles[0]) {
      texts.forEach(t => t.setAttribute('visibility', 'hidden'));
      const img = new Image(); await new Promise(r => { img.onload = r; img.onerror = r; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)); });
      const cv = document.createElement('canvas'); cv.width = W*K; cv.height = H*K; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
      for (const b of B) { if (b.deco || b.mono) continue; let fill = b.t.getAttribute('fill') || '#1A1A1A', rgb = hex(fill);
        if (!rgb && fill.startsWith('url(')) { const g = svg.querySelector(fill.slice(4, -1)); if (g) { const st = [...g.querySelectorAll('stop')].map(s => hex(s.getAttribute('stop-color'))).filter(Boolean); rgb = [0,1,2].map(k => st.reduce((s, x) => s + x[k], 0) / st.length); } }
        if (!rgb) continue; const Lt = lum(...rgb);
        const x = Math.max(0, Math.floor(b.x0*K)), y = Math.max(0, Math.floor(b.y0*K)), w = Math.max(1, Math.min(cv.width - x, Math.ceil((b.x1 - b.x0)*K))), h = Math.max(1, Math.min(cv.height - y, Math.ceil((b.y1 - b.y0)*K)));
        const px = cx.getImageData(x, y, w, h).data; let nn = 0, bad = 0;
        for (let k = 0; k < px.length; k += 12) { const Lb = lum(px[k], px[k+1], px[k+2]), cr = (Math.max(Lb, Lt) + .05) / (Math.min(Lb, Lt) + .05); nn++; if (cr < (b.s < 2.6 ? 3.6 : 2.6)) bad++; }
        if (nn && bad/nn > .12) out.push([i+1, d.nom, face, taille, T0, 'contraste ' + (bad/nn).toFixed(2), b.txt]); }
      texts.forEach(t => t.removeAttribute('visibility')); }
  }
  host.remove(); return [n, out]; }"""
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width':1400, 'height':1000}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8788/conception/'); pg.wait_for_timeout(800)
    pg.add_style_tag(content=css); pg.add_script_tag(content=eng); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(400)
    n, r = pg.evaluate(JS, [teintes, tailles, stress])
    from collections import Counter
    print('faces rendues', n, 'problèmes', len(r), Counter(x[5].split(' ')[0] for x in r))
    json.dump(r, open('/tmp/gen6/verif.json', 'w'), ensure_ascii=False, indent=0)
    for x in r[:60]: print(x)
    print('erreurs page', errs[:3]); br.close()
