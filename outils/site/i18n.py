"""Outils de traduction FR → AR du site : extraction des textes et application du dictionnaire.
Unité de traduction = le contenu d'un élément qui ne contient que du texte et des balises « en ligne »
(b, a, strong…), pour que les phrases restent entières ; sinon, chaque nœud texte séparément."""
import re
from bs4 import BeautifulSoup, NavigableString, Comment, Doctype

EN_LIGNE = {'a', 'b', 'strong', 'em', 'i', 'span', 'small', 'br', 'u', 'sup', 'sub', 'mark', 'abbr', 's', 'del', 'ins', 'time', 'bdi', 'q', 'cite'}
OPAQUES = {'script', 'style', 'svg', 'code', 'pre', 'noscript', 'template', 'textarea', 'math', 'canvas', 'iframe'}
ATTRS = ('title', 'placeholder', 'alt', 'aria-label', 'data-aide', 'data-label', 'aria-description')
META = {'description', 'og:title', 'og:description', 'twitter:title', 'twitter:description', 'og:site_name', 'og:image:alt'}
LETTRE = re.compile(r'[A-Za-zÀ-ÿ]{2}')

def norm(s):
    return re.sub(r'\s+', ' ', s).strip()

def exclu(tag):
    n = tag
    while n is not None and getattr(n, 'name', None):
        if n.name in OPAQUES: return True
        if n.get('translate') == 'no' or 'notranslate' in (n.get('class') or []) or n.has_attr('data-no-i18n'): return True
        n = n.parent
    return False

def est_unite(tag):
    """Élément dont tout le contenu est du texte + balises en ligne simples (sans icône ni champ)."""
    if tag.name in OPAQUES or tag.name in ('html', 'head', 'body'): return False
    texte = False
    for d in tag.descendants:
        if isinstance(d, Comment): continue
        if isinstance(d, NavigableString):
            if d.strip(): texte = True
            continue
        if d.name not in EN_LIGNE: return False
        if d.name == 'i' and not d.get_text(strip=True): return False      # icône
    return texte

def ouvrante(t):
    import html as h
    at = ''.join(f' {k}="{h.escape(" ".join(v) if isinstance(v, list) else str(v), quote=True)}"' if v != '' else f' {k}' for k, v in t.attrs.items())
    return f'<{t.name}{at}>'

def gabarit(tag):
    """Contenu d'une unité avec les balises remplacées par [1]…[/1], [br] : rend (texte, balises)."""
    balises = []
    def rec(n):
        out = ''
        for c in n.contents:
            if isinstance(c, Comment): continue
            if isinstance(c, NavigableString): out += str(c); continue
            if c.name == 'br': out += '[br]'; continue
            balises.append(c); i = len(balises)
            out += f'[{i}]' + rec(c) + f'[/{i}]'
        return out
    return norm(rec(tag)), balises

def reconstruire(modele, balises):
    import html as h
    def ouv(m):
        i = int(m.group(1)); return ouvrante(balises[i - 1]) if 0 < i <= len(balises) else ''
    def ferm(m):
        i = int(m.group(1)); return f'</{balises[i - 1].name}>' if 0 < i <= len(balises) else ''
    # le texte entre balises est du texte brut : on l'échappe
    morceaux = re.split(r'(\[/?\d+\]|\[br\])', modele)
    res = ''
    for mo in morceaux:
        if re.fullmatch(r'\[\d+\]', mo): res += ouv(re.match(r'\[(\d+)\]', mo))
        elif re.fullmatch(r'\[/\d+\]', mo): res += ferm(re.match(r'\[/(\d+)\]', mo))
        elif mo == '[br]': res += '<br>'
        else: res += h.escape(mo, quote=False)
    return res

def html_interne(tag):
    return gabarit(tag)[0]

def parcourir(soup):
    """Rend (type, clé, objet) pour chaque chose à traduire : ('unite', html, tag) / ('texte', txt, node) / ('attr', val, (tag, nom))."""
    vus = set()
    def visite(tag):
        for enf in list(tag.children):
            if isinstance(enf, (Comment, Doctype)): continue
            if isinstance(enf, NavigableString):
                t = norm(str(enf))
                if t and LETTRE.search(t): yield ('texte', t, enf)
                continue
            if enf.name in OPAQUES or exclu(enf): continue
            if est_unite(enf):
                k = html_interne(enf)
                if LETTRE.search(enf.get_text()): yield ('unite', k, enf)
                for d in [enf] + enf.find_all(True): yield from attributs(d)
            else:
                yield from attributs(enf)
                yield from visite(enf)
    def attributs(t):
        for a in ATTRS:
            v = t.get(a)
            if isinstance(v, str) and LETTRE.search(v) and not v.startswith(('http', '/', '#', 'mailto:', 'tel:')): yield ('attr', norm(v), (t, a))
        if t.name == 'meta' and (t.get('name') in META or t.get('property') in META) and t.get('content'): yield ('attr', norm(t['content']), (t, 'content'))
        if t.name == 'input' and t.get('type') in ('submit', 'button') and t.get('value') and LETTRE.search(t['value']): yield ('attr', norm(t['value']), (t, 'value'))
    head = soup.find('head')
    if head:
        if head.title and head.title.string: yield ('texte', norm(head.title.string), head.title.string)
        for m in head.find_all('meta'): yield from attributs(m)
    body = soup.find('body') or soup
    yield from attributs(body)
    yield from visite(body)

def appliquer(soup, D, manquants=None):
    """Remplace chaque texte trouvé dans le dictionnaire D. Rend le nombre de remplacements."""
    n = 0
    get = D if callable(D) else D.get
    for typ, k, obj in list(parcourir(soup)):
        ar = get(k)
        if ar is None and typ == 'unite':
            # phrase absente : on traduit les morceaux un par un (liens d'un menu, par exemple)
            restes = 0
            for d in list(obj.descendants):
                if isinstance(d, NavigableString) and not isinstance(d, Comment) and LETTRE.search(str(d)):
                    t = get(norm(str(d)))
                    if t is None: restes += 1; continue
                    av = re.match(r'^\s*', str(d)).group(0); ap = re.search(r'\s*$', str(d)).group(0)
                    d.replace_with(NavigableString(av + t + ap))
            if restes and manquants is not None: manquants.add(k)
            continue
        if ar is None:
            if manquants is not None: manquants.add(k)
            continue
        if typ == 'unite':
            _, balises = gabarit(obj)
            nouveau = reconstruire(ar, balises)
            obj.clear(); frag = BeautifulSoup(nouveau, 'html.parser')
            for c in list(frag.contents): obj.append(c)
            for d in obj.find_all(True):          # attributs des balises recréées (title, data-aide…)
                for a in ATTRS:
                    v = d.get(a)
                    if isinstance(v, str) and get(norm(v)) is not None: d[a] = get(norm(v))
        elif typ == 'texte':
            avant = re.match(r'^\s*', str(obj)).group(0); apres = re.search(r'\s*$', str(obj)).group(0)
            obj.replace_with(NavigableString(avant + ar + apres))
        else:
            t, a = obj; t[a] = ar
        n += 1
    return n
