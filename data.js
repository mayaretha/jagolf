// Harga dalam ribuan rupiah: wd = Senin-Jumat, we = Sabtu-Minggu, [terendah, tertinggi].
// q: klub = situs klub, agen = agen booking bertanggal, dir = direktori, est = perkiraan pihak ketiga, none = belum ada tarif.
const Q='http://qgolf.asia/rate.pdf', F='https://fairwayfinder.id/id/places/', G='https://gogolf.co.id/en/golf-course/';
const COURSES=[
// DKI Jakarta
{id:'pondok-indah',n:'Pondok Indah Padang Golf',k:'Jakarta Selatan',p:'DKI Jakarta',h:18,des:'Robert Trent Jones Jr.',yr:1976,wd:[1618, 1928],we:[3418, 3968],d:'sampai Des 2026',inc:'Green fee, buggy, caddie, dan pajak',q:'klub',note:'Sabtu pagi paling mahal, Senin sampai Kamis paling murah',src:'https://www.golfpondokindah.com/index_sub.asp?fuseaction=green_fees',a:'Jl. Metro Pondok Indah',plus:['Tuan rumah Golf World Cup','Di dalam kota, mudah dicapai taksi online'],min:['Salah satu yang termahal di Jawa','Harga akhir pekan lebih dari dua kali hari kerja']},
{id:'damai-pik',ng:{n:'Punya lampu untuk golf malam, tetapi tarif khusus malam tidak ditemukan. Tanyakan ke klub.',s:'https://seop0309.blogspot.com/2026/03/golfing-in-jakarta-damai-indah-pik.html',t:'Ulasan Mar 2026'},n:'Damai Indah Golf, PIK Course',k:'Jakarta Utara',p:'DKI Jakarta',h:18,par:72,len:'6.042 m',des:'Robert Trent Jones Jr.',wd:[1358, 1568],we:[3035, 3895],q:'klub',d:'Feb 2026',inc:'Buggy berbagi, asuransi, PPN',src:'https://www.damaiindahgolf.com/index.asp?fuseaction=fee',a:'Marina Indah, Pantai Indah Kapuk',plus:['Dekat Bandara Soekarno-Hatta','Driving range berlampu, sauna, jacuzzi','Lebih pendek dari BSD, disarankan untuk pemula'],min:['Angin laut makin kencang menjelang siang','Tarif akhir pekan sangat tinggi']},
{id:'sedayu',n:'Sedayu Indo Golf',k:'Jakarta Utara',p:'DKI Jakarta',h:18,par:72,len:'7.132 yard',des:'Nicklaus Design',yr:2021,wd:[999,999],we:[1899,2699],q:'agen',d:'23 Nov 2026',src:Q,a:'Golf Island, Jl. Marina Indah No. 1, PIK',plus:['Lapangan baru di tepi laut','Rumput paspalum tahan garam','Pilihan tee untuk berbagai kemampuan'],min:['Termasuk terpanjang di Jakarta, berat bagi pemukul pendek','Akhir pekan pagi mahal']},
{id:'royale',n:'Royale Jakarta Golf Club',k:'Jakarta Timur',p:'DKI Jakarta',h:27,des:'Bob Moore Jr. (JMP)',yr:2008,wd:[1100,1350],we:[2000,3200],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Raya Halim Tiga, Halim',plus:['Tuan rumah Indonesian Masters 2011 sampai 2023','27 hole, tiga rute berbeda','Sekitar 15 menit dari pusat kota'],min:['Sabtu pagi tembus Rp3,2 juta','Tarif Jumat lebih tinggi dari hari kerja lain']},
{id:'suvarna',n:'Suvarna Jakarta Golf Club',k:'Jakarta Timur',p:'DKI Jakarta',h:27,par:72,des:'Robert Moore Jr. (JMP)',yr:2018,wd:[980,1080],we:[1280,2780],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Squadron No. 6, Halim Perdanakusuma',plus:['Area sangat luas, sekitar 96 ha','Fairway zoysia, green TifEagle','Akhir pekan siang jauh lebih murah dari pagi'],min:['Kombinasi 9 hole berubah menurut tanggal','Sabtu pagi Rp2,78 juta']},
{id:'senayan',ng:{r:[['Senin','Rp598.500'],['Selasa–Kamis','Rp708.750'],['Jumat','Rp819.000'],['Sabtu–Minggu','Rp913.500']],s:Q,t:'QGolf, 23 Nov 2026'},n:'Senayan Golf Club',k:'Jakarta Pusat',p:'DKI Jakarta',h:18,par:69,len:'5.600 yard',des:'JMP Group (renovasi)',yr:1962,wd:[567,1071],we:[1076,2200],q:'agen',d:'23 Nov 2026',src:Q,a:'Pintu IX, Jl. Asia Afrika, Senayan',plus:['Tepat di pusat kota','Ada golf malam mulai Rp598.500','Pendek, ronde cepat selesai'],min:['Kurang menantang bagi pemukul jauh','Harga Jumat naik']},
{id:'jgc',n:'Jakarta Golf Club',k:'Jakarta Timur',p:'DKI Jakarta',h:18,par:71,len:'5.875 yard',yr:1872,wd:[500, 650],we:[1250, 1400],d:'Agu 2026',inc:'Green fee dan buggy berbagi',q:'klub',src:'https://jakartagolfclub.org/green-fee/',a:'Jl. Rawamangun Muka Raya, Rawamangun',plus:['Klub golf tertua di Indonesia','Pohon besar, suasana parkland klasik','Hari kerja terjangkau'],min:['Fairway sempit, akurasi wajib','Air dan bunker banyak masuk permainan']},
{id:'halim',n:'Padang Golf Halim',k:'Jakarta Timur',p:'DKI Jakarta',h:18,par:72,len:'6.048 m',yr:1971,wd:[423,423],we:[724,724],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Skadron, Halim Perdanakusuma',plus:['Akhir pekan di bawah Rp800 ribu di Jakarta','Dekat Bandara Halim'],min:['Senin baru buka pukul 12.00','Sekitar 40 sampai 50 menit dari pusat kota']},
{id:'cilangkap',n:'Padang Golf Cilangkap',k:'Jakarta Timur',p:'DKI Jakarta',h:18,par:72,len:'5.170 m',des:'Tom & Team',yr:2002,wd:[350,350],we:[470,470],q:'dir',src:F+'padang-golf-cilangkap',a:'Kompleks Mabes TNI, Cilangkap',plus:['Termurah di Jakarta untuk 18 hole','Relatif datar dan teduh, nyaman jalan kaki'],min:['Di dalam kompleks militer, tanyakan aturan masuk','Lapangan pendek']},
{id:'kemayoran',n:'Golf Bandar Kemayoran',k:'Jakarta Pusat',p:'DKI Jakarta',h:18,par:72,q:'none',src:F+'golf-bandar-kemayoran',a:'Kemayoran',note:'Direnovasi menjadi Kemayoran Indah Golf sejak April 2026, target selesai Januari 2028',plus:['Lokasi di Jakarta Pusat','Akan punya golf malam setelah renovasi'],min:['Sedang direnovasi, pastikan dulu apakah masih buka'],nt:['Tarif terbaru tidak ditemukan']},
// Banten
{id:'damai-bsd',n:'Damai Indah Golf, BSD Course',k:'Tangerang Selatan',p:'Banten',h:18,par:72,len:'6.454 m',des:'Jack Nicklaus',yr:1992,wd:[1208, 1408],we:[2415, 3545],d:'Feb 2026',inc:'Buggy berbagi, asuransi, PPN',q:'klub',src:'https://www.damaiindahgolf.com/index.asp?fuseaction=fee',a:'BSD City',plus:['Desain Jack Nicklaus','Panjang dan menantang'],min:['Termahal di Banten','Sekitar 30 menit dari bandara']},
{id:'gading-raya',n:'Gading Raya Padang Golf & Klub',k:'Tangerang',p:'Banten',h:18,par:72,len:'6.472 m',des:'Graham Marsh',yr:1996,wd:[640,670],we:[1145,1745],q:'agen',d:'23 Nov 2026',src:Q,a:'Gading Serpong',plus:['Panjang, cocok untuk pemukul jauh','Hari kerja di bawah Rp700 ribu'],min:['Senin hanya sesi siang','Akhir pekan pagi naik tajam']},
{id:'imperial',n:'Imperial Klub Golf',k:'Tangerang',p:'Banten',h:18,par:72,len:'6.429 m',des:'Desmond Muirhead',yr:1997,wd:[668,668],we:[995,1495],q:'agen',d:'23 Nov 2026',src:Q,a:'Lippo Karawaci',plus:['Minggu siang di bawah Rp1 juta','Desain panjang karya Desmond Muirhead'],min:['Sekitar 27 menit dari bandara','Sabtu pagi hampir Rp1,5 juta']},
{id:'modern',ng:{r:[['Senin–Rabu','Rp675.000'],['Kamis–Sabtu','Rp900.000'],['Minggu','Rp850.000']],s:Q,t:'QGolf, 23 Nov 2026'},n:'Modern Golf & Country Club',k:'Tangerang',p:'Banten',h:18,par:72,len:'6.350 m',des:'Peter Thomson',wd:[675,790],we:[1250,1950],q:'agen',d:'23 Nov 2026',src:Q,a:'Modernland',plus:['Ada golf malam mulai Rp675.000','Sekitar 17 menit dari bandara'],min:['Kamis dan Jumat lebih mahal','Sabtu pagi hampir Rp2 juta']},
{id:'pondok-cabe',n:'Pondok Cabe Golf',k:'Tangerang Selatan',p:'Banten',h:18,wd:[550,550],we:[1000,1250],q:'agen',d:'23 Nov 2026',src:Q,a:'Pondok Cabe',plus:['Dekat Jakarta Selatan','Hari kerja Rp550 ribu'],min:['Akhir pekan dua kali lipat hari kerja']},
{id:'cengkareng',note:'Direktori lain (Gelora) menulis Rp550 rb di hari kerja dan sampai Rp2 juta di akhir pekan',n:'Cengkareng Golf Club',k:'Tangerang',p:'Banten',h:18,par:72,len:'6.301 m',des:'Walter Raleigh Stewart',yr:1999,wd:[645,645],we:[1200,1200],q:'dir',src:F+'cengkareng-golf-club',a:'Soewarna Business Park, Bandara Soekarno-Hatta',plus:['Sekitar 4 menit dari bandara, pas untuk transit'],min:[],nt:['Tarif belum dikonfirmasi klub']},
{id:'kedaton',n:'Kedaton Golf & Country Club',k:'Kab. Tangerang',p:'Banten',h:18,par:72,len:'7.000 yard',des:'Rick Robbins',yr:1993,wd:[460, 510],we:[1130, 1630],d:'Jan 2027',inc:'Green fee dan buggy',q:'agen',src:'https://gogolf.co.id/en/golf-course/kedaton-golf-country-club',a:'Jl. Padi Utama No. 18, Suvarna Sutera',plus:['Panjang tetapi terjangkau','Akhir pekan di bawah Rp1 juta'],min:['Sekitar 34 menit dari bandara']},
{id:'krakatau',n:'Royale Krakatau Golf (Permata Krakatau)',k:'Cilegon',p:'Banten',h:18,par:72,wd:[510,510],we:[765,1100],q:'dir',d:'Nov 2026',inc:'Caddie, buggy berbagi, PPN',src:F+'permata-krakatau-golf-course',a:'Jl. KH. Yasin Beji No. 6, Cilegon',plus:['Tarif sudah termasuk caddie dan buggy','Pilihan utama di Banten barat'],min:['Jauh dari Jakarta','Berada di kawasan industri baja']},
{id:'tanjung-lesung',n:'Lapangan Golf Tanjung Lesung',k:'Pandeglang',p:'Banten',h:18,par:72,wd:[350,350],we:[570,570],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/lapangan-golf-tanjung-lesung/',a:'KEK Tanjung Lesung',plus:['Bisa digabung liburan pantai','Terjangkau'],min:['Perjalanan jauh dari Jakarta'],nt:['Tarif hanya perkiraan']},
{id:'tigaraksa',n:'Tigaraksa Golf Residens (eks Takara)',k:'Kab. Tangerang',p:'Banten',h:18,par:72,des:'Hisayuki Watanabe',yr:1994,wd:[455, 455],we:[882, 1130],d:'Jan 2027',inc:'Green fee dan buggy',q:'agen',src:'https://gogolf.co.id/en/golf-course/takara-golf-resort',a:'Desa Tapos, Tigaraksa',plus:['Dikenal sebagai kelas terjangkau','Karya arsitek Jepang'],min:['Sekitar 46 menit dari bandara'],nt:['Tarif hanya perkiraan, Maret 2026']},
// Jawa Barat
{id:'bogor-raya',n:'Klub Golf Bogor Raya',k:'Kab. Bogor',p:'Jawa Barat',h:18,par:71,len:'6.320 m',des:'Graham Marsh',yr:1997,wd:[776,846],we:[1485,3485],q:'agen',d:'23 Nov 2026',src:Q,a:'Sukaraja, Bogor',plus:['Sekitar 300 mdpl, lebih sejuk dari Jakarta','Hari kerja masih di bawah Rp850 ribu'],min:['Sabtu pagi Rp3,48 juta, termasuk yang tertinggi di Jawa'],nt:['Senin tidak tercantum di daftar tarif']},
{id:'rancamaya',n:'Rancamaya Golf & Country Club',k:'Bogor',p:'Jawa Barat',h:18,par:72,len:'6.853 yard',des:'Ted Robinson',yr:1995,wd:[589,689],we:[888,1888],q:'agen',d:'23 Nov 2026',src:Q,a:'Ciawi, Bogor',plus:['Akhir pekan siang di bawah Rp1 juta','Panjang dan menantang (slope 140)'],min:['Berat bagi pemula','Rawan macet arah Puncak saat akhir pekan']},
{id:'riverside',n:'Riverside Golf Club',k:'Kab. Bogor',p:'Jawa Barat',h:18,par:72,len:'6.845 yard',des:'Greg Norman',yr:1994,wd:[685,685],we:[1125,2555],q:'agen',d:'23 Nov 2026',src:Q,a:'Cimanggis, Gunung Putri',plus:['Desain Greg Norman','Rating tersulit di Bogor (slope 143)'],min:['Kurang ramah pemula','Sabtu pagi Rp2,55 juta']},
{id:'sentul-highlands',n:'Sentul Highlands Golf Club',k:'Kab. Bogor',p:'Jawa Barat',h:18,par:72,len:'6.538 yard',des:'Gary Player',yr:1997,wd:[700,778],we:[1018,1898],q:'agen',d:'23 Nov 2026',src:Q,a:'Cijayanti, Babakan Madang',plus:['Lima tee di setiap hole, cocok untuk semua level','Pemandangan perbukitan Sentul'],min:['Akhir pekan pagi mendekati Rp1,9 juta']},
{id:'permata-sentul',n:'Permata Sentul Golf & Country Club',k:'Kab. Bogor',p:'Jawa Barat',h:18,par:71,len:'5.843 yard',des:'Thomson, Wolveridge & Perrett',yr:1997,wd:[599,599],we:[1050,1880],q:'agen',d:'23 Nov 2026',src:Q,a:'Citeureup, Sentul',plus:['Pendek, ronde lebih cepat','Hari kerja di bawah Rp600 ribu'],min:['Kurang cocok untuk yang suka adu jarak']},
{id:'rainbow-hills',n:'Rainbow Hills Golf Club',k:'Kab. Bogor',p:'Jawa Barat',h:27,par:72,len:'6.289 m',des:'J. Michael Poellot',yr:1995,wd:[744,744],we:[1185,1940],q:'agen',d:'23 Nov 2026',src:Q,a:'Cijayanti, Babakan Madang',plus:['27 hole: Mountain, Forest, Stone Hills','Variasi rute untuk main dua hari'],min:['Kombinasi rute berubah tiap hari, tanyakan saat pesan']},
{id:'palm-hill',n:'Palm Hill Golf Club',k:'Kab. Bogor',p:'Jawa Barat',h:18,par:72,des:'Tom Matheson',yr:1992,wd:[415,440],we:[590,950],q:'agen',d:'23 Nov 2026',src:Q,a:'Babakan Madang, Sentul',plus:['Termurah di kawasan Sentul','Akhir pekan siang Rp590 ribu'],min:['Sedang ditutup bertahap untuk pindah lokasi, beberapa hole diulang'],nt:['Senin tidak tercantum di daftar tarif']},
{id:'gunung-geulis',n:'Gunung Geulis Country Club',k:'Kab. Bogor',p:'Jawa Barat',h:36,des:'Thomson, Wolveridge & Perrett',yr:1992,wd:[758,758],we:[1050,1888],q:'agen',d:'23 Nov 2026',src:Q,a:'Ciawi, Bogor',plus:['36 hole, dua lapangan penuh','Udara pegunungan'],min:['Par East dan West berbeda, pastikan saat pesan','Akses akhir pekan searah Puncak']},
{id:'jagorawi',n:'Jagorawi Golf & Country Club',k:'Kab. Bogor',p:'Jawa Barat',h:45,des:'Thomson, Wolveridge & Perrett',wd:[695, 695],we:[1600, 2400],q:'agen',d:'Jan 2027',inc:'Green fee dan buggy',src:'https://gogolf.co.id/en/golf-course/jagorawi-golf-country-club',a:'Jl. Raya Karanggan, Gunung Putri',plus:['45 hole: Old, New, dan Z-Nine','Tarif termasuk caddie dan buggy'],min:['Sesi pagi akhir pekan bisa lebih mahal']},
{id:'emeralda',n:'Emeralda Golf Club',k:'Depok',p:'Jawa Barat',h:27,wd:[828, 1180],we:[1630, 3160],d:'Jan 2027',inc:'Green fee dan buggy',q:'agen',src:'https://gogolf.co.id/en/golf-course/emeralda-golf-club',a:'Jl. Cimanggis Boulevard, Tapos',plus:['27 hole: Lake, River, Plantation','Dekat Tol Jagorawi'],min:['Mahal dibanding tetangganya','Harga umum jauh di atas harga kartu keanggotaan']},
{id:'pangkalan-jati',n:'Padang Golf Pangkalan Jati',k:'Depok',p:'Jawa Barat',h:18,par:72,yr:1988,wd:[219,259],we:[639,739],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Jati Indah Raya No. 1, Cinere',plus:['Hari kerja termurah di Jabodetabek','Akhir pekan di bawah Rp750 ribu'],min:[],nt:['Tarif direktori lain lebih tinggi (Rp505 ribu), pastikan dulu','Senin tarif paling murah, hari lain sedikit lebih tinggi']},
{id:'jababeka',n:'Jababeka Golf & Country Club',k:'Kab. Bekasi',p:'Jawa Barat',h:18,par:72,des:'Nick Faldo',wd:[639,639],we:[1189,2089],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Taman Golf Selatan III, Cikarang',plus:['Desain Nick Faldo','Dekat kawasan industri Cikarang'],min:['Tol Cikampek sering padat','Sabtu pagi di atas Rp2 juta']},
{id:'lotus-lakes',n:'Lotus Lakes Golf Club',k:'Karawang',p:'Jawa Barat',h:27,des:'Naoyuki Saito',wd:[580,580],we:[1400,1800],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Bukit Golf Indah No. 1, Margamulya',plus:['27 hole, tiga rute','Hari kerja di bawah Rp600 ribu'],min:['Akhir pekan naik lebih dari dua kali'],nt:['Senin tidak tercantum di daftar tarif']},
{id:'palm-springs',n:'Palm Springs Golf (Sedana)',k:'Karawang',p:'Jawa Barat',h:18,par:72,des:'Mark F. Rathert',yr:1996,wd:[775, 775],we:[1780, 1800],q:'klub',d:'Jan 2027',inc:'Green fee, buggy, dan caddie',src:'https://karawang.palmspringsgolf.co/packages-and-rates',a:'Dekat pintu tol Karawang Barat',plus:['Dekat pintu tol','Kontur bergelombang dengan kolam dan sungai'],min:['Sekitar pintu tol bisa macet','Caddie bisa dikenakan terpisah']},
{id:'kujang',n:'Kujang Golf Kahuripan',k:'Karawang',p:'Jawa Barat',wd:[100,100],we:[329,399],q:'agen',d:'23 Nov 2026',src:Q,a:'Cikampek (perlu dicek ke klub)',plus:['Hari kerja termurah di seluruh daftar'],min:[],nt:['Info lapangan sangat minim, tanyakan jumlah hole dan biaya caddie']},
{id:'parahyangan',n:'Parahyangan Golf Bandung',k:'Bandung Barat',p:'Jawa Barat',h:18,par:72,len:'7.298 yard',des:'Bob Moore (JMP)',yr:2018,wd:[798,798],we:[1268,2288],q:'agen',d:'23 Nov 2026',src:Q,a:'Kota Baru Parahyangan, Padalarang',plus:['Pemandangan lembah dan danau','Driving range Toptracer','15 menit dari tol Padalarang'],min:['Angin dan elevasi membuatnya sulit','Lebih pas untuk pemain menengah ke atas']},
{id:'mountain-view',n:'Mountain View Golf Club',k:'Kab. Bandung',p:'Jawa Barat',h:18,par:72,des:'Peter Thomson & Ross Perrett',yr:2001,wd:[475, 775],we:[1250, 1600],q:'agen',d:'Jan 2027',inc:'Green fee dan buggy',note:'Weekday adalah harga terendah (siang), weekend harga tertinggi',src:'https://gogolf.co.id/en/golf-course/mountain-view-golf-club',a:'Dago Pakar, Cimenyan',plus:['Sekitar 900 mdpl dengan pemandangan kota Bandung','Siang hari kerja murah'],min:['Jalan naik curam','Cuaca cepat berubah']},
{id:'dago',n:'Dago Heritage 1917',k:'Bandung',p:'Jawa Barat',h:18,par:70,len:'5.677 yard',des:'Chohei Miyazawa (perluasan)',yr:1917,wd:[399,399],we:[599,799],q:'agen',d:'23 Nov 2026',src:Q,a:'Jl. Lapangan Golf Dago Atas No. 78',plus:['Bersejarah, sejuk, di hutan pinus','Akhir pekan di bawah Rp800 ribu'],min:['Fairway sempit dan naik turun tajam','Tidak ada penginapan di lokasi']},
{id:'jatinangor',n:'Jatinangor National Golf & Resort',k:'Sumedang',p:'Jawa Barat',h:18,len:'7.176 yard',wd:[800, 800],we:[1130, 1680],q:'agen',d:'Jan 2027',inc:'Green fee dan buggy',note:'Tanggal ramai bisa sampai Rp1,68 juta',src:'https://gogolf.co.id/en/golf-course/jatinangor-national-golf-resort',a:'Jl. Raya Jatinangor Km 20',plus:['Resor lengkap: hotel, kolam, spa','Green bentgrass mulus dan cepat'],min:['Elevasi besar, sulit untuk pemula','Caddie di luar harga']},
{id:'bandung-indah',n:'Bandung Indah Golf',k:'Kab. Bandung',p:'Jawa Barat',h:18,par:72,wd:[170,170],we:[290,290],q:'est',src:F+'bandung-indah-golf-country-club',a:'Margahayu',plus:['Sangat murah untuk 18 hole'],min:[],nt:['Tarif hanya perkiraan, sumber lain (Mei 2026) menulis Rp500 sampai Rp650 ribu untuk hari kerja']},
{id:'cirebon',n:'Royal Cirebon Golf',k:'Cirebon',p:'Jawa Barat',h:18,par:72,wd:[370,370],we:[550,550],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/royal-cirebon-golf-country-club/',a:'Cirebon',plus:['Pilihan 18 hole di Pantura','Terjangkau'],min:[],nt:['Tarif hanya perkiraan']},
{id:'ngamplang',n:'Golf Flamboyan Ngamplang',k:'Garut',p:'Jawa Barat',h:9,wd:[290,290],we:[350,350],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/lapangan-golf-ngamplang/',a:'Cilawu, Garut',plus:['Murah, bisa digabung wisata Garut'],min:['Hanya 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'cibodas',n:'Cibodas Golf & Villa',k:'Cianjur',p:'Jawa Barat',h:9,par:35,q:'none',src:F+'cibodas-golf-villa',a:'Cipanas',plus:['Ada vila, udara sejuk Puncak'],min:['Hanya 9 hole'],nt:['Tarif tidak ditemukan']},
{id:'poltak',n:'Poltak Golf Course',k:'Lembang',p:'Jawa Barat',h:9,par:36,q:'none',src:F+'poltak-golf-course',a:'Lembang',plus:['Dekat tempat wisata Lembang'],min:['Hanya 9 hole'],nt:['Tarif tidak ditemukan']},
{id:'lido',n:'Trump International Golf Club Lido',k:'Kab. Bogor',p:'Jawa Barat',h:18,par:72,len:'7.200 yard',des:'Ernie Els',yr:2023,q:'none',note:'Khusus anggota, tidak ada tarif umum',src:'https://golftourindonesia.com/trump-international-golf-club-lido/',a:'Jl. Raya Bogor-Sukabumi Km 21, Lido City',plus:['Pemandangan Salak, Gede, Pangrango','Sekitar 650 mdpl, fairway lebar'],min:['Non-anggota perlu undangan atau operator tur berizin','Sebagian clubhouse dilaporkan masih dibangun']},
// Jawa Tengah
{id:'black-eagle',n:'Black Eagle Golf Course (BSB)',k:'Semarang',p:'Jawa Tengah',h:18,yr:2026,par:72,len:'6.512 yard',wd:[950,950],we:[1700,2200],d:'sampai Des 2026',inc:'Green fee, buggy, caddie, dan pajak',q:'klub',note:'KTP Jawa Tengah dan DIY lebih murah: Rp750 rb di hari kerja, mulai Rp1,4 juta di akhir pekan',src:'https://blackeaglegolfcourse.id/rates',a:'BSB City, Mijen',plus:['Lapangan terbaru di Semarang, rumput rapat','Lebih sejuk dari pusat kota'],min:['Pohon peneduh masih sedikit','Akhir pekan ramai, pesan jauh hari']},
{id:'semarang-royale',n:'Semarang Royale Golf (Gombel)',k:'Semarang',p:'Jawa Tengah',h:18,par:72,wd:[750,750],q:'dir',src:F+'semarang-royale-golf-gombel-golf-club',a:'Jl. Gombel Lama No. 90, Banyumanik',plus:['Berbukit dengan pemandangan kota','Ada driving range'],min:['Elevasi menuntut akurasi'],nt:['Tarif akhir pekan tidak ditemukan']},
{id:'candi',n:'Graha Candi Golf',k:'Semarang',p:'Jawa Tengah',h:9,par:36,wd:[455,455],we:[755,755],q:'dir',src:F+'graha-candi-golf',a:'Jl. Candi Golf Boulevard, Tembalang',plus:['Cocok untuk ronde singkat dan latihan','Green cepat, ada restoran'],min:['Hanya 9 hole']},
{id:'manyaran',n:'Manyaran Indah Golf',k:'Semarang',p:'Jawa Tengah',wd:[348,348],we:[402,402],q:'dir',src:F+'manyaran-indah-golf-country-club',a:'Manyaran',plus:['Selisih harga akhir pekan kecil'],min:[],nt:['Info lapangan sedikit']},
{id:'borobudur',n:'Borobudur International Golf',k:'Magelang',p:'Jawa Tengah',h:18,par:72,len:'5.148 m',wd:[980,980],we:[2000,2000],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/borobudur-international-golf-country-club/',a:'Jl. Gatot Subroto No. 1, Magelang',plus:['Bisa digabung wisata Candi Borobudur','Di kaki Gunung Tidar'],min:['Pendek untuk 18 hole'],nt:['Sumber harga saling berbeda (hari kerja Rp600 ribu sampai Rp980 ribu)','Tarif hanya perkiraan']},
{id:'adi-soemarmo',n:'Padang Golf Adi Soemarmo',k:'Boyolali (Solo)',p:'Jawa Tengah',h:18,wd:[250,250],we:[350,350],q:'dir',src:F+'padang-golf-adi-soemarmo',a:'Dekat Bandara Adi Soemarmo',plus:['18 hole termurah di area Solo','Dekat bandara'],min:[],nt:['Info fasilitas sedikit, cek dulu ke klub']},
{id:'tritih',n:'Pertamina Tritih Golf',k:'Cilacap',p:'Jawa Tengah',h:18,par:72,wd:[400,400],we:[570,570],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/pertamina-tritih-golf-and-country-club-cilacap/',a:'Cilacap',plus:['18 hole di pesisir selatan'],min:['Jauh dari kota besar'],nt:['Tarif hanya perkiraan']},
{id:'wijayakusuma',n:'Padang Golf Wijayakusuma',k:'Purwokerto',p:'Jawa Tengah',h:9,par:36,wd:[170,170],we:[240,240],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/padang-golf-wijayakusuma/',a:'Purwokerto',plus:['Sangat murah'],min:['Hanya 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'prima',n:'Prima Golf',k:'Batang',p:'Jawa Tengah',h:9,par:36,wd:[240,240],we:[240,240],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/prima-golf/',a:'Batang',plus:['Harga sama setiap hari'],min:['Hanya 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'mrica',n:'Mrica Indah Golf Club',k:'Banjarnegara',p:'Jawa Tengah',h:9,wd:[290,290],we:[350,350],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/padang-golf-mrica/',a:'Banjarnegara',plus:['Pilihan dekat jalur Dieng'],min:['Hanya 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'cepu',n:'Cepu Golf Club',k:'Blora',p:'Jawa Tengah',h:9,wd:[700,700],we:[1200,1200],q:'est',src:F+'cepu-golf-club',a:'Cepu',plus:['Satu-satunya pilihan yang kami temukan di Cepu'],min:['Mahal untuk 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'tidar',n:'Tidar Golf Course',k:'Magelang',p:'Jawa Tengah',h:18,par:72,wd:[150,300],q:'est',src:'https://www.xplorewisata.com/2026/04/daftar-lapangan-golf-jawa-tengah-terbaik.html',a:'Magelang',plus:['Murah untuk 18 hole'],min:[],nt:['Tarif hanya perkiraan, akhir pekan tidak ditemukan']},
// DI Yogyakarta
{id:'merapi',n:'Merapi Golf Yogyakarta',k:'Sleman',p:'DI Yogyakarta',h:18,par:72,len:'6.370 m',des:'Thomson, Wolveridge & Perrett',yr:1996,wd:[425,795],we:[1445,1920],q:'klub',d:'Des 2026',inc:'Caddie dan buggy berbagi',note:'Selasa paling murah. KTP DIY dan Jateng dapat harga lebih rendah',src:'https://merapigc.co.id/',a:'Jl. Golf No. 1, Kepuharjo, Cangkringan',plus:['Main di lereng Merapi, 800 mdpl','Selasa hanya Rp425 ribu termasuk buggy','Diskon KTP DIY dan Jateng'],min:['Bisa tutup saat status Merapi naik','Angin gunung dan green sulit dibaca']},
{id:'adisutjipto',n:'Padang Golf Adisutjipto',k:'Sleman',p:'DI Yogyakarta',h:18,par:72,wd:[350,350],we:[520,520],q:'agen',d:'23 Nov 2026',src:Q,a:'Kompleks Adisutjipto',plus:['Termurah untuk 18 hole di Yogyakarta','Dekat pusat kota'],min:[],nt:['Senin tidak tercantum di daftar tarif']},
{id:'hyatt',n:'Hyatt Regency Yogyakarta Golf',k:'Sleman',p:'DI Yogyakarta',h:9,par:30,wd:[350,350],we:[570,570],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/hyatt-regency-golf/',a:'Kompleks Hyatt Regency',plus:['Di dalam hotel bintang lima','Ringan untuk pemula dan keluarga'],min:['Hanya 9 hole, par 30'],nt:['Tarif hanya perkiraan']},
// Jawa Timur
{id:'taman-dayu',n:'Taman Dayu Golf Club & Resort',k:'Pasuruan',p:'Jawa Timur',h:18,par:72,len:'6.514 m',des:'Jack Nicklaus',yr:1995,wd:[800,900],we:[1900,2100],q:'agen',d:'Des 2026 sampai Jan 2027',inc:'Green fee dan buggy',src:G+'taman-dayu-golf-club',a:'Jl. Raya Surabaya-Malang Km 48, Pandaan',plus:['Nicklaus Signature, sejuk 18 sampai 24°C','Pemandangan Arjuno, Semeru, Welirang','Resor lengkap'],min:['Termahal di Jawa Timur','Tidak mudah untuk pemula']},
{id:'finna',n:'Finna Golf & Country Club',k:'Pasuruan',p:'Jawa Timur',h:18,par:72,len:'6.345 m',des:'Peter Thomson',yr:1993,wd:[475,475],we:[675,675],q:'agen',d:'23 Nov 2026',src:Q,a:'Desa Gambiran, Prigen',plus:['Pemandangan tiga gunung','Akhir pekan di bawah Rp700 ribu','Ada cottage dan spa'],min:['Jalan gunung curam','Green cepat, cuaca mudah berubah']},
{id:'ciputra',n:'Ciputra Golf Surabaya',k:'Surabaya',p:'Jawa Timur',h:27,des:'Andy Dye',wd:[928,928],we:[1318,1438],q:'klub',d:'Jun 2026',inc:'Caddie, buggy, pajak',note:'Tersedia 9 hole hari kerja Rp508 ribu',src:'https://ciputragolf.com/biaya-main-golf-di-surabaya/',a:'CitraLand, Surabaya Barat',plus:['Harga resmi sudah termasuk caddie, buggy, pajak','27 hole: Valley, Lake, Hill','Selisih akhir pekan wajar'],min:['Rute Hill cukup sulit','Lalu lintas Surabaya Barat bisa padat']},
{id:'graha-famili',n:'Golf Graha Famili',k:'Surabaya',p:'Jawa Timur',h:18,par:72,len:'6.200 m',des:'Arnold Palmer',yr:1995,wd:[599,699],we:[999,999],q:'agen',d:'23 Nov 2026',note:'Harga akhir pekan hanya untuk sesi siang',src:Q,a:'Jl. Raya Golf Graha Famili, Dukuh Pakis',plus:['Desain Arnold Palmer di tengah kota','Kolam renang dan fasilitas keluarga'],min:['Sekitarnya bisa macet'],nt:['Akhir pekan pagi tidak tersedia lewat agen']},
{id:'bukit-darmo',n:'Bukit Darmo Golf',k:'Surabaya',p:'Jawa Timur',h:18,par:72,len:'6.305 m',des:'Jack Nicklaus II',yr:1995,wd:[725,725],we:[1200,1200],q:'dir',src:F+'bukit-darmo-golf',a:'Jl. Bukit Darmo Golf Blok G-2',plus:['Sekitar 10 menit dari pusat kota','Driving range di atas air, 80 bay'],min:['115 bunker dan angin kencang','Ada ulasan soal caddie yang meminta tip berlebih']},
{id:'ahmad-yani',n:'Ahmad Yani Golf Club',k:'Surabaya',p:'Jawa Timur',h:18,par:72,yr:1898,wd:[240,240],we:[290,290],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/sby521-yani-golf/',a:'Gunungsari, Dukuh Pakis',plus:['Lapangan cagar budaya sejak 1898','Sangat murah, teduh oleh 80 lebih jenis pohon'],min:['Tanpa buggy, harus jalan kaki','Fairway sempit, fasilitas sederhana'],nt:['Tarif hanya perkiraan']},
{id:'pakuwon',ng:{n:'Punya golf malam, tetapi tarifnya tidak ditemukan. Telepon +62 31 7390999.',s:G+'pakuwon-golf-family-club',t:'GoGolf'},n:'Pakuwon Golf & Family Club',k:'Surabaya',p:'Jawa Timur',h:18,par:54,des:'Thomson & Wolveridge',wd:[480,480],we:[640,640],d:'Sep 2025',q:'est',src:'https://playgolf.id/golf_courses/pakuwon-golf-family-club/',a:'Pakuwon Indah',plus:['Semua par 3, cepat dan ramah pemula','Punya lampu untuk golf malam'],min:[],nt:['Belum terkonfirmasi masih buka, telepon dulu','Tarif hanya perkiraan']},
{id:'araya',n:'Araya Golf & Family Club',k:'Malang',p:'Jawa Timur',h:18,par:72,des:'J. Michael Poellot',yr:2002,wd:[475,475],we:[860,860],q:'dir',src:F+'araya-golf-family-club',a:'Araya Boulevard No. 7',plus:['Sembilan hole tepi danau, sembilan hole perbukitan','Fasilitas keluarga lengkap'],min:[],nt:['Tarif belum dikonfirmasi klub']},
{id:'iswahyudi',n:'Iswahyudi Golf Club',k:'Magetan',p:'Jawa Timur',h:9,par:72,wd:[290,290],we:[460,460],d:'Jun 2025',q:'est',src:'https://playgolf.id/golf_courses/lapangan-golf-lanud-iswahyudi/',a:'Maospati',plus:['Pilihan di area Madiun dan Magetan'],min:['Hanya 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'petrokimia',n:'Petrokimia Gresik Golf',k:'Gresik',p:'Jawa Timur',h:9,par:36,wd:[170,170],we:[290,290],d:'Nov 2025',q:'est',src:'https://playgolf.id/golf_courses/golf-petrokimia-gresik/',a:'Gresik',plus:['Murah, dekat Surabaya'],min:['Hanya 9 hole'],nt:['Tarif hanya perkiraan']},
{id:'abd-saleh',n:'Abdulrachman Saleh Golf',k:'Malang',p:'Jawa Timur',h:18,q:'none',src:F+'abdulrachman-saleh-golf-course',a:'Singosari',plus:['18 hole dekat bandara Malang'],min:[],nt:['Tarif tidak ditemukan']},
{id:'glantangan',n:'Glantangan Golf Club',k:'Jember',p:'Jawa Timur',h:18,par:72,wd:[150,150],we:[150,150],q:'est',src:'https://playgolf.id/golf_courses/padang-golf-glantangan/',a:'Jember',plus:['Pilihan golf di ujung timur Jawa'],min:[],nt:['Tarif dari ulasan yang tidak bertanggal, bisa sudah berubah']},
{id:'dhoho',n:'Dhoho Surya Golf Club',k:'Kediri',p:'Jawa Timur',h:18,par:72,q:'none',src:F+'dhoho-surya-golf-club',a:'Kediri',plus:['Lapangan baru di Kediri'],min:[],nt:['Direncanakan buka untuk umum pertengahan 2026, pastikan dulu','Tarif tidak ditemukan']}
];
// Foto: id lapangan -> {f: berkas, s: halaman sumber, t: keterangan sumber dan tahun}
const PHOTOS={
"graha-famili": {
"f": "photos/graha-famili.webp",
"s": "https://playgolf.id/golf_courses/golf-graha-famili/",
"t": "playgolf.id, diunggah Jan 2025"
},
"jatinangor": {
"f": "photos/jatinangor.webp",
"s": "https://playgolf.id/golf_courses/jatinangor-national-golf-resort/",
"t": "playgolf.id, diunggah Jan 2025"
},
"iswahyudi": {
"f": "photos/iswahyudi.webp",
"s": "https://playgolf.id/golf_courses/lapangan-golf-lanud-iswahyudi/",
"t": "playgolf.id, diunggah Apr 2025"
},
"mountain-view": {
"f": "photos/mountain-view.webp",
"s": "https://playgolf.id/golf_courses/mountain-view-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"cilangkap": {
"f": "photos/cilangkap.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-cilangkap/",
"t": "playgolf.id, diunggah Jan 2025"
},
"glantangan": {
"f": "photos/glantangan.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-glantangan/",
"t": "playgolf.id, diunggah Apr 2025"
},
"palm-hill": {
"f": "photos/palm-hill.webp",
"s": "https://playgolf.id/golf_courses/palm-hill-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"permata-sentul": {
"f": "photos/permata-sentul.webp",
"s": "https://playgolf.id/golf_courses/permata-sentul-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"pondok-indah": {
"f": "photos/pondok-indah.webp",
"s": "https://playgolf.id/golf_courses/pondok-indah-golf-course/",
"t": "playgolf.id, diunggah Jan 2025"
},
"senayan": {
"f": "photos/senayan.webp",
"s": "https://playgolf.id/golf_courses/senayan-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"sentul-highlands": {
"f": "photos/sentul-highlands.webp",
"s": "https://playgolf.id/golf_courses/sentul-highlands-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"tigaraksa": {
"f": "photos/tigaraksa.webp",
"s": "https://playgolf.id/golf_courses/tigaraksa-golf-residens/",
"t": "playgolf.id, diunggah Jan 2025"
},
"jagorawi": {
"f": "photos/jagorawi.webp",
"s": "https://playgolf.id/golf_courses/jagorawi-golf-country-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"ciputra": {
"f": "photos/ciputra.webp",
"s": "https://playgolf.id/golf_courses/ciputra-golf-and-family-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"emeralda": {
"f": "photos/emeralda.webp",
"s": "https://playgolf.id/golf_courses/emeralda-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"rainbow-hills": {
"f": "photos/rainbow-hills.webp",
"s": "https://playgolf.id/golf_courses/rainbow-hills-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"royale": {
"f": "photos/royale.webp",
"s": "https://playgolf.id/golf_courses/royale-jakarta-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"suvarna": {
"f": "photos/suvarna.webp",
"s": "https://playgolf.id/golf_courses/suvarna-jakarta-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"dago": {
"f": "photos/dago.webp",
"s": "https://playgolf.id/golf_courses/1917-heritage-dago-golf-course/",
"t": "playgolf.id, diunggah Jan 2025"
},
"cengkareng": {
"f": "photos/cengkareng.webp",
"s": "https://playgolf.id/golf_courses/cengkareng-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"damai-bsd": {
"f": "photos/damai-bsd.webp",
"s": "https://playgolf.id/golf_courses/damai-indah-golf-bsd-course/",
"t": "playgolf.id, diunggah Sep 2024"
},
"gading-raya": {
"f": "photos/gading-raya.webp",
"s": "https://playgolf.id/golf_courses/gading-raya-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"kemayoran": {
"f": "photos/kemayoran.webp",
"s": "https://playgolf.id/golf_courses/golf-bandar-kemayoran-jakarta/",
"t": "playgolf.id, diunggah Sep 2024"
},
"gunung-geulis": {
"f": "photos/gunung-geulis.webp",
"s": "https://playgolf.id/golf_courses/gunung-geulis-country-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"imperial": {
"f": "photos/imperial.webp",
"s": "https://playgolf.id/golf_courses/imperial-klub-golf/",
"t": "playgolf.id, diunggah Jan 2025"
},
"jababeka": {
"f": "photos/jababeka.webp",
"s": "https://playgolf.id/golf_courses/jababeka-golf-country-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"jgc": {
"f": "photos/jgc.webp",
"s": "https://playgolf.id/golf_courses/jakarta-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"kedaton": {
"f": "photos/kedaton.webp",
"s": "https://playgolf.id/golf_courses/kedaton-golf-and-country-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"bogor-raya": {
"f": "photos/bogor-raya.webp",
"s": "https://playgolf.id/golf_courses/klub-golf-bogor-raya/",
"t": "playgolf.id, diunggah Sep 2024"
},
"modern": {
"f": "photos/modern.webp",
"s": "https://playgolf.id/golf_courses/modern-golf-country-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"pangkalan-jati": {
"f": "photos/pangkalan-jati.webp",
"s": "https://playgolf.id/golf_courses/pangkalan-jati-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"parahyangan": {
"f": "photos/parahyangan.webp",
"s": "https://playgolf.id/golf_courses/parahyangan-golf/",
"t": "playgolf.id, diunggah Jan 2025"
},
"pondok-cabe": {
"f": "photos/pondok-cabe.webp",
"s": "https://playgolf.id/golf_courses/pondok-cabe-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"rancamaya": {
"f": "photos/rancamaya.webp",
"s": "https://playgolf.id/golf_courses/rancamaya-golf-and-country-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"riverside": {
"f": "photos/riverside.webp",
"s": "https://playgolf.id/golf_courses/riverside-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"sedayu": {
"f": "photos/sedayu.webp",
"s": "https://playgolf.id/golf_courses/sedayu-indo-golf/",
"t": "playgolf.id, diunggah Jan 2025"
},
"taman-dayu": {
"f": "photos/taman-dayu.webp",
"s": "https://playgolf.id/golf_courses/taman-dayu-golf-club-resort/",
"t": "playgolf.id, diunggah Jan 2025"
},
"lotus-lakes": {
"f": "photos/lotus-lakes.webp",
"s": "https://playgolf.id/golf_courses/lotuslakes-golf-club/",
"t": "playgolf.id, diunggah Jan 2025"
},
"pakuwon": {
"f": "photos/pakuwon.webp",
"s": "https://playgolf.id/golf_courses/pakuwon-golf-family-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"bukit-darmo": {
"f": "photos/bukit-darmo.webp",
"s": "https://playgolf.id/golf_courses/bukit-darmo-golf-surabaya/",
"t": "playgolf.id, diunggah Jan 2025"
},
"finna": {
"f": "photos/finna.webp",
"s": "https://playgolf.id/golf_courses/finna-golf-country-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"abd-saleh": {
"f": "photos/abd-saleh.webp",
"s": "https://playgolf.id/golf_courses/abdul-rachman-saleh-padang-golf/",
"t": "playgolf.id, diunggah Apr 2025"
},
"araya": {
"f": "photos/araya.webp",
"s": "https://playgolf.id/golf_courses/araya-golf-family-club/",
"t": "playgolf.id, diunggah Feb 2025"
},
"borobudur": {
"f": "photos/borobudur.webp",
"s": "https://playgolf.id/golf_courses/borobudur-international-golf-country-club/",
"t": "playgolf.id, diunggah Feb 2025"
},
"candi": {
"f": "photos/candi.webp",
"s": "https://playgolf.id/golf_courses/candi-golf-club/",
"t": "playgolf.id, diunggah Apr 2025"
},
"damai-pik": {
"f": "photos/damai-pik.webp",
"s": "https://playgolf.id/golf_courses/damai-indah-golf-pik-course/",
"t": "playgolf.id, diunggah Feb 2025"
},
"petrokimia": {
"f": "photos/petrokimia.webp",
"s": "https://playgolf.id/golf_courses/golf-petrokimia-gresik/",
"t": "playgolf.id, diunggah Apr 2025"
},
"hyatt": {
"f": "photos/hyatt.webp",
"s": "https://playgolf.id/golf_courses/hyatt-regency-golf/",
"t": "playgolf.id, diunggah Apr 2025"
},
"ngamplang": {
"f": "photos/ngamplang.webp",
"s": "https://playgolf.id/golf_courses/lapangan-golf-ngamplang/",
"t": "playgolf.id, diunggah Apr 2025"
},
"tanjung-lesung": {
"f": "photos/tanjung-lesung.webp",
"s": "https://playgolf.id/golf_courses/lapangan-golf-tanjung-lesung/",
"t": "playgolf.id, diunggah Apr 2025"
},
"manyaran": {
"f": "photos/manyaran.webp",
"s": "https://playgolf.id/golf_courses/manyaran-indah-golf-course/",
"t": "playgolf.id, diunggah Apr 2025"
},
"merapi": {
"f": "photos/merapi.webp",
"s": "https://playgolf.id/golf_courses/merapi-golf-club/",
"t": "playgolf.id, diunggah Sep 2024"
},
"adi-soemarmo": {
"f": "photos/adi-soemarmo.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-adi-soemarmo/",
"t": "playgolf.id, diunggah Apr 2025"
},
"adisutjipto": {
"f": "photos/adisutjipto.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-adisutjipto/",
"t": "playgolf.id, diunggah Jan 2025"
},
"halim": {
"f": "photos/halim.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-halim/",
"t": "playgolf.id, diunggah Feb 2025"
},
"mrica": {
"f": "photos/mrica.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-mrica/",
"t": "playgolf.id, diunggah Apr 2025"
},
"kujang": {
"f": "photos/kujang.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-pupuk-kujang/",
"t": "playgolf.id, diunggah Apr 2025"
},
"wijayakusuma": {
"f": "photos/wijayakusuma.webp",
"s": "https://playgolf.id/golf_courses/padang-golf-wijayakusuma/",
"t": "playgolf.id, diunggah Apr 2025"
},
"palm-springs": {
"f": "photos/palm-springs.webp",
"s": "https://playgolf.id/golf_courses/palm-spring-golf-karawang/",
"t": "playgolf.id, diunggah Feb 2025"
},
"tritih": {
"f": "photos/tritih.webp",
"s": "https://playgolf.id/golf_courses/pertamina-tritih-golf-and-country-club-cilacap/",
"t": "playgolf.id, diunggah Apr 2025"
},
"prima": {
"f": "photos/prima.webp",
"s": "https://playgolf.id/golf_courses/prima-golf/",
"t": "playgolf.id, diunggah Apr 2025"
},
"cirebon": {
"f": "photos/cirebon.webp",
"s": "https://playgolf.id/golf_courses/royal-cirebon-golf-country-club/",
"t": "playgolf.id, diunggah Apr 2025"
},
"krakatau": {
"f": "photos/krakatau.webp",
"s": "https://playgolf.id/golf_courses/royale-krakatau-golf-country-club/",
"t": "playgolf.id, diunggah Feb 2025"
},
"ahmad-yani": {
"f": "photos/ahmad-yani.webp",
"s": "https://playgolf.id/golf_courses/sby521-yani-golf/",
"t": "playgolf.id, diunggah Apr 2025"
},
"semarang-royale": {
"f": "photos/semarang-royale.webp",
"s": "https://playgolf.id/golf_courses/semarang-royale-golf/",
"t": "playgolf.id, diunggah Apr 2025"
}
};
