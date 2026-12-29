// Menyimpan aplikasi di perangkat. APP dan FOTO diisi oleh susun.cjs dari isi berkasnya,
// jadi simpanan lama otomatis diganti setiap kali aplikasi diperbarui.
const APP='app-d7258849',FOTO='foto-5d630cf1',AWAL=["./","lapangan.js?v=a0931d35","tips-semua.js?v=25bd5da6","font/figtree.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(AWAL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(app|foto)-/.test(x)&&x!==APP&&x!==FOTO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const ambil=async(req,nama)=>{const c=await caches.open(nama),r=await fetch(req);if(r.status===200)await c.put(req,r.clone());return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
  if(q.mode==='navigate'){
    // Versi terbaru didahulukan. Kalau sinyal lambat lebih dari 0,3 detik, tampilkan simpanan dulu.
    if(u.pathname!==new URL('./',location).pathname&&!u.pathname.endsWith('/index.html'))return;
    const net=fetch(q).then(async r=>{if(r.status===200)await(await caches.open(APP)).put('./',r.clone());return r});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>{const old=await caches.match('./');if(!old)return net;
      return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(ok,300,old))])})());
    return}
  if(/\/mp-[\d.]+\//.test(u.pathname)){e.respondWith((async()=>await caches.match(q)||ambil(q,'mp'))());return}
  const foto=/\/(photos|satelit)\//.test(u.pathname);
  if(foto||u.searchParams.has('v')||/\/font\//.test(u.pathname))e.respondWith((async()=>await caches.match(q)||ambil(q,foto?FOTO:APP))());
});
