// Menyusun aplikasi dari berkas sumber: node susun.cjs (perlu esbuild dan playwright-core).
// Sumber: sumber/index.html, sumber/sw.js, data.js, tips.js, luar.js, rinci.js, pos.js, en.js, geo.js, peta/, photos/.
// Hasil : index.html, sw.js, lapangan.js, tips-semua.js, lapangan/*.html. Jangan mengedit berkas hasil langsung.
const fs=require('fs'),path=require('path'),cr=require('crypto'),http=require('http'),D=__dirname+'/',rd=f=>fs.readFileSync(D+f,'utf8');
const need=n=>{for(const p of(process.env.ALAT||'').split(':').concat(''))try{return require(p?path.join(p,n):n)}catch{}throw Error('butuh '+n)};
const esbuild=need('esbuild'),{chromium}=need('playwright-core');
const hash=(...x)=>{const h=cr.createHash('sha1');x.forEach(y=>h.update(y));return h.digest('hex').slice(0,8)};
(async()=>{
  const {C,P,T,O}=new Function(['data.js','tips.js','luar.js','rinci.js','pos.js'].map(rd).join('\n')+';return{C:COURSES,P:PHOTOS,T:TIPS,O:POS}')();
  const pop=JSON.parse(rd('populer.json'));for(const c of C){c.o=pop.indexOf(c.id);if(c.o<0)c.o=999}
  const mini=async(x,l)=>(await esbuild.transform(x,{loader:l,minify:true,target:['safari15','chrome100']})).code.trim();
  // Tingkat atas harus tetap bernama COURSES dst., karena dipakai skrip di index.html
  // JSON dengan nama kunci tanpa tanda kutip
  const ob=x=>Array.isArray(x)?'['+x.map(ob).join()+']':x&&typeof x==='object'?'{'+Object.entries(x).filter(e=>e[1]!==undefined).map(([k,y])=>(/^[a-z_]\w*$/i.test(k)?k:JSON.stringify(k))+':'+ob(y)).join()+'}':JSON.stringify(x);
  const lap=`const COURSES=${ob(C)},PHOTOS=${ob(P)},POS=${ob(O)};`,tip=`const TIPS=${ob(T)};`;
  const ayu=await mini(rd('sumber/ayunan.js'),'js');fs.writeFileSync(D+'ayunan.js',ayu);
  const par=await mini(rd('sumber/partner.js'),'js'),ran=await mini(rd('sumber/range.js'),'js'),inf=await mini(rd('sumber/info.js'),'js');fs.writeFileSync(D+'info.js',inf);fs.writeFileSync(D+'partner.js',par);fs.writeFileSync(D+'range.js',ran);
  let h=rd('sumber/index.html');
  const css=h.match(/<style>([\s\S]*?)<\/style>/)[1];h=h.replace(css,()=>'\0CSS\0');
  const app=h.match(/<script>([\s\S]*?)<\/script><\/body>/)[1];h=h.replace(app,()=>'\0APP\0');
  const v={'lapangan.js':hash(lap),'tips-semua.js':hash(tip),'en.js':hash(rd('en.js')),'geo.js':hash(rd('geo.js')),'ayunan.js':hash(ayu),'partner.js':hash(par),'kartu.js':hash(rd('kartu.js')),'range.js':hash(ran),'info.js':hash(inf)},vp=hash(...fs.readdirSync(D+'peta').sort().map(f=>rd('peta/'+f)));
  let a=app;for(const f of['tips-semua.js','en.js','geo.js','ayunan.js','partner.js','kartu.js','range.js','info.js'])if(!a.includes(`js('${f}')`))throw Error(f);else a=a.replaceAll(`js('${f}')`,`js('${f}?v=${v[f]}')`);
  if(!a.includes(`>>3)+'.json'`))throw Error('peta');a=a.replace(`>>3)+'.json'`,`>>3)+'.json?v=${vp}'`);
  const js=await mini(a,'js'),cs=await mini(css,'css');
  h=h.replace('src="lapangan.js"',`src="lapangan.js?v=${v['lapangan.js']}"`).replace('\0CSS\0',()=>cs).replace('\0APP\0',()=>js);
  fs.writeFileSync(D+'lapangan.js',lap);fs.writeFileSync(D+'tips-semua.js',tip);
  // Layar pertama disalin ke dalam halaman, supaya tampil sebelum data selesai diunduh
  const srv=http.createServer((q,r)=>{const f=decodeURIComponent(q.url.split('?')[0].slice(1))||'index.html';if(f==='index.html'){r.setHeader('content-type','text/html');return r.end(h)}try{r.setHeader('content-type',f.endsWith('.js')?'text/javascript':'application/octet-stream');r.end(fs.readFileSync(D+f))}catch{r.statusCode=404;r.end()}}).listen(0);
  const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']}),p=await b.newPage({viewport:{width:390,height:760}});
  p.on('pageerror',e=>console.error('halaman:',e.message));p.setDefaultTimeout(8000);await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForSelector('#list article');
  const S=await p.evaluate(()=>Object.fromEntries(['prov','th','count','bl'].map(i=>[i,document.getElementById(i).innerHTML])));await b.close();srv.close();
  for(const[i,x]of Object.entries(S)){const re=new RegExp(`(<(\\w+) id="${i}"[^>]*>)(</\\2>)`);if(!re.test(h)||!x)throw Error('salin '+i);h=h.replace(re,(m,o,_,c)=>o+x+c)}
  fs.writeFileSync(D+'index.html',h);
  // Halaman kecil per lapangan, supaya tautan yang dibagikan tampil dengan nama dan fotonya
  const W='https://mayaretha.github.io/jagolf/',e=x=>String(x).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),rp=v=>v>=1000?'Rp'+String(v/1000).replace('.',',')+' jt':'Rp'+v+' rb';
  fs.rmSync(D+'lapangan',{recursive:true,force:true});fs.mkdirSync(D+'lapangan');
  for(const c of C){const g=fs.existsSync(D+`bagikan/${c.id}.jpg`),d=(c.wd?`Green fee mulai ${rp(c.wd[0])}. `:'')+`Lokasi, kondisi, tips, dan layout ${c.n}.`,u=`../#lapangan=${c.id}`;
    fs.writeFileSync(D+`lapangan/${c.id}.html`,`<!DOCTYPE html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${e(c.n)} | Jagolf</title><meta name="description" content="${e(d)}"><meta property="og:site_name" content="Jagolf"><meta property="og:title" content="${e(c.n+', '+c.k)}"><meta property="og:description" content="${e(d)}"><meta property="og:url" content="${W}lapangan/${c.id}.html"><meta property="og:image" content="${W}${g?`bagikan/${c.id}.jpg`:'ikon/pratinjau.jpg'}"><meta name="twitter:card" content="summary_large_image"><meta http-equiv="refresh" content="1;url=${u}"><script>location.replace('${u}'+(/^#[\\d-]+$/.test(location.hash)?'&main='+location.hash.slice(1):''))</script><a href="${u}">Buka ${e(c.n)} di Jagolf</a></html>`)}
  const ph=[];const jalan=d=>fs.readdirSync(D+d,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).forEach(f=>f.isDirectory()?jalan(d+'/'+f.name):f.name.endsWith('.webp')&&ph.push(f.name,fs.readFileSync(D+d+'/'+f.name)));jalan('photos');jalan('satelit');
  const awal=['./','lapangan.js?v='+v['lapangan.js'],'tips-semua.js?v='+v['tips-semua.js'],'font/figtree.woff2'];
  fs.writeFileSync(D+'sw.js',rd('sumber/sw.js').replace('__APP__',hash(h,JSON.stringify(v),vp)).replace('__FOTO__',hash(...ph)).replace('__AWAL__',JSON.stringify(awal)));
  for(const f of['index.html','lapangan.js','tips-semua.js'])console.log(f,fs.statSync(D+f).size,'gz',require('zlib').gzipSync(fs.readFileSync(D+f),{level:6}).length);
})().catch(e=>{console.error(e);process.exit(1)});
