const prefix='agu-313924270-'+self.registration.scope+'-',version=prefix+'e65eac3c30e030f3';
const files=["index.html","manifest.webmanifest","icon-192.png","icon-512.png","covers-0.json","covers-1.json","covers-2.json","covers-3.json","covers-4.json","covers-5.json","covers-6.json","covers-7.json","covers-8.json"];
const primary=new URL('index.html',self.registration.scope).href;
const resources=new Set(files.map(file=>new URL(file,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(version);
 for(let start=0;start<files.length;start+=3){
  await store.addAll(files.slice(start,start+3).map(key=>new Request(new URL(key,self.registration.scope),{cache:'no-cache'})))
 }
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(s=>s.startsWith(prefix)&&s!==version).map(s=>caches.delete(s)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 url.search='';url.hash='';
 const target=url.href===self.registration.scope?primary:url.href;
 if(!resources.has(target))return;
 event.respondWith((async()=>{
  const store=await caches.open(version);
  const saved=await store.match(target);
  return saved||fetch(event.request)
 })());
});
