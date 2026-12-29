// Menyusun aplikasi dari berkas sumber: node susun.cjs (perlu esbuild dan playwright-core).
// Sumber: sumber/index.html, sumber/sw.js, data.js, tips.js, luar.js, pos.js, en.js, geo.js, peta/, photos/.
// Hasil : index.html, sw.js, lapangan.js, tips-semua.js. Jangan mengedit berkas hasil langsung.
const fs=require('fs'),path=require('path'),cr=require('crypto'),http=require('http'),D=__dirname+'/',rd=f=>fs.readFileSync(D+f,'utf8');
const need=n=>{for(const p of(process.env.ALAT||'').split(':').concat(''))try{return require(p?path.join(p,n):n)}catch{}throw Error('butuh '+n)};
const esbuild=need('esbuild'),{chromium}=need('playwright-core');
const hash=(...x)=>{const h=cr.createHash('sha1');x.forEach(y=>h.update(y));return h.digest('hex').slice(0,8)};
(async()=>{
  const {C,P,T,O}=new Function(['data.js','tips.js','luar.js','pos.js'].map(rd).join('\n')+';return{C:COURSES,P:PHOTOS,T:TIPS,O:POS}')();
  const mini=async(x,l)=>(await esbuild.transform(x,{loader:l,minify:true,target:['safari15','chrome100']})).code.trim();
  // Tingkat atas harus tetap bernama COURSES dst., karena dipakai skrip di index.html
  // JSON dengan nama kunci tanpa tanda kutip
  const ob=x=>Array.isArray(x)?'['+x.map(ob).join()+']':x&&typeof x==='object'?'{'+Object.entries(x).filter(e=>e[1]!==undefined).map(([k,y])=>(/^[a-z_]\w*$/i.test(k)?k:JSON.stringify(k))+':'+ob(y)).join()+'}':JSON.stringify(x);
  const lap=`const COURSES=${ob(C)},PHOTOS=${ob(P)},POS=${ob(O)};`,tip=`const TIPS=${ob(T)};`;
  let h=rd('sumber/index.html');
  const css=h.match(/<style>([\s\S]*?)<\/style>/)[1];h=h.replace(css,()=>'\0CSS\0');
  const app=h.match(/<script>([\s\S]*?)<\/script><\/body>/)[1];h=h.replace(app,()=>'\0APP\0');
  const v={'lapangan.js':hash(lap),'tips-semua.js':hash(tip),'en.js':hash(rd('en.js')),'geo.js':hash(rd('geo.js'))},vp=hash(...fs.readdirSync(D+'peta').sort().map(f=>rd('peta/'+f)));
  let a=app;for(const f of['tips-semua.js','en.js','geo.js'])if(!a.includes(`js('${f}')`))throw Error(f);else a=a.replaceAll(`js('${f}')`,`js('${f}?v=${v[f]}')`);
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
  const ph=[];const jalan=d=>fs.readdirSync(D+d,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:1).forEach(f=>f.isDirectory()?jalan(d+'/'+f.name):f.name.endsWith('.webp')&&ph.push(f.name,fs.readFileSync(D+d+'/'+f.name)));jalan('photos');
  const awal=['./','lapangan.js?v='+v['lapangan.js'],'tips-semua.js?v='+v['tips-semua.js'],'font/figtree.woff2'];
  fs.writeFileSync(D+'sw.js',rd('sumber/sw.js').replace('__APP__',hash(h,JSON.stringify(v),vp)).replace('__FOTO__',hash(...ph)).replace('__AWAL__',JSON.stringify(awal)));
  for(const f of['index.html','lapangan.js','tips-semua.js'])console.log(f,fs.statSync(D+f).size,'gz',require('zlib').gzipSync(fs.readFileSync(D+f),{level:6}).length);
})().catch(e=>{console.error(e);process.exit(1)});
