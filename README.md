# Jagolf by MYRTH

Daftar 146 lapangan golf di seluruh Indonesia: green fee, lokasi, plus minus, kondisi dan tips, peta, layout hole, golf malam, dan tautan Google Maps. Tersedia dalam bahasa Indonesia dan Inggris.

## Menjalankan

Aplikasi ini statis, tanpa proses build. Peta dimuat lewat `fetch`, jadi buka lewat server lokal:

```
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Isi

| Berkas | Isi |
| --- | --- |
| `sumber/index.html` | Tampilan dan logika aplikasi (edit yang ini) |
| `susun.cjs` | Menyusun `index.html`, `sw.js`, `lapangan.js`, dan `tips-semua.js`. Jalankan `node susun.cjs` setelah mengubah sumber atau data |
| `data.js`, `luar.js` | Data lapangan di Jawa dan luar Jawa |
| `tips.js`, `en.js` | Kondisi dan tips, serta terjemahan Inggris |
| `geo.js`, `pos.js`, `peta/` | Peta, posisi, dan layout (8 lapangan per berkas, mengikuti urutan data) |
| `photos/`, `logo/`, `ikon/` | Foto lapangan, logo, dan ikon |
| `lapangan/`, `bagikan/` | Halaman kecil dan gambar untuk tautan yang dibagikan |

## Sumber dan hak cipta

- Data dikumpulkan pada 29 Desember 2026. Banyak tarif di luar Jawa masih perkiraan pihak ketiga, jadi cek ke klub sebelum datang.
- Prakiraan cuaca: [Open-Meteo](https://open-meteo.com/), CC BY 4.0.
- Peta: © kontributor OpenStreetMap (ODbL) lewat Overture Maps, dan Natural Earth.
- Foto adalah milik sumber masing-masing, yang tertaut di tiap kartu, dan tidak termasuk dalam lisensi apa pun dari repositori ini. Pemilik foto yang keberatan dapat meminta fotonya dihapus lewat Issues.
