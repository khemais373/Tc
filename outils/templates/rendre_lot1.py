import json, sys
from playwright.sync_api import sync_playwright
pris=json.load(open('/tmp/gen/pris.json'))
# affectation métier selon le caractère du découpage
TON={'nu':['avocat','notaire','comptable','generaliste'],'filet_g':['avocat2','cardiologue','huissier','comptable','notaire','ophtalmo'],'points_d':['labo','informatique','pharmacie','dentiste','assurance'],
 'barres_v':['comptable','avocat','architecte','huissier','kine'],'cadre_l':['notaire','avocat2','architecte','cardiologue'],'echarpe':['batiment','assurance','kine'],'coin_plie':['dentiste','immobilier','avocat'],
 'mosaique':['architecte','informatique','pharmacie'],'double_bande':['generaliste','huissier','restaurant'],'bande_texte_v':['avocat','pediatre','coiffure'],'bande_h_logo':['labo','pharmacie'],'escalier':['batiment','immobilier'],
 'demi_soleil':['pediatre','restaurant'],'ruban':['notaire','coiffure'],'arc_coin':['dentiste','ophtalmo'],'cercles_d':['pediatre','kine'],'ligne_mediane':['avocat2','cardiologue'],'bande_b_coords':['generaliste'],
 'bande_g_logo':['dentiste'],'bande_d_logo':['ophtalmo'],'pilule_logo':['pharmacie'],'hexa_logo':['labo'],'vague_g':['kine'],'chevron_g':['assurance'],'fenetre':['immobilier']}
PAL={'medical':[('#0E4D5A','#B79A62'),('#0B6E79','#7FC8C2'),('#1D4E9E','#8FB8E8'),('#2E6B5E','#E0B56A')],'avocat':[('#1A2238','#B08D57'),('#5A1F2B','#C9A45C'),('#16181D','#A88A55')],
 'conseil':[('#0B1F33','#B8955A'),('#14213D','#D98E5B')],'btp':[('#1F1F1F','#D9A441'),('#23395B','#E07A2E')],'restaurant':[('#3B1F1A','#C9A063')],'beaute':[('#3A2433','#C08A7E')],'informatique':[('#111827','#4FB3D9')]}
cpt={}; plan=[]
for i,tid in enumerate(pris):
    dk=tid.split('+')[0]; L=TON.get(dk,['generaliste']); k=cpt.get(dk,0); cpt[dk]=k+1; ex=L[k%len(L)]
    plan.append({'id':tid,'ex':ex,'n':i})
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(device_scale_factor=3)
    pg.goto("http://127.0.0.1:8788/conception/"); pg.wait_for_timeout(2000)
    for s in ['/home/claude/khemais373/tc/outils/templates/moteur.js','/tmp/gen/exemples.js']: pg.add_script_tag(path=s)
    out=pg.evaluate("""([plan,PAL])=>{ memo.taille=1; ECH_TEXTE=1; const C=Object.fromEntries(MOTEUR.combinaisons().map(x=>[x.id,x])); const res=[]; const vus={};
      const polices=[PF, MS, POLICES.cormorant, POLICES.lora, POLICES.raleway, POLICES.poppins, POLICES.baskerville, POLICES.josefin];
      for(const p of plan){ const ex=EXEMPLES[p.ex]; const pal=PAL[ex.fam]; const k=(vus[ex.fam]=(vus[ex.fam]||0)+1); const [c,a]=pal[k%pal.length];
        const lg=LOGOS.filter(l=>l.metier===ex.fam); const L=lg[(p.n*3)%lg.length];
        const f={...ex, logo:'base:'+L.id+':seul', teinte:c+'|'+a};
        const ff=polices[p.n%polices.length];
        res.push({id:p.id, ex:p.ex, fam:C[p.id].d.fam, svg:MOTEUR.dessiner(C[p.id],f,c,a,ff)}); }
      return res; }""",[plan,PAL])
    html='<html><body style="margin:0;background:#e9e6df">'+''.join(f'<div style="display:inline-block;margin:6px;background:#fff;box-shadow:0 1px 3px #0003" id="c{i}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="340" height="220">{o["svg"]}</svg></div>' for i,o in enumerate(out))+'</body></html>'
    pg.set_content(html); pg.wait_for_timeout(1500)
    for i,o in enumerate(out): pg.locator(f'#c{i}').screenshot(path=f'/tmp/gen/png/{i:02d}.png')
    b.close()
json.dump(out,open('/tmp/gen/rendus.json','w'),ensure_ascii=False); print(len(out))
