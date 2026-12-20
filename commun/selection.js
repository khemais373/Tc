const localLabel=(fr,ar)=>document.documentElement.lang==='ar'?ar:fr;
const shareOptions={
 sens:['h','v'],verso:['assorti','qr','arabe','blanc'],encre:['mono','quadri'],fond:['blanc','couleur'],
 fmtBloc:['A4','A5','A6'],format:['A3','A4','A5','A6','FICHE','229','250','300'],regle:['lignes','pointilles','blanc'],
 pellic:['mat','brillant'],encreCarnet:['couleur','noir']
};
function readDesignLink(e,q,fragment){
 const hash=new URLSearchParams(fragment.slice(1));if(!hash.has('textes'))return;
 const c=q.get('couleur');if(/^#[0-9a-f]{6}(\|#[0-9a-f]{6})?$/i.test(c||''))e.couleur=c;
 for(const [k,allowed] of Object.entries(shareOptions))if(allowed.includes(q.get(k)))e[k]=q.get(k);
 let fields={};try{fields=JSON.parse(hash.get('textes'))||{};}catch{}
 e.champs={};
 for(const k of Object.keys(CHAMPS))if(typeof fields[k]==='string')e.champs[k]=fields[k].slice(0,12000);
 const logo=hash.get('logo');e.logo=/^base:[\w-]+:[\w-]+$/.test(logo||'')?logo:null;
 const image=hash.get('image')||'';if(!e.logo && image.length<=20000 && /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(image))e.logo=image;
}
function sharePanel(prod,e){
 const status=el('p',{class:'note',role:'status'}),fallback=el('input',{readonly:true,hidden:true,'aria-label':localLabel('Lien à copier','رابط للنسخ')});
 const share=el('button',{type:'button',class:'btn btn-ligne',onclick:async()=>{
   let url;
   try{
     const fc=facesImprimees(prod,e)[0];
     const file=await apercuClient(prod,e.design,e,fc,e.design.id);
     const fd=new FormData();fd.append('epreuve',file);
     const response=await fetch('/epreuve.php',{method:'POST',body:fd});
     if(!response.ok)throw Error();
     const data=await response.json();if(!/^[0-9a-f]{40}$/.test(data.id))throw Error();
     url=new URL('/epreuve.php?id='+data.id,location.origin).href;
   }catch{status.textContent=localLabel('Partage indisponible. Réessayez dans un instant.','تعذّرت المشاركة. أعد المحاولة.');return;}
   try{if(navigator.share){await navigator.share({title:e.design.nom,url});return;}
    await navigator.clipboard.writeText(url);status.textContent=localLabel('Lien copié.','تم نسخ الرابط.');}
   catch(err){if(err.name==='AbortError')return;fallback.hidden=false;fallback.value=url;fallback.select();}
 }},localLabel('Partager ce design','مشاركة التصميم'));
 return el('div',{class:'tc-share'},share,el('small',{},localLabel('Épreuve du premier côté, filigranée et consultable pendant 14 jours.','معاينة الوجه الأول بعلامة مائية لمدة 14 يوماً.')),fallback,status);
}
function favoritesComparison(key,designs){
 const host=document.getElementById('tcCompare');
 const fav=designs.filter(d=>estFavori(key,d));host.replaceChildren();host.hidden=fav.length<2;
 if(host.hidden)return;
 const button=el('button',{type:'button',class:'btn btn-ligne'},localLabel('Comparer deux favoris','مقارنة تصميمين مفضلين'));
 const panel=el('div',{class:'tc-compare-grid',hidden:true});
 button.onclick=()=>{
  panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));if(panel.hidden||panel.children.length)return;
  const common={metier:metier==='tous'?fav[0].metiers[0]:metier,couleur:teinteDe(fav[0]),sens,doc,verso:'assorti',format:'A5',champs:memo.champs,logo:memo.logo,cols:memo.cols||COLS_FICHE};
  for(let i=0;i<2;i++){
   const pick=el('select',{'aria-label':localLabel('Modèle','النموذج')+' '+(i+1)},fav.map(d=>el('option',{value:d.id},d.nom+' · '+d.id.slice(1))));
   const art=el('div',{class:'tc-compare-art'});
   const paint=()=>{const d=fav.find(x=>x.id===pick.value);art.replaceChildren(noeud(dessin(key,d,{...common,design:d},'recto')));};
   pick.selectedIndex=i;pick.onchange=paint;paint();panel.append(el('div',{},pick,art));
  }
 };host.append(button,panel);
}
