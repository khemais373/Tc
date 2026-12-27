/* Nuancier du Studio. Un article conserve sa palette quadri quand il change de mode. */
window.TC25=(()=>{
  'use strict';
  const colors=[
    ['#000000','Noir','أسود'],['#182E55','Marine','كحلي'],['#1548BD','Bleu royal','أزرق ملكي'],
    ['#006B78','Pétrole','بترولي'],['#00683F','Vert','أخضر'],['#63379A','Violet','بنفسجي'],
    ['#882040','Bordeaux','عنّابي'],['#C01D2E','Rouge','أحمر'],['#AF460D','Orange','برتقالي'],['#70422C','Brun','بنّي']
  ];
  const switchable=new Set(['ordonnances','certificats','fiches','blocs','entetes','enveloppes']);
  const canSwitch=k=>switchable.has(k)||!!IMPS[k]?.options?.some(o=>o.cle==='encre');
  const fixed=(k,d)=>d?.style==='eco'||!!IMPS[k]?.mono;
  function single(k,e,d=e.design){
    return k==='carnets'?e.encreCarnet==='noir':fixed(k,d)||(canSwitch(k)&&e.encre==='mono')
  }
  const pair=c=>c+'|'+c;
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  function match(str){
    const c=String(str||'').split('|')[0].toUpperCase();
    if(!/^#[0-9A-F]{6}$/.test(c))return colors[2];
    const src=rgb(c),distance=row=>rgb(row[0]).reduce((v,b,j)=>v+(src[j]-b)**2,0);
    return colors.reduce((a,b)=>distance(a)<=distance(b)?a:b)
  }
  const pick=(k,e)=>k==='carnets'&&e.encreCarnet==='noir'?colors[0]:match(e.couleur);
  const label=entry=>L2(entry[1],entry[2]);
  /* Carte 1 couleur passée en 2 couleurs : encre principale + deuxième encre */
  const estDuo=(k,e,d=e.design)=>k==='cartes'&&d?.style==='eco'&&e.coul2==='oui';
  const duoCarte=e=>{const c=match(e.couleur)[0],b=e.encre2&&e.encre2!==c?match(e.encre2)[0]:c;return [c,b!==c?b:c==='#C01D2E'?'#000000':'#C01D2E']};
  const name=(k,e)=>estDuo(k,e)?duoCarte(e).map(h=>label(match(h))).join(' + '):label(pick(k,e));
  function setInk(e,hex){
    e.encre='mono';e.encreUnie=hex;e.couleur=pair(hex)
  }
  const isDuo=c=>c?.includes('|')&&c.split('|')[0]!==c.split('|')[1];
  function sync(k,e){
    if(k==='carnets')return e;
    if(single(k,e)){
      if(isDuo(e.couleur))e.paletteOrigine=e.couleur;
      setInk(e,match(e.encreUnie||e.couleur)[0])
    }else if(e.encreUnie&&!isDuo(e.couleur)){
      e.couleur=e.paletteOrigine||METIERS[e.metier]?.duo||DUOS[0];
    }
    return e
  }
  function related(e,k,r,o){
    if(k==='carnets'){delete r.encre;delete r.encreUnie;return r}
    if(!fixed(k,r.design)&&!canSwitch(k))delete r.encre;
    if(o.encreUnie)r.encreUnie=o.encreUnie;
    return sync(k,r)
  }
  function palette(k,e,choose){
    const current=pick(k,e),box=el('div',{class:'ink-panel'});
    const title=el('div',{class:'ink-title'},el('span',{},L2('Encre d’impression','حبر الطباعة')),el('strong',{'aria-live':'polite'},label(current)));
    const grid=el('div',{class:'ink-grid',role:'group','aria-label':L2('10 encres unies','١٠ ألوان حبر')});
    for(const row of colors){
      const text=label(row),hex=row[0];
      const button=el('button',{type:'button','data-ink':hex,'aria-pressed':String(current===row),'aria-label':text,title:text,
        style:'--ink-color:'+hex,onclick:()=>{
          choose(hex);
          if(box.isConnected)grid.querySelector('[data-ink="'+hex+'"]')?.focus({preventScroll:true})
        }},el('span',{class:'ink-dot','aria-hidden':'true'}),el('span',{class:'ink-label'},text));
      grid.append(button)
    }
    box.append(title,grid,estDuo(k,e)?'':el('p',{class:'ink-hint'},L2('La même encre s’applique aux textes, au logo et aux motifs.','يُطبّق الحبر نفسه على النصوص والشعار والزخارف.')));
    return box
  }
  /* 23 déc. 2026 — Impression en 2 couleurs : le client choisit la couleur principale (nom, titres)
     et la deuxième couleur (filets, détails) dans les mêmes 10 encres, avec leur nom.
     « Assortie » = la couleur principale éclaircie : tout l'imprimé reste dans la même teinte. */
  const hexOf=v=>String(v||'').trim().toUpperCase();
  const clair=h=>'#'+rgb(h).map(v=>Math.round(v+(255-v)*.45).toString(16).padStart(2,'0')).join('').toUpperCase();
  const OR=['#B8955A','Or','ذهبي'],GRIS=['#8A9099','Gris','رمادي'];
  const proche=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.sqrt(x.reduce((s,v,i)=>s+(v-y[i])**2,0))<70};
  function grille(titre,rows,actuel,pick,aria){
    const sel=rows.find(r=>hexOf(r[0])===hexOf(actuel)),box=el('div',{class:'ink-panel ink-duo-part'});
    box.append(el('div',{class:'ink-title'},el('span',{},titre),el('strong',{'aria-live':'polite'},sel?label(sel):'')));
    const grid=el('div',{class:'ink-grid',role:'group','aria-label':aria});
    for(const row of rows){
      const text=label(row),hex=row[0];
      grid.append(el('button',{type:'button','data-ink':hex,'aria-pressed':String(row===sel),'aria-label':text,title:text,style:'--ink-color:'+hex,
        onclick:()=>pick(hex)},el('span',{class:'ink-dot','aria-hidden':'true'}),el('span',{class:'ink-label'},text)))
    }
    box.append(grid);return box
  }
  // Papeterie où chaque modèle suit les 2 couleurs choisies (vérifié sur tous les modèles le 23 déc. 2026)
  const duoOk=k=>['entetes','enveloppes','ordonnances','certificats','fiches','blocs'].includes(k);
  function duo(k,e,choose){
    const [c0,a0]=String(e.couleur||'').split('|'),c=hexOf(c0),a=hexOf(a0||c0);
    const assortie=r=>[clair(r),'Assortie','متناسق'];
    const accents=main=>{const r=[assortie(main),OR,GRIS,...colors.filter(r=>hexOf(r[0])!==hexOf(main))];
      return /^#[0-9A-F]{6}$/.test(a)&&!r.some(x=>hexOf(x[0])===a)?[[a,'Du modèle','لون النموذج'],...r]:r};
    const box=el('div',{class:'ink-duo'});
    box.append(
      grille(L2('Couleur principale','اللون الرئيسي'),colors,c,hex=>{
        const garde=/^#[0-9A-F]{6}$/.test(a)&&a!==clair(c)&&!proche(a,hex);
        choose(hex+'|'+(garde?a:clair(hex)))
      },L2('Couleur principale : 10 encres','اللون الرئيسي: ١٠ ألوان')),
      /^#[0-9A-F]{6}$/.test(c)?grille(L2('Deuxième couleur','اللون الثاني'),accents(c),a,hex=>choose(c+'|'+hex),L2('Deuxième couleur','اللون الثاني')):'',
      el('p',{class:'ink-hint'},L2('La couleur principale colore le nom et les titres ; la deuxième, les filets et les détails.','يلوّن اللون الرئيسي الاسم والعناوين، ويلوّن اللون الثاني الخطوط والتفاصيل.')));
    return box
  }
  function palette2(e,choose){
    const [c,b]=duoCarte(e);
    return grille(L2('Deuxième couleur','اللون الثاني'),colors.filter(r=>r[0]!==c),b,choose,L2('Deuxième couleur','اللون الثاني'))
  }
  function detail(k,e){
    if(!single(k,e))return null;
    if(estDuo(k,e))return el('span',{class:'ink-detail',style:'--ink-color:'+pick(k,e)[0]},L2('2 couleurs · ','لونان · ')+name(k,e));
    const chip=pick(k,e);
    return el('span',{class:'ink-detail',style:'--ink-color:'+chip[0]},L2('1 couleur · ','لون واحد · ')+label(chip))
  }
  // Une copie du masque du logo est teintée dans le fichier lui-même, sans filtre CSS à l’impression.
  let imageSrc='',bitmap=null,preparing=null;
  const copies=new Map();
  async function prepare(src){
    if(!src||estLogoBase(src))return;
    if(src===imageSrc)return preparing;
    imageSrc=src;bitmap=null;copies.clear();
    return preparing=(async()=>{
      await preparerMasque(src);
      if(src!==imageSrc||!MASQUES[src])return;
      const im=new Image();im.src=MASQUES[src];await im.decode();if(src===imageSrc)bitmap=im
    })().catch(()=>{})
  }
  function logo(src,ink){
    if(!src||estLogoBase(src))return src;
    if(!bitmap||imageSrc!==src)return '';
    if(copies.has(ink))return copies.get(ink);
    const cv=document.createElement('canvas');cv.width=bitmap.naturalWidth;cv.height=bitmap.naturalHeight;
    const x=cv.getContext('2d');x.drawImage(bitmap,0,0);x.globalCompositeOperation='source-in';x.fillStyle=ink;x.fillRect(0,0,cv.width,cv.height);
    const data=cv.toDataURL('image/png');copies.set(ink,data);return data
  }
  function tone(raw,ink,flat){
    const value=raw.trim().toLowerCase();
    if(value==='none'||value==='transparent'||value.startsWith('url(')||value==='inherit')return null;
    if(value===ink.toLowerCase())return [ink,1];
    if(value==='white')return ['#FFFFFF',1];
    let channels,alpha=1;
    if(/^#(?:[a-f\d]{3,4}|[a-f\d]{6}|[a-f\d]{8})$/i.test(value)){
      const full=value.length<6?'#'+[...value.slice(1)].map(v=>v+v).join(''):value;
      channels=rgb(full);if(full.length===9)alpha=parseInt(full.slice(7),16)/255
    }else if(/^rgba?\(/.test(value)){
      const nums=value.match(/\d*\.?\d+/g)?.map(Number)||[];
      channels=nums.slice(0,3);alpha=nums[3]??1
    }else return [ink,1];
    const low=Math.min(...channels),light=channels[0]*.2126+channels[1]*.7152+channels[2]*.0722;
    if(low>=248||flat&&light>218)return ['#FFFFFF',alpha];
    // Une trame claire garde les fonds, les cadres et les filets visibles sur le papier.
    const density=flat||low<72||light<128?1:Math.max(.05,Math.min(1,(255-light)/135));
    return [ink,alpha*density]
  }
  function separate(svg,ink,flat){
    const paints=new Map();
    const convert=raw=>{if(!paints.has(raw))paints.set(raw,tone(raw,ink,flat));return paints.get(raw)};
    const body=svg.replace(/<[a-zA-Z][^<>]*>/g,tag=>{
      if(/^<image\b/.test(tag))return tag;
      const factors={};
      let out=tag.replace(/\s(fill|stroke|stop-color|flood-color|color)="([^"]*)"/g,(m,key,v)=>{
        const p=convert(v);if(!p)return m;
        if(p[1]!==1)factors[key.replace('-color','')+'-opacity']=p[1];
        return ' '+key+'="'+p[0]+'"'
      }).replace(/ style="([^"]*)"/g,(_,s)=>' style="'+s.replace(/(^|;)\s*(fill|stroke|stop-color|color)\s*:\s*([^;]+)/g,(m,a,k,v)=>a+k+':'+(convert(v)?.[0]||v))+'"');
      for(const [attr,factor] of Object.entries(factors)){
        const re=new RegExp(' '+attr+'="([^"]*)"');
        const op=(parseFloat(out.match(re)?.[1]??1)*factor).toFixed(4);
        out=out.replace(re,'').replace(/(\/?>)$/,' '+attr+'="'+op+'"$1')
      }
      return out
    });
    return '<g fill="'+ink+'" color="'+ink+'">'+body+'</g>'
  }
  function artwork(k,design,e,face){
    const mono=single(k,e,design);
    if(!mono)return appliquerTypo(dessinModele(k,design,e,face),e.couleur,false);
    const hex=pick(k,e)[0],eco=design?.style==='eco';
    if(estDuo(k,e,design)){
      const duo=duoCarte(e),st={...e,couleur:duo.join('|'),encre:'mono',logo:logo(e.logo,duo[0])};
      const d=appliquerTypo(dessinModele(k,design,st,face),st.couleur,true);
      return {...d,svg:deuxEncres(d.svg,duo[0],duo[1]),duo}
    }
    const state={...e,couleur:pair(hex),encre:'mono',logo:logo(e.logo,hex)};
    const d=appliquerTypo({...dessinModele(k,design,state,face),encre:hex},state.couleur,eco);
    return {...d,svg:separate(d.svg,hex,eco),encre:hex}
  }
  return {single,canSwitch,sync,related,setInk,palette,palette2,duoCarte,estDuo,duo,duoOk,pick,name,detail,prepare,artwork}
})();
