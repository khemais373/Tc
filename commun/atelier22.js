(() => {
  'use strict';
  const rtl = document.documentElement.lang === 'ar';
  const L = (fr,ar) => rtl ? ar : fr;
  const prefix = rtl ? '/ar' : '';
  const find = document.getElementById('tc-find');
  if (find) {
    const products = [
      ['cartes','Cartes de visite','بطاقات زيارة','carte visite business rdv rendez vous'],
      ['ordonnances','Ordonnances','وصفات طبية','ordonnance ordonnancier طبيب'],
      ['carnets','Carnets autocopiants','دفاتر ذاتية النسخ','carnet facture bon livraison devis ncr bon commande فواتير'],
      ['entetes','En-têtes de lettre','ورق مراسلات','entete entêtes en tête papier a4'],
      ['enveloppes','Enveloppes','أظرفة','enveloppe dl ظرف'],
      ['chemises','Chemises à rabat','حافظات بلسان','chemise dossier'],
      ['flyers','Flyers A5','منشورات','flyer prospectus'],
      ['menus','Menus à emporter','قوائم الطعام','menu restaurant carte طعام'],
      ['blocs','Blocs-notes','دفاتر ملاحظات','bloc note'],
      ['certificats','Certificats médicaux','شهادات طبية','certificat'],
      ['fiches','Fiches patient','بطاقات المرضى','fiche dossier patient'],
      ['pochettes','Pochettes d’imagerie','أظرفة الأشعة','pochette radio imagerie'],
      ['bandes','Bandes de toilette','أشرطة نظافة','hotel'],
      ['portecartes','Porte-cartes','حامل بطاقات','porte carte hôtel'],
      ['accroches','Accroche-portes','معلقات الأبواب','porte hotel'],
      ['tombola','Tickets de tombola','تذاكر سحب','tickets'],
      ['chevalets','Chevalets QR code','حوامل رمز QR','chevalet table'],
      ['sets','Sets de table','مفارش طاولة','restaurant'],
      ['depliants','Dépliants','مطويات','depliant brochure'],
      ['affiches','Affiches A3','ملصقات A3','affiche poster'],
      ['etiquettes','Étiquettes produit','ملصقات المنتج','etiquette'],
      ['autocollants','Autocollants','ملصقات لاصقة','adhesif stickers'],
      ['etiqcles','Étiquettes de clés','بطاقات مفاتيح','cle hotel'],
      ['colis','Étiquettes de colis','ملصقات الطرود','colis transport'],
      ['boncadeaux','Bons cadeaux','قسائم هدايا','bon cadeau'],
      ['garanties','Certificats de garantie','شهادات ضمان','garantie'],
      ['attestations','Attestations','شهادات','diplome'],
      ['sousmain','Sous-mains','مفارش مكتب','bureau calendrier'],
      ['calpoche','Calendriers de poche','رزنامات جيب','calendrier']
    ];
    const list = document.querySelector('#tc-matches');
    const fold = s => window.TC?.normaliser(s) || s.toLowerCase();
    let active = -1;
    const close = () => {
      active = -1; list.hidden = true;
      find.setAttribute('aria-expanded','false'); find.removeAttribute('aria-activedescendant');
    };
    const refresh = () => {
      close();
      const q = find.value.trim();
      if (!q) return;
      const words = fold(q).split(/\s+/).filter(Boolean);
      const items = products.filter(row => words.every(w=>fold(row.slice(1).join(' ')).includes(w))).slice(0,4)
        .map(([k,fr,ar])=>[L(fr,ar),L('Produit','منتج'),prefix+'/conception/?produit='+k]);
      for (const x of (window.TC?.chercher(q)||[]).slice(0,3)) items.push([L(x.fr,x.ar),L('Métier','مهنة'),prefix+'/metier/'+x.slug+'/']);
      if (!items.length) items.push([L('Aucun résultat · Tous les produits','لا توجد نتيجة · كل المنتجات'),'',prefix+'/conception/#catalogue']);
      list.replaceChildren(...items.map(([name,category,url],i)=>{
        const link = document.createElement('a'), type = document.createElement('small');
        link.setAttribute('role','option'); link.setAttribute('aria-selected','false');
        link.href = url; link.id = 'tc-result-'+i; link.tabIndex = -1;
        type.textContent = category;
        link.append(name,type); return link;
      }));
      list.hidden = false; find.setAttribute('aria-expanded','true');
    };
    find.addEventListener('input',refresh); find.addEventListener('focus',refresh);
    find.addEventListener('keydown', ev=>{
      if(ev.key==='Escape') return close();
      if (list.hidden) return;
      const nodes = [...list.children];
      if (ev.key === 'Enter') {ev.preventDefault();nodes[Math.max(0,active)]?.click();return;}
      if(!['ArrowDown','ArrowUp'].includes(ev.key)) return;
      ev.preventDefault();
      active = (active<0 && ev.key==='ArrowUp') ? nodes.length-1 : (active+(ev.key==='ArrowDown'?1:-1)+nodes.length)%nodes.length;
      nodes.forEach((n,i)=>n.setAttribute('aria-selected',String(i===active)));
      find.setAttribute('aria-activedescendant',nodes[active].id);
      nodes[active].scrollIntoView({block:'nearest'});
    });
    document.addEventListener('pointerdown',e=>{if(!find.parentElement.contains(e.target)) close();});
    find.addEventListener('blur',()=>setTimeout(()=>{if(!find.parentElement.contains(document.activeElement))close();},140));
    const frame = document.querySelector('.atelier-showcase');
    if(frame && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
      frame.addEventListener('pointermove',e=>{
        const box = frame.getBoundingClientRect();
        frame.style.setProperty('--px',((e.clientX-box.left)/box.width-.5)*-10+'px');
        frame.style.setProperty('--py',((e.clientY-box.top)/box.height-.5)*-8+'px');
      });
      frame.addEventListener('pointerleave',()=>{frame.style.removeProperty('--px');frame.style.removeProperty('--py');});
    }
  }
  const steps = document.querySelector('#catalogue .tc-steps');
  if(steps) {
    let current = 0;
    const paint = n=>{
      if(current===n)return;
      current=n;
      [...steps.children].forEach((li,i)=>{
        if (i+1===n) li.setAttribute('aria-current','step'); else li.removeAttribute('aria-current');
        li.classList.toggle('tc-done',i+1<n);
      });
    };
    const stepOnPage = () => paint(document.querySelector('#tcSearch').getBoundingClientRect().top < innerHeight*.55 ? 2 : 1);
    stepOnPage();
    window.addEventListener('scroll',stepOnPage,{passive:true});
  }
})();
