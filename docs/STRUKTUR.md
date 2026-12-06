# Struktur proyek

## Prinsip

1. **Isi dipisah dari tampilan.** Teks, daftar perusahaan, dan artikel ada di `src/data/`. Mengganti isi tidak perlu menyentuh komponen atau CSS.
2. **Satu folder per halaman (fitur).** Komponen React dikelompokkan menurut halaman tempatnya dipakai (`src/features/<halaman>/`), bukan menurut jenis berkas.
3. **Satu sumber untuk hal yang dipakai berulang:** token desain di satu berkas, tautan di satu berkas, kerangka (navbar/footer) di satu folder.
4. **Tanpa server.** Hasil build berupa berkas statis, jadi bisa di-hosting di mana saja.

## Peta folder

```
3DY-Group/
├─ index.html, tentang.html, anak-perusahaan.html, artikel.html, kontak.html
│    Kerangka tiap halaman. Hanya berisi struktur HTML dan elemen kosong tempat React dipasang.
├─ partials/
│    head.html, nav.html, footer.html. Disisipkan otomatis ke setiap halaman lewat
│    komentar <!--#include nav.html --> (plugin di vite.config.ts). Ubah sekali, berlaku di semua halaman.
├─ public/
│    favicon.svg dan subsidiaries/ (foto lokal). Disalin apa adanya ke hasil build.
├─ docs/
│    Dokumentasi, dan arsip/ (kode lama yang tidak dipakai: katalog, tema terang, hero lama).
├─ .github/workflows/pages.yml     deploy otomatis ke GitHub Pages
├─ vite.config.ts                  konfigurasi build, alias @, plugin partials, base path
├─ tsconfig.json, components.json  konfigurasi TypeScript dan shadcn
├─ .env.example                    contoh variabel lingkungan (endpoint formulir)
└─ src/
   ├─ main.tsx                     titik masuk semua halaman (CSS → skrip → React)
   ├─ app/mounts.tsx               tabel: id elemen HTML → komponen React
   ├─ features/
   │   ├─ home/                    hero-liquid, statement, areas, stats, values, subsidiary-deck, subsidiaries-carousel
   │   ├─ about/                   about-page, group-structure
   │   ├─ subsidiaries/            subsidiaries-page, subsidiary-list, subsidiary-profile, company-parallax, company-card, subsidiary-photo
   │   ├─ articles/                articles-page, article-detail, article-card, latest-articles
   │   └─ layout/                  footer-areas
   ├─ components/ui/               komponen UI umum (path standar shadcn)
   │   ├─ arc-carousel.tsx         carousel melengkung
   │   └─ liquid-text.tsx          tulisan tinta cair (WebGL) + liquid-text-utils/
   ├─ data/                        ISI SITUS
   │   ├─ company.ts               profil, visi, misi, nilai, perjalanan, sertifikasi, angka
   │   ├─ subsidiaries.ts          bidang usaha dan anak perusahaan
   │   └─ articles.ts              artikel
   ├─ lib/
   │   ├─ routes.ts                SEMUA alamat halaman (dipakai komponen React)
   │   ├─ url.ts                   awalan folder dasar situs (untuk GitHub Pages)
   │   ├─ format.ts                helper kecil (penomoran)
   │   └─ utils.ts                 cn() untuk class Tailwind
   ├─ scripts/                     perilaku non-React: navigation, reveal, contact-form
   ├─ services/contact.ts          lapisan pengiriman formulir ke luar (lihat BACKEND.md)
   └─ styles/                      CSS modular (lihat di bawah)
```

## CSS

`src/styles/index.css` mengimpor semuanya dengan urutan tetap:

| Berkas | Isi |
|---|---|
| `tokens.css` | variabel: warna, ukuran, font. **Ubah warna/ukuran dasar hanya di sini** |
| `base.css` | reset, tipografi, kelas utilitas (`.wrap`, `.display`, `.mono-label`), animasi muncul |
| `layout.css` | navbar, footer, section, kepala halaman dalam |
| `components.css` | tombol, tag, chip filter |
| `home.css` | hero, pengantar, bidang usaha, angka, nilai, kutipan, ajakan |
| `arc.css` | carousel anak perusahaan |
| `about.css` | halaman Tentang dan bagan struktur grup |
| `subsidiaries.css` | daftar dan profil anak perusahaan |
| `articles.css` | daftar dan halaman baca artikel |
| `contact.css` | halaman kontak dan formulir |

Media query (responsif) ditaruh di berkas pemilik gayanya, bukan di satu tempat. Gaya Tailwind (`@import "tailwindcss"`) dimuat paling awal, sehingga CSS buatan sendiri menang bila bentrok.

## Tautan

- **Di komponen React:** pakai `routes` dari `src/lib/routes.ts` (mis. `routes.subsidiary(slug)`). Jangan menulis `/tentang.html` langsung.
- **Di berkas HTML dan `partials/`:** tulis `href="/tentang.html"`. Saat build, awalan folder dasar ditambahkan otomatis oleh plugin `html-base-links` (penting untuk GitHub Pages yang memakai subfolder `/3DY-Group/`).
- Bila nama halaman berubah, perbarui `routes.ts` **dan** tautan di HTML/partials.

## Alur kerja satu halaman

1. Berkas HTML menyediakan elemen kosong, mis. `<div id="home-stats"></div>`.
2. `src/app/mounts.tsx` memetakan id itu ke komponen (`HomeStats`).
3. Komponen membaca data dari `src/data/` dan menampilkannya.
4. Navbar/footer/animasi/formulir ditangani `src/scripts/` (tanpa React).

## Menambah halaman baru

1. Salin salah satu berkas HTML (mis. `kontak.html`), ubah judul, deskripsi, dan elemen kosongnya.
2. Daftarkan di `pages` pada `vite.config.ts`.
3. Tambah entri di `routes.ts`, lalu tautan di `partials/nav.html` dan `footer.html`.
4. Bila perlu komponen React: buat di `src/features/<nama>/`, daftarkan di `app/mounts.tsx`.
5. Gaya khusus halaman: berkas baru di `src/styles/` lalu `@import` di `index.css`.

## Menambah komponen UI umum

Taruh di `src/components/ui/` (komponen yang tidak terikat satu halaman). Komponen yang khusus satu halaman masuk `src/features/<halaman>/`.

## Arsip

`docs/arsip/` menyimpan kode yang sudah tidak dipakai tetapi mungkin berguna lagi: katalog dan keranjang penawaran (saat situs sempat diarahkan ke penjualan), tema terang, hero galeri roster. Folder ini di luar `src/`, jadi tidak ikut build.
