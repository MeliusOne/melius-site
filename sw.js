/* Melius One app: keeps pages working offline. Pages: network first, then the saved copy.
   Images, fonts and scripts: the saved copy first, refreshed in the background. */
var V='m1-v24',CORE=['/','/app/','/app/learn/','/app/kids/','/freedom-steps/','/planner/','/markets/','/compare/','/acb/','/manifest.webmanifest','/app/icon-m1-192.png','/data/funds-live.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.indexOf('/.netlify/')===0)return;
  var page=r.mode==='navigate'||(r.headers.get('accept')||'').indexOf('text/html')>-1,data=u.pathname.indexOf('/data/')===0;
  if(page||data){e.respondWith(fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(page?u.pathname:r,cp)})}return res}).catch(function(){return caches.match(page?u.pathname:r).then(function(m){return m||caches.match('/')})}));return}
  e.respondWith(caches.match(r).then(function(m){var net=fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}return res}).catch(function(){return m});return m||net}));
});
