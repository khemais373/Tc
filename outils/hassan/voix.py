#!/usr/bin/env python3
"""Voix de Hassan : enregistre toutes ses phrases en français et en arabe dans /commun/hassan/voix/.
À relancer après chaque changement de prix (après savoir.py) : seules les phrases nouvelles ou modifiées sont refaites.

  pip install "sherpa-onnx==1.13.8" num2words soundfile numpy librosa   (et ffmpeg)
  modèle : https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
  python3 outils/hassan/voix.py DOSSIER_DU_MODELE [DOSSIER_WHISPER]  (sherpa-onnx-whisper-turbo)

Voix de synthèse Supertonic 3 (Supertone, licence OpenRAIL-M), timbre n° 9. Le dossier Whisper sert à réécouter chaque phrase et à refaire les mauvaises prises."""
import difflib, glob, json, os, re, subprocess, sys, unicodedata
from num2words import num2words
RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); SORTIE = RACINE + '/commun/hassan/voix'
TIMBRE, PAS, VITESSE = 9, 8, 1.08   # la vitesse baisse un peu à chaque nouvelle prise

PHRASES = {
 # {ar:…} : ce mot est dit avec la prononciation arabe au milieu de la phrase française (vrai H, S appuyé)
 'intro': ("Bonjour, moi c'est {ar:حسّان} l'assistant automatique de Technique Compo. Dites-moi votre métier, ou ce que vous voulez imprimer, et je vous guide.", "مرحبا، أنا حسان، المساعد الآلي لتكنيك كومبو. قل لي ما هي مهنتك، أو ماذا تريد أن تطبع، وأنا أرشدك."),
 'erreur': ("Je ne peux pas répondre pour le moment. Écrivez-nous sur WhatsApp.", "لا أستطيع الإجابة الآن. راسلنا على واتساب."),
 'arrive-studio': ("Voilà, c'est ouvert et déjà rempli. Vérifiez les textes, puis ajoutez au panier.", "تفضّل، النموذج مفتوح وجاهز. راجع النصوص، ثم أضفه إلى السلة."),
 'arrive-page': ("Voilà la page. Je reste là si vous avez une question.", "تفضّل، هذه الصفحة. أنا هنا إذا كان لديك سؤال."),
 'q-besoin': ("Que voulez-vous imprimer ?", "ماذا تريد أن تطبع؟"),
 'q-metier': ("Quel est votre métier ?", "ما هي مهنتك؟"),
 'q-quantite': ("Quelle quantité voulez-vous ?", "ما هي الكمية التي تريدها؟"),
 'q-nom': ("À quel nom faut-il imprimer, et avec quel numéro de téléphone ?", "ما هو الاسم الذي نطبعه، وما هو رقم الهاتف؟"),
 'q-format': ("Quel format voulez-vous ?", "ما هو المقاس الذي تريده؟"),
 'q-feuillets': ("Combien de feuillets voulez-vous ?", "كم عدد النسخ في كل دفتر؟"),
 'q-couleur': ("Vous le voulez en couleur, ou en une seule couleur ?", "هل تريده بالألوان، أم بلون واحد؟"),
 'q-lequel': ("Lequel vous intéresse ?", "أي واحد يهمك؟"),
 'q-ajouter': ("Voulez-vous l'ajouter à votre commande ?", "هل تريد إضافته إلى طلبك؟"),
 'q-ok': ("Est-ce que cela vous convient ?", "هل يناسبك هذا؟"),
 'q-autre': ("Avez-vous besoin d'autre chose ?", "هل تحتاج شيئا آخر؟"),
 'o-studio': ("C'est noté. J'ouvre votre modèle, déjà rempli.", "حسنا. أفتح لك النموذج، ومعلوماتك مكتوبة فيه."),
 'o-page': ("Très bien, je vous ouvre la page.", "حسنا، أفتح لك الصفحة."),
 'o-pack': ("Très bien, j'ouvre la page du pack.", "حسنا، أفتح لك صفحة الباقة."),
 'o-panier': ("Parfait, j'ouvre votre panier. Rien n'est imprimé sans votre accord.", "ممتاز، أفتح لك السلة. لا نطبع شيئا دون موافقتك."),
 'i-note': ("C'est noté.", "حسنا، سجلت ذلك."),
 'i-refus': ("Très bien, pas de problème.", "حسنا، لا مشكلة."),
 'i-merci': ("Avec plaisir !", "بكل سرور!"),
 'i-conseil': ("Pour votre métier, je vous conseille :", "لمهنتك، أنصحك بما يلي:"),
 'i-prix': ("Voici le prix :", "هذا هو السعر:"),
 'i-prix-ecran': ("Les prix sont écrits juste ici.", "الأسعار مكتوبة هنا أمامك."),
 'i-ecran': ("Je vous ai écrit la réponse juste ici.", "كتبت لك الإجابة هنا أمامك."),
 'i-moins-cher': ("À la quantité au-dessus, l'unité revient moins cher.", "وكلما زادت الكمية، انخفض سعر الوحدة."),
 'i-pack': ("Ce pack coûte moins cher que les produits achetés séparément.", "هذه الباقة أرخص من شراء كل منتج وحده."),
 'i-bat': ("Vous recevez d'abord une épreuve à vérifier. Rien n'est imprimé sans votre accord.", "نرسل لك أولا نسخة للمراجعة. لا نطبع شيئا دون موافقتك."),
 'i-livraison': ("La livraison coûte vingt dinars. Elle est offerte dès quatre cents dinars de commande, dans le Grand Tunis.", "التوصيل بعشرين دينارا. ويصبح مجانيا ابتداء من أربعمئة دينار، في تونس الكبرى."),
 'i-logo': ("Vous pouvez ajouter votre logo directement dans le studio.", "يمكنك إضافة شعارك مباشرة في الاستوديو."),
 'i-studio': ("Vous créez votre modèle vous-même, en ligne, dans le studio.", "تصمم نموذجك بنفسك، على الموقع، في الاستوديو."),
 'i-designer': ("Notre designer peut le créer pour vous. C'est un service payant, demandez le prix sur WhatsApp.", "يمكن لمصممنا أن ينجزه لك. هذه خدمة مدفوعة، اطلب السعر على واتساب."),
 'i-equipe': ("Pour cela, c'est l'équipe qui vous répond, sur WhatsApp ou par téléphone.", "في هذا الأمر، الفريق هو الذي يجيبك، على واتساب أو بالهاتف."),
 'i-robot': ("Je suis un programme automatique. L'équipe vous répond sur WhatsApp.", "أنا برنامج آلي. والفريق يجيبك على واتساب."),
 'i-hors-sujet': ("Moi, je vous aide seulement pour vos imprimés.", "أنا أساعدك فقط في المطبوعات."),
 'i-absent': ("Ce n'est pas proposé sur le site. L'équipe peut vous répondre sur WhatsApp.", "هذا غير متوفر على الموقع. يمكن للفريق أن يجيبك على واتساب."),
 'i-adresse': ("L'atelier est à Bab Jedid, à Tunis. L'adresse complète est écrite ici.", "المطبعة في باب جديد، في تونس. العنوان الكامل مكتوب هنا."),
 'i-panier-vide': ("Votre panier est encore vide. Dites-moi ce que vous voulez imprimer.", "سلتك فارغة حاليا. قل لي ماذا تريد أن تطبع."),
 'i-panier': ("Votre commande vous attend dans le panier. Il ne reste qu'à la valider.", "طلبك في السلة. بقي فقط أن تؤكده."),
 'i-qr': ("Avec un code QR, vos clients voient vos documents sur leur téléphone.", "برمز كيو آر، يرى زبائنك وثائقك على هواتفهم."),
 'i-ou': ("Ou bien :", "أو:"),
 's-mono': ("en une seule couleur,", "بلون واحد،"), 's-duo': ("en deux couleurs,", "بلونين،"), 's-pel': ("avec pelliculage,", "مع التغليف الشفاف،"), 's-sans': ("sans pelliculage,", "دون تغليف شفاف،"), 's-quadri': ("en couleur,", "بالألوان،"),
}
# produit : (français au pluriel, arabe au singulier pour « ألف ... », arabe au pluriel)
PRODUITS = {
 'cartes': ('cartes de visite', 'بطاقة زيارة', 'بطاقات الزيارة'), 'entetes': ('en-têtes de lettre', 'ورقة رسائل', 'أوراق الرسائل'), 'enveloppes': ('enveloppes', 'ظرف', 'الأظرف'), 'chemises': ('chemises à rabat', 'ملف', 'الملفات'),
 'ordonnances': ('ordonnances', 'وصفة طبية', 'الوصفات الطبية'), 'certificats': ('certificats médicaux', 'شهادة طبية', 'الشهادات الطبية'), 'fiches': ('fiches patients', 'ملف مريض', 'ملفات المرضى'), 'blocs': ('blocs-notes', 'دفتر ملاحظات', 'دفاتر الملاحظات'),
 'carnets': ('carnets', 'دفتر', 'الدفاتر'), 'pochettes': ('pochettes', 'جيب', 'الجيوب'), 'bandes': ('bandes de toilette', 'شريط', 'أشرطة المرحاض'), 'portecartes': ('porte-cartes', 'حافظة بطاقات', 'حافظات البطاقات'), 'accroches': ('accroche-portes', 'معلقة أبواب', 'معلقات الأبواب'),
 'tombola': ('carnets de tombola', 'دفتر طمبولا', 'دفاتر الطمبولا'), 'chevalets': ('chevalets', 'حامل', 'الحوامل'), 'sets': ('sets de table', 'مفرش طاولة', 'مفارش الطاولة'), 'menus': ('menus à emporter', 'قائمة طعام', 'قوائم الطعام'), 'depliants': ('dépliants', 'مطوية', 'المطويات'),
 'flyers': ('flyers', 'منشور', 'المنشورات'), 'affiches': ('affiches', 'ملصقة', 'الملصقات'), 'etiquettes': ('étiquettes', 'لاصقة', 'اللاصقات'), 'autocollants': ('autocollants', 'ملصق صغير', 'الملصقات الصغيرة'), 'etiqcles': ('étiquettes porte-clés', 'بطاقة مفاتيح', 'بطاقات المفاتيح'),
 'colis': ('étiquettes colis', 'لاصقة طرود', 'لاصقات الطرود'), 'boncadeaux': ('bons cadeaux', 'قسيمة هدية', 'قسائم الهدايا'), 'garanties': ('certificats de garantie', 'شهادة ضمان', 'شهادات الضمان'), 'attestations': ('attestations', 'شهادة', 'الشهادات'),
 'sousmain': ('sous-mains calendriers', 'روزنامة مكتب', 'روزنامات المكتب'), 'calpoche': ('calendriers de poche', 'روزنامة جيب', 'روزنامات الجيب')}
PACKS = {'essentiel': ('Le pack médecin Essentiel,', 'باقة الطبيب الأساسية،'), 'cabinet': ('Le pack médecin Cabinet,', 'باقة العيادة،'), 'medcomplet': ('Le pack médecin Complet,', 'باقة الطبيب الكاملة،'), 'labo': ('Le pack laboratoire,', 'باقة المخبر،'), 'imagerie': ('Le pack imagerie,', 'باقة التصوير الطبي،'),
 'demarrage': ('Le pack Démarrage,', 'باقة الانطلاق،'), 'societe': ('Le pack Société,', 'باقة الشركة،'), 'complet': ('Le pack Complet,', 'الباقة الكاملة،'), 'scandar': ('Avec le code QR Scandar,', 'مع سكاندار،')}

# ---------- nombres ----------
U = ['', 'واحد', 'اثنين', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثني عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر']
D = ['', '', 'عشرين', 'ثلاثين', 'أربعين', 'خمسين', 'ستين', 'سبعين', 'ثمانين', 'تسعين']
C = ['', 'مئة', 'مائتين', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة']
def arabe(n):
    m, r = divmod(n, 1000); L = []
    if m: L.append('ألف' if m == 1 else 'ألفين' if m == 2 else arabe(m) + (' آلاف' if m <= 10 else ' ألف'))
    c, d = divmod(r, 100)
    if c: L.append(C[c])
    if d: L.append(U[d] if d < 20 else D[d // 10] if d % 10 == 0 else U[d % 10] + ' و' + D[d // 10])
    return ' و'.join(L)
def compte(n, un, deux, pluriel, accusatif):
    f = n % 100
    return deux if n == 2 else arabe(n) + ' ' + (pluriel if 3 <= f <= 10 else accusatif if f > 10 else un)
def montant(v):
    e = int(v); m = round((v - e) * 1000)
    fr = ('mille et ' + num2words(e - 1000, lang='fr') if 1000 < e < 1010 else num2words(e, lang='fr')) + ' dinars' + (' et ' + num2words(m, lang='fr') + ' millimes' if m else '') + ', hors taxes.'
    ar = compte(e, 'دينار', 'دينارين', 'دنانير', 'دينارا') + (' و' + compte(m, 'مليم', 'مليمين', 'مليمات', 'مليما') if m else '') + '، دون الأداءات.'
    return fr, ar
def cle(v): return ('%.3f' % v).rstrip('0').rstrip('.').replace('.', '-')

def toutes():
    S = json.load(open(RACINE + '/commun/hassan/savoir.json', encoding='utf8')); T = dict(PHRASES)
    for k, (fr, un, pl) in PRODUITS.items(): T['n-' + k] = (fr + ',', pl + '،')
    for k, v in PACKS.items(): T['k-' + k] = v
    M, Q = set(), set()
    for l in S['lignes']:
        p = (re.search(r'produit=([a-z0-9]+)', l.get('lien', '')) or [0, ''])[1]
        for q, v in l['prix'].items():
            M.add(v)
            if q != 'prix' and p in PRODUITS: Q.add((p, int(q)))
    for l in S['carnets']:
        for q, v in l['prix'].items(): M.add(round(v * int(q), 3)); Q.add(('carnets', int(q)))
    for v in M: T['p-' + cle(v)] = montant(v)
    for p, q in Q:
        fr, un, _ = PRODUITS[p]; T[f'q-{p}-{q}'] = (num2words(q, lang='fr') + ' ' + fr + ',', ('عشر' if q == 10 else arabe(q)) + ' ' + un + '،')
    return T

# ce que la voix doit lire pour bien prononcer ces mots
PRONONCE = {'fr': {'sets de table': 'sètes de table', 'flyers': 'flayeurs'}, 'ar': {}}
def lire(t, lang):
    for a, b in PRONONCE[lang].items(): t = t.replace(a, b)
    return t
def simple(t): return re.sub(r'[^a-z0-9\u0621-\u064a]+', '', re.sub('[أإآ]', 'ا', ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if not unicodedata.combining(c))).replace('ى', 'ي').replace('ة', 'ه').replace('مائ', 'مئ').replace('آ', 'ا'))
def en_mots(t, lang):
    """Whisper écrit souvent les nombres en chiffres : on les remet en toutes lettres pour comparer."""
    t = re.sub(r'(\d)[ .,](?=\d{3}(?!\d))', r'\1', t)
    return re.sub(r'\d+', lambda m: ' ' + (num2words(int(m[0]), lang='fr').replace('-', ' ') if lang == 'fr' else arabe(int(m[0]))) + ' ', t)

def nombre(k): return float(k[2:].replace('-', '.')) if k[:2] == 'p-' else int(k.rsplit('-', 1)[1])
def exact(k, texte, dit, lang):
    n = nombre(k); e = int(n); d = simple(en_mots(dit, lang)); r = lambda t: difflib.SequenceMatcher(None, simple(t), d, autojunk=False).ratio(); i = 0 if lang == 'fr' else 1
    if k[:2] == 'p-': ecrit = lambda v: montant(v)[i]
    else: mot = PRODUITS[k[2:].rsplit('-', 1)[0]]; ecrit = lambda v: (num2words(v, lang='fr') + ' ' + mot[0]) if i == 0 else arabe(v) + ' ' + mot[1]
    V = {n + x for x in (-1000, -600, -500, -400, -300, -200, -100, -60, -50, -40, -30, -20, -10, -1, 1, 10, 20, 30, 40, 50, 60, 100, 200, 300, 400, 500, 600, 1000) if n + x > 0} | {e + m for m in (.05, .1, .15, .2, .25, .3, .4, .5, .6, .7, .8, .85, .9, .95)} | {x for x in (e % 100, e % 1000, e * 10, e / 10, e / 100) if x >= 1 and x == int(x)}
    if k[:2] != 'p-': V = {int(v) for v in V if v == int(v)}
    juste = r(ecrit(n))
    return juste >= 0.72 and all(juste > r(ecrit(v if v != int(v) else int(v))) for v in V if abs(v - n) > 1e-6)

def main():
    import numpy as np, sherpa_onnx as so, soundfile as sf
    d = sys.argv[1].rstrip('/') + '/'; w = sys.argv[2].rstrip('/') + '/' if len(sys.argv) > 2 else ''
    m = so.OfflineTtsSupertonicModelConfig(d + 'duration_predictor.int8.onnx', d + 'text_encoder.int8.onnx', d + 'vector_estimator.int8.onnx', d + 'vocoder.int8.onnx', d + 'tts.json', d + 'unicode_indexer.bin', d + 'voice.bin')
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=2)))
    ecoute = {l: so.OfflineRecognizer.from_whisper(encoder=glob.glob(w + '*-encoder.int8.onnx')[0], decoder=glob.glob(w + '*-decoder.int8.onnx')[0], tokens=glob.glob(w + '*-tokens.txt')[0], language=l, num_threads=2) for l in ('fr', 'ar')} if w else {}
    T = toutes(); etat = SORTIE + '/textes.json'; vieux = json.load(open(etat, encoding='utf8')) if os.path.exists(etat) else {}
    def dire(texte, lang, essai=0):
        P = re.split(r'\{ar:(.+?)\}', texte)
        if len(P) == 1: return prise(texte, lang, essai)
        import librosa
        net = lambda y, sr: y[int(.035 * sr):len(y) - int(.05 * sr)]
        force = lambda y: float(np.sqrt((y[np.abs(y) > .01] ** 2).mean())); haut = lambda y, sr: float(np.nanmedian(librosa.pyin(y, fmin=55, fmax=300, sr=sr)[0]))
        avant, sr = prise(P[0].strip(), lang, essai); mot, _ = prise(P[1] + '،', 'ar', essai + 1); apres, _ = prise(P[2].strip(), lang, essai)
        avant, mot, apres = net(avant, sr), net(mot, sr), net(apres, sr)
        ecart = 12 * np.log2(haut(avant, sr) / haut(mot, sr)) - 1.2   # le mot est remonté au ton de la phrase
        mot = librosa.effects.pitch_shift(mot, sr=sr, n_steps=float(np.clip(ecart, -3, 3)), n_fft=4096)
        r = lambda y: y * np.minimum(1, np.minimum(np.arange(len(y)), np.arange(len(y))[::-1]) / (.008 * sr)); vide = lambda x: np.zeros(int(x * sr), 'f')
        return np.concatenate([vide(.04), r(avant), vide(.05), r(mot * min(1.6, force(avant) / force(mot))), vide(.13), r(apres * force(avant) / force(apres)), vide(.06)]).astype('f'), sr
    def prise(texte, lang, essai=0):
        g = so.GenerationConfig(); g.sid = TIMBRE; g.num_steps = PAS; g.speed = VITESSE - 0.03 * essai; g.extra = {'lang': lang}
        r = tts.generate(lire(texte, lang), g); y = np.array(r.samples, dtype=np.float32); sr = r.sample_rate
        fort = np.where(np.convolve(np.abs(y), np.ones(441) / 441, 'same') > 0.006)[0]
        if not len(fort): return np.zeros(sr, 'f'), sr
        return np.concatenate([np.zeros(int(.04 * sr), 'f'), y[max(0, fort[0] - int(.02 * sr)):fort[-1] + int(.06 * sr)], np.zeros(int(.06 * sr), 'f')]), sr
    def reecouter(y, sr, texte, lang):
        if not w: return 1, ''
        s = ecoute[lang].create_stream(); s.accept_waveform(sr, y); ecoute[lang].decode_stream(s); dit = s.result.text.strip()
        return difflib.SequenceMatcher(None, simple(texte.replace('{ar:حسّان}', 'Hassan')), simple(en_mots(dit, lang)), autojunk=False).ratio(), dit
    def garder(k, lang, y, sr, note, dit):
        sf.write('/tmp/hsn-voix.wav', y, sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/hsn-voix.wav', '-af', 'highpass=f=55,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=24000', '-ac', '1', '-b:a', '48k', '-map_metadata', '-1', f'{SORTIE}/{lang}/{k}.mp3'], check=True)
        vieux.setdefault(lang, {})[k] = T[k][0 if lang == 'fr' else 1]
        json.dump(vieux, open(etat, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True); print(f'{note:.2f} {lang}/{k} | {dit}', flush=True)
    DOUTE = []
    for i, lang in enumerate(('fr', 'ar')):
        os.makedirs(f'{SORTIE}/{lang}', exist_ok=True)
        A = [k for k in sorted(T) if vieux.get(lang, {}).get(k) != T[k][i] or not os.path.exists(f'{SORTIE}/{lang}/{k}.mp3')]
        for k in A:
            t = T[k][i]; chiffre = k[:2] == 'p-' or bool(re.search(r'-\d+$', k)); mieux = (-1,)
            for essai in range(7 if w else 1):
                # une phrase très courte se dit mieux avec un petit mot devant
                devant = '' if k[:2] != 'p-' or essai % 2 == 0 else ('Cela fait ' if lang == 'fr' else 'السعر ')
                y, sr = dire(devant + t, lang, essai // 2); note, dit = reecouter(y, sr, devant + t, lang)
                if chiffre and w and not exact(k, t, dit.replace(devant.strip(), '') if devant else dit, lang): note -= 1
                if note > mieux[0]: mieux = (note, dit, y, sr)
                if note > (0.8 if chiffre else 0.9): break
            garder(k, lang, mieux[2], mieux[3], mieux[0], mieux[1])
            if w and mieux[0] < (0.72 if chiffre else 0.8): DOUTE.append((lang, k))
        for f in os.listdir(f'{SORTIE}/{lang}'):
            if f[:-4] not in T: os.remove(f'{SORTIE}/{lang}/{f}')
        vieux[lang] = {k: v for k, v in vieux[lang].items() if k in T}
    json.dump(vieux, open(etat, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    print('à revoir :', [f'{l}/{k}' for l, k in DOUTE] or 'rien')
if __name__ == '__main__': main()
