# 3DY Group — situs company profile

Situs perusahaan holding **3DY Group**: memperkenalkan grup dan anak-anak perusahaan yang dinaunginya
(bukan toko online). Dibangun dengan **Vite + React + TypeScript + Tailwind CSS v4**, struktur shadcn.

- **Online:** https://mnbls.github.io/3DY-Group/
- **Repo:** https://github.com/mnbls/3DY-Group

> Status: kerangka dan desain selesai, **isi masih sebagian contoh**. Lihat [docs/PROGRES.md](docs/PROGRES.md).

## Menjalankan

```bash
npm install
npm run dev        # server pengembangan di http://localhost:5173
npm run build      # type-check + build ke folder dist/
npm run preview    # melihat hasil build
```

Butuh Node.js 20 atau lebih baru.

## Halaman

| Halaman | Berkas | Isi |
|---|---|---|
| Beranda | `index.html` | hero 3DY GROUP, pengantar, bidang usaha, carousel anak perusahaan, angka, nilai, visi, artikel |
| Tentang Kami | `tentang.html` | profil, visi dan misi, nilai, struktur grup |
| Anak Perusahaan | `anak-perusahaan.html` | daftar dengan filter, dan profil per perusahaan (`?slug=`) |
| Berita & Artikel | `artikel.html` | daftar artikel dan halaman baca (`?slug=`) |
| Kontak | `kontak.html` | info kantor dan formulir |

## Struktur singkat

```
index.html, tentang.html, ...   halaman (kerangka HTML)
partials/                       navbar, footer, head: ditulis sekali, disisipkan ke semua halaman
public/                         berkas statis (favicon, foto anak perusahaan)
src/
  main.tsx                      titik masuk
  app/                          pemasangan komponen React ke halaman
  features/                     komponen React per halaman (home, about, subsidiaries, articles, layout)
  components/ui/                komponen UI umum (carousel, tulisan cair)
  data/                         ISI SITUS: perusahaan, anak perusahaan, artikel  ← edit di sini
  lib/                          helper: routes (tautan), url, format
  scripts/                      perilaku non-React: navigasi, animasi, formulir
  services/                     pengiriman data ke luar (formulir kontak)
  styles/                       CSS modular
docs/                           dokumentasi
```

Penjelasan lengkap: [docs/STRUKTUR.md](docs/STRUKTUR.md).

## Dokumentasi

| Dokumen | Untuk apa |
|---|---|
| [docs/PROGRES.md](docs/PROGRES.md) | **Dokumen progres**: yang sudah selesai, yang belum, keputusan, dan langkah berikutnya |
| [docs/STRUKTUR.md](docs/STRUKTUR.md) | Susunan folder, alur kerja kode, dan aturan menambah halaman atau komponen |
| [docs/KONTEN.md](docs/KONTEN.md) | Cara mengisi dan mengubah isi situs (tanpa menyentuh kode tampilan) |
| [docs/BACKEND.md](docs/BACKEND.md) | Situs ini tidak punya backend; cara menyambungkan formulir kontak |
| [docs/DEPLOY.md](docs/DEPLOY.md) | Cara publikasi di GitHub Pages dan memakai domain sendiri |
