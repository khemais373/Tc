/* Studio, version 24. Les aperçus et les fichiers atelier partagent le même dessin. */
window.TC24=(()=>{
  'use strict';
  const draftKey='tc:studio:24',clone=x=>JSON.parse(JSON.stringify(x)),L=(fr,ar)=>document.documentElement.lang==='ar'?ar:fr;
  const make=(tag,cls,...kids)=>el(tag,{class:cls},...kids);
  const btn=(label,fn,cls='')=>el('button',{type:'button',class:cls,onclick:fn},label);
  const ref=(v,a,b)=>Math.max(a,Math.min(b,v));
  const fonts=new Map();
  let sheet,dispose;
  function bytes(url){
    if(!fonts.has(url))fonts.set(url,fetch(url).then(r=>{if(!r.ok)throw Error('Police non disponible');return r.blob()}).then(blob=>new Promise((resolve,reject)=>{
      const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob)
    })).catch(err=>{fonts.delete(url);throw err}));
    return fonts.get(url)
  }
  async function embed(svg){
    const names=new Set([...svg.matchAll(/font-family="([^"]+)"/g)].map(m=>m[1].split(',')[0].replace(/['"]/g,'').trim()));
    if(!names.size)return '';
    if(!sheet)sheet=await fetch('/commun/v24/fonts.css').then(r=>r.text());
    const rules=sheet.split('\n').filter(s=>names.has(s.match(/family:'([^']+)'/)?.[1]));
    const styles=await Promise.all(rules.map(async r=>{const url=r.match(/url\(([^)]+)\)/)?.[1];return url?r.replace(url,await bytes(url)):''}));
    return styles.length?'<style>'+styles.join('\n')+'</style>':'';
  }
  // Les libellés des carnets sont liés au type de document, quel que soit l'habillage.
  const titles=['Réf.','Désignation','Quantité','Qté','P.U.','Total','P.U. HT','Total HT','Prix','Pièces et main-d’œuvre','Fournitures','Signature','Signature du client','Cachet et signature','TVA','Total TTC','TOTAL TTC','Total HT','Remise','Montant','Client','Fournisseur','Validité : 30 jours'];
  function carnet(page,e){
    const name=TITRES[e.doc]||'',overrides=e.ncrText?.[e.doc]||{};
    const svg=page.svg.replace(/<text\b([^>]*)>([^<>]+)<\/text>/g,(full,attrs,text)=>{
      // Le numéro reste sur le BAT. pourPlaques retire ce groupe avant la passe du numéroteur.
      if(/^N° [0-9]+$/.test(text)&&text==='N° '+CarnetsTC.start(e)&&attrs.includes('font-weight="700"')&&/text-anchor="(middle|end)"/.test(attrs)){
        return '<g class="numero">'+full+'</g>';
      }
      const label=attrs.match(/data-tc28field="([a-z0-9]+)"/)?.[1];
      const k=label|| (name&&text.toUpperCase()===name?'titre':titles.includes(text)?'col'+titles.indexOf(text):null);
      if(!k)return full;
      const val=String(overrides[k]||'').trim();
      if(val&&!attrs.includes('textLength=')&&val.length>text.length+1){
        const size=parseFloat(attrs.match(/font-size="([^"]+)/)?.[1]||'3');
        attrs+=' textLength="'+(size*Math.max(text.length,4)*.62).toFixed(3)+'" lengthAdjust="spacingAndGlyphs"';
      }
      return '<text data-ncr-key="'+k+'" data-orig="'+ESC(text)+'"'+attrs+'>'+(val?ESC(val):text)+'</text>'
    });
    return {...page,svg}
  }
  const get=(p,e,key)=>memo.propres[p]?.masques?.includes(key)?'':memo.propres[p]?.textes?.[key]||e.champs[key]||'';
  function set(p,e,key,v){
    const settings=memo.propres[p],override=settings?.textes?.[key]?.trim()||settings?.masques?.includes(key);
    if(override){
      settings.masques=(settings.masques||[]).filter(k=>k!==key);
      if(v.trim())settings.textes[key]=v;
      else {delete settings.textes[key];settings.masques.push(key)}
    }else e.champs[key]=v;
  }
  function sample(e,p){
    const target=el('div',{class:'v24-sample'});
    for(const k of ['fr','ar']){
      const arabic=k==='ar';
      const text=arabic?(get(p,e,'societe_ar')||get(p,e,'nom_ar')||'مطبعة تكنيك كومبو'):(get(p,e,PRODUITS[p].principal)||get(p,e,'societe')||'Technic Compo');
      const font=POLICES[(estEco(e)?ECO:TYPO)[k]]||(arabic?'Tahoma, sans-serif':'Arial, sans-serif');
      const line=el('b',{dir:arabic?'rtl':'ltr'},text.slice(0,60));
      line.style.setProperty('font-family',font,'important');line.style.fontStyle=TYPO.ital&&!arabic?'italic':'normal';line.style.fontWeight=TYPO.gras?700:400;
      target.append(line)
    }return target
  }
  function palette(e,P){
    if(estEco(e))return [];
    const base=e.couleur.split('|')[0],pair=m=>P.duo?m:m.split('|')[0];
    if(!/^#[0-9a-f]{6}$/i.test(base))return [];
    const rgb=base.slice(1).match(/../g).map(x=>parseInt(x,16));
    const complement=rgb.map(v=>Math.round((255-v)*.72+30));
    const toHex=rgb=>'#'+rgb.map(t=>Math.round(t).toString(16).padStart(2,'0')).join('');
    const tone=toHex(rgb.map(v=>v*.62+12));
    return [METIERS[e.metier]?.duo||'#163D96|#63ACFD',base+'|'+toHex(complement),tone+'|'+base,'#0a224f|#315efa','#732344|#de8c72'].map(pair)
  }
  function modal(studio,title,className){
    const close=btn(L('Fermer ×','إغلاق ×'),()=>d.close(),'v24-close');
    const d=el('dialog',{class:'v24-modal '+className,'aria-label':title},make('header','v24-heading',make('h2','',title),close));
    d.addEventListener('keydown',ev=>{if(ev.key==='Escape')ev.stopPropagation()});
    d.addEventListener('click',ev=>{if(ev.target===d){const r=d.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)d.close()}});
    d.addEventListener('close',()=>d.remove(),{once:true});studio.append(d);return d
  }
  // La perspective est réservée à l'écran. Le PDF conserve le format fini.
  function view3d({prod,e,studio,P}){
    const d=modal(studio,L('Aperçu en volume','معاينة ثلاثية الأبعاد'),'v24-3d');
    const area=make('div','v24-area'),stack=make('div','v24-stack'),tools=make('div','v24-side');
    area.append(stack);
    const faces=P.faces?facesDe(P,e):prod==='cartes'?['recto','verso']:['recto'];
    const pages=prod==='carnets'?papiersCarnet(e).map((p,i)=>[i+1+' · '+L(NOMS_FEUILLETS[p],({blanc:'أبيض',vert:'أخضر',bleu:'أزرق',rose:'وردي',jaune:'أصفر'})[p]),'recto',p]):faces.map(f=>[({recto:L('Recto','الوجه'),verso:L('Verso','الظهر'),couverture:L('Couverture','الغلاف'),dos:L('Dos','الخلف'),interieur:L('Intérieur','الداخل')})[f]||f,f,'blanc']);
    let x=-18,y=-18,sel=0,drag;
    const transform=()=>{
      stack.style.transform='rotateX('+x+'deg) rotateY('+y+'deg)';
      stack.style.setProperty('--sheen',(50+y*.8)+'%')
    };
    const paint=()=>{
      const [,face,paper]=pages[sel],art=dessin(prod,e.design,e,face);
      const aspect=art.W/art.H;stack.style.aspectRatio=String(aspect);
      stack.style.width=Math.min(area.clientWidth*.71,area.clientHeight*.69*aspect)+'px';
      stack.replaceChildren();
      const layers=prod==='carnets'?pages.map(s=>s[2]):Array(prod==='cartes'?8:3).fill('blanc');
      layers.forEach((p,i)=>{const other=make('div','v24-layer');other.style.background=COULEURS_FEUILLETS[p];other.style.transform='translateZ(-'+(i+1)*(prod==='carnets'?3:1.15)+'px)'+(prod==='carnets'?' rotate('+(i*2.3)+'deg)':'');stack.append(other)});
      const page=make('div','v24-page',noeud(art));page.style.background=COULEURS_FEUILLETS[paper];
      stack.append(page);transform();[...tools.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(sel===i)))
    };
    if(pages.length>1)pages.forEach(([label],i)=>tools.append(btn(label,()=>{sel=i;paint()})));
    area.onpointerdown=ev=>{drag=[ev.clientX,ev.clientY,x,y];area.setPointerCapture(ev.pointerId)};
    area.onpointermove=ev=>{if(drag){x=ref(drag[2]-(ev.clientY-drag[1])*.45,-62,62);y=ref(drag[3]+(ev.clientX-drag[0])*.43,-70,70);transform()}};
    area.onlostpointercapture=()=>drag=null;
    area.onpointerup=area.onpointercancel=()=>drag=null;
    const buttons=make('div','v24-side',btn(L('↶ Gauche','يسار'),()=>{y=ref(y-18,-70,70);transform()}),btn(L('À plat','مسطّح'),()=>{x=y=0;transform()}),btn(L('Droite ↷','يمين'),()=>{y=ref(y+18,-70,70);transform()}));
    d.append(area,tools,buttons,make('p','v24-desc',L('Glissez sur le papier pour le faire pivoter. Aperçu indicatif.','اسحب الورقة لتدويرها. معاينة تقريبية.')));
    d.showModal();paint();
    const ro=new ResizeObserver(paint);ro.observe(area);d.addEventListener('close',()=>ro.disconnect())
  }
  function proof({prod,e,studio}){
    const d=modal(studio,L('Vérifier mon imprimé','مراجعة مطبوعتي'),'v24-proof');
    const needs=champsManquants(prod,e.champs);
    d.append(make('p','v24-desc',L('Seuls vos textes et votre logo sont affichés. Le bon à tirer définitif sera validé avec l’atelier.','تظهر بياناتك وشعارك فقط. تعتمد النسخة النهائية مع المطبعة.')));
    if(needs.length)d.append(make('p','v24-alert',L('À compléter — ','أكمل — ')+needs.map(k=>trA(CHAMPS[k]||k)).join(' · ')));
    const states=[[prod,e],...Object.entries(e.extras).filter(([,x])=>x.actif).map(([k,x])=>[k,ctxExtra(e,k,x)])];
    for(const [k,c] of states){
      const a=make('div','v24-check');a.append(make('h3','',trA(PRODUITS[k].nom)));
      for(const fc of facesImprimees(k,c))a.append(noeud(pourImpression(dessin(k,c.design,{...c,sansExemples:true},fc))));
      d.append(a)
    }
    d.showModal()
  }

  function collection(ctx){
    const {prod,e,studio,refresh,go}=ctx;
    const d=modal(studio,L('Ma papeterie','مجموعة مطبوعاتي'),'v24-family');
    const choices=clone(e.extras),active={...e,quantite:e.quantite||PRODUITS[prod].quantites(e)[0],extras:choices};
    const keys=[prod,...['cartes','entetes','enveloppes','chemises','carnets'].filter(k=>k!==prod&&assorti(k,e.design)),...Object.keys(choices).filter(k=>!['cartes','entetes','enveloppes','chemises','carnets'].includes(k)&&choices[k].actif)];
    const list=make('div','v24-list'),sum=make('div','v24-sum'),rows=[];
    const doc=el('select',{'aria-label':L('Type de carnet','نوع الدفتر')},Object.keys(DOCS).map(k=>el('option',{value:k},trA(DOCS[k]))));
    function totals(){
      const t=totalCommande(prod,active),tax=fiscal(lignesDevis(prod,active));
      sum.replaceChildren(make('b','',t.devis?L('Sur devis','حسب الطلب'):dt(tax.ttc)+L(' TTC',' شامل الأداء')),
        make('small','',nb(t.L.length)+L((t.L.length===1?' support':' supports')+' · Livraison comprise',' منتجات · يشمل التوصيل')+(t.pack?L(' · Remise pack ',' · تخفيض المجموعة ')+dt(t.remise):'')));
    }
    const all=btn(L('Tout sélectionner','اختيار الكل'),()=>{const toggle=rows.some(x=>!x.checked);for(const c of rows){c.checked=toggle;c.onchange()}},'v24-link');
    function select(){all.textContent=rows.every(x=>x.checked)?L('Retirer les compléments','إلغاء الاختيارات الإضافية'):L('Tout sélectionner','اختيار الكل');totals()}
    for(const k of keys){
      const main=k===prod,P=PRODUITS[k];
      const x=main?{actif:true,q:active.quantite}:choices[k]||{actif:false,q:k==='carnets'?50:1000};
      if(!main)choices[k]=x;
      const state=()=>main?active:ctxExtra(active,k,x);
      const card=make('article','v24-piece'),art=make('div','v24-piece-img'),label=trA(P.nom);
      const check=el('input',{type:'checkbox',checked:x.actif,disabled:main,'aria-label':label});
      const sel=el('select',{'aria-label':L('Quantité · ','الكمية · ')+label});
      const line=make('small','');
      function draw(){
        const s=state(),qs=P.quantites(s);
        if(!qs.includes(x.q))x.q=qs[0];
        art.replaceChildren(noeud(dessin(k,s.design,s,k==='chemises'?'couverture':'recto')));
        sel.replaceChildren(...qs.map(q=>el('option',{value:q,selected:q===x.q},nb(q)+' · '+(P.prix(s,q)==null?L('Sur devis','حسب الطلب'):dt(P.prix(s,q))+' HT'))));
        if(k==='carnets')line.textContent=CarnetsTC.recap(s,x.q);
        else line.textContent=main?L('Votre création','تصميمك'):s.design.nom;
      }
      if(!main)rows.push(check);
      check.onchange=()=>{x.actif=check.checked;card.classList.toggle('v24-on',x.actif);select()};
      sel.onchange=()=>{x.q=Number(sel.value);if(main)active.quantite=x.q;check.checked=true;check.onchange();if(k==='carnets')draw()};
      const tag=make('label','',check,make('b','',label),art);
      card.append(tag,sel);
      if(k==='carnets'){
        x.opts=x.opts||{};doc.value=x.opts.doc||'bl';
        doc.onchange=()=>{x.opts.doc=doc.value;check.checked=true;draw();check.onchange()};
        card.append(doc)
      }
      card.append(line);card.classList.toggle('v24-on',check.checked);list.append(card);draw();
    }
    const ok=btn(L('Valider ma sélection','اعتماد الاختيارات'),()=>{
      e.extras=choices;e.quantite=active.quantite;d.close();refresh();go('Quantité')
    },'v24-cta');
    d.append(make('div','v24-summary',make('p','',L('Vos textes, votre logo et vos couleurs sont repris sur chaque support.','نطبّق بياناتك وشعارك وألوانك على المجموعة.')),all),list,make('footer','',sum,ok));
    select();d.showModal()
  }
  function forget(){try{localStorage.removeItem(draftKey)}catch{}document.querySelector('.v24-resume')?.remove()}
  function resume(){
    let record;try{record=JSON.parse(localStorage.getItem(draftKey))}catch{}
    const host=document.querySelector('#tc-facts');
    if(!host||!record)return;
    const p=PRODUITS[record.prod],design=p?.designs?.find(d=>d.id===record.id);
    if(!design||!METIERS[record.met])return;
    document.querySelector('.v24-resume')?.remove();
    const resumeButton=btn(L('Reprendre · ','متابعة · ')+trA(p.nom)+' ↗',()=>{
      produit=record.prod;metier=record.met;rendreSelecteurs();
      ouvrirStudio(design,record.values.couleur,record.met,null,{values:record.values,tab:record.tab});
    });
    const close=btn('×',forget);close.setAttribute('aria-label',L('Oublier le dernier modèle','إزالة آخر نموذج'));
    host.after(make('div','v24-resume',resumeButton,close))
  }
  function cleanup(){dispose?.();dispose=null}
  function mount(ctx){
    const {prod,e,P,studio,scene,tools,panneau,modelTitle,enlarge,reprise,go}=ctx;
    const signal=new AbortController(),hist=reprise?.history||{past:[],future:[]};
    let prev=null,ready=false,editTime=0,editKey=null,queued=0;
    const status=make('span','v24-save');
    const snapshot=()=>{
      const {design,champs,logo,...values}=e;
      const meta={id:design.id,values,typo:TYPO,eco:ECO,taille:memo.taille,propres:memo.propres,sansLogo:!!memo.sansLogo,champs};
      return {data:JSON.stringify(meta),logo,logoFile:memo.logoFichier,edit:Panier.edition}
    };
    function save(){
      if(e.champs!==memo.champs)return;
      try{
        const {id,values}=JSON.parse(prev.data);
        localStorage.setItem(draftKey,JSON.stringify({prod,met:e.metier,id,values,tab:ctx.tab()}));
        const stored=JSON.parse(localStorage.getItem(CLE_MEMO)||'{}');
        status.textContent=stored.logo===e.logo&&JSON.stringify(stored.champs)===JSON.stringify(e.champs)?L('✓ Enregistré sur cet appareil','✓ محفوظ على هذا الجهاز'):L('Sauvegarde partielle','حفظ جزئي')
      }catch{status.textContent=L('Sauvegarde indisponible','تعذّر الحفظ')}
    }
    function restore(from,to){
      if(!from.length)return;
      const dest=from.pop();to.push(prev);
      const meta=JSON.parse(dest.data);
      const d=P.designs.find(x=>x.id===meta.id);
      if(!d)return;
      memo.champs=meta.champs;memo.propres=meta.propres;memo.taille=meta.taille;memo.sansLogo=meta.sansLogo;
      memo.logo=dest.logo;memo.logoFichier=dest.logoFile;
      Object.assign(TYPO,meta.typo);Object.assign(ECO,meta.eco);
      if(prod==='fiches'&&meta.values.cols)memo.cols=meta.values.cols;
      ouvrirStudio(d,meta.values.couleur,e.metier,null,{values:meta.values,edit:Panier.edition,history:hist,tab:ctx.tab(),scroll:studio.scrollTop})
    }
    const undo=btn('↶',()=>restore(hist.past,hist.future),'v24-undo'),redo=btn('↷',()=>restore(hist.future,hist.past),'v24-redo');
    for(const [b,label] of [[undo,L('Annuler','تراجع')],[redo,L('Rétablir','إعادة')]]){b.setAttribute('aria-label',label);b.title=label}
    function state(){undo.disabled=!hist.past.length;redo.disabled=!hist.future.length}
    function record(){
      if(!ready)return;
      const n=snapshot();
      if(n.data===prev.data&&n.logo===prev.logo)return;
      const focus=document.activeElement,field=focus?.matches('input:not([type=checkbox]):not([type=file]),textarea')?focus:null;
      if(!field||editKey!==field||Date.now()-editTime>900){
        hist.past.push(prev);if(hist.past.length>36)hist.past.shift()
      }
      editKey=field;editTime=Date.now();prev=n;hist.future.length=0;
      state();save();
      clearTimeout(queued);queued=setTimeout(()=>{if(!signal.signal.aborted)ctx.extras()},185)
    }
    function start(){prev=snapshot();ready=true;state();if(reprise)save()}
    const paper=btn(L('Créer toute ma papeterie','صمّم مجموعة مطبوعاتي'),()=>collection(ctx),'v24-family-btn');
    const toolbar=make('div','v24-tools',undo,redo,btn(L('Police','الخط'),()=>go(estEco(e)?'Police':'Police et écriture'),'v24-font'),btn(L('3D','3D'),()=>view3d(ctx),'v24-volume'),enlarge);
    const canPack=prod==='cartes'&&!e.design.bilingue;
    tools.replaceChildren(modelTitle,toolbar);
    const verified=btn(L('Vérifier sans les exemples','مراجعة دون أمثلة'),()=>proof(ctx),'v24-proof-btn');
    const more=make('div','v24-more',canPack?paper:null,verified,status);
    panneau.prepend(more);studio.dataset.product=prod;
    const extraProof=btn(L('Vérifier mes imprimés','مراجعة مطبوعاتي'),()=>proof(ctx),'v24-proof-btn');
    panneau.querySelector('.tc-review')?.after(extraProof);
    const edits=make('div','v24-edits');
    const textBox=panneau.querySelector('.champs [data-edit-field]')?.closest('.champs');
    if(prod==='carnets'&&textBox)textBox.after(edits);
    const use=()=>{const f=appliquerPropres(prod,textes(e.metier,e.champs,e.logo));if(e.design?.v28)TC28.fill(e.design,e,f);return f};
    const clean=s=>String(s||'').replace(/[\u202a-\u202e]/g,'').trim().toLocaleLowerCase();
    function attach(root){
      const f=use();
      const opts=[...new Set([...(P.champs||[]),...(P.ar||[]),...(prod==='cartes'?['nom_ar','fonction_ar','societe_ar','adresse_ar']:[])])].filter(k=>clean(f[k]));
      root.querySelectorAll('text').forEach(n=>{
        if(n.closest('.emplacement-logo,.numero,.repere'))return;
        const t=clean(n.textContent);
        const matches=opts.filter(k=>clean(f[k])===t);
        const keys=n.dataset.tc28?[n.dataset.tc28]:matches.length?matches:opts.filter(k=>t.split(/\s*[·•|]\s*/).some(s=>s.replace(/^mf\s*:?\s*/,'')===clean(f[k])));
        if(!keys.length&&!n.dataset.ncrKey)return;
        if(keys.length)n.dataset.vkeys=keys.join(',');
        n.classList.add('v24-live');
      })
    }
    function labelChange(key,value){
      e.ncrText??={};e.ncrText[e.doc]??={};
      e.ncrText[e.doc][key]=value.slice(0,56)
    }
    function editNode(n){
      const node=n.closest?.('text.v24-live');
      if(!node)return false;
      const keys=node.dataset.vkeys?.split(',')||[],nk=node.dataset.ncrKey;
      const d=modal(studio,L('Modifier le texte','تغيير النص'),'v24-edit');
      const inputs=[];
      for(const k of keys.length?keys:[null]){
        const init=k?get(prod,e,k):(e.ncrText?.[e.doc]?.[nk]||'');
        const tel=k==='tel';
        const z=tel?TCTel.champ(init,()=>z.oninput?.(),{placeholder:use().tel}):el('input',{type:'text',value:init,placeholder:k?use()[k]:node.dataset.orig,dir:'auto',maxlength:k?500:56});
        if(k)z.dataset.zoomKey=k;else z.dataset.zoomCopy=nk;
        const name=k?trA(CHAMPS[k]||k):node.dataset.orig;
        const preview=make('b','v24-edit-preview',init||z.placeholder);
        preview.style.setProperty('font-family',node.getAttribute('font-family')||'inherit','important');
        z.oninput=()=>{preview.textContent=z.value||(!k?z.placeholder:'')};
        d.append(make(tel?'div':'label',tel?'v24-tel':'',name,z),preview);inputs.push({k,z})
      }
      function accept(){
        for(const {k,z} of inputs)if(k)set(prod,e,k,z.value);else labelChange(nk,z.value);
        d.close();ctx.fields();ctx.paint()
      }
      d.append(btn(L('Appliquer','تطبيق'),accept,'v24-cta'));
      d.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();accept()}});
      d.showModal();inputs[0].z.focus();inputs[0].z.select();
      return true
    }

    let previousKey='';
    function paint(){
      attach(scene);
      panneau.querySelectorAll('[data-edit-field]').forEach(z=>{
        const k=z.dataset.editField,own=memo.propres[prod];
        const special=!!(own?.textes?.[k]?.trim()||own?.masques?.includes(k));
        if(document.activeElement!==z)z.value=get(prod,e,k);
        z.closest('label')?.classList.toggle('v24-special',special);
        const local=panneau.querySelector('.propre-ligne[data-champ="'+k+'"]');
        if(local&&document.activeElement===z){
          const inp=local.querySelector('input');inp.value=own?.textes?.[k]||'';
          const hidden=!!own?.masques?.includes(k);
          if(hidden!==inp.disabled)ctx.fields();
        }
      });
      if(prod==='carnets'){
        const labels=[...scene.querySelectorAll('[data-ncr-key]')];
        const key=e.doc+labels.map(x=>x.dataset.ncrKey).join('-');
        if(previousKey!==key){
          previousKey=key;const detail=el('details',{},el('summary',{},L('Titre et libellés du carnet','عنوان الدفتر ونصوصه')));
          const seen=new Set();
          for(const text of labels){
            const k=text.dataset.ncrKey;if(seen.has(k))continue;seen.add(k);
            const field=el('input',{maxlength:56,dir:'auto','data-copy':k,placeholder:text.dataset.orig,value:e.ncrText?.[e.doc]?.[k]||''});
            field.oninput=()=>{labelChange(k,field.value);ctx.paint()};
            detail.append(make('label','champ',k==='titre'?L('Titre du document','عنوان الوثيقة'):text.dataset.orig,field))
          }
          edits.replaceChildren(detail)
        }
        edits.querySelectorAll('[data-copy]').forEach(z=>{if(document.activeElement!==z)z.value=e.ncrText?.[e.doc]?.[z.dataset.copy]||''});
      }
      const s=panneau.querySelector('.v24-sample');if(s)s.replaceWith(sample(e,prod));
      const a=studio.querySelector('#astuceLogo');
      if(a){a.hidden=false;a.textContent=L('Touchez un texte pour le modifier.','المس النص لتعديله.')}
      if(ready)queueMicrotask(()=>{if(!signal.signal.aborted)record()})
    }
    // Dans la vue agrandie, la copie reste liée aux champs du modèle.
    studio.addEventListener('click',ev=>{
      const z=ev.target.closest('.tc-zoom text.v24-live');
      if(z){z.closest('dialog').close();editNode(z)}
    },{signal:signal.signal});
    document.addEventListener('keydown',ev=>{
      if(!studio.classList.contains('ouvert')||document.querySelector('dialog[open]')||ev.target.matches('input,textarea,[contenteditable]'))return;
      if((ev.metaKey||ev.ctrlKey)&&['z','y'].includes(ev.key.toLowerCase())){
        ev.preventDefault();(ev.shiftKey||ev.key.toLowerCase()==='y'?redo:undo).click()
      }
    },{signal:signal.signal});
    dispose=()=>{signal.abort();clearTimeout(queued);ready=false;studio.querySelectorAll('.v24-modal').forEach(d=>d.remove());resume()};
    return {record,start,paint,editNode}
  }
  return {mount,cleanup,resume,forget,embed,palette,sample,get,set,carnet}
})();
