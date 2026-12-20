/* Réglages des carnets autocopiants. Le prix est lu dans la grille du Studio. */
window.CarnetsTC = (() => {
  'use strict';
  const first = '0001';
  const palette = ['vert','bleu','rose'];
  const labels = {
    blanc:['Blanc','أبيض'], jaune:['Jaune','أصفر'], vert:['Vert','أخضر'],
    bleu:['Bleu','أزرق'], rose:['Rose','وردي']
  };
  function digits(raw) {
    return String(raw ?? '').replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0) & 15)).replace(/[^0-9]/g,'');
  }
  function start(e) {return e.numerotation === 'non' ? null : digits(e.numero) || first;}
  function normalize(e) {
    e.plis=['2','3','4'].includes(String(e.plis))?String(e.plis):'2';
    e.liasses=String(e.liasses)==='25'?'25':'50';
    if(!palette.includes(e.pap1))e.pap1='bleu';
    if(!palette.includes(e.pap2))e.pap2='vert';
    e.numerotation=e.numerotation==='non'?'non':'oui';
    e.numero=digits(e.numero)||first;
    e.perforation='auto';
  }
  function range(e,qty) {
    const n=start(e);
    if(n===null)return '';
    const count=Number(qty||1)*Number(e.liasses||50);
    return n+' – '+String(Number(n)+count-1).padStart(n.length,'0');
  }
  function papers(e,ar) {
    return papiersCarnet(e).map(p=>labels[p][ar?1:0]).join(' / ');
  }
  function recap(e,qty) {
    const numbered=start(e)!==null;
    const ink=e.encreCarnet==='noir';
    return L2(
      [DOCS[e.doc]+' '+e.format, e.liasses+' liasses par carnet', e.plis+' feuillets par liasse', papers(e,false),
       ink?'Impression en noir':'Impression en couleur', 'Perforation automatique et agrafage',
       numbered?'N° '+range(e,qty)+(qty?'':' pour le premier carnet'):'Sans numérotation'].join(' · '),
      [trA(DOCS[e.doc])+' '+e.format, e.liasses+' مجموعة في الدفتر', e.plis+' أوراق لكل مجموعة', papers(e,true),
       ink?'طباعة بالأسود':'طباعة بالألوان', 'تخريم آلي وتدبيس',
       numbered?'الترقيم ⁦'+range(e,qty)+'⁩'+(qty?'':' للدفتر الأول'):'بدون ترقيم'].join(' · '));
  }
  function description(e) {
    const serial=start(e);
    return 'Carnets '+DOCS[e.doc]+' '+e.format+', '+e.liasses+' liasses de '+e.plis+' feuillets ('+papers(e,false)+'), '+
      (serial===null?'sans numérotation':'numérotation dès le n° '+serial)+
      ', perforation automatique, agrafés, '+(e.encreCarnet==='noir'?'impression en noir':'impression en couleur')+' · design « '+e.design.nom+' »';
  }
  function panel(e,docs,refresh,goText) {
    const box=el('div',{class:'ncr-config'});
    const label=text=>el('p',{class:'ncr-title'},text);
    const hint=text=>el('p',{class:'ncr-hint'},text);
    const paperName=p=>L2(...labels[p]);
    const dot=p=>el('i',{'aria-hidden':'true',class:'ncr-dot',style:'background:'+COULEURS_FEUILLETS[p]});
    const series=el('p',{class:'ncr-series','aria-live':'polite'});
    const input=el('input',{id:'ncr-start',type:'text',dir:'ltr',inputmode:'numeric',autocomplete:'off',maxlength:6,value:e.numero,placeholder:first,'aria-describedby':'ncr-info'});
    const serialRow=el('div',{class:'ncr-number'},el('label',{for:'ncr-start'},L2('Numéro de départ','رقم البداية')),input);
    const serialBox=el('div',{class:'ncr-serial'},serialRow,series,
      el('small',{id:'ncr-info'},L2('Un numéro par liasse, identique sur chaque feuillet. Jusqu’à 6 chiffres.','رقم واحد لكل مجموعة يتكرّر على كل أوراقها. حتى 6 أرقام.')));
    function updateSerial(){
      const off=e.numerotation==='non';
      serialBox.hidden=off;
      input.disabled=off;
      series.replaceChildren(L2('Premier carnet','الدفتر الأول'),el('b',{dir:'ltr'},range(e,1)));
    }
    input.oninput=()=>{
      const v=digits(input.value);
      if(input.value!==v)input.value=v;
      e.numero=v||first;
      updateSerial();refresh(false);
    };
    input.onblur=()=>{input.value=e.numero||first;};
    input.onfocus=()=>input.select();
    input.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();input.blur();}};
    const options=(key,title,values,changed=null)=>{
      const group=el('div',{class:'ncr-options','data-ncr':key,role:'group','aria-label':title});
      for(const [v,txt] of values){
        const color=key==='pap1'||key==='pap2';
        const b=el('button',{type:'button','data-value':v,'aria-pressed':String(e[key]===v)},
          color?dot(v):null,txt);
        b.onclick=()=>{
          if(e[key]===v)return;
          e[key]=v;
          for(const k of group.children)k.setAttribute('aria-pressed',String(k===b));
          if(changed)changed();
          refresh(['plis','liasses','encreCarnet','format'].includes(key));
        };
        group.append(b);
      }
      return group;
    };
    const stack=el('ol',{class:'ncr-stack','aria-label':L2('Ordre des feuillets','ترتيب الأوراق')});
    function updatePapers() {
      const sheets=papiersCarnet(e);
      stack.replaceChildren(...sheets.map((p,i)=>{
        const fixed=i===0||i===sheets.length-1;
        const name=i===0?L2('Original','الأصل'):i===sheets.length-1?L2('Dernier feuillet','الورقة الأخيرة'):L2('Feuillet '+(i+1),'الورقة '+(i+1));
        const tag=el('span',{class:'ncr-paper-name'},el('b',{},String(i+1)),name);
        const row=el('li',{'data-position':i+1},tag);
        const preview=el('span',{class:'ncr-paper','aria-hidden':'true',style:'background:'+COULEURS_FEUILLETS[p]});
        if(fixed)row.append(el('span',{class:'ncr-fixed'},preview,paperName(p)));
        else {
          const key='pap'+i;
          const choices=options(key,name,palette.map(c=>[c,paperName(c)]));
          row.append(choices);
        }
        return row;
      }));
    }
    updatePapers();updateSerial();
    const nSheets=L2('Nombre de souches','عدد الأوراق في المجموعة');
    const nSets=L2('Liasses par carnet','عدد المجموعات في الدفتر');
    const seq=L2('Numérotation','الترقيم');
    const format=L2('Format','المقاس');
    const print=L2('Impression','الطباعة');
    const docLabel=L2('Type de document','نوع الوثيقة');
    const doc=el('select',{'aria-label':docLabel,'data-ncr':'doc'},
      [...new Set([...docs,e.doc])].map(k=>el('option',{value:k,selected:k===e.doc},trA(DOCS[k]))));
    doc.onchange=()=>{e.doc=doc.value;refresh(false);};
    box.append(
      label(nSheets),hint(L2('Chaque liasse comprend l’original et ses copies.','كل مجموعة تتكوّن من الأصل والنسخ.')),
      options('plis',nSheets,['2','3','4'].map(x=>[x,L2(x+' feuillets',x==='2'?'ورقتان':x+' أوراق')]),updatePapers),
      stack,
      el('div',{class:'ncr-perf'},el('i',{'aria-hidden':'true'}),el('span',{},L2('Perforation automatique incluse','التخريم الآلي مشمول'))),
      label(nSets),options('liasses',nSets,[['25',L2('25 liasses','25 مجموعة')],['50',L2('50 liasses','50 مجموعة')]],updateSerial),
      label(seq),options('numerotation',seq,[['oui',L2('Avec numéro','مع ترقيم')],['non',L2('Sans numéro','بدون ترقيم')]],updateSerial),
      serialBox,hint(L2('Même tarif avec ou sans numérotation.','نفس السعر مع الترقيم أو بدونه.')),
      label(docLabel),doc,label(format),options('format',format,[['A4','A4'],['A5','A5'],['A6','A6']]),
      label(print),options('encreCarnet',print,[['couleur',L2('En couleur','بالألوان')],['noir',L2('En noir','بالأسود')]]),
      el('button',{type:'button',class:'ncr-next',onclick:goText},L2('Ajouter mes textes et mon logo →','إضافة نصوصي وشعاري ←'))
    );
    return box;
  }
  return {normalize, start, range, recap, description, panel};
})();
