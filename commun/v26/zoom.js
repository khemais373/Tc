/* Loupe de saisie. La vue recadrée ne fait jamais partie du dessin imprimable. */
window.TC26Zoom=(()=>{
  'use strict';
  let seq=0,dispose;
  function unique(svg){
    if(!svg.querySelector('[id]'))return svg;
    const prefix='tc26-'+(++seq)+'-';
    const ids=new Map();
    for(const node of svg.querySelectorAll('[id]')){
      ids.set(node.id,prefix+node.id);node.id=prefix+node.id;
    }
    for(const n of svg.querySelectorAll('*')){
      for(const a of [...n.attributes]){
        if(!a.value.includes('#'))continue;
        const val=a.value.replace(/url\(#([^)]+)\)/g,(s,k)=>ids.has(k)?'url(#'+ids.get(k)+')':s);
        if(a.name.endsWith('href')&&ids.has(val.slice(1)))a.value='#'+ids.get(val.slice(1));
        else if(a.value!==val)a.value=val;
      }
    }
    return svg;
  }
  const clean=s=>String(s??'').normalize('NFC').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'')
    .replace(/\s+/g,' ').trim().toLocaleLowerCase();
  function find(root,key,value,copy){
    if(copy)return [...root.querySelectorAll('[data-ncr-key]')].find(n=>n.dataset.ncrKey===copy);
    if(key==='numero')return root.querySelector('.numero text,text.numero');
    const raw=clean(value),texts=[...root.querySelectorAll('text')].filter(n=>!n.closest('.emplacement-logo,.repere')&&n.getScreenCTM());
    const tagged=texts.find(n=>n.dataset.vkeys?.split(',').includes(key));
    if(tagged)return tagged;
    if(!raw)return null;
    const exact=texts.find(n=>clean(n.textContent)===raw);
    if(exact)return exact;
    const lines=String(value).split('\n').map(clean).filter(Boolean);
    const last=lines.at(-1);
    const target=texts.find(n=>clean(n.textContent)===last);
    if(target)return target;
    if(raw.length<3)return null;
    return texts.find(n=>clean(n.textContent).includes(raw))||
      texts.slice().reverse().find(n=>{
        const line=clean(n.textContent).replace(/[.…]+$/,'').trim();
        return line.length>3&&(raw.includes(line)||line.includes(last)&&last.length>=3)
      });
  }
  function region(target){
    let root=target.ownerSVGElement;
    if(!root)return null;
    while(root.ownerSVGElement)root=root.ownerSVGElement;
    const matrix=root.getScreenCTM()?.inverse().multiply(target.getScreenCTM());
    if(!matrix)return null;
    const b=target.getBBox();
    const corners=[[0,0],[0,1],[1,0],[1,1]].map(([x,y])=>new DOMPoint(b.x+b.width*x,b.y+b.height*y).matrixTransform(matrix));
    const xx=corners.map(p=>p.x),yy=corners.map(p=>p.y);
    const x=Math.min(...xx),y=Math.min(...yy),w=Math.max(...xx)-x,h=Math.max(...yy)-y;
    if(!Number.isFinite(x+y+w+h)||!w||!h)return null;
    return {root,x,y,w,h}
  }
  function crop(target,host,label,exit,spot){
    const bounds=spot||region(target);
    if(!bounds)return;
    const {root,x,y,w,h}=bounds;
    const width=host.clientWidth,height=host.clientHeight;
    if(!width||!height)return;
    const aspect=width/Math.max(45,height-35);
    const image=unique(root.cloneNode(true));
    const full=root.viewBox.baseVal;
    const extent=Math.max(h*7.2,w*1.22,full.width*.22);
    const vh=Math.max(extent/aspect,3.15*h),vw=aspect*vh;
    const cx=x+w/2,cy=y+h/2;
    const start=(center,size,limit)=>size>=limit?(limit-size)/2:Math.max(0,Math.min(limit-size,center-size/2));
    const box=[start(cx,vw,full.width),start(cy,vh,full.height),vw,vh];
    image.removeAttribute('style');image.removeAttribute('width');image.removeAttribute('height');
    image.setAttribute('viewBox',box.join(' '));
    image.setAttribute('preserveAspectRatio','xMidYMid meet');
    image.setAttribute('aria-hidden','true');
    const focus=document.createElementNS('http://www.w3.org/2000/svg','rect');
    const margin=Math.max(h*.24,vw*.008);
    for(const [k,v] of Object.entries({x:x-margin,y:y-margin,width:w+2*margin,height:h+2*margin,rx:margin*.8,
      fill:'#3c78ff','fill-opacity':.075,stroke:'#437fff','stroke-width':1.35,'vector-effect':'non-scaling-stroke'}))focus.setAttribute(k,v);
    image.append(focus);
    const tool=el('div',{class:'tc26-zoombar'},el('span',{},L2('Zoom','تكبير')+' · '+label));
    if(exit)tool.append(el('button',{type:'button',onpointerdown:ev=>ev.preventDefault(),onclick:exit},L2('Vue entière','عرض كامل')));
    const before=host.querySelector(':scope > .tc26-zoom');
    const layer=before||el('div',{class:'tc26-zoom'});
    layer.replaceChildren(tool,image);
    if(!before)host.append(layer);
    return bounds;
  }
  function bind({prod,e,studio,scene}){
    cleanup();
    const ctrl=new AbortController(),options={signal:ctrl.signal},parent=scene.parentElement;
    const portal=el('div',{class:'tc26-portal',hidden:true});
    parent.append(portal);
    let raf=0,muted=null,last=null,previous=null;
    const remove=()=>{portal.hidden=true;portal.replaceChildren()};
    const end=()=>{muted=document.activeElement;remove()};
    function render(){
      const input=document.activeElement;
      if(!input||!studio.contains(input)||!input.matches('input,textarea')||input===muted){remove();return}
      const modal=input.closest('.v24-edit');
      const multi=input.closest('.tel-multi');
      const key=input.dataset.editField||input.dataset.zoomKey||multi?.dataset.editField||multi?.dataset.zoomKey||input.closest('[data-champ]')?.dataset.champ||
        (input.id==='ncr-start'?'numero':input.closest('.col-fiche')?'col':'');
      const copy=input.dataset.copy||input.dataset.zoomCopy;
      if(!key&&!copy){remove();return}
      if(previous!==input){last=null;previous=input;remove()}
      let host=portal,source=scene;
      if(modal){
        host=modal.querySelector('.tc26-inplace');
        if(!host){host=el('div',{class:'tc26-inplace'});modal.querySelector('header').after(host)}
        host.hidden=false;
        const draft={...e,tc26Trial:{},ncrText:{...e.ncrText,[e.doc]:{...e.ncrText?.[e.doc]}}};
        for(const z of modal.querySelectorAll('input,.tel-multi')){
          if(z.dataset.zoomKey)draft.tc26Trial[z.dataset.zoomKey]=z.value||z.placeholder;
          if(z.dataset.zoomCopy)draft.ncrText[e.doc][z.dataset.zoomCopy]=z.value;
        }
        source=el('div',{class:'tc26-scratch'});
        for(const face of facesImprimees(prod,draft))source.append(unique(noeud(dessin(prod,e.design,draft,face))));
        host.append(source);
      }else{
        const zone=scene.getBoundingClientRect(),container=parent.getBoundingClientRect();
        Object.assign(portal.style,{top:(zone.top-container.top)+'px',left:(zone.left-container.left)+'px',width:zone.width+'px',height:zone.height+'px'});
        portal.hidden=false;
      }
      const raw=multi?multi.value||multi.placeholder:input.value||input.placeholder;
      const label=copy?input.placeholder:trA(CHAMPS[key]||({numero:L2('Numéro','الرقم'),col:L2('Colonne','عمود'),cert_ar:'الشهادة',cert_fr:'Certificat'})[key]||key);
      const target=find(source,key,raw,copy);
      let spot;
      if(target)spot=crop(target,host,label,modal?null:end);
      else if(last&&!input.value){
        const root=[...source.querySelectorAll('svg')].filter(n=>!n.ownerSVGElement)[last.index];
        if(root)spot=crop(null,host,label,modal?null:end,{...last,root});
      }
      if(spot){
        const {x,y,w,h,root}=spot;
        last={x,y,w,h,index:[...source.querySelectorAll('svg')].filter(n=>!n.ownerSVGElement).indexOf(root)};
      }
      if(modal){
        source.remove();host.hidden=!spot;modal.classList.toggle('tc26-focused',!!spot);
      }else if(!spot)remove();
    }
    function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}
    studio.addEventListener('focusin',()=>{muted=null;schedule()},options);
    studio.addEventListener('input',schedule,options);
    studio.addEventListener('focusout',()=>{remove();schedule()},options);
    studio.addEventListener('keydown',ev=>{
      if(ev.key==='Escape'&&!portal.hidden){ev.stopPropagation();end()}
    },options);
    const observer=new ResizeObserver(schedule);
    observer.observe(scene);
    window.addEventListener('resize',schedule,options);
    document.fonts.ready.then(()=>{if(!ctrl.signal.aborted)schedule()});
    dispose=()=>{ctrl.abort();observer.disconnect();cancelAnimationFrame(raf);portal.remove()};
  }
  function cleanup(){dispose?.();dispose=null}
  return {bind,cleanup,crop,unique,find}
})();
