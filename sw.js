/* Atlas Sejarah Islam: service worker. Bump VERSION whenever any file changes. */
const VERSION="atlas-v1";
const CORE=[
"aqsa_kubah.jpg",
"aqsa_selatan.jpg",
"aqsa_timur.jpg",
"aqsa_udara.jpg",
"countries-110m.json",
"extras.js",
"globe_aux.jpg",
"globe_day.jpg",
"globe_ext.jpg",
"i18n-ui.js",
"i18n.js",
"icons/apple-touch-icon.png",
"icons/favicon-32.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/icon-maskable-512.png",
"img/era0.jpg",
"img/era1.jpg",
"img/era2.jpg",
"img/era3.jpg",
"img/hero.jpg",
"img/od_afrika.jpg",
"img/od_asia.jpg",
"img/od_baitul-maqdis.jpg",
"img/od_eropa-amerika.jpg",
"img/od_kota-ilmu.jpg",
"img/od_nusantara.jpg",
"img/od_tiga-benua.jpg",
"img/od_utsmani.jpg",
"img/s_1187.jpg",
"img/s_1453.jpg",
"img/s_andalusia.jpg",
"img/s_baghdad.jpg",
"img/s_idrisi.jpg",
"img/s_kubah.jpg",
"img/s_malaka.jpg",
"img/s_mansa-musa.jpg",
"img/s_mimbar.jpg",
"index.html",
"land-50m.json",
"lang-ar.js",
"lang-en.js",
"lang-id.js",
"lang-tr.js",
"manifest.webmanifest",
"names.js",
"odyssey-dunia.js",
"odyssey-nusantara.js",
"odyssey-utsmani.js",
"odysseys2.js",
"polities.json",
"stories.js",
"vendor/d3.min.js",
"vendor/topojson.min.js"
];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(["./",...CORE])).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=="atlas-fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.pathname.endsWith(".mp4"))return;            /* videos stream from the network */
  if(u.origin!==location.origin){                    /* Google Fonts: keep a copy once loaded */
    if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
      e.respondWith(caches.open("atlas-fonts").then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==="opaque")c.put(r,res.clone());return res;}).catch(()=>hit);return hit||net;})));
    return;}
  if(r.mode==="navigate"){                           /* the page: network first, cache when offline */
    e.respondWith(fetch(r).then(res=>{caches.open(VERSION).then(c=>c.put("./",res.clone()));return res;}).catch(()=>caches.match("./",{ignoreSearch:true})));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));}return res;})));
});
