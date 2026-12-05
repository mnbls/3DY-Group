import { url } from "./url"

/**
 * Semua alamat halaman situs, dipusatkan di sini. Tautan di komponen React memakai `routes`,
 * jadi bila nama berkas atau struktur halaman berubah, cukup diubah di satu tempat.
 * (Tautan di partials/*.html dan *.html ditulis manual; pastikan tetap sinkron.)
 */
export const routes = {
  home: url(""),
  about: url("tentang.html"),
  aboutStructure: url("tentang.html#struktur"),
  subsidiaries: url("anak-perusahaan.html"),
  subsidiary: (slug: string) => url(`anak-perusahaan.html?slug=${slug}`),
  sector: (id: string) => url(`anak-perusahaan.html?bidang=${id}`),
  articles: url("artikel.html"),
  article: (slug: string) => url(`artikel.html?slug=${slug}`),
  contact: url("kontak.html"),
  /** Kontak dengan keperluan terpilih, mis. contactAbout("Nama PT") untuk pertanyaan ke anak perusahaan. */
  contactAbout: (company: string) => url(`kontak.html?topik=anak&perusahaan=${encodeURIComponent(company)}`),
}
