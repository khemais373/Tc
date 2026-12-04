"""Construit la version arabe du site dans /ar/ à partir des pages françaises.
python3 outils/site/construire_ar.py   → écrit ar/…, commun/ar-dico.js, et la liste des textes manquants."""
import os, re, json, sys
from urllib.parse import urljoin
from bs4 import BeautifulSoup
ici = os.path.dirname(os.path.abspath(__file__)); racine = os.path.normpath(os.path.join(ici, '..', '..'))
sys.path.insert(0, ici)
import i18n
from dictionnaire import charger
import importlib.util
PAGES = ['index.html', 'medical/index.html', 'societes/index.html', 'tarifs/index.html', 'partenaires/index.html', 'merci/index.html', 'scandar/index.html', 'scandar/commander/index.html', 'conception/index.html', 'imagerie/index.html', 'laboratoires/index.html']
SITE = 'https://techniccompo.tn'
def chemin_web(p): return '/' + p[:-len('index.html')]

D, M = charger()
NUM = re.compile(r'\d+(?:[  .,]\d+)*')
TAG = re.compile(r'(\[/?\d+\]|\[br\])')
LETTRE = re.compile(r'[A-Za-zÀ-ÿ]{2}')
def modele(k):
    if not re.search(r'\d', k): return None
    nums = []
    t = ''.join(p if j % 2 else NUM.sub(lambda m: nums.append(m.group(0)) or '#', p) for j, p in enumerate(TAG.split(k)))
    v = M.get(t)
    if v is None: return None
    it = iter(n.replace(' ', '\u00A0') for n in nums)
    return ''.join(p if j % 2 else re.sub('#', lambda m: next(it, ''), p) for j, p in enumerate(TAG.split(v)))
def trad(k):
    if not k or not LETTRE.search(k): return None
    v = D.get(k) or modele(k)
    if v is None and ' · ' in k and not TAG.search(k):
        parts = [(D.get(x) or modele(x)) if LETTRE.search(x) else x for x in k.split(' · ')]
        if all(parts): v = ' · '.join(parts)
    return v

ASSET = re.compile(r'\.(webp|png|jpe?g|gif|svg|ico|pdf|js|css|json|xml|php|txt|woff2?|mp4|webm)(\?|#|$)', re.I)
def lien_ar(v, base):
    if not v or v.startswith(('#', 'http:', 'https:', 'mailto:', 'tel:', 'data:', 'javascript:', '//', 'whatsapp:', 'sms:')): return v
    absolu = urljoin(base, v) if not v.startswith('/') else v
    chemin = absolu.split('?')[0].split('#')[0]
    if ASSET.search(chemin) or chemin.startswith(('/commun/', '/images/', '/ar/', '/outils/')) or chemin == '/ar': return absolu
    return '/ar' + absolu
def urls_css(txt, base):
    # seulement de vrais fichiers relatifs (images/x.webp) : pas les références internes d'un svg (url(%23filtre))
    return re.sub(r'url\((["\']?)(?!data:|https?:|/|#|%23)([\w\-./]+\.(?:webp|png|jpe?g|gif|svg|woff2?))\1\)', lambda m: f'url({m.group(1)}{urljoin(base, m.group(2))}{m.group(1)})', txt)

POLICES = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@500;600;700&display=swap" rel="stylesheet">'

def construire(page, manquants):
    base = chemin_web(page)
    soup = BeautifulSoup(open(os.path.join(racine, page)).read(), 'html.parser')
    for o in soup.find_all('option'):
        if not o.has_attr('value'): o['value'] = o.get_text().strip()     # la valeur envoyée reste en français
    avant = set()
    i18n.appliquer(soup, trad, avant)
    manquants.update((page, k) for k in avant)
    h = soup.find('html'); h['lang'] = 'ar'; h['dir'] = 'rtl'
    for t in soup.find_all(True):
        for a in ('href', 'src', 'action', 'poster'):
            if t.has_attr(a) and isinstance(t[a], str): t[a] = lien_ar(t[a], base)
        if t.has_attr('srcset'): t['srcset'] = ', '.join(' '.join([lien_ar(x.split()[0], base)] + x.split()[1:]) for x in t['srcset'].split(','))
        if t.has_attr('style'): t['style'] = urls_css(t['style'], base)
    for st in soup.find_all('style'):
        if st.string: st.string.replace_with(urls_css(st.string, base))
    head = soup.find('head')
    for l in head.find_all('link', rel=lambda r: r and 'canonical' in r): l['href'] = SITE + '/ar' + base
    for m in head.find_all('meta', property='og:url'): m['content'] = SITE + '/ar' + base
    for m in head.find_all('meta', property='og:locale'): m['content'] = 'ar_TN'
    head.append(BeautifulSoup(POLICES + '<link rel="stylesheet" href="/commun/rtl.css">', 'html.parser'))
    body = soup.find('body')
    body.insert(0, BeautifulSoup('<script src="/commun/ar-dico.js"></script><script src="/commun/i18n.js"></script>', 'html.parser'))
    # bouton de langue : vers la page française
    for a in soup.find_all('a', attrs={'data-langue': True}):
        a.string = 'Français'; a['lang'] = 'fr'; a['href'] = base
        if a.has_attr('hreflang'): a['hreflang'] = 'fr'
    sortie = os.path.join(racine, 'ar', page)
    os.makedirs(os.path.dirname(sortie), exist_ok=True)
    txt = str(soup)
    if not txt.lstrip().lower().startswith('<!doctype'): txt = '<!DOCTYPE html>\n' + txt
    open(sortie, 'w').write(txt)

def main():
    js = '/* Généré par outils/site/construire_ar.py — dictionnaire FR → AR */\nwindow.TC_AR=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.TC_AR_M=' + json.dumps(M, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(racine, 'commun', 'ar-dico.js'), 'w').write(js)
    manq = set()
    for p in PAGES: construire(p, manq)
    json.dump(sorted(manq), open(os.path.join(ici, 'traductions', '_manquants_statiques.json'), 'w'), ensure_ascii=False, indent=0)
    print(len(PAGES), 'pages arabes ·', len(manq), 'textes sans traduction ·', round(len(js) / 1024), 'Ko de dictionnaire')
    for p, k in sorted(manq)[:40]: print('  ', p, '|', k[:110])

if __name__ == '__main__': main()
