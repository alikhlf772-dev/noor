const V='noor-v213';
const VQ='?v='+V.replace(/\D/g,'');
const SHELL=['./','index.html','style.css'+VQ,'app213.js'+VQ,'manifest.webmanifest','splash.jpg',
 'icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png',
 'cairo.woff2','amiri-quran.woff2','splash.mp3','adhan.mp3','adhan-alafasy.mp3','adhan-abdulbasit.mp3','iftar-cannon.mp3','takbir-eid.mp3','splash-voice.mp3',
 'quran.json'+VQ,'quranmeta.json'+VQ,'tafsir.json'+VQ,'sunnahs.json'+VQ,'academy.json'+VQ,'zakat.json'+VQ,'kids.json'+VQ,'ayah.json'+VQ,'quiz.json'+VQ,'adhkar.json'+VQ,'stories.json'+VQ,'duas.json'+VQ,'names.json'+VQ,'hadith.json'+VQ,'occasions.json'+VQ,'prophet.json'+VQ,
 'prophets.jpg','miracles.jpg','sahaba.jpg','sahabiyat.jpg','mothers.jpg','quranic.jpg','stories.jpg','friday.jpg'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.indexOf('noor-v')===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(/\/hadith-[a-z]+\.json$/.test(url.pathname)){
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(h=>h||fetch(req)));
    return;
  }
  if(url.hostname.indexOf('mp3quran')>=0){
    e.respondWith(caches.open('noor-audio-v1').then(c=>c.match(req).then(hit=>hit||fetch(req).then(res=>{
      if(res.ok||res.type==='opaque')c.put(req,res.clone());return res;
    }))));
    return;
  }
  if(url.origin===location.origin){
    const fresh=/[.](html|js|json|webmanifest)$/.test(url.pathname)||url.pathname.endsWith('/');
    if(fresh){
      e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{
        if(res.ok)caches.open(V).then(c=>c.put(req,res.clone()));
        return res;
      }).catch(()=>caches.match(req,{ignoreSearch:true})));
      return;
    }
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>{
      const net=fetch(req,{cache:'no-store'}).then(res=>{
        if(res.ok)caches.open(V).then(c=>c.put(req,res.clone()));
        return res;
      }).catch(()=>hit);
      return hit||net;
    }));
  }
});
