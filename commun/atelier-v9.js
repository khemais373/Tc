(() => {
  const ar = document.documentElement.lang === 'ar';
  const selectText = (fr, rtl) => ar ? rtl : fr;
  const samples = {
    cartes:['Carte de visite','بطاقة زيارة'],enveloppes:['Enveloppe DL','ظرف DL'],
    chemises:['Chemise à rabat','حافظة بلسان'],entetes:['En-tête de lettre','ورق مراسلات'],blocs:['Bloc-notes','دفتر ملاحظات']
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
