const shell='field-shell-v2', assets='field-assets-v2', catalog='field-catalog-v2';
const known=[shell,assets,catalog];
async function cacheResponse(name,request,response,cap){if(!response.ok||response.type==='opaque')return;const cache=await caches.open(name);await cache.put(request,response);const keys=await cache.keys();await Promise.all(keys.slice(0,Math.max(0,keys.length-cap)).map(key=>cache.delete(key)));}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const res=await fetch('/',{cache:'reload'});if(!res.ok)throw new Error('Storefront unavailable');const copy=res.clone();const html=await res.text();
 const links=[...new Set([...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"\s]+?\.(?:js|css)(?:\?[^"\s]*)?)"/g)].map(m=>m[1].replaceAll('&amp;','&')))];
 const c=await caches.open(assets);await c.addAll([...links,'/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png']);await cacheResponse(shell,'/',copy,1);
 const params=new URLSearchParams({cursor:'6',category:'all',q:''});const more='/api/catalog?'+params;const page=await fetch(more);if(page.ok)await cacheResponse(catalog,more,page,32);await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>/^field-(?:shell|assets|catalog)-/.test(key)&&!known.includes(key)).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);if(u.origin!==location.origin)return;
 if(req.mode==='navigate'&&u.pathname==='/'){e.respondWith((async()=>{try{return await fetch(req);}catch{return (await caches.open(shell)).match('/').then(res=>res??Response.error());}})());return;}
 if(u.pathname==='/api/catalog'){e.respondWith((async()=>{try{const res=await fetch(req);if(res.ok){try{await cacheResponse(catalog,req,res.clone(),32);}catch{}}return res;}catch{return (await caches.open(catalog)).match(req).then(res=>res??Response.json({error:'Not cached'},{status:503,headers:{'X-Storefront-Offline':'1'}}));}})());return;}
 if(u.pathname.startsWith('/_next/static/')||u.pathname.startsWith('/icons/')||u.pathname==='/manifest.webmanifest'){e.respondWith((async()=>{const c=await caches.open(assets);return (await c.match(req))??await fetch(req);})());}
});
self.addEventListener('push',e=>{let lang='en';try{if(e.data?.json()?.locale==='ar')lang='ar';}catch{}e.waitUntil(self.registration.showNotification(lang==='ar'?'فورم آند فيلد':'Form & Field',{body:lang==='ar'?'تم تفعيل إشعارات المتجر على هذا الجهاز.':'Storefront notifications are enabled on this device.',lang,dir:lang==='ar'?'rtl':'ltr',tag:'storefront-notifications',icon:'/icons/icon-192.png'}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const client=(await clients.matchAll({type:'window',includeUncontrolled:true})).find(c=>c.url===new URL('/',self.location.origin).href);if(client)await client.focus();else await clients.openWindow('/');})());});
