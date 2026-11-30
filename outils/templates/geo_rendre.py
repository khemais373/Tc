import json, sys
from playwright.sync_api import sync_playwright
ids=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/gen3/pris.json'))
SOUS={'medical':['dentiste','pediatre','kine','pharmacie','labo','generaliste','ophtalmo','cardiologue'],'avocat':['avocat','notaire','huissier','avocat2'],
 'conseil':['comptable','assurance','immobilier'],'btp':['architecte','batiment','plombier'],'restaurant':['restaurant','cafe','patisserie'],'beaute':['coiffure','esthetique'],
 'informatique':['informatique','graphiste'],'auto':['garage','location'],'transport':['transport','taxi'],'commerce':['boutique','superette'],'agriculture':['olive','pepiniere']}
POIDS=[('medical',18),('avocat',10),('conseil',12),('restaurant',11),('beaute',9),('btp',9),('commerce',9),('auto',7),('transport',6),('informatique',7),('agriculture',6)]
# suite entrelacée des métiers
reste={k:v for k,v in POIDS}; seq=[]
while len(seq)<len(ids):
    for k,_ in POIDS:
        if reste[k]>0 and len(seq)<len(ids): seq.append(k); reste[k]-=1
    if all(v<=0 for v in reste.values()):
        reste={k:v for k,v in POIDS}
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(device_scale_factor=3)
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2000)
    for s in ['/home/claude/khemais373/tc/outils/templates/moteur_geo.js','/tmp/gen/exemples.js','/tmp/gen3/exemples_geo.js']: pg.add_script_tag(path=s)
    out=pg.evaluate("""([ids,seq,SOUS])=>{ memo.taille=1; ECH_TEXTE=1; const C=Object.fromEntries(MOTEUR_GEO.combinaisons().map(x=>[x.id,x])); const cpt={}, res=[];
      ids.forEach((tid,n)=>{ const fam=seq[n]; const k=(cpt[fam]=(cpt[fam]||0)+1); const L=SOUS[fam]; const exk=L[k%L.length]; const ex=EXEMPLES[exk];
        const pals=MOTEUR_GEO.PALETTES[fam]; const pal=pals[k%pals.length]; const st=MOTEUR_GEO.STYLES[n%MOTEUR_GEO.STYLES.length];
        const lg=LOGOS.filter(l=>l.metier===fam && ['geo','geo2','picto','rond'].includes(l.style)); const lgs=lg.length?lg:LOGOS.filter(l=>l.metier===fam); const Lg=lgs[(n*7+k)%lgs.length];
        const f={...ex, logo:'base:'+Lg.id+':seul', teinte:pal[0]+'|'+pal[1]};
        const style={...st, acc:melange(pal[0],'#000000',.05)};
        res.push({id:tid, metier:fam, ex:exk, svg:MOTEUR_GEO.dessiner(C[tid],f,pal,style)}); }); return res; }""",[ids,seq,SOUS])
    css=open('/tmp/polices/polices64.css').read()
    html='<html><head><style>'+css+'</style></head><body style="margin:0;background:#e9e6df">'+''.join(f'<div style="display:inline-block;margin:6px;background:#fff;box-shadow:0 1px 3px #0003" id="c{i}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="340" height="220">{o["svg"]}</svg></div>' for i,o in enumerate(out))+'</body></html>'
    pg.set_content(html); pg.wait_for_timeout(1500); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(800)
    for i,o in enumerate(out): pg.locator(f'#c{i}').screenshot(path=f'/tmp/gen3/png/{i:03d}.png')
    b.close()
json.dump(out,open('/tmp/gen3/rendus.json','w'),ensure_ascii=False); print(len(out))
