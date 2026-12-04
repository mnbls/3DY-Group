# Deploy

Situs dipublikasikan otomatis ke **GitHub Pages** setiap push ke branch `main`.

- Alamat: https://mnbls.github.io/3DY-Group/
- Workflow: [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) (install → build → unggah → deploy)
- Pemantauan: tab **Actions** di repo. Bila gagal, buka log langkahnya.

## Pengaturan sekali di awal

Settings → Pages → Build and deployment → **Source: GitHub Actions**. (Sudah aktif.)

## Folder dasar (base path)

GitHub Pages menyajikan situs di `/3DY-Group/`, bukan di akar. Karena itu:

- Workflow memberi `BASE_PATH=/3DY-Group/` saat build. Lokal tanpa variabel itu memakai `/`.
- Tautan di HTML otomatis diawali folder dasar (plugin di `vite.config.ts`); tautan di React memakai `routes` (`src/lib/routes.ts`).
- Menguji build seperti di Pages: `BASE_PATH=/3DY-Group/ npm run build`, lalu sajikan `dist/` dari dalam folder `3DY-Group/`.
  (Di Git Bash Windows tambahkan `MSYS_NO_PATHCONV=1` di depan perintah.)

## Memakai domain sendiri (mis. 3dy-group.com)

1. Settings → Pages → **Custom domain**, isi domain, ikuti petunjuk DNS di halaman itu.
2. **Ubah `BASE_PATH` menjadi `/`** di `.github/workflows/pages.yml`, karena dengan domain sendiri situs berada di akar:
   ```yaml
   env:
     BASE_PATH: /
   ```
3. Push. Aktifkan *Enforce HTTPS* setelah sertifikat siap.

## Hosting lain

Hasil `npm run build` (folder `dist/`) adalah berkas statis biasa. Bisa diunggah ke Netlify, Vercel, Cloudflare Pages, atau hosting biasa. Atur `BASE_PATH` sesuai lokasi (kosongkan/`/` bila di akar domain).

## Catatan

- **SEO:** halaman artikel dan profil anak perusahaan memakai `?slug=` dan diisi lewat JavaScript, jadi mesin pencari menganggapnya satu halaman per berkas. Bila SEO per artikel jadi prioritas, perlu menghasilkan satu halaman HTML per artikel saat build.
- Belum ada `sitemap.xml`, `robots.txt`, dan gambar pratinjau (Open Graph) untuk media sosial.
