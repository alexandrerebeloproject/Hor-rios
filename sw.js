/* Permite instalar a aplicação e abri-la sem internet.
   Com internet usa sempre a versão mais recente do site; sem ela, a última guardada.
   Os horários não passam por aqui: ficam no localStorage do navegador. */
const CACHE='horarios-app-v1';
const FICHEIROS=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHEIROS.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('horarios-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function redePrimeiro(req,chave){
 const c=await caches.open(CACHE),ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),6000);
 try{const r=await fetch(req.url,{cache:'no-cache',signal:ctl.signal});if(r.ok){await c.put(chave,r.clone());return r}return await c.match(chave)||r}
 catch(err){const g=await c.match(chave);if(g)return g;throw err}
 finally{clearTimeout(t)}
}
async function guardadoPrimeiro(req){
 const c=await caches.open(CACHE),g=await c.match(req);if(g)return g;
 const r=await fetch(req);if(r.ok||r.type==='opaque')await c.put(req,r.clone());return r;
}
self.addEventListener('fetch',e=>{
 const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.origin===location.origin){
  const base=new URL('./',location).pathname;if(!u.pathname.startsWith(base))return;
  const pagina=q.mode==='navigate'&&[base,base+'index.html'].includes(u.pathname);
  e.respondWith(redePrimeiro(q,pagina?'./':u.origin+u.pathname));
 }else if(['fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname))e.respondWith(guardadoPrimeiro(q));
});
