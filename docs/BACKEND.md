# Backend

**Situs ini tidak punya backend.** Semua halaman adalah berkas statis yang dibangun sekali lalu disajikan apa adanya (GitHub Pages). Isi situs ada di `src/data/` dan ikut ter-build, jadi tidak ada database, API, atau server yang perlu dirawat.

Satu-satunya hal yang butuh pihak luar adalah **mengirim pesan dari formulir kontak**.

## Keadaan sekarang

- Formulir (`kontak.html`) memvalidasi isian di sisi pengguna, lalu memanggil `submitContact()` di [`src/services/contact.ts`](../src/services/contact.ts).
- Tanpa endpoint, formulir menampilkan *"Formulir belum aktif. Silakan hubungi kami lewat email atau telepon di samping."* dan **tidak mengirim apa pun**. (Sengaja jujur: sebelumnya formulir pura-pura berhasil.)

## Menyambungkan formulir (pilih salah satu)

1. **Layanan formulir siap pakai** (paling cepat): Formspree, Getform, Web3Forms, dan sejenisnya. Daftar, buat form, lalu salin URL endpoint-nya.
2. **API milik sendiri**: server kecil (mis. serverless function di Vercel/Netlify/Cloudflare) yang menerima POST JSON dan meneruskannya ke email.

Format yang dikirim (`POST`, JSON):

```json
{ "name": "...", "company": "...", "email": "...", "topic": "...", "message": "..." }
```

### Langkah

1. Salin `.env.example` menjadi `.env`, isi `VITE_CONTACT_ENDPOINT=<url>` (untuk uji lokal).
2. Untuk situs yang sudah online: di GitHub, **Settings → Secrets and variables → Actions → Variables**, tambah variabel `VITE_CONTACT_ENDPOINT`, lalu tambahkan di `.github/workflows/pages.yml` pada langkah build:
   ```yaml
   env:
     BASE_PATH: /${{ github.event.repository.name }}/
     VITE_CONTACT_ENDPOINT: ${{ vars.VITE_CONTACT_ENDPOINT }}
   ```
3. Push. Formulir otomatis aktif bila endpoint terisi.

> Alamat endpoint ikut tertanam di berkas JavaScript publik. Jangan memakai endpoint yang mengandung rahasia; pilih layanan yang memang dirancang untuk dipakai dari browser.

## Bila nanti butuh backend sungguhan

Contoh: panel admin untuk mengelola artikel dan anak perusahaan, login, atau penyimpanan pesan. Titik sambungnya sudah disiapkan:

- Tambahkan fungsi pengambil data di `src/services/` (mis. `articles.ts`) dan ganti isi `src/data/*.ts` agar membaca dari API/CMS.
- Alternatif tanpa menulis backend: **headless CMS** (Sanity, Strapi, Decap CMS) yang menyimpan isi lalu memicu build ulang.

Selama isi jarang berubah dan yang mengubah adalah pengembang, struktur statis sekarang paling sederhana dan murah.
