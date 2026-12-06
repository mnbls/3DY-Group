# Mengisi dan mengubah isi situs

Seluruh isi ada di `src/data/`. Setelah mengubah, simpan: situs di `npm run dev` ikut berubah, dan bila di-push ke `main`, GitHub Pages memperbaruinya otomatis.

## Anak perusahaan — `src/data/subsidiaries.ts`

Satu objek per perusahaan di `RAW_SUBSIDIARIES`:

```ts
{
  slug: "nti-nusantara-tridaya-inovasi",   // alamat profil, huruf kecil dan tanda hubung, harus unik
  name: "PT NTI Nusantara Tridaya Inovasi",
  sector: "it",                            // id dari SECTORS di berkas yang sama
  summary: "Satu kalimat tentang perusahaan.",
  about: ["Paragraf profil 1.", "Paragraf profil 2."],
  focus: ["Layanan utama 1", "Layanan utama 2"],   // boleh []
  brands: ["MikroTik"],                    // opsional
  photo: "/subsidiaries/nti.jpg",          // lihat Foto di bawah; kosongkan bila belum ada
  website: "https://...",                  // opsional
  location: "Jakarta",                     // opsional
}
```

- **Bidang usaha** didefinisikan di `SECTORS` (di berkas yang sama). Tambah bidang baru di sana. Bidang yang tidak punya perusahaan otomatis tidak ditampilkan.
- Jumlah anak perusahaan, jumlah bidang, bagan struktur, filter, footer, dan carousel **ikut berubah otomatis**.
- **Foto lokal:** taruh berkas di `public/subsidiaries/`, tulis `photo: "/subsidiaries/nama.jpg"`. Ukuran ideal persegi (1:1), minimal 900×900. Tanpa foto, inisial nama perusahaan yang tampil.

## Profil grup — `src/data/company.ts`

| Field | Dipakai di |
|---|---|
| `intro` | kalimat besar di beranda (`highlight` tampil miring beraksen) |
| `tagline`, `profile` | halaman Tentang dan beranda |
| `vision`, `mission` | Tentang, dan kutipan di beranda |
| `values` | beranda dan Tentang |
| `extraStats` | angka tambahan di beranda, mis. `{ value: "2018", label: "Tahun berdiri" }` |
| `milestones` | bagian "Perjalanan kami" di Tentang (tampil bila tidak kosong) |
| `certifications` | bagian "Legalitas dan sertifikasi" (tampil bila tidak kosong) |

Teks profil, visi, misi, dan nilai saat ini **draf** dan perlu ditinjau.

## Artikel — `src/data/articles.ts`

Tambah objek di **awal** daftar `ARTICLES` (terbaru di atas). `body` berisi blok: `p` (paragraf), `h2` (subjudul), `ul` (daftar), `note` (kotak catatan). `slug` harus unik. `relatedSector` (opsional) = id bidang usaha untuk tautan di akhir artikel.

## Kontak, teks hero, dan teks tetap

- **Info kantor** (alamat, email, telepon, jam kerja): langsung di `kontak.html` (cari komentar `TODO`).
- **Teks hero** dan tautan beranda: `index.html`. Judul 3DY GROUP ada di `src/features/home/hero-liquid.tsx`.
- **Teks bagian pengantar beranda** ("Keahlian yang berbeda. Satu lingkup yang sama." dan paragrafnya): `intro` di `src/data/company.ts`.
- **Foto hero dan foto pengantar** (sementara dari Unsplash): `index.html` dan `src/features/home/statement.tsx`.
- **Navbar dan footer:** `partials/nav.html` dan `partials/footer.html`.
- **Judul dan deskripsi SEO** tiap halaman: bagian `<title>` dan `<meta name="description">` di berkas HTML-nya.

## Warna dan huruf

`src/styles/tokens.css`: warna (`--accent` = oranye), ukuran, dan font. Font dimuat dari Google Fonts lewat `partials/head.html`.
