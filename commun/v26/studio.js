/* Ensemble métier. Les maquettes et les tarifs sont ceux du Studio. */
(()=>{
  'use strict';
  const ar=document.documentElement.lang==='ar',lang=ar?'ar':'fr';
  const L=(fr,arabic)=>ar?arabic:fr;
  const make=(t,c,...x)=>el(t,{class:c},...x);
  const div=(c,...x)=>make('div',c,...x);
  const btn=(text,cls,fn,attrs={})=>el('button',{type:'button',class:cls,onclick:fn,...attrs},text);
  const title=k=>trA(PRODUITS[k].nom);
  const families=['cartes','entetes','enveloppes','ordonnances','certificats','fiches','chemises','blocs','carnets','pochettes','colis','etiqcles','sets','garanties','autocollants','sousmain','calpoche','portecartes','accroches'];
  const styles=[
    ['metier','Signature','تخصصي'],['classiques','Épuré','بسيط'],
    ['elegants','Élégant','أنيق'],['couleur','Graphique','عصري']
  ];
  const palettes=[
    ['#143C8B|#4E9AEE','Bleu royal','أزرق ملكي'],['#13233E|#C29B61','Marine et sable','كحلي ورملي'],
    ['#285F50|#82B5A4','Sauge','أخضر'],['#88334D|#D87F73','Bordeaux','خمري'],['#302F38|#8F929A','Graphite','رمادي']
  ];
  const symbols={cardiologue:'Cœur et tracé',dentiste:'Dent',pediatre:'Pédiatrie',ophtalmologue:'Œil',laboratoire:'Laboratoire',
    pharmacie:'Pharmacie',kinesitherapeute:'Colonne vertébrale','medecin-generaliste':'Stéthoscope',architecte:'Équerre',
    cafe:'Café',livraison:'Colis',transit:'Conteneur','taxi-louage':'Route',esthetique:'Lotus',
    'agence-voyage':'Valise et avion',formation:'Chapeau de diplômé',immobilier:'Clé de maison',assurance:'Bouclier et coche',
    'expert-comptable':'Calculatrice','agence-web':'Code',telephonie:'Smartphone',photographe:'Appareil photo',
    'salle-sport':'Haltère',coiffure:'Ciseaux',parfumerie:'Flacon de parfum',notaire:'Plume',huissier:'Maillet',
    'conseil-juridique':'Code civil','garage-mecanique':'Clé et engrenage','pieces-auto':'Piston','lavage-auto':'Lavage auto',
    carrosserie:'Voiture de profil','location-voiture':'Clé','auto-ecole':'Volant', 'transport-marchandises':'Camion',
    demenagement:'Colis',plombier:'Robinet et goutte',menuiserie:'Équerre',materiaux:'Briques','entreprise-batiment':'Grue',
    'peinture-decoration':'Maison',bijouterie:'Diamant',librairie:'Livre ouvert',boutique:'Boutique',fleuriste:'Fleur',
    alimentation:'Panier',grossiste:'Chariot',patisserie:'Croissant',traiteur:'Cloche','fast-food':'Couverts croisés',
    dattes:'Palmier dattier',apiculture:'Abeille',huilerie:'Goutte d’huile d’olive',elevage:'Tête de vache',
    pepiniere:'Pousse','exploitation-agricole':'Tracteur',electricien:'Éclair'};
  const slots={
    nom:['Nom et prénom','الاسم واللقب'],societe:['Cabinet ou entreprise','العيادة أو المؤسسة'],tel:['Téléphone','الهاتف'],
    adresse:['Adresse','العنوان'],email:['E-mail','البريد الإلكتروني'],fonction:['Fonction','الصفة']
  };
  function chosenModels(spec,style){
    const group=PRODUITS.cartes.designs.filter(d=>!d.bilingue&&grp(d)===style);
    const exact=group.filter(d=>d.specialites?.includes(spec.slug));
    if(exact.length)return exact;
    const pro=group.filter(d=>d.metiers?.includes(spec.famille)&&!d.specialites?.length);
    if(pro.length)return pro;
    if(style==='metier')return chosenModels(spec,'exception');
    return group.filter(d=>!d.specialites?.length&&(!d.metiers?.includes('medical')||d.metiers.length>1||spec.famille==='medical'));
  }
  function themes(spec){
    const list=LOGOS.filter(m=>m.metier===spec.famille);
    const motif=MOTEUR_METIERS.MOTIF[spec.slug];
    const symbol=list.find(m=>m.nom===symbols[spec.slug])||(Array.isArray(motif)&&list[motif[1]])||list[0];
    return symbol?valeurLogo(symbol.id,'seul',false):null;
  }
  function build(spec,card,duo,fields,logo,quantities){
    const family=spec.famille,interest=PERTINENCE.specialites[spec.slug]||PERTINENCE.familles[family];
    const list=interest.p.filter(k=>families.includes(k)&&PRODUITS[k]&&!PRODUITS[k].champs.some(x=>CHAMPS_CONTENU.includes(x)));
    // Les spécialités très ciblées reçoivent aussi les supports de correspondance du secteur.
    const available=PERTINENCE.familles[family].p;
    for(const k of ['blocs','entetes','enveloppes','chemises']){
      if(list.length>=4)break;
      if(available.includes(k)&&!list.includes(k))list.push(k);
    }
    const items=[];
    for(const k of list){
      const P=PRODUITS[k];
      let d=k==='cartes'?card:assorti(k,card);
      if(!d)d=P.designs.find(x=>grp(x)===grp(card)&&x.metiers?.includes(family)&&!x.specialites?.length)
        ||P.designs.find(x=>x.style!=='eco'&&!x.bilingue&&!x.specialites?.length);
      if(!d)continue;
      const e={design:d,metier:family,couleur:duo,champs:fields,logo,tc26Bundle:true,verso:'assorti',sens:'h',format:'A5',extras:{},...IMPS[k]?.defauts};
      if(TC25.canSwitch(k))e.encre='quadri';
      if(k==='chemises')Object.assign(e,{format:'A4',pellic:'mat',fond:'couleur'});
      if(k==='fiches')Object.assign(e,{papier:350,cols:memo.cols||COLS_FICHE.map(x=>({...x}))});
      if(k==='blocs')Object.assign(e,{fmtBloc:'A5',regle:'lignes',feuilles:50});
      if(k==='carnets'){
        Object.assign(e,{couleur:duo.split('|')[0],doc:interest.c?.find(key=>DOCS[key])||'facture',plis:'2',liasses:'50',
          pap1:'bleu',pap2:'vert',numerotation:'oui',numero:'0001',encreCarnet:'couleur'});
        CarnetsTC.normalize(e);
      }
      TC25.sync(k,e);
      const qs=P.quantites(e);
      const base=['cartes','entetes','enveloppes'].includes(k)?PACK.q:qs[0];
      const q=qs.includes(quantities[k])?quantities[k]:qs.includes(base)?base:qs[0];
      e.quantite=q;
      const item={prod:k,design:d.id,metier:family,couleur:e.couleur,quantite:q,reglages:Panier.reglagesDe(e)};
      items.push({k,e,d,qs,item,face:facesImprimees(k,e)[0]});
      if(items.length===6)break;
    }
    return items;
  }
  function openIdentity(initial,filter){
    if(document.querySelector('.tc26-board'))return;
    const data=window.TC_METIERS;
    const forFamily=f=>data.specialites.filter(x=>x.famille===f);
    let spec=data.specialites.find(s=>s.slug===initial)||forFamily(metier)[0]||data.specialites[0];
    let style=styles.findIndex(s=>s[0]===filter);
    if(style<0)style=0;
    let variation=0,color=0,items=[],detail='',frame=0;
    const skip=new Set(),qty={},fields={...memo.champs};
    const dialog=el('dialog',{class:'tc26-board','aria-labelledby':'tc26-title'});
    const head=make('header','tc26-header',make('b','tc26-mark','TC'),
      el('h2',{id:'tc26-title'},L('Mon identité professionnelle','هويّتي المهنية')),
      btn('×','tc26-exit',()=>dialog.close(),{'aria-label':L('Fermer','إغلاق'),autofocus:true}));
    const selector=(id,fn)=>el('select',{id:'tc26-'+id,onchange:fn});
    const field=(name,ctrl,cls='')=>make(ctrl.classList?.contains('tel-multi')?'div':'label','tc26-label '+cls,el('span',{},name),ctrl);
    const option=(v,t)=>el('option',{value:v},t);
    const family=selector('family',()=>{spec=forFamily(family.value)[0];resetSpec()});
    family.append(...data.familles.map(f=>option(f.cle,f[lang])));
    const specialty=selector('specialty',()=>{spec=data.specialites.find(s=>s.slug===specialty.value);resetSpec()});
    const looks=div('tc26-looks'),swatches=div('tc26-colors');
    const variant=btn(L('Autre modèle','تصميم آخر'),'tc26-link',()=>{variation++;refresh()});
    const identity=div('tc26-fields'),notes=el('p',{class:'tc26-note'});
    const logoMode=selector('logo',refresh);
    if(memo.logo)logoMode.append(option('existing',L('Mon logo actuel','شعاري الحالي')));
    logoMode.append(option('auto',L('Symbole de ma spécialité','رمز التخصص')),option('empty',L('Sans symbole','بلا رمز')));
    if(memo.sansLogo)logoMode.value='empty';
    const left=div('tc26-settings',
      div('tc26-pair',field(L('Métier','المهنة'),family),field(L('Spécialité','التخصص'),specialty)),
      div('tc26-line',el('b',{},L('Style','الطابع')),variant),looks,
      div('tc26-line',el('b',{},L('Couleurs','الألوان')),swatches),identity,
      field(L('Logo','الشعار'),logoMode),notes);
    const stage=div('tc26-stage'),rail=div('tc26-rail'),intro=div('tc26-stagehead');
    const showcase=div('tc26-show',intro,stage,rail);
    const entries=div('tc26-entries'),receipt=div('tc26-receipt'),count=el('b');
    const basket=div('tc26-list',div('tc26-line',count,make('small','',L('Qté · Prix HT','الكمية · دون الأداء'))),entries,receipt);
    const price=el('div',{class:'tc26-total','aria-live':'polite'});
    const go=btn(L('Ajouter au panier','أضف إلى السلة'),'tc26-buy',commit);
    const panel=div('tc26-layout',showcase,left,basket);
    const switcher=div('tc26-tabs');
    function tab(view){
      panel.dataset.view=view;
      for(const button of switcher.children)button.setAttribute('aria-pressed',String(button.dataset.tab===view));
      left.scrollTop=basket.scrollTop=0;
    }
    switcher.append(btn(L('Personnaliser','تخصيص'),' ',()=>tab('settings'),{'data-tab':'settings'}),
      btn(L('Produits et prix','المنتجات والأسعار'),' ',()=>tab('list'),{'data-tab':'list'}));
    panel.append(switcher);
    tab('settings');
    dialog.append(head,panel,div('tc26-bottom',price,go));
    const oldOverflow=document.documentElement.style.overflow;
    const viewport=window.visualViewport;
    function fitKeyboard(){
      const reduced=viewport&&innerWidth<=740&&innerHeight-viewport.height>100&&viewport.scale===1;
      dialog.classList.toggle('tc26-keyboard',!!reduced);
      if(reduced){
        dialog.style.setProperty('--vh',viewport.height+'px');
        dialog.style.setProperty('--offset',viewport.offsetTop+'px');
        if(document.activeElement?.matches('[data-identity]'))document.activeElement.scrollIntoView({block:'nearest',behavior:'instant'});
      }
    }
    viewport?.addEventListener('resize',fitKeyboard);
    viewport?.addEventListener('scroll',fitKeyboard);
    document.body.append(dialog);
    dialog.addEventListener('close',()=>{
      viewport?.removeEventListener('resize',fitKeyboard);viewport?.removeEventListener('scroll',fitKeyboard);
      cancelAnimationFrame(frame);document.documentElement.style.overflow=oldOverflow;
      dialog.remove();
      const url=new URL(location.href);
      if(url.searchParams.has('ensemble')){
        url.searchParams.delete('ensemble');history.replaceState(history.state,'',url);
      }
    },{once:true});
    const inputs={};
    for(const key of ['nom','societe','tel','email','adresse','fonction']){
      const input=key==='tel'?TCTel.champ(fields.tel||'',v=>{fields.tel=v;queue()},{'data-identity':'tel',onfocus:queue,onblur:()=>{stage.querySelector('.tc26-zoom')?.remove();queue()}}):el('input',{type:key==='email'?key:'text',value:fields[key]||'',dir:'auto',maxlength:100,'data-identity':key,
        oninput:()=>{fields[key]=input.value;queue()},onfocus:queue,onblur:()=>{stage.querySelector('.tc26-zoom')?.remove();queue()}});
      inputs[key]=input;
      identity.append(field(slots[key][+ar],input,key==='adresse'||key==='fonction'?'wide':''));
    }
    const selected=()=>items.filter(x=>!skip.has(x.k)).map(x=>x.item);
    function resetSpec(){
      family.value=spec.famille;
      specialty.replaceChildren(...forFamily(spec.famille).map(x=>option(x.slug,x[lang])));
      specialty.value=spec.slug;
      detail='';variation=0;color=0;skip.clear();
      if(!fields.fonction||data.specialites.some(s=>s.fr===fields.fonction)){
        fields.fonction=spec.fr;inputs.fonction.value=fields.fonction;
      }
      const ex=textes(spec.famille,{},null);
      Object.entries(inputs).forEach(([k,input])=>{input.placeholder=ex[k]||''});
      refresh();
    }
    function values(real){
      const v={...fields};
      // Des chaînes vides empêchent les exemples de réapparaître dans les vignettes du panier.
      if(real)for(const k of Object.keys({...COMMUN,...METIERS[spec.famille].exemple}))v[k]??='';
      if(!real)Object.assign(v,textes(spec.famille,{},null),{fonction:fields.fonction});
      v.nom=(v.nom||'').trim()||(v.societe||'').trim();
      v.societe=(v.societe||'').trim()||v.nom;
      v.activite=spec.fr;v.fonction_ar=data.specialites.some(s=>s.ar===memo.champs.fonction_ar)?spec.ar:memo.champs.fonction_ar||spec.ar;v.activite_ar=spec.ar;
      if(ar&&/[\u0600-\u06ff]/.test(v.nom))v.nom_ar=v.nom;
      if(ar&&/[\u0600-\u06ff]/.test(v.societe))v.societe_ar=v.societe;
      return v;
    }
    function refresh(){
      const models=chosenModels(spec,styles[style][0]),card=models[variation%models.length];
      variant.hidden=models.length<2;
      const palette=[[card.teinte?.includes('|')?card.teinte:METIERS[spec.famille].duo,'Modèle','النموذج'],...palettes];
      const logo=logoMode.value==='existing'?memo.logo:logoMode.value==='auto'?themes(spec):null;
      looks.replaceChildren(...styles.map((s,i)=>btn([el('i',{'aria-hidden':'true'}),s[ar?2:1]],'tc26-style',()=>{
        style=i;color=0;variation=0;refresh()
      },{'aria-pressed':String(style===i),'data-look':s[0]})));
      swatches.replaceChildren(...palette.map(([c,fr,arabic],i)=>btn(null,'tc26-color',()=>{color=i;refresh()},
        {style:'--duo:linear-gradient(130deg,'+c.split('|').join(' 55%,')+' 55%)',title:L(fr,arabic),'aria-label':L(fr,arabic),'aria-pressed':String(color===i)})));
      items=build(spec,card,palette[color][0],values(true),logo,qty);
      notes.textContent=L('À l’ajout, le Studio reprend ces coordonnées et ce logo sur tous vos imprimés, y compris ceux du panier. Les textes propres à chaque produit sont conservés.',
        'عند الإضافة تُطبّق البيانات والشعار على جميع المطبوعات بما فيها السلة، مع حفظ النصوص الخاصة بكل منتج.');
      renderList();draw();
    }
    function queue(){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(dialog.open)draw()})}
    function inspect(k){detail=k;draw()}
    function draw(){
      const sample=!['nom','societe','adresse','tel','email'].some(k=>fields[k]?.trim());
      const v=values(!sample);
      const visible=items.filter(o=>!skip.has(o.k));
      const active=items.find(o=>o.k===detail);
      const focus=document.activeElement?.dataset.identity;
      const pages=active&&!focus?[active]:visible;
      intro.replaceChildren(el('strong',{},active&&!focus?title(detail):spec[lang]),
        make('span','',sample?L('Exemple','مثال'):L('Aperçu','معاينة')));
      const oldZoom=focus&&stage.querySelector('.tc26-zoom');
      stage.replaceChildren();
      const desk=div('tc26-desk');
      stage.append(desk);
      const papers=pages.map(o=>{
        const view={...o.e,champs:v,sansExemples:!sample,tc26HideLogo:logoMode.value==='empty'};
        const image=dessin(o.k,o.d,view,o.face);
        const svg=TC26Zoom.unique(noeud(image));
        const button=btn(svg,'tc26-sheet',()=>inspect(active?'':o.k),{'aria-label':title(o.k),'data-paper':o.k});
        button.style.aspectRatio=image.W+'/'+image.H;
        return {button,svg,o,ratio:image.W/image.H,size:image.W*image.H}
      }).sort((a,b)=>a.ratio-b.ratio||b.size-a.size);
      if(!papers.length)desk.append(make('p','tc26-empty',L('Cochez un imprimé pour le voir ici.','اختر مطبوعة لمعاينتها.')));
      layout(desk,papers);
      const index=items.indexOf(active),next=dir=>inspect(items[(index+items.length+dir)%items.length].k);
      rail.replaceChildren(...(active&&!focus?[
        btn('‹','tc26-prev',()=>next(-1),{'aria-label':L('Précédent','السابق')}),
        btn(L('Vue d’ensemble','المجموعة كاملة'),'tc26-back',()=>inspect('')),
        btn('›','tc26-next',()=>next(1),{'aria-label':L('Suivant','التالي')})]:
        [make('span','',L('Touchez un imprimé pour l’agrandir','اضغط على مطبوعة لتكبيرها'))]));
      if(focus){
        const value=v[focus];
        for(const p of [...papers].sort((a,b)=>Number(b.o.k==='cartes')-Number(a.o.k==='cartes'))){
          const target=TC26Zoom.find(p.svg,focus,value);
          if(target){
            if(oldZoom)stage.append(oldZoom);
            const zoom=TC26Zoom.crop(target,stage,slots[focus][+ar]);
            if(zoom){rail.replaceChildren(make('b','',title(p.o.k)));break}
            oldZoom?.remove();
          }
        }
      }
    }
    function layout(desk,papers){
      const n=papers.length;
      if(!n)return;
      if(n===1){
        desk.classList.add('solo');
        const {button,ratio}=papers[0];
        button.style.width='min(91cqw,'+(94*ratio)+'cqh)';
        desk.append(button);return;
      }
      // Disposition sur une table de 160 × 100. Le papier garde son propre rapport L/H.
      const wide=papers.filter(o=>o.ratio>1.15),tall=papers.filter(o=>o.ratio<=1.15);
      const columns=wide.length&&tall.length?Math.min(tall.length,3):Math.min(n,3);
      const poses=[];
      if(tall.length===4&&wide.length===2){
        poses.push([30,43,79,-7],[72,39,73,2],[111,33,59,7],[138,46,53,5],[106,75,39,5],[49,76,37,-5]);
      }else if(tall.length&&wide.length&&tall.length<=3&&wide.length<=3){
        const offset=wide.length===1?13:0;
        tall.forEach((p,i)=>poses.push([80+(i-(columns-1)/2)*(columns===3?48:56),40+offset/3,72+offset/2,[-6,3,7][i]]));
        wide.forEach((p,i)=>poses.push([80+(i-(wide.length-1)/2)*(wide.length===3?49:58),75,wide.length===3?29:36,[-5,6,-4][i]]));
      }else{
        const rows=Math.ceil(n/columns);
        papers.forEach((p,i)=>poses.push([80+((i%columns)-(Math.min(columns,n-Math.floor(i/columns)*columns)-1)/2)*(145/columns),
          (Math.floor(i/columns)+.5)*100/rows,86/rows,i%2?4:-4]));
      }
      papers.forEach(({button,ratio},i)=>{
        const [x,y,h,a]=poses[i],w=Math.min(h*ratio,(78-Math.abs(x-80))*2,ratio>1.15&&wide.length>2?47:75);
        Object.assign(button.style,{left:x/1.6+'%',top:y+'%',width:w/1.6+'%'});
        button.style.setProperty('--angle',a+'deg');
        desk.append(button);
      });
    }
    function renderList(){
      entries.replaceChildren(...items.map(({k,e,item,qs})=>{
        const checked=!skip.has(k);
        const toggle=el('input',{type:'checkbox',checked,'aria-label':title(k),onchange:()=>{
          if(toggle.checked)skip.delete(k);else skip.add(k);
          detail='';row.classList.toggle('off',!toggle.checked);select.disabled=!toggle.checked;updatePrice();draw()
        }});
        const name=k==='carnets'?L('Carnet · ','دفتر · ')+trA(DOCS[e.doc]):title(k);
        const cost=el('b',{}),show=()=>{const p=prixArticle(item);cost.textContent=p==null?L('Devis','عرض سعر'):dt(p)};
        const select=el('select',{'aria-label':L('Quantité ','كمية ')+name,disabled:!checked,onchange:()=>{
          e.quantite=item.quantite=qty[k]=Number(select.value);show();updatePrice();
        }},qs.map(q=>option(q,nb(q))));
        select.value=item.quantite;
        show();
        const row=div('tc26-row'+(checked?'':' off'),toggle,btn(name,'tc26-detail',()=>inspect(k)),select,cost);
        row.dataset.product=k;
        return row;
      }));
      updatePrice()
    }
    function updatePrice(){
      const a=selected(),t=totalPanier(a);
      const total=a.length?fiscal(lignesPanier(a,t)).ttc:0;
      receipt.replaceChildren();
      if(t.pack)receipt.append(div('tc26-saving',L('Remise pack identité','تخفيض الباقة'),el('b',{},'− '+dt(t.remise))));
      if(a.length)receipt.append(div('tc26-line',L('Sélection HT','دون الأداء'),el('b',{},dt(t.total))),
        make('small','',L('TTC avec livraison Grand Tunis et timbre, hors panier existant.','شامل الأداء والتوصيل بتونس الكبرى والطابع، دون محتوى السلة السابق.')));
      count.textContent=L('Ma sélection','اختياراتي')+' · '+a.length+'/'+items.length;
      price.replaceChildren(make('small','',L('Sélection TTC','المجموع بالأداء')+' · '+a.length+'/'+items.length),
        el('b',{dir:'ltr'},t.devis?L('Sur devis','حسب الطلب'):dt(total)));
      go.disabled=!a.length;
    }
    function commit(){
      const a=selected();
      if(!a.length)return;
      if(!fields.nom?.trim()&&!fields.societe?.trim()){
        tab('settings');inputs.nom.focus();
        inputs.nom.setCustomValidity(L('Saisissez votre nom ou celui de votre entreprise.','اكتب اسمك أو اسم المؤسسة.'));
        inputs.nom.reportValidity();inputs.nom.setCustomValidity('');return;
      }
      if(!inputs.email.validity.valid){tab('settings');inputs.email.reportValidity();return}
      const logo=items[0].e.logo;
      if(memo.logo!==logo)memo.logoFichier=null;
      memo.logo=logo;memo.sansLogo=logoMode.value==='empty';
      Object.assign(memo.champs,values(true));
      sauverMemo();
      a.forEach(it=>Panier.mettre(it));
      dialog.close();ouvrirPanier();
    }
    dialog.showModal();document.documentElement.style.overflow='hidden';
    dialog.addEventListener('cancel',ev=>{if(detail){ev.preventDefault();inspect('')}});
    resetSpec();
    document.fonts.ready.then(queue);
  }

  document.addEventListener('DOMContentLoaded',()=>{
    const entry=document.querySelector('[data-tc26]');
    if(!entry||!window.TC_METIERS)return;
    const shortcut=entry.cloneNode(true);
    shortcut.classList.add('tc26-in-catalog');
    document.getElementById('selMetier')?.after(shortcut);
    for(const b of [shortcut,entry])b.addEventListener('click',()=>openIdentity(specialite,style));
    const initial=new URLSearchParams(location.search).get('ensemble');
    if(initial&&!document.querySelector('#studio.ouvert'))openIdentity(initial==='1'?specialite:initial);
  })
})();
