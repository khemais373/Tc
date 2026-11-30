import json, sys
from playwright.sync_api import sync_playwright
ids=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/gen2/passent.json'))
SOUS={'medical':['cardiologue','dentiste','ophtalmo','pediatre','generaliste','kine','pharmacie','labo'],'avocat':['avocat','notaire','avocat2','huissier'],
 'conseil':['comptable','assurance','immobilier'],'btp':['architecte','batiment'],'restaurant':['restaurant'],'beaute':['coiffure'],'informatique':['informatique']}
PAL=[('#0F1E33','#B8955A'),('#5A1A26','#C2A060'),('#123B33','#B39A5B'),('#161616','#B87333')]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(device_scale_factor=3)
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2000)
    for s in ['/home/claude/khemais373/tc/outils/templates/moteur_premium.js','/tmp/gen/exemples.js']: pg.add_script_tag(path=s)
    out=pg.evaluate("""([ids,SOUS,PAL])=>{ memo.taille=1; ECH_TEXTE=1; const byId=Object.fromEntries(MOTEUR_PREMIUM.T.map(t=>[t.id,t])); const cpt={}; const res=[];
      ids.forEach((tid,n)=>{ const t=byId[tid]; const fam=t.metiers[n%t.metiers.length]; const L=SOUS[fam]; const k=(cpt[fam]=(cpt[fam]||0)+1); const ex=EXEMPLES[L[k%L.length]];
        const [c,a]=PAL[n%PAL.length]; const lg=LOGOS.filter(l=>l.metier===ex.fam && ['prestige','mono','trait','trait2','embleme','rond'].includes(l.style)); const lgs=lg.length?lg:LOGOS.filter(l=>l.metier===ex.fam);
        const Lg=lgs[(n*5)%lgs.length]; const f={...ex, logo:'base:'+Lg.id+':seul', teinte:c+'|'+a};
        res.push({id:tid, fam:t.fam, nom:t.nom, ex:L[k%L.length], metier:fam, svg:t.dessin(f,c,a)}); }); return res; }""",[ids,SOUS,PAL])
    css=open('/tmp/polices/polices64.css').read()
    html='<html><head><style>'+css+'</style></head><body style="margin:0;background:#e9e6df">'+''.join(f'<div style="display:inline-block;margin:6px;background:#fff;box-shadow:0 1px 3px #0003" id="c{i}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="340" height="220">{o["svg"]}</svg></div>' for i,o in enumerate(out))+'</body></html>'
    pg.set_content(html); pg.wait_for_timeout(1500); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(800)
    for i,o in enumerate(out): pg.locator(f'#c{i}').screenshot(path=f'/tmp/gen2/png/{o["id"]}.png')
    b.close()
json.dump(out,open('/tmp/gen2/rendus.json','w'),ensure_ascii=False); print(len(out))
