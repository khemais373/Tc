/* Chaque feuille est issue du moteur d'impression du Studio. */
const Bureaux = (() => {
 const indexes = new WeakMap(), pending = new WeakMap();
 const observer = typeof IntersectionObserver === 'function' && new IntersectionObserver(entries=>{
   for(const entry of entries) if(entry.isIntersecting){
     observer.unobserve(entry.target);
     const paint=pending.get(entry.target); if(paint)paint();
   }
 },{rootMargin:'240px'});
 function match(product,design){
   if(!indexes.has(product)) indexes.set(product,new Map(product.designs.map(d=>[d.id.slice(1),d])));
   const d=indexes.get(product).get(design.id.slice(1));
   return d && d.nom===design.nom ? d : null;
 }
 function suite(key,d,e){
   const list=[key,...TRIO,...produitsUtiles(e.metier)];
   return [...new Set(list)].flatMap(k=>{
     if(!PRODUITS[k] || ((k==='carnets'||key==='carnets')&&k!==key))return [];
     const other=k===key?d:match(PRODUITS[k],d);
     if(!other)return [];
     const state=k===key?{...e}:{...e,format:'A4',fmtBloc:'A5',regle:'lignes',fond:'couleur',...(IMPS[k]?.defauts||{})};
     state.design=other; state.cols=state.cols||COLS_FICHE;
     if(!PRODUITS[k].duo)state.couleur=state.couleur.split('|')[0];
     else if(!state.couleur.includes('|'))state.couleur+='|'+state.couleur;
     const page=dessin(k,other,state,'recto');
     return [{key:k,page}];
   });
 }
 /* Choisir des rangées compactes à échelle commune, en respectant chaque format. */
 function layout(items){
   const sorted=[...items].sort((a,b)=>b.page.H-a.page.H);
   let best;
   for(let rows=1;rows<=Math.min(5,items.length);rows++){
     const lines=Array.from({length:rows},()=>({w:0,h:0,items:[]}));
     for(const item of sorted){
       const line=lines.reduce((a,b)=>a.w<=b.w?a:b);
       line.items.push(item);line.w+=item.page.W+15;line.h=Math.max(line.h,item.page.H);
     }
     const w=Math.max(...lines.map(x=>x.w))-15,h=lines.reduce((n,x)=>n+x.h+14,0)-14;
     const scale=Math.min(900/w,510/h);
     if(!best||scale>best.scale)best={lines,w,h,scale};
   }
   let y=(600-best.h*best.scale)/2;
   return best.lines.flatMap(line=>{
     let x=(1000-(line.w-15)*best.scale)/2;
     const row=line.items.map(item=>{
       const w=item.page.W*best.scale,h=item.page.H*best.scale;
       const placed={...item,x,y:y+(line.h*best.scale-h)/2,w,h};
       x+=w+15*best.scale;return placed;
     });
     y+=(line.h+14)*best.scale;return row;
   });
 }
 function desk(met){return '/images/bureaux/'+(METIERS[met]?met:'tous')+'.webp';}
 function single(host,key,design,e){
   const state={cols:COLS_FICHE,fmtBloc:'A5',regle:'lignes',...e,design};
   if(!state.cols)state.cols=COLS_FICHE;
   const page=dessin(key,design,state,key==='chemises'?'couverture':'recto');
   const sheet=el('span',{class:'produit-papier','aria-hidden':'true'},noeud(page));
   const scale=Math.min(75/page.W,125/page.H);
   sheet.style.width=page.W*scale+'%';
   host.classList.add('produit-scene');
   host.dataset.produit=key;
   host.style.backgroundImage='url('+desk(e.metier)+')';
   host.replaceChildren(sheet);
 }
 function loadImage(src){
   return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
 }
 async function familyImage(key,design,state){
   const pieces=suite(key,design,state);
   if(pieces.length<2)return null;
   const canvas=document.createElement('canvas');canvas.width=1320;canvas.height=792;
   const ctx=canvas.getContext('2d');ctx.scale(1.32,1.32);
   const background=await loadImage(desk(state.metier));
   ctx.drawImage(background,0,0,1000,600);
   const placed=layout(pieces);
   const prints=await Promise.all(placed.map(({page})=>loadImage('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(enSvg(page,3)))));
   placed.forEach(({x,y,w,h},i)=>{
     ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate([-.021,.014,-.012,.019][i%4]);
     ctx.fillStyle='white';ctx.shadowColor='#36281988';ctx.shadowBlur=5;ctx.shadowOffsetY=3;
     ctx.fillRect(-w/2,-h/2,w,h);ctx.shadowColor='transparent';ctx.drawImage(prints[i],-w/2,-h/2,w,h);ctx.restore();
   });
   ctx.fillStyle='#192423bb';ctx.fillRect(0,572,1000,28);ctx.fillStyle='white';ctx.font='15px sans-serif';ctx.fillText('Technic Compo  ·  '+design.nom,18,592);
   return canvas.toDataURL('image/jpeg',.88);
 }
 function reset(){if(observer)observer.disconnect();}
 function preview(host,k,d,e){
   const paint=()=>single(host,k,d,e);
   if(!observer || host.childElementCount)paint();
   else {pending.set(host,paint);observer.observe(host);}
 }
 return {single,familyImage,preview,reset};
})();
