"""Mini-site : donner du corps à la page avec le contenu réel de scandar.tn (récupéré par Firecrawl le 6 déc. 2026)."""
import re, sys, pathlib
R = pathlib.Path(sys.argv[1])
DEMO = 'https://experience.scandar.tn/gD8SPA'
F = "font-family=\"Instrument Sans,'Cairo',sans-serif\""

def ecran(contenu, titre_haut):
    return (f'<svg viewBox="0 0 276 500" width="100%" height="100%" direction="ltr" style="direction:ltr" role="img" aria-label="{titre_haut}">'
            f'<rect width="276" height="500" fill="#F7F5EF"/>{contenu}</svg>')

def ecrans(ar):
    T = (lambda fr, a: a if ar else fr)
    x0, anc = (260, 'end') if ar else (16, 'start')
    # 1. choix de la langue (comme la vraie page Scandar)
    e1 = ('<rect width="276" height="190" fill="#0D6E6E"/><circle cx="138" cy="74" r="34" fill="#fff"/>'
          f'<text x="138" y="82" text-anchor="middle" {F} font-size="20" font-weight="700" fill="#0D6E6E">SC</text>'
          f'<text x="138" y="140" text-anchor="middle" {F} font-size="17" font-weight="700" fill="#fff" letter-spacing="2">SCANDAR</text>'
          f'<text x="138" y="162" text-anchor="middle" {F} font-size="11" fill="#CFE3E1">Scan Digital Access Room</text>'
          f'<text x="138" y="228" text-anchor="middle" {F} font-size="15" font-weight="700" fill="#12151A">Choose your language</text>'
          + ''.join(f'<rect x="40" y="{248+i*50}" width="196" height="38" rx="19" fill="{"#12151A" if i == 0 else "#fff"}" stroke="#D2CDBF"/>'
                    f'<text x="138" y="{272+i*50}" text-anchor="middle" {F} font-size="14" font-weight="600" fill="{"#fff" if i == 0 else "#12151A"}">{l}</text>'
                    for i, l in enumerate(['🇫🇷 Français', '🇬🇧 English', '🇹🇳 عربي']))
          + f'<rect x="40" y="412" width="196" height="42" rx="12" fill="#0D6E6E"/><text x="138" y="438" text-anchor="middle" {F} font-size="14" font-weight="700" fill="#fff">Continue</text>')
    # 2. les onglets d'un restaurant
    ong = [T('Menu du jour', 'قائمة اليوم'), T('Carte des boissons', 'المشروبات'), T('Horaires et adresse', 'المواعيد والعنوان'), T('Réserver sur WhatsApp', 'احجز عبر واتساب'), T('Votre avis', 'رأيك يهمنا')]
    e2 = (f'<rect width="276" height="96" fill="#5A1A26"/><text x="138" y="50" text-anchor="middle" {F} font-size="19" font-weight="700" fill="#fff">Dar Zitouna</text>'
          f'<text x="138" y="72" text-anchor="middle" {F} font-size="11" fill="#E8D5B0">{T("Restaurant traditionnel · Tunis", "مطعم تقليدي · تونس")}</text>'
          + ''.join(f'<rect x="16" y="{114+i*66}" width="244" height="54" rx="14" fill="#fff" stroke="#E1DDD1"/>'
                    f'<rect x="{224 if ar else 28}" y="{127+i*66}" width="28" height="28" rx="8" fill="#5A1A26" opacity=".14"/>'
                    f'<text x="{214 if ar else 66}" y="{146+i*66}" text-anchor="{anc}" {F} font-size="14" font-weight="600" fill="#12151A">{l}</text>'
                    f'<text x="{30 if ar else 246}" y="{146+i*66}" text-anchor="middle" font-size="16" fill="#5A1A26">{"‹" if ar else "›"}</text>'
                    for i, l in enumerate(ong)))
    # 3. un document PDF (le menu)
    plats = [(T('Couscous au poisson', 'كسكسي بالحوت'), '24'), (T('Ojja merguez', 'عجة مرقاز'), '14'), (T('Brik à l’œuf', 'بريك بالعظم'), '5'), (T('Salade méchouia', 'سلاطة مشوية'), '7'), (T('Makroudh', 'مقروض'), '4')]
    e3 = (f'<rect width="276" height="60" fill="#12151A"/><text x="138" y="37" text-anchor="middle" {F} font-size="14" font-weight="700" fill="#fff">{T("Menu du jour · PDF", "قائمة اليوم · PDF")}</text>'
          '<rect x="22" y="78" width="232" height="396" rx="6" fill="#fff" stroke="#E1DDD1"/>'
          f'<text x="138" y="118" text-anchor="middle" {F} font-size="16" font-weight="700" fill="#5A1A26">{T("Menu", "القائمة")}</text>'
          '<line x1="98" y1="130" x2="178" y2="130" stroke="#C9A45C" stroke-width="1.5"/>'
          + ''.join(f'<text x="{232 if ar else 44}" y="{170+i*52}" text-anchor="{anc}" {F} font-size="13" font-weight="600" fill="#12151A">{p}</text>'
                    f'<text x="{44 if ar else 232}" y="{170+i*52}" text-anchor="{"start" if ar else "end"}" {F} font-size="13" font-weight="700" fill="#5A1A26">{prix} DT</text>'
                    f'<line x1="44" y1="{184+i*52}" x2="232" y2="{184+i*52}" stroke="#EFECE3"/>'
                    for i, (p, prix) in enumerate(plats)))
    # 4. contacts et réseaux
    bt = [(T('Appeler', 'اتصل'), '#0D6E6E'), ('WhatsApp', '#1FA855'), (T('Itinéraire', 'الطريق'), '#12151A'), ('Instagram', '#C13584'), (T('Enregistrer le contact', 'احفظ جهة الاتصال'), '#3D434D')]
    e4 = (f'<rect width="276" height="120" fill="#0D6E6E"/><circle cx="138" cy="52" r="26" fill="#fff"/><text x="138" y="59" text-anchor="middle" {F} font-size="16" font-weight="700" fill="#0D6E6E">AT</text>'
          f'<text x="138" y="102" text-anchor="middle" {F} font-size="15" font-weight="700" fill="#fff">{T("Auto-école Trabelsi", "مدرسة الطرابلسي لتعليم السياقة")}</text>'
          + ''.join(f'<rect x="30" y="{140+i*62}" width="216" height="46" rx="23" fill="{c}"/><text x="138" y="{168+i*62}" text-anchor="middle" {F} font-size="14" font-weight="700" fill="#fff">{l}</text>' for i, (l, c) in enumerate(bt)))
    leg = [T('Le client choisit sa langue', 'الحريف يختار لغته'), T('Vos onglets, rangés par langue', 'أقسامك، مرتبة حسب اللغة'), T('Vos menus et documents en PDF', 'قوائمك ووثائقك بصيغة PDF'), T('Contacts, WhatsApp et réseaux', 'الاتصال وواتساب والشبكات')]
    return [ecran(e, l) for e, l in zip((e1, e2, e3, e4), leg)], leg

def section_ecrans(ar):
    T = (lambda fr, a: a if ar else fr)
    svgs, leg = ecrans(ar)
    figs = ''.join(f'<figure class="ms-photo ms-ecran"><div class="vide">{s}</div><img src="/images/mini-site/photo-{i+1}.webp" alt="{l}" loading="lazy" onerror="this.remove()"><figcaption>{l}</figcaption></figure>' for i, (s, l) in enumerate(zip(svgs, leg)))
    return (f'<section class="ms-sec"><h2>{T("Votre mini-site, écran par écran", "موقعك المصغّر، شاشة بشاشة")}</h2>'
            f'<p class="sous">{T("Un QR code ou un simple lien, et une page qui parle la langue de chaque visiteur : menus, contacts, PDF, réseaux sociaux, localisation. Sans application à installer.", "كود QR أو رابط بسيط، وصفحة تتكلم لغة كل زائر: قوائم، اتصال، ملفات PDF، شبكات اجتماعية، موقع. دون أي تطبيق.")}</p>'
            f'<div class="ms-photos">{figs}</div>'
            f'<p class="ms-note"><a href="{DEMO}" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline">{T("Ouvrir une vraie page Scandar sur votre téléphone →", "افتح صفحة Scandar حقيقية على هاتفك ←")}</a></p></section>')

def section_pour_qui(ar):
    T = (lambda fr, a: a if ar else fr)
    cartes = [(T('Hôtels', 'النزل'), T('Accueil multilingue, informations pratiques, services et menus accessibles dès l’arrivée.', 'استقبال بعدة لغات، معلومات عملية، خدمات وقوائم في متناول النزيل منذ وصوله.')),
              (T('Restaurants et cafés', 'المطاعم والمقاهي'), T('Votre carte traduite en plusieurs langues, mise à jour en temps réel, sans réimpression.', 'قائمتك مترجمة إلى عدة لغات، محدَّثة في الحين، دون إعادة طباعة.')),
              (T('Commerces et pros', 'التجارة والمهن'), T('Boutiques, garages, cabinets, artisans : vos services et vos coordonnées, simplement.', 'محلات، ورشات، عيادات، حرفيون: خدماتكم ومعطيات الاتصال بكل بساطة.')),
              (T('Influenceurs', 'المؤثرون'), T('Tous vos réseaux et liens réunis sur une seule page élégante, partagée en un scan.', 'كل شبكاتك وروابطك في صفحة واحدة أنيقة، تُفتح بمسح واحد.'))]
    etapes = [(T('Vous choisissez', 'تختار'), T('Vos langues, vos onglets, vos liens, votre logo et vos couleurs.', 'لغاتك، أقسامك، روابطك، شعارك وألوانك.')),
              (T('Vous recevez', 'تتسلم'), T('Un lien unique à partager partout et un QR code à imprimer où vous voulez.', 'رابطاً فريداً تشاركه في كل مكان وكود QR تطبعه حيث تشاء.')),
              (T('Vos clients scannent', 'حرفاؤك يمسحون'), T('D’un scan ou d’un clic, la page s’ouvre dans leur langue, sur leur téléphone.', 'بمسح أو بنقرة، تُفتح الصفحة بلغتهم على هواتفهم.'))]
    return (f'<section class="ms-sec"><h2>{T("Pour qui ?", "لمن؟")}</h2><div class="ms-grille ms-grille4">'
            + ''.join(f'<div class="ms-carte"><b>{a}</b><p>{b}</p></div>' for a, b in cartes) + '</div></section>'
            f'<section class="ms-sec"><h2>{T("Prêt en 3 étapes", "جاهز في 3 خطوات")}</h2><div class="ms-grille">'
            + ''.join(f'<div class="ms-carte"><b><span class="ms-num">{i+1}</span> {a}</b><p>{b}</p></div>' for i, (a, b) in enumerate(etapes)) + '</div></section>')

def section_formules(ar, ancien):
    T = (lambda fr, a: a if ar else fr)
    dt, ht = T('DT', 'د.ت'), T('HT / mois', 'دون الأداءات / شهرياً')
    f = [('Gratuit' if not ar else 'مجاني', '0', T('Pour démarrer et tester.', 'للبداية والتجربة.'), [T('1 langue', 'لغة واحدة'), T('2 onglets', 'قسمان'), T('Texte, liens, e-mail et téléphone', 'نص، روابط، بريد وهاتف'), T('QR code personnalisé', 'كود QR مخصص')], ''),
         ('Essentiel', '20', T('Soit 120 DT HT pour 6 mois.', 'أي 120 د.ت دون الأداءات لـ 6 أشهر.'), [T('3 langues', '3 لغات'), T('8 onglets par langue', '8 أقسام لكل لغة'), T('Logo et couleurs personnalisés', 'شعار وألوان مخصصة'), T('Texte, liens, contacts et PDF', 'نص، روابط، اتصال وPDF'), T('Formulaire de réclamation restaurant', 'استمارة شكاوى للمطعم')], ''),
         ('Premium', '40', T('Soit 240 DT HT pour 6 mois.', 'أي 240 د.ت دون الأداءات لـ 6 أشهر.'), [T('Langues illimitées (+20)', 'لغات غير محدودة (+20)'), T('Onglets illimités par langue', 'أقسام غير محدودة لكل لغة'), T('Statistiques détaillées des scans', 'إحصائيات مفصلة للمسح'), T('Formulaire de réclamation hôtel', 'استمارة شكاوى للنزل'), T('Support prioritaire', 'دعم ذو أولوية')], ' fort')]
    cols = ''.join(f'<div class="ms-formule{fo}"><b style="font-size:1.1rem">{n}</b><div class="prix">{p} {dt} <small>{ht}</small></div><p class="ms-note" style="margin:0 0 10px">{s}</p><ul>{"".join(f"<li>{x}</li>" for x in li)}</ul></div>' for n, p, s, li, fo in f)
    notes = re.findall(r'<p class="ms-note"[^>]*>.*?</p>', ancien, re.S)
    return (f'<section class="ms-sec"><h2>{T("Trois formules, au mois", "ثلاث صيغ، بالشهر")}</h2>'
            f'<p class="sous">{T("Abonnement de 6 mois ou d’un an. Avec l’engagement d’un an : 2 mois offerts.", "اشتراك لمدة 6 أشهر أو سنة. مع الالتزام لسنة: شهران مجاناً.")}</p>'
            f'<div class="ms-formules ms-formules3">{cols}</div>' + ''.join(notes) + '</section>')

CSS = ('.ms-formules3{grid-template-columns:repeat(3,1fr)}.ms-grille4{grid-template-columns:repeat(4,1fr)}'
       '.ms-photo.ms-ecran{aspect-ratio:auto;display:flex;flex-direction:column;background:#fff;border:1px solid var(--line)}.ms-ecran .vide{position:relative;inset:auto;display:block;padding:0;background:#F7F5EF;aspect-ratio:276/500}.ms-ecran .vide svg{display:block;width:100%;height:100%}.ms-ecran figcaption{position:static;margin:0;border-radius:0;background:#fff;padding:10px 12px}'
       '.ms-num{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--teal-dk);color:#fff;font-size:.85rem;margin-inline-end:6px}'
       '@media(max-width:860px){.ms-formules3,.ms-grille4{grid-template-columns:1fr}}')

for rel, ar in (('mini-site/index.html', False), ('ar/mini-site/index.html', True)):
    p = R / rel; t = p.read_text()
    T = (lambda fr, a: a if ar else fr)
    t = re.sub(r'href="https://scandar\.tn/" data-demo', f'href="{DEMO}" data-demo', t)
    secs = re.findall(r'<section class="ms-sec">.*?</section>', t, re.S)
    t = t.replace(secs[0], section_ecrans(ar), 1)                       # « le mini-site en vrai »
    t = t.replace(secs[1], secs[1] + section_pour_qui(ar), 1)          # après « ce que contient »
    t = t.replace(secs[2], section_formules(ar, secs[2]), 1)           # formules
    # formulaire : formule gratuite + durée d'engagement
    a = re.search(r'<div class="ms-choix"><label><input type="radio" name="formule" value="Essentiel" checked>.*?</div>', t, re.S)
    t = t[:a.start()] + ('<div class="ms-choix">'
        f'<label><input type="radio" name="formule" value="Gratuit"> {T("Gratuit · 0 DT", "مجاني · 0 د.ت")}</label>'
        f'<label><input type="radio" name="formule" value="Essentiel" checked> Essentiel · 20 {T("DT", "د.ت")}</label>'
        f'<label><input type="radio" name="formule" value="Premium"> Premium · 40 {T("DT", "د.ت")}</label></div>'
        f'<label>{T("Durée", "المدة")}</label><div class="ms-choix">'
        f'<label><input type="radio" name="duree" value="6 mois" checked> {T("6 mois", "6 أشهر")}</label>'
        f'<label><input type="radio" name="duree" value="1 an (2 mois offerts)"> {T("1 an · 2 mois offerts", "سنة · شهران مجاناً")}</label></div>') + t[a.end():]
    t = t.replace('.ms-wa{', CSS + '.ms-wa{', 1) if '.ms-formules3' not in t else t
    p.write_text(t); print('ok', rel)
