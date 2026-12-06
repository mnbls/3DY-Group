# Dokumen progres — situs 3DY Group

**Pembaruan terakhir:** 5 Desember 2026
**Status keseluruhan:** kerangka, desain, dan deploy **selesai**; isi situs **sebagian masih contoh** dan menunggu data asli dari 3DY Group.
**Online:** https://mnbls.github.io/3DY-Group/ · **Repo:** https://github.com/mnbls/3DY-Group

## Ringkasan

| Area | Status | Catatan |
|---|---|---|
| Kerangka teknis (Vite, React, TS, Tailwind v4) | Selesai | struktur shadcn, alias `@/` |
| Halaman (5) | Selesai | beranda, tentang, anak perusahaan (+profil), artikel (+baca), kontak |
| Desain | Selesai | tema gelap, mengacu referensi Dribbble (perusahaan konstruksi) |
| Komponen interaktif | Selesai | hero tinta cair, carousel melengkung |
| Deploy | Selesai | GitHub Pages, otomatis tiap push ke `main` |
| Perapian struktur file dan dokumentasi | Selesai | lihat bagian Fase 6 |
| **Isi situs (data asli)** | **Sebagian** | profil NTI dan MGK terisi dari situs resminya; TPS, WANI, dan kontak grup belum |
| Formulir kontak | **Belum tersambung** | menunggu endpoint (lihat BACKEND.md) |
| Foto dan logo asli | **Belum** | masih foto stok Unsplash, belum ada logo |

## Yang sudah selesai

### Fase 1 — Fondasi
- [x] Membaca situs lama 3dy-group.com (hanya teks singkat dan 4 sektor: Solusi IT, Data Center, Surveillance & Security, Automotive)
- [x] Membuat situs dari nol dengan HTML/CSS/JS, lalu pindah ke Vite + React + TypeScript + Tailwind v4 (struktur shadcn: `@/components/ui`, `@/lib/utils`)
- [x] Navbar, footer, dan head dijadikan *partials* yang disisipkan ke semua halaman

### Fase 2 — Arah dan isi
- [x] Sempat diarahkan ke situs penjualan (katalog produk, keranjang penawaran, 3 artikel); setelah klarifikasi bahwa tujuan situs adalah **memperkenalkan grup, bukan berjualan**, fitur itu **diarsipkan** (`docs/arsip/`)
- [x] Halaman Tentang Kami (profil, visi dan misi, nilai, **bagan struktur grup** otomatis dari data)
- [x] Halaman Anak Perusahaan: daftar dengan filter bidang usaha, dan profil per perusahaan
- [x] Berita & Artikel: daftar dan halaman baca, 3 artikel contoh yang sudah ditulis lengkap
- [x] Halaman Kontak dengan formulir
- [x] Pemosisian: anak perusahaan = penyedia peralatan kantor yang mendukung bisnis perusahaan (konfirmasi pemilik, 4 Des 2026); teks hero, profil, footer, dan meta diselaraskan
- [x] Data 4 anak perusahaan asli (nama): PT Nusantara Tridaya Inovasi (NTI), PT Mega Gada Kencana (MGK), PT TPS, PT WANI

### Fase 3 — Desain
- [x] Peninjauan desain (critique) terhadap beranda versi awal: skor 16/24, tiga isu P1
  (bukti/fakta grup minim; nama anak perusahaan tidak terlihat; pesan hero terpecah)
- [x] Desain ulang mengacu referensi: hitam pekat, putih tulang, satu aksen oranye bakar, judul lebar, label monospace
- [x] Font: Archivo (judul), Onest (isi), JetBrains Mono (label)
- [x] Responsif desktop, tablet, HP (diperiksa di 375px, 800px, 1100px)
- [x] Aksesibilitas dasar: tautan lompat ke konten, label ARIA, fokus keyboard, `prefers-reduced-motion`, kontras

### Fase 4 — Komponen interaktif
- [x] Hero **3DY GROUP** dengan efek tinta cair WebGL (komponen LiquidText; empat file pembantunya ditulis ulang karena tidak disertakan)
- [x] **Carousel melengkung** anak perusahaan (buatan sendiri, terinspirasi Arc Gallery 21st.dev yang kodenya berbayar/berakun): geser, scroll mendatar, tombol, kursor "Lihat", fokus keyboard
- [x] Penyesuaian ukuran: foto pengantar 4:3, foto carousel 1:1, judul bagian diperkecil

### Fase 5 — Publikasi
- [x] Repo GitHub dan push pertama
- [x] Tautan internal mengikuti folder dasar (`BASE_PATH`) agar jalan di `/3DY-Group/`, diuji di subfolder
- [x] Workflow GitHub Pages, Pages diaktifkan, deploy sukses dan diverifikasi online

### Fase 6 — Perapian struktur file dan dokumentasi (4 Des 2026)
- [x] CSS satu file (409 baris) dipecah menjadi 10 modul di `src/styles/` (diverifikasi: tidak ada aturan hilang)
- [x] Komponen React dipecah per fitur (`src/features/<halaman>/`), satu komponen per berkas
- [x] Tautan dipusatkan di `src/lib/routes.ts`
- [x] Perilaku non-React dipisah ke `src/scripts/`; titik masuk dan tabel pemasangan di `src/main.tsx` dan `src/app/mounts.tsx`
- [x] Lapisan "backend": `src/services/contact.ts` + `.env.example` + `docs/BACKEND.md`
- [x] Kode tak terpakai (roster, demo, tema lama, katalog) dipindah ke `docs/arsip/`
- [x] `public/` dengan favicon dan folder foto; cache alat tidak lagi ter-commit
- [x] README dan folder `docs/`
- [x] **Perubahan perilaku:** formulir kontak yang belum tersambung kini menyatakan "belum aktif" (sebelumnya pura-pura berhasil)

### Fase 7: Critique dan perbaikan (5 Des 2026)
- [x] Evaluasi: `/impeccable critique` beranda, audit semua halaman (a11y, 375/800/1280px, performa, tanpa JS/WebGL), `/taste-skill` sebagai pemeriksa kedua
- [x] **Skor:** heuristik Nielsen 24/40 → **28/40**; skala 6 dimensi 16/24 → **17/24** (peninjau terpisah, sumber kode)
- [x] Ketahanan: judul cadangan tanpa WebGL tidak lagi menimpa teks; ruang judul hero dipesan (tanpa lompatan tata letak); `<noscript>` di semua halaman; halaman **404**
- [x] Formulir: pemberitahuan "belum aktif" sejak awal, tanda "(wajib)", galat per kolom, `?topik=` dan `?perusahaan=` mengisi otomatis, data kontak bertanda "belum diisi"
- [x] Beranda: hero dan pengantar tidak lagi mengulang kalimat yang sama, carousel dipindah ke atas, pita angka tersembunyi sampai ada 3 angka, penanda posisi carousel "01 / 04"
- [x] Tautan Karier di footer, tombol "Hubungi tentang PT …" di profil anak perusahaan
- [x] Tipografi dan sentuhan: label mono minimal .78rem, judul seimbang, isi artikel 68ch, target sentuh footer
- [x] Performa: `framer-motion` dihapus, kanvas hero dimuat terpisah (bundel utama 304 → 262 kB), **font di-host sendiri** (`@fontsource`, tanpa Google Fonts)
- [x] Aksesibilitas: menu HP jadi landmark `nav` dan bisa ditutup Esc, nama tautan carousel dipersingkat, hasil filter dibacakan ringkas
- [x] SEO: `og-image.png`, canonical, `og:url`, `sitemap.xml`, `robots.txt` (aktif bila `SITE_URL` diisi; sudah diisi di `pages.yml`)
- [x] Profil **NTI** (ptnti.com) dan **MGK** (megagada.co.id) diisi dari situs resminya; nama MGK dibetulkan dari "Mega Garda" ke **Mega Gada**, slug jadi `mega-gada-kencana`
- [x] Artikel video conference: kalimat yang menyebut video conference sebagai bidang 3DY Group dihapus (tanpa data)
- [x] Ide dari template Muro (21st.dev): **deretan merek** yang ditangani anak perusahaan (teks, dari `brands`), **sorotan anak perusahaan** dengan tabel fakta (ditandai `featured: true`), dan **judul dua baris** ("Empat perusahaan. Satu standar kualitas.", jumlah dihitung otomatis)
- [x] **Ajakan penutup beranda** diganti `PendulumWipeHero` (`components/ui/pendulum-wipe-hero.tsx`, dipasang lewat `features/home/cta-pendulum.tsx`, gaya `styles/pendulum.css`): label 3DY berayun, talinya menghapus halaman gelap (pertanyaan) ke terang (jawaban). Font dan warna situs, wajah terang di luar pohon aksesibilitas, satu judul statis untuk pembaca layar, "kurangi gerakan" = tali diam, isi cadangan tanpa JavaScript. Teks pertanyaan/jawaban di `cta-pendulum.tsx` hanya ajakan, tanpa klaim

### Fase 8: Tema terang-dominan (6 Des 2026)

Mengikuti `reports/Gaya tampilan situs company profile.md`.

- [x] **Tema terang lewat token** (`styles/tokens.css`): isi di atas putih tulang `#f6f5f1`, teks `#0b0b0c`. Gelap tinggal sebagai pita `.theme-dark` di hero, pita angka, footer, dan navigasi saat di atas hero beranda (`body.page-home`). Oranye dipecah: `--accent #a8421a` untuk teks dan garis (5,1:1 di latar terang), `--accent-fill #e8622c` hanya untuk isi tombol dan bidang besar. Token baru `--on-strong` dan `--danger`. Kelas `.section--white` diganti `.section--alt`
- [x] **Tumpukan kartu anak perusahaan** di beranda (`features/home/subsidiary-deck.tsx`, komponen `ui/card-deck-carousel.tsx`) menggantikan kartu statis dan carousel; hanya profil yang sudah diisi (NTI, MGK). Carousel melengkung disimpan untuk dipakai lagi setelah semua profil terisi
- [x] **Tombol jeda pita merek** (WCAG 2.2.2); di layar sentuh pita mulai dalam keadaan berhenti
- [x] **Ajakan penutup statis** (`.cta-big` di `index.html`) selalu tampil; pendulum jadi hiasan di atasnya (`decorative`, tanpa tombol, di luar pohon aksesibilitas). Tulisan "3DY" di label kini memakai Archivo yang dimuat, bukan "Archivo Black" di dalam SVG
- [x] **Palet putih dan biru muda** (atas permintaan pemilik, menggantikan pita gelap dan aksen oranye): latar putih, bagian selang-seling `#eef6fd`, pita `.theme-band` biru muda `#dceefc` di hero, pita angka, dan footer; teks biru tua `#0b2540`; aksen teks `#155fa3`, isi tombol biru muda `#8ccaf2`. Foto hero diberi rona biru muda dan selubung putih; judul cair, label pendulum, dan favicon ikut biru. Semua teks lolos WCAG AA (lihat komentar di `tokens.css`)
- [x] **Satu rezim judul seksi**: h2 memakai Archivo sedikit lebar dengan sentence case di semua halaman; kapital lebar (`.display`) hanya untuk hero dan h1 halaman

## Yang belum dan butuh masukan dari 3DY Group

Urut menurut dampak. Tanpa ini situs tampil publik dengan isi contoh.

| # | Kebutuhan | Berkas | Keadaan sekarang |
|---|---|---|---|
| 1 | **Bidang/kategori usaha** tiap anak perusahaan. NTI (teknologi dan komunikasi) dan MGK (keamanan, komunikasi, jaringan) kini sesuai situsnya; keduanya sama-sama menangani perangkat IT dan rapat, jadi pembagian "Teknologi Informasi" vs "Keamanan" perlu dikonfirmasi. TPS dan WANI masih "Bidang usaha lain" | `data/subsidiaries.ts` | sebagian |
| 2 | **Nama lengkap** PT TPS dan PT WANI (singkatan dari apa) | `data/subsidiaries.ts` | hanya singkatan |
| 3 | **Deskripsi, profil, dan fokus usaha** TPS dan WANI | `data/subsidiaries.ts` | placeholder "belum diisi" (NTI dan MGK sudah) |
| 4 | **Foto** anak perusahaan (persegi, min. 900×900), foto hero, dan foto pengantar | `public/subsidiaries/`, `index.html`, `features/home/statement.tsx` | stok Unsplash |
| 5 | **Kontak resmi**: alamat, email, telepon, jam kerja | `kontak.html` | placeholder |
| 6 | **Endpoint formulir** (Formspree/API) | `.env`, `pages.yml` | belum |
| 7 | **Profil, visi, misi, nilai** yang disetujui | `data/company.ts` | draf dari teks situs lama |
| 8 | Tahun berdiri, jumlah karyawan, kota/cabang, sertifikasi, tonggak perjalanan | `data/company.ts` | kosong (bagian tersembunyi) |
| 9 | **Logo** 3DY Group dan anak perusahaan | `partials/nav.html`, `public/` | hanya teks + titik oranye |
| 10 | ~~Sektor Otomotif~~ **Selesai (4 Des 2026):** pemilik menjelaskan anak perusahaan adalah penyedia peralatan kantor yang mendukung bisnis perusahaan; semua sebutan otomotif dihapus dari hero, judul, meta, footer, dan profil | `index.html`, `partials/`, `data/company.ts` | diperbarui |

## Keputusan penting

| Keputusan | Alasan |
|---|---|
| Situs statis tanpa backend | isi jarang berubah; murah, cepat, tanpa perawatan server |
| Isi di `src/data/`, bukan di komponen | tim non-teknis cukup mengedit satu berkas; jumlah, bagan, filter, footer ikut otomatis |
| GitHub Pages | gratis, memakai repo yang ada, deploy otomatis |
| Carousel dibuat sendiri | kode Arc Gallery asli hanya tersedia dengan akun 21st.dev; membuat akun atas nama pemilik bukan wewenang kami |
| Katalog/keranjang diarsipkan, bukan dihapus | tujuan situs bukan penjualan; bisa dipulihkan dari arsip bila perlu |
| Tidak mengarang fakta | data tidak pasti diberi tanda TODO dan placeholder, bukan diisi tebakan sebagai fakta |
| Tema terang-dominan (6 Des 2026) | riset pembacaan (NN/g) dan pembanding: tidak ada situs peralatan kantor/TI yang gelap penuh; pilihan berbasis risiko, bukan bukti kepercayaan |
| Palet putih dan biru muda, tanpa oranye (6 Des 2026) | permintaan pemilik; biru tua dipakai untuk teks agar kontras tetap lolos |
| Label mono di atas judul dipertahankan | ciri desain referensi yang dipilih; pengecualian dicatat di `.impeccable/config.json` |

## Risiko dan masalah yang diketahui

1. **Isi publik masih contoh** (kontak, deskripsi, foto stok, bidang TPS/WANI). Situs sudah online.
2. **Formulir kontak belum mengirim** apa pun.
3. **SEO artikel dan profil terbatas**: halaman memakai `?slug=` dan dirender lewat JavaScript. Bila SEO penting, perlu satu halaman HTML per artikel saat build.
4. **Foto dari CDN Unsplash**: bergantung pada pihak ketiga dan bisa lambat; ganti dengan foto sendiri di `public/`.
5. **Lisensi komponen**: carousel dan rangkaian helper LiquidText ditulis/disesuaikan di sini, tetapi `liquid-text.tsx` berasal dari kode tempelan pemilik; pastikan lisensinya sesuai untuk penggunaan komersial.
6. **Hero tinta cair** memakai WebGL2: browser tanpa WebGL2 menampilkan teks biasa; berat di perangkat lemah (berhenti saat di luar layar).
7. **Belum ada tes otomatis**; pemeriksaan dilakukan manual di browser dan lewat `npm run build` (type-check).
8. **Belum ada**: halaman Karier, FAQ, kebijakan privasi. `robots.txt` baru berlaku penuh setelah situs pindah ke domain sendiri (di GitHub Pages ia berada di subfolder).
9. **Profil NTI dan MGK** menyebut jaringan dan video conference sebagai layanan **anak perusahaan** (sesuai situs mereka); di tingkat grup kedua bidang itu tetap tidak disebut.

## Langkah berikutnya (usulan)

1. Kumpulkan data pada tabel "Yang belum" nomor 1–5, isi `src/data/`, lalu push.
2. Tentukan kategori peralatan kantor tiap anak perusahaan, lalu sesuaikan daftar bidang usaha (`SECTORS`).
3. Sambungkan formulir kontak (BACKEND.md).
4. Ganti foto stok dengan foto asli; tambahkan logo.
5. Tambahkan halaman **Karier** (jalur pelamar kerja belum ada) dan kontak lengkap di footer.
6. Domain sendiri (3dy-group.com) dan, bila perlu, `BASE_PATH=/` (DEPLOY.md).
7. SEO lanjutan: satu halaman HTML per artikel dan profil saat build.

## Riwayat commit

| Commit | Tanggal | Isi |
|---|---|---|
| `4fab663` | 2026-12-04 | Situs company profile pertama |
| `dacf35a` | 2026-12-04 | Carousel anak perusahaan, hero cair, data 4 anak perusahaan |
| `fd5b12d` | 2026-12-04 | Perkecil carousel, tautan Beranda |
| `d80da8a` | 2026-12-04 | Deploy GitHub Pages (base path, workflow) |
| `272b5e9` | 2026-12-04 | Foto pengantar dan carousel diperkecil |
| `08494a9` | 2026-12-04 | Perapian struktur file dan dokumentasi (Fase 6) |
| *(belum di-commit)* | 2026-12-05 | Critique dan perbaikan, profil NTI dan MGK (Fase 7) |
