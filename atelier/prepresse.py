"""PDF offset vectoriel depuis les sources du Studio Technic Compo."""
import argparse
import base64
import hashlib
import math
import os
import json
import re
import subprocess
import tempfile
from pathlib import Path
import xml.etree.ElementTree as ET
import fitz
from PIL import ImageCms
from pypdf import PdfReader, PdfWriter
from pypdf.generic import (ArrayObject, DictionaryObject, NameObject, NumberObject,
                           RectangleObject, TextStringObject, DecodedStreamObject)

MM = 72 / 25.4
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
ET.register_namespace('xlink','http://www.w3.org/1999/xlink')
TAGS = set('svg g defs desc title path line polyline polygon rect circle ellipse text tspan use image linearGradient radialGradient stop clipPath mask pattern symbol filter feGaussianBlur feFlood feMerge feMergeNode feComposite feOffset'.split())


def clean_svg(source, depth=0):
    if depth>3 or len(source)>10*1024*1024 or re.search(br'<!DOCTYPE|<!ENTITY|<\?',source,re.I):
        raise ValueError("SVG à contrôler avant conversion.")
    root=ET.fromstring(source)
    if root.tag!='{'+NS+'}svg':raise ValueError("Source SVG attendue")
    for node in root.iter():
        tag=node.tag.removeprefix('{'+NS+'}')
        if tag not in TAGS:raise ValueError("Élément SVG à contrôler : "+tag)
        for key,value in list(node.attrib.items()):
            name=key.split('}')[-1]
            if name.lower().startswith('on') or name in ('base','src') or '\\' in value or '@' in value and name=='style':
                raise ValueError("Attribut SVG non pris en charge")
            if name=='href':
                if value.startswith('#'):continue
                if tag!='image':raise ValueError("Référence externe")
                if value.startswith('data:image/svg+xml;base64,'):
                    raw=base64.b64decode(value.split(',',1)[1],validate=True)
                    if raw.startswith(b'<?xml'):raw=raw.split(b'?>',1)[-1]
                    node.set(key,'data:image/svg+xml;base64,'+base64.b64encode(clean_svg(raw,depth+1)).decode())
                elif not re.fullmatch(r'data:image/(?:png|jpeg|webp);base64,[a-zA-Z0-9+/=]+',value):
                    raise ValueError("Logo à intégrer au fichier avant export")
            elif re.search(r'url\s*\(',re.sub(r'''url\(\s*['"]?#[\w:.-]+['"]?\s*\)''','',value),re.I):
                raise ValueError("Ressource externe")
    return ET.tostring(root,encoding='utf-8')


def compose(output, art, width, height, bleed):
    page=output.new_page(width=(width+20)*MM,height=(height+20)*MM)
    src=art[0].rect
    def strips(size, source):
        items=[(10,10+size,0,source)]
        if bleed:
            edge=min(.12*MM,source/2)
            items.extend([(10-bleed,10,0,edge),(10+size,10+size+bleed,source-edge,source)])
        return items
    for x1,x2,s1,s2 in strips(width,src.width):
        for y1,y2,t1,t2 in strips(height,src.height):
            page.show_pdf_page(fitz.Rect(x1*MM,y1*MM,x2*MM,y2*MM),art,0,
                               clip=fitz.Rect(s1,t1,s2,t2),keep_proportion=False)
    for x,dx in [(10,-1),(10+width,1)]:
        for y,dy in [(10,-1),(10+height,1)]:
            page.draw_line(((x+dx*6)*MM,y*MM),((x+dx*9)*MM,y*MM),width=.25)
            page.draw_line((x*MM,(y+dy*6)*MM),(x*MM,(y+dy*9)*MM),width=.25)


def prepare(folder,product,profile):
    order=json.loads((folder/'commande.json').read_text())
    pages=[p for p in order['pages'] if p['produit']==product]
    if not pages or not re.fullmatch('[a-z0-9-]+',product):raise ValueError('Support inconnu')
    if all(p.get('file','').endswith('.png') for p in pages):
        from prepresse_v19 import prepare as legacy
        return legacy(folder,product,profile)
    if any(p['separations']!='quadri' for p in pages):raise ValueError('Séparations en encres dédiées : contrôle atelier requis.')
    icc=ImageCms.getOpenProfile(str(profile))
    if icc.profile.xcolor_space.strip()!='CMYK':raise ValueError('Profil de sortie CMJN requis')
    with tempfile.TemporaryDirectory(dir=folder) as tmp:
        temp=Path(tmp);artwork=fitz.open();boxes=[]
        for p in pages:
            w,h,b=map(float,(p['w'],p['h'],p['bleed']))
            if not (0<w<=1200 and 0<h<=1200 and b in (0,5) and re.fullmatch(r'face-\d{1,3}\.svg',p['file'])):raise ValueError('Dimensions ou source invalides')
            svg=temp/'art.svg';pdf=temp/'art.pdf'
            svg.write_bytes(clean_svg((folder/p['file']).read_bytes()))
            subprocess.run(['inkscape',str(svg),'--export-area-page','--export-text-to-path','--export-filename='+str(pdf)],check=True,timeout=90)
            with fitz.open(pdf) as art:
                if len(art)!=1 or abs(art[0].rect.width-w*MM)>.25 or abs(art[0].rect.height-h*MM)>.25:raise ValueError('Format de page incohérent')
                compose(artwork,art,w,h,b)
            boxes.append((w,h,b))
        artwork.save(temp/'montage.pdf',garbage=4,deflate=True);artwork.close()
        subprocess.run(['gs','-q','-dSAFER','-dBATCH','-dNOPAUSE','-sDEVICE=pdfwrite','-dCompatibilityLevel=1.7',
            '-sColorConversionStrategy=CMYK','-sOutputICCProfile='+str(profile.resolve()),'--permit-file-read='+str(profile.resolve()),
            '-sOutputFile='+str(temp/'offset.pdf'),str(temp/'montage.pdf')],check=True,timeout=180)
        writer=PdfWriter()
        for page,(w,h,b) in zip(PdfReader(temp/'offset.pdf').pages,boxes,strict=True):
            page.trimbox=RectangleObject([10*MM,10*MM,(10+w)*MM,(10+h)*MM])
            page.bleedbox=RectangleObject([(10-b)*MM,(10-b)*MM,(10+w+b)*MM,(10+h+b)*MM])
            writer.add_page(page)
        stream=DecodedStreamObject();stream.set_data(profile.read_bytes());stream[NameObject('/N')]=NumberObject(4)
        intent=DictionaryObject({NameObject('/Type'):NameObject('/OutputIntent'),NameObject('/S'):NameObject('/GTS_PDFX'),
            NameObject('/OutputConditionIdentifier'):TextStringObject(ImageCms.getProfileDescription(icc).strip()),
            NameObject('/DestOutputProfile'):writer._add_object(stream)})
        writer._root_object[NameObject('/OutputIntents')]=ArrayObject([writer._add_object(intent)])
        target=folder/(product+'-'+hashlib.sha256(profile.read_bytes()).hexdigest()[:12]+'-vectoriel-cmjn.pdf')
        with (temp/'final.pdf').open('wb') as f:writer.write(f)
        os.replace(temp/'final.pdf',target)
        return target


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dossier',type=Path);parser.add_argument('produit');parser.add_argument('profil',type=Path)
    args=parser.parse_args();print(prepare(args.dossier,args.produit,args.profil))
