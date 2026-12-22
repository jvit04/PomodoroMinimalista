'use strict';
const BASE=self.registration.scope;
const PREFIX='focus-station:'+BASE+':';
const CACHE=PREFIX+'v3.1.1';
const SHELL=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'].map(path=>new URL(path,BASE).href);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(BASE))return;
 const navigation=request.mode==='navigate'&&(url.pathname===new URL(BASE).pathname||url.pathname===new URL('index.html',BASE).pathname);
 if(navigation){
   event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(SHELL[0],copy)).catch(()=>{}));}
      return response;
   }).catch(()=>caches.open(CACHE).then(c=>c.match(SHELL[0])).then(response=>response||Response.error())));
 }else if(SHELL.includes(url.href)){
   event.respondWith(caches.open(CACHE).then(c=>c.match(request)).then(cached=>cached||fetch(request)));
 }
});
