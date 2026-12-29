// Offline copy of the app. VERSION is filled in by tools/web.py; a new version replaces the old one at the next opening.
const VERSION='c3ce17ce1625',NAME='kemia-szobeli-'+VERSION,FILES=['manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const PAGE=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const r=await fetch(PAGE+'?v='+VERSION,{cache:'reload'});
  // the host may still serve the previous page for some minutes: then fail, the browser tries again at a later opening
  if(!r.ok||!(await r.clone().text()).includes('data-version="'+VERSION+'"'))throw new Error('page not updated yet');
  const c=await caches.open(NAME);await c.put(PAGE,r);await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('kemia-szobeli-')&&k!==NAME)await caches.delete(k);
  await self.clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(!u.href.startsWith(PAGE))return;
  e.respondWith((async()=>{const c=await caches.open(NAME);return await c.match(e.request.mode==='navigate'?PAGE:e.request,{ignoreSearch:true})||fetch(e.request)})())});
