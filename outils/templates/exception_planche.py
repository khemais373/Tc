# Planche de revue : rend les cartes Exception (recto/verso, horizontal/vertical) dans la page du studio.
# usage : python3 planche.py debut fin sortie.png [taille_ecriture] [metier_force] [teinte_force]
import os
RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
POLICES_CSS = os.environ.get('POLICES_CSS', '/tmp/gen6/polices-ex.css')   # produit par exception_polices.py
import sys, json, subprocess
from playwright.sync_api import sync_playwright
subprocess.run(['sh','/tmp/imp/srv.sh'])
a, b, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
taille = float(sys.argv[4]) if len(sys.argv) > 4 else 1
met = sys.argv[5] if len(sys.argv) > 5 and sys.argv[5] != '-' else None
teinte = sys.argv[6] if len(sys.argv) > 6 and sys.argv[6] != '-' else None
logo = sys.argv[7] if len(sys.argv) > 7 else '-'
stress = len(sys.argv) > 8 and sys.argv[8] == '1'
css = open(POLICES_CSS).read()
eng = open(RACINE + '/outils/templates/moteur_exception.js').read()
JS = r"""([a, b, taille, met, teinte, logo, stress]) => {
  ECH_TEXTE = taille; ECH_REEL = 1;
  const L = MOTEUR_EXCEPTION.cartes().slice(a, b);
  const host = document.createElement('div'); host.id = 'planche';
  host.style.cssText = 'position:absolute;left:0;top:0;z-index:99999;background:#E9E6E0;padding:24px;display:grid;grid-template-columns:repeat(2, auto);gap:22px 30px;font:13px Arial';
  document.body.innerHTML = ''; document.body.appendChild(host);
  const svg = (w, h, s, k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*k}" height="${h*k}" style="box-shadow:0 2px 6px #0003;background:#fff">${s}</svg>`;
  L.forEach((d, i) => {
    const m = met || d.metiers[0], f = textes(m, {}, null); f.teinte = teinte || d.teinte;
    if (logo === 'base') f.logo = 'base:' + Object.keys(LOGO_PAR_ID)[11] + ':seul';
    if (logo === 'img') f.logo = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="18" fill="#C8102E"/><text x="50" y="64" font-family="Arial" font-weight="700" font-size="40" text-anchor="middle" fill="#fff">AB</text></svg>');
    if (stress) Object.assign(f, {nom:'Dr Mohamed Amine Ben Abdallah', fonction:'Chirurgien-dentiste, implantologie', societe:'Clinique dentaire Les Jasmins du Lac', email:'rendezvous@cliniquelesjasmins.tn', site:'www.cliniquelesjasmins.tn', adresse:'15 avenue Habib Bourguiba, 2045 Tunis', tel:'+216 71 000 000 / 98 000 000'});
    const [c, x] = (teinte || d.teinte).split('|');
    const box = document.createElement('div');
    box.innerHTML = `<div style="margin-bottom:6px"><b>X${String(a + i + 1).padStart(2,'0')} · ${d.nom}</b> <span style="color:#777">${d.fam} — ${m}</span></div>`
      + `<div style="display:flex;gap:12px;align-items:flex-start">${svg(85, 55, d.recto(f, c, x), 4.2)}${svg(85, 55, d.verso(f, c, x), 4.2)}${svg(55, 85, d.rectoV(f, c, x), 2.7)}${svg(55, 85, d.versoV(f, c, x), 2.7)}</div>`;
    host.appendChild(box); });
  return L.length; }"""
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width':2000, 'height':1200}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('http://127.0.0.1:8788/conception/'); pg.wait_for_timeout(800)
    pg.add_style_tag(content=css); pg.add_script_tag(content=eng)
    pg.evaluate("document.fonts.ready")
    nb = pg.evaluate(JS, [a, b, taille, met, teinte, logo, stress]); pg.wait_for_timeout(900)
    pg.locator('#planche').screenshot(path=out)
    print('cartes', nb, 'erreurs', errs[:3]); br.close()
