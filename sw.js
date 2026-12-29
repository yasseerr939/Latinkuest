const VERSION='latinkuest-4.0.29-quality3';
const FILES=['./kuest-practice.css?v=1','./kuest-shell.css?v=1','./kuest-shell.js?v=1','./','./kuest-polish.css?v=4','./estudio/','./estudio/retos-36.js?v=1','./estudio/app.js?v=6','./palabra-del-dia/','./palabra-del-dia/daily.js?v=2','./grammar-lab.css?v=1','./grammar-terms.js?v=1','./grammar-lab.js?v=1','./index.html','./brand.svg?v=brand-2','./favicon.svg?v=brand-2','./icon-maskable.svg?v=brand-2','./manifest.webmanifest?v=brand-2','./favicon-48.png?v=brand-2','./favicon.ico?v=brand-2','./icon-192.png?v=brand-2','./icon-512.png?v=brand-2','./icon-maskable-192.png?v=brand-2','./icon-maskable-512.png?v=brand-2','./apple-touch-icon.png?v=brand-2','./style-academy.css?v=409','./data.js?v=410','./app-academy.js?v=quality1','./expansion.js?v=406','./academy.js?v=407','./brand.svg','./icon-maskable.svg','./manifest.webmanifest','./informacion','./declinaciones/','./verbos/','./sintaxis/','./vocabulario/','./lecturas/','./guias/estudio.css','./ejercicios/','./guias/transferir-progreso/','./guias/curso-aplicado/','./guias/curso-aplicado/practica.js?v=4'];
const SCOPE=self.registration.scope,allowed=new Set(FILES.map(x=>new URL(x,SCOPE).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,SCOPE),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('latinkuest-')&&key!==VERSION)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||!req.url.startsWith(SCOPE)||new URL(req.url).origin!==new URL(SCOPE).origin)return;
const url=new URL(req.url);if(req.mode==='navigate'){url.search='';url.hash='';}if(!allowed.has(url.href)&&!(req.mode==='navigate'&&url.pathname.startsWith('/guias/')))return;
event.respondWith((async()=>{const cache=await caches.open(VERSION);const hit=await cache.match(url.href);if(req.mode!=='navigate'&&hit)return hit;try{const response=await fetch(req,{cache:'no-cache'});if(response.status>=500&&hit)return hit;if(response.ok)await cache.put(url.href,response.clone()).catch(()=>{});return response}catch{if(hit)return hit;return new Response('LatinKuest necesita una primera visita con conexión.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}})())});




