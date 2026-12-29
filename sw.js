/* Kenya Data Atlas offline app shell. Same-origin GET requests only.
 * P45-01/02 (S03): dansamuka.github.io is shared by several project sites, so only caches
 * this app created (prefix kenya-data-atlas-) are ever deleted, and a failed data, script or
 * style request returns a typed 503 instead of index.html. Only navigations fall back to the shell.
 */
const CACHE_PREFIX='kenya-data-atlas-';
const CACHE_NAME=CACHE_PREFIX+'v4-20261229-revenue-route';
const APP_SHELL=['./','./index.html','./assets/styles.css','./assets/router.js','./assets/app.js','./assets/pulse-carousel.css','./assets/pulse-carousel.js','./assets/data-loader.js','./assets/site-v2.css','./assets/site-v2.js','./assets/site-v2-route.css','./assets/site-v2-route.js','./assets/pwa-v2.js','./manifest.webmanifest'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
function offlineFailure(request){
  return new Response(JSON.stringify({error:'offline',url:request.url}),{status:503,statusText:'Offline',headers:{'Content-Type':'application/json','X-KDA-Offline':'1'}});
}
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const requestUrl=new URL(event.request.url);
  if(requestUrl.origin!==self.location.origin)return;
  const isNavigation=event.request.mode==='navigate';
  const isRevenuePage=requestUrl.pathname.endsWith('/nakuru-revenue.html');
  event.respondWith(fetch(event.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(()=>caches.match(event.request).then(cached=>cached||(isRevenuePage?new Response('<!doctype html><html lang="en"><meta charset="utf-8"><title>Revenue map offline</title><body><h1>Revenue map unavailable offline</h1><p>Connect to the internet and reload this page.</p></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','X-KDA-Offline':'1'}}):isNavigation?caches.match('./index.html'):offlineFailure(event.request)))));
});
