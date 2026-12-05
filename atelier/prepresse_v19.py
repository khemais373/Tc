"""Préparation atelier hors Web : un PDF CMJN par support après choix du profil ICC."""
import argparse
import hashlib
import json
import math
import os
import re
import tempfile
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageCms
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.units import mm
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, DictionaryObject, NameObject, NumberObject, RectangleObject, TextStringObject, DecodedStreamObject


def prepare(folder, product, profile):
    order = json.loads((folder / "commande.json").read_text())
    pages = [p for p in order["pages"] if p["produit"] == product]
    if not pages or not re.fullmatch(r'[a-z0-9-]+', product):
        raise ValueError("Support inconnu")
    if any(p["separations"] != "quadri" for p in pages):
        raise ValueError("Travail en encres limitées : séparation et validation manuelles requises.")
    profile_bytes = profile.read_bytes()
    dest = ImageCms.ImageCmsProfile(BytesIO(profile_bytes))
    if dest.profile.xcolor_space.strip() != "CMYK":
        raise ValueError("Profil de sortie CMJN requis")
    transform = ImageCms.buildTransformFromOpenProfiles(
        ImageCms.createProfile("sRGB"), dest, "RGB", "CMYK", renderingIntent=1,
        flags=ImageCms.Flags.BLACKPOINTCOMPENSATION)
    buf = BytesIO()
    pdf = Canvas(buf, pageCompression=1)
    boxes = []
    for p in pages:
        w,h,b = (float(p[k]) for k in ("w","h","bleed"))
        dpi = int(p["dpi"])
        if not (0<w<=1200 and 0<h<=1200 and b in (0,3) and dpi in (300,600)
                and re.fullmatch(r'face-\d{1,3}\.png', p["file"])):
            raise ValueError("Format source invalide")
        with Image.open(folder / p["file"]) as image:
            if image.format != "PNG" or image.width*image.height>60000000:
                raise ValueError("Image source invalide")
            for actual, length in zip(image.size,(w+2*b,h+2*b)):
                if abs(actual-length*dpi/25.4)>4:
                    raise ValueError("Résolution ou format source incohérent")
            cmyk = ImageCms.applyTransform(image.convert("RGB"),transform)
            margin = 10
            pdf.setPageSize(((w+2*margin)*mm,(h+2*margin)*mm))
            pdf.drawImage(ImageReader(cmyk),(margin-b)*mm,(margin-b)*mm,(w+2*b)*mm,(h+2*b)*mm)
            pdf.setStrokeColorCMYK(0,0,0,1)
            pdf.setLineWidth(.25)
            for x,sx in [(margin,-1),(margin+w,1)]:
                for y,sy in [(margin,-1),(margin+h,1)]:
                    pdf.line((x+sx*4)*mm,y*mm,(x+sx*8)*mm,y*mm)
                    pdf.line(x*mm,(y+sy*4)*mm,x*mm,(y+sy*8)*mm)
            boxes.append(([margin*mm,margin*mm,(margin+w)*mm,(margin+h)*mm],
                          [(margin-b)*mm,(margin-b)*mm,(margin+w+b)*mm,(margin+h+b)*mm]))
            pdf.showPage()
    pdf.save()
    writer=PdfWriter()
    for page,(trim,bleed) in zip(PdfReader(buf).pages,boxes):
        page.trimbox=RectangleObject(trim);page.bleedbox=RectangleObject(bleed)
        writer.add_page(page)
    stream=DecodedStreamObject();stream.set_data(profile_bytes);stream[NameObject('/N')]=NumberObject(4)
    intent=DictionaryObject({NameObject('/Type'):NameObject('/OutputIntent'),
        NameObject('/S'):NameObject('/GTS_PDFX'),
        NameObject('/OutputConditionIdentifier'):TextStringObject(ImageCms.getProfileDescription(dest).strip()),
        NameObject('/DestOutputProfile'):writer._add_object(stream)})
    writer._root_object[NameObject('/OutputIntents')]=ArrayObject([writer._add_object(intent)])
    out=folder/(product+'-'+hashlib.sha256(profile_bytes).hexdigest()[:12]+'-cmjn.pdf')
    with tempfile.NamedTemporaryFile(dir=folder,delete=False) as f:
        try:
            writer.write(f);f.flush();os.fsync(f.fileno());os.replace(f.name,out)
        finally:
            Path(f.name).unlink(missing_ok=True)
    return out


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dossier',type=Path);parser.add_argument('produit');parser.add_argument('profil',type=Path)
    args=parser.parse_args();print(prepare(args.dossier,args.produit,args.profil))
