/* Technic Compo — un passage par entrée dans le champ de vision. */
(()=>{
  'use strict';
  const root=document.querySelector('[data-atelier-showcase]');
  const panel=root?.querySelector('#tc-scene-cartes');
  if(!panel)return;
  const scene=panel.querySelector('.tc27-scene');
  const video=scene.querySelector('video');
  const products=scene.querySelector('.tc27-products');
  const caption=panel.querySelector('.tc27-caption');
  const skip=caption.querySelector('.tc27-skip');
  const create=caption.querySelector('.tc27-create');
  const tabs=[...root.querySelectorAll('button[aria-controls]')];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const connection=navigator.connection;
  const reduced=()=>motion.matches||!!connection?.saveData;
  const arabic=document.documentElement.lang==='ar';
  const titles=arabic?{
    people:['لكل مهنة مطبوعاتها','اكتشف عالم تكنيك كومبو'],
    cards:['بطاقات الزيارة','تصميمك على الوجهين'],
    range:['هويتك على الورق','مجموعة متناسقة من المطبوعات']
  }:{
    people:['À chaque métier, ses imprimés','Découvrez Technic Compo'],
    cards:['Vos cartes de visite','Un même style, recto et verso'],
    range:['Votre identité sur papier','Toute votre papeterie assortie']
  };
  const heading=caption.querySelector('strong'),subtitle=caption.querySelector('div > span');
  titles.products=[heading.textContent,subtitle.textContent];
  let active=false,finished=false,outside=false,blocked=false,request=0,raf=0,watchdog;
  function show(phase){
    const end=phase==='products';
    if(scene.dataset.phase!==phase){
      scene.dataset.phase=phase;
      [heading.textContent,subtitle.textContent]=titles[phase];
    }
    products.hidden=!end;
    skip.hidden=end;
    create.hidden=!end;
  }
  function pause(){
    request++;
    clearTimeout(watchdog);
    video.pause();
  }
  function finish(){
    finished=true;
    pause();
    show('products');
  }
  function unavailable(){
    blocked=true;
    finish();
  }
  function play(restart){
    /* V33 : la vidéo attend la fin du chargement de la page (texte et photo d'abord). */
    if(document.readyState!=='complete'){addEventListener('load',()=>setTimeout(()=>play(restart),300),{once:true});return}
    if(!video.getAttribute('src')){
      const mobile=matchMedia('(max-width: 760px)').matches;
      video.src='/commun/v27/metiers'+(arabic?'-ar':'')+(mobile?'-mobile':'')+'.mp4?v=30';
    }
    if(restart){
      finished=false;
      scene.classList.remove('tc27-running');
      if(video.currentTime>0)video.currentTime=0;
      show('people');
    }
    video.muted=true;
    const token=++request;
    clearTimeout(watchdog);
    watchdog=setTimeout(()=>{if(token===request&&!document.hidden&&video.readyState<3)unavailable()},9000);
    video.play()?.catch(err=>{
      if(token===request&&err.name!=='AbortError')unavailable();
    });
  }
  function sync(){
    if(reduced()||blocked){finish();return}
    if(panel.hidden||document.hidden){pause();return}
    const r=scene.getBoundingClientRect();
    if(!r.height||!r.width){pause();return}
    const nav=document.getElementById('nav');
    const top=Math.max(0,nav?.getBoundingClientRect().bottom||0);
    const pixels=Math.min(innerHeight,r.bottom)-Math.max(top,r.top);
    // Une sortie complète réarme la scène. Un petit défilement, un changement
    // d’onglet ou un clavier mobile ne font pas repartir l’animation.
    if(pixels<=0){
      if(active){pause();active=false;outside=true}
      return;
    }
    if(!active){
      if(pixels<.37*Math.min(r.height,innerHeight-top))return;
      active=true;
      if(!finished||outside){outside=false;play(true)}
    }else if(!finished&&video.paused&&!video.ended)play(false);
  }
  function schedule(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;sync()})}
  function preference(){
    if(!reduced()&&!blocked){active=false;finished=false;show('people')}
    schedule();
  }
  video.addEventListener('playing',()=>{
    clearTimeout(watchdog);
    if(finished||!active||panel.hidden||document.hidden){pause();return}
    scene.classList.add('tc27-running');
  });
  video.addEventListener('timeupdate',()=>{
    if(!active||finished||video.seeking)return;
    const t=video.currentTime;
    show(t<10.38?'people':t<13.65?'cards':'range');
  });
  video.addEventListener('ended',finish);
  video.addEventListener('error',unavailable);
  skip.addEventListener('click',()=>{
    const keyboard=skip.matches(':focus-visible');
    finish();
    if(keyboard)products.querySelector('a').focus({preventScroll:true});
  });
  if(reduced())finish();else show('people');
  motion.addEventListener?.('change',preference);
  let dataSaver=!!connection?.saveData;
  connection?.addEventListener?.('change',()=>{
    if(dataSaver!==!!connection.saveData){dataSaver=!!connection.saveData;preference()}
  });
  document.addEventListener('visibilitychange',()=>document.hidden?pause():schedule());
  window.addEventListener('pagehide',pause);
  window.addEventListener('pageshow',schedule);
  // Scroll est déjà synchronisé par le navigateur avec le rendu.
  // Lire la position ici évite de manquer une sortie brève entre deux images.
  window.addEventListener('scroll',()=>{
    if(!panel.hidden&&!document.hidden&&!blocked&&!reduced())sync();
  },{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(schedule,{threshold:[0,.37,1]}).observe(scene);
  tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{
    root.closest('.hero').dataset.metier=String(i);
    schedule();
  }));
  schedule();
  if(!motion.matches&&'IntersectionObserver' in window){
    const show=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(!e.isIntersecting)return;
      show.unobserve(e.target);
      if(!motion.matches&&e.target.animate)e.target.animate([{opacity:.24,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:550,delay:Math.min(3,[...e.target.parentNode.children].indexOf(e.target))*60,easing:'cubic-bezier(.19,.75,.22,1)',fill:'backwards'});
    }),{rootMargin:'0px 0px 16px'});
    document.querySelectorAll('.v24-process figure, #produits .pr, #atelier .chiffres p, .sec .tete-sec').forEach(el=>show.observe(el));
  }
})();
