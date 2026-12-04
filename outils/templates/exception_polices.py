import base64, os, re
B='/tmp/polices/node_modules/@fontsource'
W={'bodoni-moda':('Bodoni Moda',[400,500,600],['normal','italic']),'italiana':('Italiana',[400],['normal']),'poiret-one':('Poiret One',[400],['normal']),
 'tenor-sans':('Tenor Sans',[400],['normal']),'pinyon-script':('Pinyon Script',[400],['normal']),'gilda-display':('Gilda Display',[400],['normal']),'marcellus':('Marcellus',[400],['normal']),
 'aref-ruqaa':('Aref Ruqaa',[400,700],['normal']),'amiri':('Amiri',[400,700],['normal']),'montserrat':('Montserrat',[300,400,500,600,700],['normal']),
 'cormorant-garamond':('Cormorant Garamond',[300,400,500,600],['normal','italic']),'cinzel':('Cinzel',[400,600,700],['normal']),'playfair-display':('Playfair Display',[400,600,700],['normal','italic']),
 'josefin-sans':('Josefin Sans',[300,600,700],['normal']),'raleway':('Raleway',[300,600],['normal']),'poppins':('Poppins',[400,600],['normal']),'lora':('Lora',[400],['normal','italic']),
 'oswald':('Oswald',[500,600],['normal']),'libre-baskerville':('Libre Baskerville',[400,700],['normal','italic']),'dm-serif-display':('DM Serif Display',[400],['normal'])}
out=[]; n=0
for pk,(fam,ws,sts) in W.items():
  for w in ws:
    for st in sts:
      for sub in ['latin','latin-ext','arabic']:
        p=f'{B}/{pk}/files/{pk}-{sub}-{w}-{st}.woff2'
        if not os.path.exists(p): continue
        b=base64.b64encode(open(p,'rb').read()).decode(); n+=1
        rng = {'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD','latin-ext':'U+0100-024F,U+0259,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF','arabic':'U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC'}[sub]
        out.append(f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{st};src:url('data:font/woff2;base64,{b}') format('woff2');unicode-range:{rng}}}")
open('/tmp/gen6/polices-ex.css','w').write('\n'.join(out)); print(n, os.path.getsize('/tmp/gen6/polices-ex.css')//1024,'Ko')
