/* Fluency Lab service worker. Bump V on every release.
   Only old app-shell caches (flab-shell-*) are deleted. The audio cache (flab-audio-v1) and IndexedDB (user data) are never touched by updates. */
const V='flab-shell-v2.0.0-rc.2',AUDIO='flab-audio-v1';
const ASSETS=['index.html','manifest.json','audio/sources.json','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const F=['./',...ASSETS];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).catch(err=>{console.error('Fluency Lab SW install failed; previous version stays active.',err);throw err})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('flab-shell-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const base=new URL('./',self.registration.scope).pathname,rel=u.pathname.slice(base.length);
if(rel==='audio/sources.json'){e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})));return}   /* network first, cached copy offline */
if(rel.startsWith('audio/')&&/\.(mp3|m4a|wav)$/i.test(rel)&&!(r.headers&&r.headers.get&&r.headers.get('range'))){e.respondWith(caches.open(AUDIO).then(async c=>{const h=await c.match(r);if(h)return h;const x=await fetch(r);if(x.ok&&x.status===200)c.put(r,x.clone());return x}));return}   /* audio files: cache on first use, then offline */
if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(h=>h||fetch(r)));return}
if(ASSETS.includes(rel))e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)))});
