/* Hassan | Technic Compo — script autonome, à charger une seule fois. */
(function () {
  'use strict';
  const script = document.currentScript;
  if (!script || !script.src || document.getElementById('hsn-css')) return;
  const folder = new URL('.', script.src);
  const css = document.createElement('link');
  css.id = 'hsn-css';
  css.rel = 'stylesheet';
  css.href = new URL('hassan.css' + new URL(script.src).search, folder).href;
  if (script.nonce) css.nonce = script.nonce;
  document.head.append(css);

  const ar = window.HASSAN_LANGUE === 'ar' || (window.HASSAN_LANGUE !== 'fr' && location.pathname.startsWith('/ar/'));
  const langue = ar ? 'ar' : 'fr';
  const locale = ar ? 'ar-TN' : 'fr-FR';
  const t = (fr, arabe) => ar ? arabe : fr;
  const api = typeof window.HASSAN_API === 'string' ? window.HASSAN_API.trim().replace(/\/+$/, '') : '';
  const demo = script.hasAttribute('data-hsn-demo');
  const wa = 'https://wa.me/21624678721';
  const intro = t("Bonjour, moi c'est Hassan, l'assistant automatique de Technic Compo. Dites-moi votre métier ou ce que vous voulez imprimer, et je vous guide.",
    'مرحبا، أنا حسان، المساعد الآلي لتكنيك كومبو. قل لي ما هي مهنتك أو ماذا تريد أن تطبع، وأنا أرشدك.');
  const notice = t("Bonjour, moi c'est Hassan. Je peux vous aider à choisir ?", 'مرحبا، أنا حسان. هل أساعدك في الاختيار؟');
  const title = t('Hassan · assistant automatique', 'حسان · مساعد آلي');
  const placeholder = t('Écrivez ou parlez à Hassan', 'اكتب أو تحدّث إلى حسان');
  const disclaimer = t("Assistant automatique, il peut se tromper. N'écrivez rien de médical ni de confidentiel.", 'مساعد آلي وقد يخطئ. لا تكتب أي معلومة طبية أو سرّية.');
  const fallback = t('Je ne peux pas répondre pour le moment. Choisissez ci-dessous, ou écrivez-nous sur WhatsApp.', 'لا أستطيع الإجابة الآن. اختر من الأسفل أو راسلنا على واتساب.');
  const closeLabel = t('Fermer la discussion', 'إغلاق المحادثة');
  const sayLabel = t('Lire les réponses à voix haute', 'قراءة الردود بصوت عالٍ');
  const choiceLabels = [
    [t('Cartes de visite', 'بطاقات زيارة'), '/conception/?produit=cartes', 'card'],
    [t('Carnets et factures', 'دفاتر وفواتير'), '/produits/carnets-autocopiants/', 'book'],
    [t('Je suis médecin', 'أنا طبيب'), '/medical/', 'med'],
    [t('En-têtes et enveloppes', 'أوراق وأظرف'), '/conception/?produit=entetes', 'mail'],
    [t('Flyers', 'منشورات'), '/produits/flyers/', 'sheet'],
    [t('Trouver mon métier', 'ابحث عن مهنتي'), '/metier/', 'work'],
    [t('Voir les prix', 'الأسعار'), '/tarifs/', 'tag'],
    [t('WhatsApp', 'واتساب'), wa, 'whatsapp']
  ];
  const start = choiceLabels.map(([libelle,path,icon]) => ({
    type: path === wa ? 'whatsapp' : 'lien', libelle, icon,
    url: path === wa ? wa : (ar ? '/ar' : '') + path
  }));
  // Prénoms des voix masculines (Apple, Microsoft, Google) et codes des voix masculines d'Android.
  // Voix enregistrée de Hassan (outils/hassan/voix.py) : chaque code est un petit fichier audio de /commun/hassan/voix/.
  const cleanVoice = v => Array.isArray(v) ? v.filter(c => typeof c === 'string' && /^[a-z0-9-]{2,40}$/.test(c)).slice(0,12) : [];
  const frames = ['repos','yeux-fermes','parle','salut','reflechit','montre','bravo','desole','bulle'];
  const imagePath = n => new URL('img/hassan-0' + n + '-' + frames[n - 1] + '.webp', folder).href;
  const icons = {
    close: 'M6 6l12 12M6 18L18 6',
    muted: 'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5l-5 5',
    sound: 'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
    mic: 'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 11v1a7 7 0 0 0 14 0v-1 M12 19v3',
    send: 'M12 19V5m-7 7 7-7 7 7',
    card: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M6 9h5v4H6z M14 10h4m-4 4h3',
    book: 'M6 4h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6V4Z M3 8h5m-5 5h5m-5 4h5 M11 9h5m-5 4h4',
    med: 'M4 4v5a5 5 0 0 0 10 0V4m-10 0h2m6 0h2M9 14v2a5 5 0 0 0 10 0v-3 M21.5 10.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
    mail: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z M3 7l9 6 9-6',
    sheet: 'M6 3h9l5 5v13H6z M15 3v6h5M9 12h8m-8 4h5',
    work: 'M9 7V4h6v3 M4 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z M2 12q10 4 20 0 M12 13v3',
    tag: 'M3 3h9l9 9-9 9-9-9Z M9 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
    whatsapp: 'M4.5 17a9.4 9.4 0 1 1 3 3L3 21.4z M8.7 7.4c-1.6 1-1 4.1 1.6 6.6 2.6 2.5 5.5 2.9 6.3 1.3l.2-1.2-2.8-1.3-1 1c-1.5-.6-2.3-1.6-2.9-2.9l1-1.1-1.2-2.5Z',
    arrow: 'M5 12h14m-6-6 6 6-6 6',
    reply: 'M20 6v7H5m6-6-6 6 6 6'
  };

  function el(tag, name, text) {
    const item = document.createElement(tag);
    item.className = 'hsn-' + name;
    if (text !== undefined) item.textContent = text;
    return item;
  }
  function icon(name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('class','hsn-icon');
    const path = document.createElementNS(ns,'path');
    path.setAttribute('d',icons[name]);
    if (ar && (name === 'arrow' || name === 'reply')) path.setAttribute('transform','translate(24 0) scale(-1 1)');
    svg.append(path);
    return svg;
  }
  function button(name,label,symbol) {
    const b = el('button',name);
    b.type = 'button';
    b.setAttribute('aria-label',label);
    b.title = label;
    if (symbol) b.append(icon(symbol));
    return b;
  }

  const prefix = demo ? 'hsn.demo.' : 'hsn.';
  function read(key) {
    try { return sessionStorage.getItem(prefix + key); } catch (_) { return null; }
  }
  function save(key,value) {
    try { sessionStorage.setItem(prefix + key,value); } catch (_) { /* Navigation privée */ }
  }
  function randomId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    const bytes = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i=0; i<bytes.length; i++) bytes[i] = Math.floor(Math.random()*256);
    return Array.from(bytes, b => b.toString(16).padStart(2,'0')).join('');
  }
  const visite = read('visite') || randomId();
  save('visite',visite);
  const limit = value => typeof value === 'string' ? Array.from(value.trim()).slice(0,500).join('') : '';
  function safeURL(value,kind) {
    if (typeof value !== 'string' || /[\s\\\x00-\x1f\x7f]/.test(value)) return '';
    if (kind === 'whatsapp') return value === wa || value.startsWith(wa + '?') ? value : '';
    if (!/^\/(?!\/)/.test(value)) return '';
    try {
      const url = new URL(value,'https://hsn.invalid');
      if (url.origin !== 'https://hsn.invalid' || /^\/\//.test(url.pathname) || /%2f|%5c/i.test(url.pathname)) return '';
      return url.pathname + url.search + url.hash;
    } catch (_) { return ''; }
  }
  /* Commande préparée : elle voyage dans l'onglet (sessionStorage), jamais dans l'adresse de la page. */
  function cleanOrder(c) {
    if (!c || typeof c !== 'object' || !/^[a-z]{3,20}$/.test(c.produit || '')) return null;
    const champs = {}, reglages = {};
    for (const k of ['nom','fonction','societe','tel','email','adresse']) if (c.champs && limit(c.champs[k])) champs[k] = limit(c.champs[k]).slice(0,80);
    for (const k of ['format','plis','liasses','encreCarnet','fmtBloc','fenetre','papier','encre','verso','pel1','coul2']) if (c.reglages && /^(string|number)$/.test(typeof c.reglages[k])) reglages[k] = c.reglages[k];
    return {produit:c.produit, quantite:Number(c.quantite) || null, champs, reglages};
  }
  function putOrder(c) {
    if (c) try { sessionStorage.setItem('tc-commande',JSON.stringify(Object.assign({t:Date.now(),neuf:true},c))); } catch (_) {}
  }
  function hasOrder() { try { const c = JSON.parse(sessionStorage.getItem('tc-commande')); return !!c && Date.now() - c.t < 1800000; } catch (_) { return false; } }
  function cleanButtons(items) {
    const out = [];
    if (!Array.isArray(items)) return out;
    for (const b of items) {
      if (!b || !limit(b.libelle)) continue;
      const type = b.type, libelle = limit(b.libelle);
      if (type === 'choix' && limit(b.envoi) && api) {
        out.push({type,libelle,envoi:limit(b.envoi)});
      } else if (type === 'lien' || type === 'whatsapp') {
        const url = safeURL(b.url,type);
        if (url) { const commande = type === 'lien' ? cleanOrder(b.commande) : null; out.push(commande ? {type,libelle,url,commande} : {type,libelle,url}); }
      }
    }
    return out;
  }
  const poses = {repos:1, montre:6, bravo:7, desole:8};
  function validPose(p) { return typeof p === 'string' && Object.prototype.hasOwnProperty.call(poses,p); }
  const historyKey = 'conversation.' + langue;
  function loadThread() {
    if (!api) return [];
    try {
      const data = JSON.parse(read(historyKey));
      if (!Array.isArray(data)) return [];
      return data.filter(m => m && (m.role === 'client' || m.role === 'hassan') && limit(m.texte))
        .map(m => ({ role:m.role, texte:limit(m.texte), boutons:cleanButtons(m.boutons),
          pose:validPose(m.pose) ? m.pose : 'repos', secours:m.secours === true, voix:cleanVoice(m.voix) }));
    } catch (_) { return []; }
  }

  function init() {
    if (!document.body || document.getElementById('hsn-root')) return;
    const root = el('div','root');
    root.id = 'hsn-root';
    root.lang = langue;
    root.dir = ar ? 'rtl' : 'ltr';
    root.hidden = true;
    const dock = el('div','dock');
    const opener = button('opener',t('Ouvrir la discussion avec Hassan','فتح المحادثة مع حسان'));
    opener.setAttribute('aria-controls','hsn-panel');
    opener.setAttribute('aria-haspopup','dialog');
    opener.setAttribute('aria-expanded','false');
    const face = el('img','face');
    face.width = face.height = 64;
    face.alt = '';
    face.src = imagePath(9);
    opener.append(face);
    const hint = el('div','hint');
    hint.hidden = true;
    const hintButton = button('invite',notice);
    hintButton.textContent = notice;
    hintButton.removeAttribute('aria-label'); hintButton.removeAttribute('title'); // le texte change : c'est lui qui est lu
    const dismiss = button('dismiss',t('Masquer le message','إخفاء الرسالة'),'close');
    const hintAction = button('do','');
    hintAction.hidden = true;
    hint.append(hintButton,dismiss,hintAction);
    dock.append(opener,hint);

    const panel = el('section','panel');
    panel.id = 'hsn-panel';
    panel.hidden = true;
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-labelledby','hsn-title');
    const header = el('div','header');
    const h = el('h2','title');
    h.id = 'hsn-title';
    const words = title.split(' · ');
    h.append(el('strong','name',words[0]),document.createTextNode(' · ' + words[1]));
    const audioButton = button('audio',sayLabel,'muted');
    audioButton.setAttribute('aria-pressed','false');
    const close = button('close',closeLabel,'close');
    const portrait = el('div','portrait');
    portrait.setAttribute('aria-hidden','true');
    const stage = el('div','stage');
    const placeholderFace = face.cloneNode();
    portrait.append(placeholderFace,stage);
    header.append(h,audioButton,close,portrait);
    const stream = el('div','stream');
    stream.tabIndex = 0;
    stream.setAttribute('role','region');
    stream.setAttribute('aria-label',t('Messages et choix','الرسائل والخيارات'));
    const waiting = el('div','waiting');
    waiting.hidden = true;
    waiting.setAttribute('aria-hidden','true');
    waiting.append(el('i','dot'),el('i','dot'),el('i','dot'));
    stream.append(waiting);
    const live = el('div','sr');
    live.setAttribute('role','status');
    live.setAttribute('aria-live','polite');
    live.setAttribute('aria-atomic','true');
    const bottom = el('div','bottom');
    const form = el('form','form');
    form.hidden = !api;
    const input = el('input','input');
    input.type = 'text';
    input.dir = 'auto';
    input.placeholder = placeholder;
    input.setAttribute('aria-label',placeholder);
    input.autocomplete = 'off';
    input.maxLength = 500;
    input.setAttribute('enterkeyhint','send');
    const mic = button('mic',t('Dicter un message','إملاء رسالة'),'mic');
    const send = button('send',t('Envoyer','إرسال'),'send');
    send.type = 'submit';
    const cancel = button('cancel',t('Annuler la dictée','إلغاء الإملاء'),'close');
    cancel.append(el('span','cancel-text',t('Annuler','إلغاء')));
    cancel.hidden = true;
    form.append(input,mic,send,cancel);
    const note = el('p','note',disclaimer);
    bottom.append(form,note);
    panel.append(header,stream,bottom,live);
    root.append(dock,panel);
    document.body.append(root);

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 899.98px)');
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    mic.hidden = !Recognition;
    audioButton.hidden = !window.Audio || !window.URL || !URL.createObjectURL;
    const thread = loadThread();
    let opened = false, frozen = false, pending = null, previewing = false;
    let focusBefore = null, noticeTimer, noticed = !!read('invite');
    const active = () => opened && !root.hidden && !document.hidden && !frozen;
    const bottomScroll = () => { stream.scrollTop = stream.scrollHeight; };
    const inform = text => { live.textContent = text; };

    // Une scène fixe. Les poses sont préparées à la première ouverture seulement.
    const layers = [];
    let pose = 'repos', displayed = 0, frameTimer, waitingForFrames = true;
    function frame(n) {
      if (!active()) return;
      if (motion.matches) n = 1;
      const img = layers[n] && layers[n].dataset.ready ? layers[n] : layers[1];
      if (!img || !img.dataset.ready) return;
      const next = Number(img.dataset.number);
      if (next === displayed) return;
      stage.dataset.blink = String(next === 2 || displayed === 2);
      if (displayed) layers[displayed].classList.remove('hsn-current');
      img.classList.add('hsn-current');
      placeholderFace.hidden = true;
      displayed = next;
      stage.dataset.frame = frames[next-1];
    }
    function preload() {
      if (layers.length) return;
      const jobs = [4,1,2,3,5,6,7,8].map(n => new Promise(resolve => {
        const img = el('img','layer');
        img.alt = '';
        img.width = img.height = 480;
        img.decoding = 'async';
        img.dataset.number = n;
        layers[n] = img;
        stage.append(img);
        img.onload = async () => {
          if (img.decode) { try { await img.decode(); } catch (_) {} }
          img.dataset.ready = '1';
          if (active() && (pose === frames[n-1] || (motion.matches && n === 1))) {
            if (pose === 'salut') animate(pose);
            else frame(n);
          }
          resolve();
        };
        img.onerror = resolve;
        img.src = imagePath(n);
      }));
      Promise.all(jobs).then(() => {
        waitingForFrames = false;
        if (active() && !displayed) animate(pose);
      });
    }
    function animate(name) {
      clearTimeout(frameTimer);
      pose = name;
      stage.dataset.pose = motion.matches ? 'repos' : name;
      if (!active()) return;
      if (motion.matches) { frame(1); return; }
      const n = frames.indexOf(name) + 1;
      frame(n || 1);
      if (name === 'salut') {
        if (!waitingForFrames || layers[4].dataset.ready) {
          frameTimer = setTimeout(() => animate('repos'),1500);
        }
      } else if (name === 'repos') {
        const blink = () => {
          if (!active() || motion.matches) return;
          frame(2);
          frameTimer = setTimeout(() => {
            frame(1);
            frameTimer = setTimeout(blink,2870 + Math.random()*3000);
          },130);
        };
        frameTimer = setTimeout(blink,3000 + Math.random()*3000);
      } else if (name === 'parle') {
        const talk = () => {
          if (!active() || motion.matches) return;
          frame(displayed === 3 ? 1 : 3);
          frameTimer = setTimeout(talk,160 + Math.random()*145);
        };
        frameTimer = setTimeout(talk,180);
      }
    }

    // Le texte et la voix partagent le mouvement de bouche.
    let reading = null, voice = false, typing = null, resting = 'repos';
    function settle() {
      if (active() && !pending && !typing && !reading && !previewing) animate(resting);
    }
    const player = window.Audio ? new Audio() : null, sounds = new Map();
    // iPhone et Android n'autorisent le son qu'après un appui : on réveille le lecteur pendant l'appui.
    let awake = Promise.resolve();
    function wakePlayer() {
      if (!player || player.dataset.pret) return;
      player.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
      const p = player.play(); if (p) awake = Promise.race([p.then(() => { player.dataset.pret = '1'; },() => {}),new Promise(r => setTimeout(r,400))]);
    }
    function sound(lang,code) {
      const key = lang + '/' + code;
      if (!sounds.has(key)) sounds.set(key,fetch(new URL('voix/' + key + '.mp3?v=2',folder).href).then(r => r.ok ? r.blob() : null).then(b => b && URL.createObjectURL(b)).catch(() => null));
      return sounds.get(key);
    }
    function stopVoice() {
      if (!reading) return;
      reading = null;
      if (player) { player.onended = player.onerror = null; player.pause(); }
    }
    function voiceMode(on) {
      voice = on;
      audioButton.setAttribute('aria-pressed', String(on));
      audioButton.replaceChildren(icon(on ? 'sound' : 'muted'));
      audioButton.title = on ? t('Couper la voix','إيقاف الصوت') : sayLabel;
      if (!on) { stopVoice(); settle(); }
    }
    function readAloud(m,closed) {
      if (!player || !m || (!closed && (!voice || !active()))) return;
      stopVoice();
      const lang = /[\u0600-\u06ff]/.test(m.texte || '') ? 'ar' : 'fr', codes = cleanVoice(m.voix);
      const run = reading = {}, list = (codes.length ? codes : [m.secours ? 'erreur' : 'i-ecran']).map(c => sound(lang,c));
      const end = () => { if (reading === run) { reading = null; settle(); } };
      const next = async i => {
        if (reading !== run) return;
        if (i >= list.length) { end(); return; }
        const url = await list[i];
        await awake;
        if (reading !== run) return;
        if (!url) { next(i + 1); return; }
        player.onended = player.onerror = () => next(i + 1);
        player.src = url;
        animate('parle');
        try { await player.play(); } catch (_) { end(); }
      };
      next(0);
    }
    audioButton.addEventListener('click', () => {
      if (recording) stopMic(true);
      wakePlayer();
      voiceMode(!voice);
      save('son',voice ? '1' : '0');
      if (voice && !pending) {
        leavePreview();
        const last = thread.slice().reverse().find(m => m.role === 'hassan');
        readAloud(last || {texte:intro,voix:['intro']});
      }
    });

    function makeButtons(items, initial) {
      const grid = el('div',initial ? 'grid' : 'answers');
      for (const b of items) {
        const choice = b.type === 'choix';
        const action = el(choice ? 'button' : 'a','action');
        if (choice) {
          action.type = 'button';
          action.addEventListener('click',() => sendText(b.envoi));
        } else {
          const url = safeURL(b.url,b.type);
          if (!url) continue;
          action.setAttribute('href',url);
          // Sur téléphone, la discussion se range quand le client part vers la page conseillée.
          if (b.type === 'lien') action.addEventListener('click',event => {
            stopOpening();
            save('ouvert','0');
            if (b.commande) { putOrder(b.commande); save('arrivee','1'); }
            if (event.ctrlKey || event.metaKey || event.shiftKey || !mobile.matches) return;
            const target = new URL(url,location.href);
            if (target.pathname === location.pathname && target.search === location.search) {
              event.preventDefault(); shut(false); location.hash = target.hash; return;
            }
            event.preventDefault();
            save('ouvert','0');
            // L'étape ajoutée à l'historique à l'ouverture est remplacée : le bouton retour ramène à la page de départ.
            if (marked()) location.replace(target.href); else location.assign(target.href);
          });
          if (b.type === 'whatsapp') {
            action.target = '_blank';
            action.rel = 'noopener noreferrer';
            action.setAttribute('aria-label',b.libelle + t(' (nouvel onglet)',' (علامة تبويب جديدة)'));
            action.classList.add('hsn-whatsapp');
          }
        }
        const label = el('span','label',b.libelle);
        label.dir = 'auto';   // « 2 000 » reste dans le bon sens en arabe
        action.append(icon(b.icon || (choice ? 'reply' : b.type === 'whatsapp' ? 'whatsapp' : 'arrow')),label);
        if (!initial && b.type === 'lien' && !grid.querySelector('.hsn-main')) action.classList.add('hsn-main');
        grid.append(action);
      }
      return grid;
    }
    function render(m, initial) {
      const box = el('div',m.role === 'client' ? 'client' : 'answer');
      const text = el('p','bubble',m.texte);
      text.dir = 'auto';
      box.append(text);
      const items = initial || m.secours ? start : m.boutons;
      if (items && items.length) box.append(makeButtons(items,initial || m.secours));
      stream.insertBefore(box,waiting);
      return {box,text};
    }
    render({role:'hassan',texte:intro},true);
    thread.forEach(m => render(m,false));
    function remember(m) {
      thread.push(m);
      save(historyKey,JSON.stringify(thread));
    }
    function finishText() {
      if (!typing) return;
      const state = typing;
      clearTimeout(state.timer);
      state.text.textContent = state.full;
      if (state.actions) state.actions.hidden = false;
      typing = null;
      if (active()) {
        inform(state.full);
        state.scroll();
      }
      settle();
    }
    function scrollAnswer(box) {
      if (!active()) return;
      // Si une longue liste suit le texte, garder le début de la réponse lisible.
      const maxScroll = stream.scrollHeight - stream.clientHeight;
      const offset = box.getBoundingClientRect().top - stream.getBoundingClientRect().top + stream.scrollTop;
      stream.scrollTop = Math.min(maxScroll,Math.max(0,offset-8));
    }
    function deliver(m) {
      remember(m);
      const {box,text} = render(m,false);
      resting = m.pose;
      const scroll = () => scrollAnswer(box);
      if (m.secours || motion.matches) {
        inform(m.texte);
        scroll();
        animate(resting);
      } else {
        const actions = text.nextElementSibling;
        if (actions) actions.hidden = true;
        const parts = Array.from(m.texte);
        const step = Math.max(1,Math.ceil(parts.length / 37));
        let count = 0;
        typing = {text,full:m.texte,actions,scroll,timer:0};
        animate('parle');
        function reveal() {
          count += step;
          if (count >= parts.length) { finishText(); return; }
          text.textContent = parts.slice(0,count).join('');
          bottomScroll();
          typing.timer = setTimeout(reveal,42);
        }
        reveal();
      }
      readAloud(m);
    }
    // Hassan ouvre lui-même la page demandée, après un court délai que le client peut arrêter.
    let opening = null;
    function stopOpening() {
      if (!opening) return;
      clearTimeout(opening.timer);
      opening.stay.remove();
      opening.link.classList.remove('hsn-soon');
      opening = null;
    }
    function openSoon(box) {
      const link = box.querySelector('a.hsn-main');
      if (!link) return;
      stopOpening();
      const stay = button('stay',t('Rester ici','البقاء هنا'),'close');
      stay.append(el('span','label',t('Rester ici','البقاء هنا')));
      stay.addEventListener('click',() => { stopOpening(); input.focus({preventScroll:true}); });
      link.after(stay);
      link.classList.add('hsn-soon');
      const job = opening = {link,stay,timer:0}, since = Date.now();
      const go = () => {
        if (opening !== job || !active()) return;
        if ((typing || reading) && Date.now() - since < 20000) { job.timer = setTimeout(go,250); return; }
        save('arrivee','1');
        link.click();
      };
      job.timer = setTimeout(go,3200);
      bottomScroll();
    }
    function unavailable() {
      deliver({role:'hassan', texte:fallback, pose:'desole', boutons:[], secours:true});
    }
    function controls() {
      send.disabled = !!pending || !input.value.trim();
      mic.disabled = !!pending;
      input.readOnly = !!recording;
      stream.querySelectorAll('button.hsn-action').forEach(b => { b.disabled = !!pending || !!recording; });
      stream.setAttribute('aria-busy',String(!!pending));
      waiting.hidden = !(pending || (previewing && pose === 'reflechit'));
    }
    function endRequest() {
      if (!pending) return;
      const job = pending;
      pending = null;
      clearTimeout(job.timer);
      job.controller.abort();
      controls();
    }
    async function sendText(raw) {
      const value = limit(raw);
      if (!active() || !api || !value || pending || recording) return;
      leavePreview();
      stopOpening();
      stopVoice();
      finishText();
      input.value = '';
      const utterance = {role:'client',texte:value};
      const recent = thread[thread.length-1];
      if (!recent || recent.role !== 'client' || recent.texte !== value) {
        remember(utterance);
        render(utterance,false);
      }
      const payload = {
        langue, page:location.pathname, visite,
        messages:thread.slice(-8).map(({role,texte}) => ({role,texte:limit(texte)}))
      };
      try { const suivi = JSON.parse(read('suivi.' + langue)); if (suivi) payload.suivi = suivi; } catch (_) {}   // commande en cours
      const items = basket().slice(0,12).map(x => ({produit:String(x.prod).slice(0,20),quantite:Number(x.quantite) || 0}));
      if (items.length) payload.panier = items;
      const job = {controller:new AbortController(),timer:0};
      pending = job;
      controls();
      bottomScroll();
      animate('reflechit');
      inform(t('Hassan réfléchit.','حسان يفكّر.'));
      job.timer = setTimeout(() => {
        if (pending !== job) return;
        endRequest();
        if (active()) unavailable();
      },20000);
      try {
        const result = await fetch(api + '/chat',{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify(payload),signal:job.controller.signal,
          credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'
        });
        if (!result.ok) throw Error();
        const data = await result.json();
        if (pending !== job) return;
        if (!data || !limit(data.reponse) || !validPose(data.pose) || !Array.isArray(data.boutons)) throw Error();
        clearTimeout(job.timer);
        pending = null;
        controls();
        deliver({role:'hassan',texte:limit(data.reponse),pose:data.pose,boutons:cleanButtons(data.boutons),voix:cleanVoice(data.voix)});
        if (data.suivi && typeof data.suivi === 'object') save('suivi.' + langue,JSON.stringify(data.suivi).slice(0,900));
        if (data.ouvrir === true) openSoon(waiting.previousElementSibling);
      } catch (_) {
        if (pending !== job) return;
        endRequest();
        if (active()) unavailable();
      }
    }
    input.addEventListener('input',() => { stopOpening(); controls(); });
    form.addEventListener('submit',event => {
      event.preventDefault();
      if (!send.disabled) sendText(input.value);
    });
    input.addEventListener('keydown',event => {
      if (event.isComposing && event.key === 'Enter') event.stopPropagation();
    });

    // Aucune autorisation de micro avant une action volontaire.
    let recording = null;
    const micHint = t('Parlez, je vous écoute','تحدّث، أنا أستمع');
    function stopMic(restore) {
      const rec = recording;
      if (!rec) return;
      recording = null;
      clearTimeout(rec.timer);
      rec.sr.onresult = rec.sr.onerror = rec.sr.onend = rec.sr.onspeechend = null;
      try { rec.sr.abort(); } catch (_) {}
      if (restore) input.value = rec.original;
      input.placeholder = placeholder;
      mic.hidden = !Recognition;
      send.hidden = false;
      cancel.hidden = true;
      form.classList.remove('hsn-recording');
      controls();
      if (active() && document.activeElement === cancel) mic.focus({preventScroll:true});
    }
    function micFailure() {
      stopMic(true);
      const text = t('Micro indisponible. Utilisez les boutons ou le clavier.','الميكروفون غير متوفر. استخدم الأزرار أو لوحة المفاتيح.');
      inform(text);
      input.placeholder = t('Micro indisponible','الميكروفون غير متوفر');
      mic.hidden = true;
    }
    cancel.addEventListener('click',() => {
      stopMic(true);
      mic.focus({preventScroll:true});
      inform(t('Dictée annulée.','تم إلغاء الإملاء.'));
    });
    mic.addEventListener('click',() => {
      stopOpening();
      if (!active() || !Recognition || recording || pending || mic.hidden) return;
      wakePlayer();
      if (!voice && read('son') !== '0') voiceMode(true);   // qui parle à Hassan l'entend répondre
      leavePreview();
      stopVoice();
      finishText();
      animate('repos');
      try {
        const sr = new Recognition();
        const rec = {sr,timer:0,original:input.value,heard:'',ended:false};
        recording = rec;
        input.value = '';
        input.placeholder = micHint;
        mic.hidden = send.hidden = true;
        cancel.hidden = false;
        form.classList.add('hsn-recording');
        controls();
        cancel.focus({preventScroll:true});
        inform(micHint);
        sr.lang = locale;
        sr.continuous = false;
        sr.interimResults = true;
        function afterPhrase() {
          if (recording !== rec || rec.timer) return;
          rec.ended = true;
          if (!rec.heard) return;
          rec.timer = setTimeout(() => {
            if (recording !== rec || !active()) return;
            stopMic(false);
            sendText(rec.heard);
          },1500);
        }
        sr.onresult = event => {
          if (recording !== rec) return;
          const results = Array.from(event.results);
          rec.heard = limit(results.map(r => r[0].transcript).join(' '));
          input.value = rec.heard;
          if (rec.ended || results.every(r => r.isFinal)) afterPhrase();
        };
        sr.onspeechend = afterPhrase;
        sr.onend = () => {
          if (recording !== rec) return;
          if (rec.heard) afterPhrase();
          else stopMic(true);
        };
        sr.onerror = event => {
          if (recording !== rec) return;
          if (event.error === 'no-speech' || event.error === 'aborted') stopMic(true);
          else micFailure();
        };
        sr.start();
      } catch (_) { micFailure(); }
    });

    // Taille de la partie réellement visible, y compris lorsque le clavier s'ouvre.
    const vv = window.visualViewport;
    function layout() {
      if (!active()) return;
      const height = vv ? vv.height : window.innerHeight;
      const width = vv ? vv.width : window.innerWidth;
      const top = vv ? vv.offsetTop : 0, left = vv ? vv.offsetLeft : 0;
      const keyboard = !!vv && window.innerHeight-height > 105 && vv.scale < 1.1;
      const compact = mobile.matches || width < 540 || keyboard;
      const anchored = stream.scrollHeight - stream.clientHeight - stream.scrollTop < 55;
      for (const [k,v] of Object.entries({height,width,top,left})) panel.style.setProperty('--hsn-' + k, v + 'px');
      panel.classList.toggle('hsn-wide',compact);
      panel.classList.toggle('hsn-keyboard',keyboard);
      panel.classList.toggle('hsn-short',height < (keyboard ? 545 : 635));
      panel.classList.toggle('hsn-tiny',height < (keyboard ? 350 : 427));
      if (anchored || keyboard || document.activeElement === input) {
        const latest = waiting.previousElementSibling;
        if (waiting.hidden && latest && latest.classList.contains('hsn-answer')) scrollAnswer(latest);
        else bottomScroll();
      }
    }
    window.addEventListener('resize',layout);
    if (vv) {
      vv.addEventListener('resize',layout);
      vv.addEventListener('scroll',layout);
    }
    input.addEventListener('focus',layout);

    function leavePreview() {
      if (!previewing) return;
      previewing = false;
      waiting.hidden = !pending;
    }
    const marked = () => !!history.state && history.state.hsnChat === prefix;
    function historyEntry() {
      if (marked()) return;
      try {
        history.pushState(Object.assign({},history.state,{hsnChat:prefix}),'',location.href);
      } catch (_) { /* Les contextes intégrés peuvent limiter l'historique. */ }
    }
    function forgetHint() {
      noticed = true;
      save('invite','1');
      clearTimeout(noticeTimer);
      hint.hidden = true;
      hintAction.hidden = true;
      hintButton.textContent = notice;
    }
    // Prise de parole demandée par la page (panier, studio) : un texte, un bouton, une action. Voir vente.js.
    let selling = false, sayTimer = 0;
    function say(text,label,action) {
      if (opened || frozen || document.hidden || !hint.hidden) return false;
      selling = true;
      checkPage();
      if (root.hidden) { selling = false; return false; }
      clearTimeout(noticeTimer);
      hintButton.textContent = text;
      hintAction.textContent = label || '';
      hintAction.setAttribute('aria-label',label || '');
      hintAction.title = '';
      hintAction.hidden = !label;
      hintAction.onclick = () => { quiet(); action(); };
      hint.hidden = false;
      clearTimeout(sayTimer);
      sayTimer = setTimeout(quiet,22000);
      return true;
    }
    function quiet() {
      clearTimeout(sayTimer);
      hint.hidden = true;
      hintAction.hidden = true;
      hintButton.textContent = notice;
    }
    window.HassanDit = say;
    function basket() {
      try { const a = JSON.parse(localStorage.getItem('tc-panier-v1')); return Array.isArray(a) ? a.filter(x => x && typeof x.prod === 'string') : []; } catch (_) { return []; }
    }
    // Un panier commencé puis oublié : rappelé une seule fois par visite, hors du studio.
    function remindBasket() {
      const n = basket().length;
      if (!n || read('panier') === '1' || /^\/(?:ar\/)?conception(?:\/|$)/.test(location.pathname)) return false;
      noticeTimer = setTimeout(() => {
        const text = ar ? 'لديك ' + (n > 1 ? n + ' مطبوعات' : 'مطبوع') + ' في السلة. ننهي الطلب؟' : 'Vous avez ' + (n > 1 ? n + ' imprimés' : 'un imprimé') + ' dans votre panier. On termine la commande ?';
        if (say(text,t('Voir mon panier','عرض السلة'),() => location.assign((ar ? '/ar' : '') + '/conception/?panier=1'))) { save('panier','1'); noticed = true; save('invite','1'); }
      },4000);
      return true;
    }
    function arrival() {
      if (read('arrivee') !== '1' || root.hidden || opened) return false;
      save('arrivee','');
      const inStudio = root.classList.contains('hsn-in-studio');
      hintButton.textContent = inStudio ? t("Voilà, c'est ouvert et déjà rempli. Vérifiez les textes, puis ajoutez au panier. Je reste là si besoin.",'تفضّل، النموذج مفتوح وجاهز. راجع النصوص ثم أضفه إلى السلة. أنا هنا إذا احتجتني.')
        : t('Voilà la page. Je reste là si vous avez une question.','تفضّل، هذه الصفحة. أنا هنا إذا كان لديك سؤال.');
      hint.hidden = false;
      noticed = true; save('invite','1');
      if (read('son') === '1') readAloud({texte:hintButton.textContent,voix:[inStudio ? 'arrive-studio' : 'arrive-page']},true);   // si le client écoutait déjà Hassan
      setTimeout(() => { hint.hidden = true; hintButton.textContent = notice; },11000);
      return true;
    }
    function scheduleHint() {
      clearTimeout(noticeTimer);
      if (opened || root.hidden || frozen || document.hidden) return;
      if (arrival() || remindBasket()) return;
      if (noticed || opened || root.hidden || frozen || document.hidden) return;
      noticeTimer = setTimeout(() => {
        if (opened || root.hidden || frozen || document.hidden) return;
        noticed = true;
        save('invite','1');
        hint.hidden = false;
      },4000);
    }
    function begin(focus = true, fromHistory = false) {
      if (opened || root.hidden || blocked()) return;
      focusBefore = document.activeElement;
      forgetHint();
      if (!fromHistory) historyEntry();
      opened = true;
      root.classList.toggle('hsn-paused', document.hidden);
      save('ouvert','1');
      dock.hidden = true;
      panel.hidden = false;
      opener.setAttribute('aria-expanded','true');
      controls();
      if (!voice && read('son') === '1') { wakePlayer(); voiceMode(true); }   // le client avait mis la voix : elle reste d'une page à l'autre
      layout();
      if (focus) close.focus({preventScroll:true});
      if (thread.length) {
        const last = thread[thread.length-1];
        if (last.role === 'client' && !input.value) {
          input.value = last.texte;
          controls();
        }
        bottomScroll();
      } else {
        stream.scrollTop = 0;
        inform(intro);
      }
      preload();
      resting = 'repos';
      animate('salut');
    }
    function suspend() {
      clearTimeout(noticeTimer);
      clearTimeout(frameTimer);
      stopOpening();
      leavePreview();
      stopMic(true);
      stopVoice();
      finishText();
      if (pending) {
        endRequest();
        if (!input.value) input.value = thread[thread.length-1].texte;
        controls();
        resting = 'repos';
      }
      root.classList.add('hsn-paused');
    }
    function resume() {
      if (frozen || document.hidden || root.hidden) return;
      root.classList.remove('hsn-paused');
      if (opened) {
        layout();
        animate(resting);
      } else scheduleHint();
    }
    function shut(back = true) {
      if (!opened) return;
      opened = false;
      save('ouvert','0');
      suspend();
      voiceMode(false);
      panel.hidden = true;
      dock.hidden = false;
      opener.setAttribute('aria-expanded','false');
      if (!root.hidden) {
        const target = focusBefore && focusBefore.isConnected && focusBefore.closest('[data-hsn-test]') ? focusBefore : opener;
        target.focus({preventScroll:true});
      }
      if (back && marked()) {
        try { history.back(); } catch (_) {}
      }
    }
    opener.addEventListener('click',() => begin());
    hintButton.addEventListener('click',() => begin());
    dismiss.addEventListener('click',() => { quiet(); forgetHint(); opener.focus({preventScroll:true}); });
    close.addEventListener('click',() => shut());
    window.addEventListener('popstate',() => {
      if (opened && !marked()) shut(false);
      else if (!opened && marked() && !root.hidden) begin(true,true);
    });
    document.addEventListener('keydown',event => {
      if (!opened || event.isComposing || event.defaultPrevented) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();   // ne ferme pas aussi le studio
        shut();
      } else if (event.key === 'Tab' && panel.classList.contains('hsn-wide')) {
        const list = Array.from(panel.querySelectorAll('button:not(:disabled),a[href],input,[tabindex="0"]'))
          .filter(node => node.getClientRects().length);
        const first = list[0], last = list[list.length-1];
        const current = document.activeElement;
        if (!panel.contains(current) || (event.shiftKey && current === first) || (!event.shiftKey && current === last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        }
      }
    },true);
    document.addEventListener('visibilitychange',() => {
      if (document.hidden) suspend();
      else resume();
    });
    window.addEventListener('pagehide',() => { frozen = true; suspend(); });
    window.addEventListener('pageshow',event => {
      if (!event.persisted) return;
      // Une page restaurée depuis le cache peut contenir un ancien fil.
      if (api && read(historyKey) !== null) {
        const fresh = loadThread();
        if (JSON.stringify(fresh) !== JSON.stringify(thread)) {
          thread.length = 0;
          while (stream.firstElementChild.nextElementSibling !== waiting) {
            stream.firstElementChild.nextElementSibling.remove();
          }
          for (const message of fresh) {
            thread.push(message);
            render(message,false);
          }
          input.value = '';
          controls();
          bottomScroll();
        }
      }
      frozen = false;
      checkPage();
      resume();
    });
    function motionChanged() {
      if (motion.matches) finishText();
      if (active()) animate(motion.matches ? 'repos' : (reading || typing ? 'parle' : pending ? 'reflechit' : resting));
    }
    if (motion.addEventListener) motion.addEventListener('change',motionChanged);
    else motion.addListener(motionChanged);

    // Dans le studio, Hassan se cache, sauf s'il vient d'y amener le client : il reste alors disponible, en petit.
    function inStudio() { return /^\/(?:ar\/)?conception(?:\/|$)/.test(location.pathname) && !!document.querySelector('#studio.ouvert'); }
    function blocked() {
      return document.body.dataset.hassan === 'non' ||
        (inStudio() && !hasOrder() && !selling);
    }
    function checkPage() {
      const hide = blocked();
      root.classList.toggle('hsn-in-studio',inStudio());
      if (root.hidden === hide) return;
      root.hidden = hide;
      if (hide) {
        if (opened) shut();
        suspend();
        hint.hidden = true;
      } else resume();
    }
    const observer = new MutationObserver(records => {
      if (records.some(r => !root.contains(r.target))) checkPage();
    });
    observer.observe(document.body,{
      attributes:true,attributeFilter:['class','data-hassan'],childList:true,subtree:true
    });
    window.addEventListener('popstate',checkPage);
    controls();
    checkPage();
    if (!root.hidden && read('arrivee') !== '1' && (marked() || read('ouvert') === '1')) begin(false);

    // Pont local réservé aux deux pages d'essai. Aucun serveur de démonstration.
    if (demo) document.addEventListener('hsn-demo',event => {
      if (root.hidden || pending || recording) return;
      const data = event.detail || {};
      begin();
      if (data.message) { sendText(data.message); return; }
      if (!frames.slice(0,8).includes(data.pose)) return;
      leavePreview();
      stopVoice();
      finishText();
      previewing = true;
      animate(data.pose);
      waiting.hidden = data.pose !== 'reflechit';
      if (!waiting.hidden) bottomScroll();
      else stream.scrollTop = 0;
    });
  }
  function ready() {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
    else init();
  }
  if (css.sheet) ready();
  else css.addEventListener('load',ready,{once:true});
})();
