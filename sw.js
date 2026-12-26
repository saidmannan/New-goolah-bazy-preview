var CACHE='gb-static-v3';
self.addEventListener('install',function(e){e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf('gb-')===0&&k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.headers.has('range'))return;
 var same=u.origin===self.location.origin;
 var staticType=/script|style|image|font/.test(r.destination)||/\.(?:js|css|png|jpe?g|webp|svg|woff2?|glb)(?:$|\?)/i.test(u.pathname);
 if(!staticType)return;
 if(!same&&u.hostname!=='cdnjs.cloudflare.com'&&u.hostname!=='www.gstatic.com')return;
 e.respondWith(caches.open(CACHE).then(function(c){
  return c.match(r).then(function(hit){
   var net=fetch(r).then(function(res){if(res&& (res.ok||res.type==='opaque'))c.put(r,res.clone()).catch(function(){});return res});
   if(hit){net.catch(function(){});return hit}
   return net.catch(function(){return hit||Response.error()});
  });
 }));
});
