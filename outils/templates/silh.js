window.SILH = async function(svgInner, Wd, Hd){
  const RW=170, RH=110;
  const host=document.createElement('div'); host.style.cssText='position:absolute;left:-9999px;top:0';
  host.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Wd} ${Hd}" width="${Wd*4}" height="${Hd*4}">${svgInner}</svg>`;
  document.body.appendChild(host); const svg=host.firstChild;
  svg.querySelectorAll('text').forEach(t=>{ t.style.fontFamily='Arial'; t.removeAttribute('font-family'); t.style.letterSpacing='0'; });
  svg.querySelectorAll('text').forEach(t=>{ let b; try{b=t.getBBox();}catch(x){return;}
    const rc=document.createElementNS('http://www.w3.org/2000/svg','rect'); rc.setAttribute('x',b.x); rc.setAttribute('y',b.y+b.height*0.2); rc.setAttribute('width',b.width); rc.setAttribute('height',b.height*0.6); rc.setAttribute('fill','#555'); rc.setAttribute('data-t','1');
    const tr=t.getAttribute('transform'); if(tr) rc.setAttribute('transform',tr); t.parentNode.insertBefore(rc,t); t.remove(); });
  svg.querySelectorAll('image').forEach(im=>{ const rc=document.createElementNS('http://www.w3.org/2000/svg','rect'); ['x','y','width','height','transform'].forEach(a=>{ if(im.getAttribute(a)) rc.setAttribute(a,im.getAttribute(a)); }); rc.setAttribute('fill','#555'); im.parentNode.replaceChild(rc,im); });
  const xml0=new XMLSerializer().serializeToString(svg); host.remove(); const res={};
  for (const couche of ['formes','textes']) {
    const h2=document.createElement('div'); h2.innerHTML=xml0; const s2=h2.firstChild; document.body.appendChild(h2);
    if (couche==='formes') s2.querySelectorAll('[data-t]').forEach(x=>x.remove());
    else s2.querySelectorAll('*').forEach(x=>{ if(x.tagName==='rect'&&x.hasAttribute('data-t')) x.setAttribute('fill','#000'); else if(!['svg','g','defs','clipPath'].includes(x.tagName)){ x.setAttribute('fill','none'); x.setAttribute('stroke','none'); x.style.fill='none'; x.style.stroke='none'; } });
    const xml=new XMLSerializer().serializeToString(s2); h2.remove();
    const img=new Image(); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml); await img.decode();
    const cv=document.createElement('canvas'); cv.width=RW; cv.height=RH; const g=cv.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,RW,RH); g.drawImage(img,0,0,RW,RH);
    const px=g.getImageData(0,0,RW,RH).data; let m=''; for(let i=0;i<px.length;i+=4){ const l=(0.299*px[i]+0.587*px[i+1]+0.114*px[i+2])/255; m+=(l<0.82?'1':'0'); } res[couche]=m; }
  return res;
};
