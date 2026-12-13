# Usage (depuis la racine du site) : python3 outils/site/fa_sous_ensemble.py /chemin/fontawesome-free-6.5.1/package
# Il faut fonttools et brotli (python3 -m pip install fonttools brotli).
import re,sys,subprocess,os
P=sys.argv[1]
used=set()
for f in ('medical/index.html','ar/medical/index.html'): used|=set(re.findall(r'fa-[a-z0-9-]+',open(f).read()))
css=open(P+'/css/fontawesome.css').read()
i=css.index('.fa-0::before')
head=css[:i]
# icons
icons={}; out=[]; cps={'solid':set(),'brands':set()}
for sel,body in re.findall(r'([^{}]+)\{([^{}]*)\}',css[i:]+open(P+'/css/brands.css').read()):
    sels=[s.strip() for s in sel.split(',')]
    keep=[s for s in sels if re.fullmatch(r'\.(fa-[a-z0-9-]+)::?before',s) and re.fullmatch(r'\.(fa-[a-z0-9-]+)::?before',s).group(1) in used]
    if keep:
        out.append(','.join(keep)+'{'+body.strip()+'}')
        m=re.search(r'content:\s*"\\([0-9a-f]+)"',body); cp=int(m.group(1),16)
        for s in keep: icons[re.match(r'\.(fa-[a-z0-9-]+)',s).group(1)]=cp
# tail (sr-only etc.)
tail=css[css.rindex('.sr-only'):] if '.sr-only' in css else ''
brand={'fa-whatsapp'}
for n,cp in icons.items(): cps['brands' if n in brand else 'solid'].add(cp)
missing=[u for u in used if u not in icons and u not in ('fa-solid','fa-brands','fa-spin','fa-regular')]
print('icones',len(icons),'manquants',missing,file=sys.stderr)
for nom,f,poids,fam in (('solid','fa-solid-900',900,'Font Awesome 6 Free'),('brands','fa-brands-400',400,'Font Awesome 6 Brands')):
    u=','.join('U+%04X'%c for c in sorted(cps[nom]))
    subprocess.run(['pyftsubset',f'{P}/webfonts/{f}.ttf',f'--unicodes={u}','--flavor=woff2',f'--output-file=commun/fa/{f}.woff2','--no-hinting','--desubroutinize'],check=True)
ff=''.join(f'@font-face{{font-family:"{fam}";font-style:normal;font-weight:{p};font-display:block;src:url(/commun/fa/{f}.woff2?v=1) format("woff2")}}\n' for f,p,fam in (('fa-solid-900',900,'Font Awesome 6 Free'),('fa-brands-400',400,'Font Awesome 6 Brands')))
min_=lambda s: re.sub(r'\s+',' ',re.sub(r'/\*(?!!)[\s\S]*?\*/','',s))
open('commun/fa/icones.css','w').write('/* Sous-ensemble de Font Awesome Free 6.5.1 (CC BY 4.0 / SIL OFL 1.1 / MIT) — seulement les icônes de /medical/. Régénéré par outils/site/fa_sous_ensemble.py */\n'+ff+min_(head)+'.fa-solid,.fas{font-weight:900}.fa-brands,.fab{font-weight:400}'+'\n'+'\n'.join(out)+'\n'+min_(tail))
