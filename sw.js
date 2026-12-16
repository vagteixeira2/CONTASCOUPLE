self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(clients.claim())});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname.endsWith('/share')){
    e.respondWith((async function(){
      var f=(await e.request.formData()).get('comprovante');
      if(f){var c=await caches.open('share');await c.put(new URL('__share',self.registration.scope).href,new Response(f))}
      return Response.redirect(new URL('./?share=1',self.registration.scope).href,303);
    })());
  }
});
