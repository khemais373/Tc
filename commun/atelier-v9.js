(() => {
  const ar = document.documentElement.lang === 'ar';
  const selectText = (fr, rtl) => ar ? rtl : fr;
  const samples = {
    cartes:['Carte de visite','بطاقة زيارة'],enveloppes:['Enveloppe DL','ظرف DL'],
    chemises:['Chemise à rabat','حافظة بلسان'],entetes:['En-tête de lettre','ورق مراسلات'],blocs:['Bloc-notes','دفتر ملاحظات'],
    /* 13 déc. 2026 : photos produits du lot 5 */
    accroches:['Accroche-porte d’hôtel','معلّقة باب الفندق'],affiches:['Affiche A3','ملصق A3'],attestations:['Attestation ou diplôme A4','شهادة أو ديبلوم A4'],autocollants:['Petit autocollant','ملصق صغير'],
    bandes:['Bande de toilette','شريط المرحاض'],boncadeaux:['Bon cadeau','قسيمة هدية'],calpoche:['Calendrier de poche 2027','رزنامة جيب 2027'],carnets:['Carnet autocopiant','دفتر بنسخ'],
    chevalets:['Chevalet QR code','حامل رمز QR'],colis:['Étiquette colis','ملصق طرد'],depliants:['Dépliant 3 volets','مطوية بثلاث صفحات'],etiqcles:['Étiquette porte-clés','بطاقة مفاتيح'],
    etiquettes:['Étiquette produit','ملصق منتج'],flyers:['Flyer A5','منشور A5'],garanties:['Certificat de garantie','شهادة ضمان'],portecartes:['Porte-carte clé d’hôtel','حافظة بطاقة الغرفة'],sets:['Set de table','مفرش طاولة'],sousmain:['Sous-main calendrier 2027','مفرش مكتب برزنامة 2027'],tombola:['Carnet de tombola','دفتر يانصيب'],
    /* 13 déc. 2026 : photos produits du lot 10 */
    certificats:['Bloc de certificats médicaux','دفتر شهادات طبية'],ordonnances:['Bloc d’ordonnances','دفتر وصفات طبية'],pochettes:['Pochette d’imagerie','حافظة صور طبية'],fiches:['Fiche patient','بطاقة مريض']
  };
  function rendreCoupDoeil(key){
    const panel=document.getElementById('atelierProduit');
    if(!panel)return;
    panel.hidden=!samples[key];
    if(panel.hidden || panel.dataset.sample===key)return;
    panel.dataset.sample=key;
    const img=new Image();img.src='/images/produits/'+key+'.webp';img.width=960;img.height=720;
    img.alt=selectText(...samples[key]);img.loading='lazy';
    const label=document.createElement('strong');label.textContent=selectText(...samples[key]);
    const copy=document.createElement('div');copy.append(label);panel.replaceChildren(img,copy);
  }
  for (const showcase of document.querySelectorAll('[data-atelier-showcase]')) {
    const buttons = [...showcase.querySelectorAll('button[aria-controls]')];
    const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach((item, i) => {
        item.setAttribute('aria-pressed', String(i === index));
        panels[i].hidden = i !== index;
        panels[i].toggleAttribute('data-motion', i === index);
      });
    }));
  }
  window.TCAtelier = {rendreCoupDoeil};
})();
