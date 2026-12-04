import json, base64, io
from playwright.sync_api import sync_playwright
JS = r"""
async ([W0,H0,RW,RH]) => {
  const out = [];
  const e = {metier:'conseil', champs:{}, logo:null, couleur:'#1B3A8A|#B08D57', verso:'assorti'};
  for (const d of CARTES) {
    let r; try { r = dessinBrut('cartes', d, e, 'recto'); } catch(err) { out.push({id:d.id, err:String(err)}); continue; }
    const host = document.createElement('div'); host.style.cssText='position:absolute;left:-9999px;top:0';
    host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r.W} ${r.H}" width="${r.W*4}" height="${r.H*4}">${r.svg}</svg>`;
    document.body.appendChild(host);
    const svg = host.firstChild;
    svg.querySelectorAll('text').forEach(t => { t.style.fontFamily='Arial'; t.removeAttribute('font-family'); t.style.letterSpacing='0'; });
    await new Promise(r=>requestAnimationFrame(r));
    // textes -> boîtes grises
    svg.querySelectorAll('text').forEach(t => { let b; try { b = t.getBBox(); } catch(x){ return; }
      const m = t.getCTM(), ms = svg.getCTM ? svg.getScreenCTM() : null;
      const rc = document.createElementNS('http://www.w3.org/2000/svg','rect');
      rc.setAttribute('x', b.x); rc.setAttribute('y', b.y + b.height*0.2); rc.setAttribute('width', b.width); rc.setAttribute('height', b.height*0.6); rc.setAttribute('fill','#555');
      const tr = t.getAttribute('transform'); if (tr) rc.setAttribute('transform', tr);
      t.parentNode.insertBefore(rc, t); t.remove(); });
    svg.querySelectorAll('image').forEach(im => { const rc = document.createElementNS('http://www.w3.org/2000/svg','rect');
      ['x','y','width','height','transform'].forEach(a=>{ if(im.getAttribute(a)) rc.setAttribute(a, im.getAttribute(a)); }); rc.setAttribute('fill','#555'); im.parentNode.replaceChild(rc, im); });
    svg.querySelectorAll('rect').forEach(x=>{ if(x.getAttribute('fill')==='#555') x.setAttribute('data-t','1'); });
    const xml0 = new XMLSerializer().serializeToString(svg);
    host.remove();
    const res = {};
    for (const couche of ['formes','textes']) {
      const h2 = document.createElement('div'); h2.innerHTML = xml0; const s2 = h2.firstChild; document.body.appendChild(h2);
      if (couche==='formes') s2.querySelectorAll('[data-t]').forEach(x=>x.remove());
      else { s2.querySelectorAll('*').forEach(x=>{ if(x.tagName==='rect' && x.hasAttribute('data-t')) x.setAttribute('fill','#000'); else if(!['svg','g','defs','clipPath'].includes(x.tagName)) { x.setAttribute('fill','none'); x.setAttribute('stroke','none'); x.style.fill='none'; x.style.stroke='none'; } }); }
      const xml = new XMLSerializer().serializeToString(s2); h2.remove();
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    try { await img.decode(); } catch(x) { continue; }
    const cv = document.createElement('canvas'); cv.width = RW; cv.height = RH; const g = cv.getContext('2d');
    g.fillStyle='#fff'; g.fillRect(0,0,RW,RH); g.drawImage(img, 0, 0, RW, RH);
    const px = g.getImageData(0,0,RW,RH).data; const m = [];
    for (let i=0;i<px.length;i+=4){ const l=(0.299*px[i]+0.587*px[i+1]+0.114*px[i+2])/255; m.push(l<0.82?1:0); }
    res[couche]=m.join(''); }
    out.push({id:d.id, nom:d.nom, style:d.style, metiers:d.metiers, f:res.formes, t:res.textes});
  }
  return out;
}"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2000)
    r = pg.evaluate(JS, [85,55,170,110])
    b.close()
json.dump(r, open('/tmp/sil/masques.json','w'))
print(len(r), sum(1 for x in r if 'err' in x), [x for x in r if 'err' in x][:3])
