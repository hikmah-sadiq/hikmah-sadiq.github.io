/* Hikmah service worker */
const VERSION="hikmah-v3.10.0";
const SHELL="hikmah-shell-"+VERSION;
const PRECACHE=["./", "index.html", "app.css", "app.js", "sync.js", "art.js", "fonts.css", "manifest.webmanifest", "data/packages.json", "data/timings.json","data/people.json", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/favicon-48.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-96.png", "icons/maskable-512.png", "fonts/fraunces-latin-opsz-normal.woff2", "fonts/fraunces-latin-ext-opsz-normal.woff2", "fonts/fraunces-latin-opsz-italic.woff2", "img/grain.png", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/amiri-quran-arabic-400-normal.woff2", "fonts/plus-jakarta-sans-latin-400-normal.woff2", "fonts/plus-jakarta-sans-latin-500-normal.woff2", "fonts/plus-jakarta-sans-latin-600-normal.woff2", "fonts/plus-jakarta-sans-latin-700-normal.woff2", "fonts/plus-jakarta-sans-latin-800-normal.woff2", "fonts/plus-jakarta-sans-latin-ext-400-normal.woff2", "fonts/plus-jakarta-sans-latin-ext-500-normal.woff2", "fonts/plus-jakarta-sans-latin-ext-600-normal.woff2", "fonts/plus-jakarta-sans-latin-ext-700-normal.woff2", "fonts/plus-jakarta-sans-latin-ext-800-normal.woff2", "fonts/plus-jakarta-sans-vietnamese-400-normal.woff2", "fonts/plus-jakarta-sans-vietnamese-500-normal.woff2", "fonts/plus-jakarta-sans-vietnamese-600-normal.woff2", "fonts/plus-jakarta-sans-vietnamese-700-normal.woff2", "fonts/plus-jakarta-sans-vietnamese-800-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(PRECACHE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("hikmah-shell-")&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request, url=new URL(req.url);
  if(req.method!=="GET"||url.origin!==location.origin) return;
  if(url.pathname.endsWith(".mp3")) return; /* audio is handled by the page */
  if(url.pathname.endsWith(".json")||url.pathname.endsWith(".js")||url.pathname.endsWith(".css")||req.mode==="navigate"){
    /* network first so updates arrive, but never wait more than a few seconds on a slow connection:
       if the network is slow and a cached copy exists, use the cache and let the download finish in the background */
    const key=req.mode==="navigate"?"index.html":req;
    const net=fetch(req,{cache:"no-cache"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(SHELL).then(c=>c.put(key,cp))}return r});
    e.respondWith((async()=>{const cached=caches.match(key,{ignoreSearch:true});const slow=new Promise(r=>setTimeout(r,2500)).then(()=>cached);
      try{const r=await Promise.race([net,slow]);if(r)return r;return await net}catch(err){return (await cached)||(req.mode==="navigate"?await caches.match("index.html"):Response.error())}})());
    e.waitUntil(net.catch(()=>{}));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req)));
});
