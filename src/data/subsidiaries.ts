// Anak perusahaan 3DY Group.
// Data ini dipakai di carousel beranda, halaman Anak Perusahaan, profil tiap perusahaan,
// bagan struktur grup di halaman Tentang Kami, dan footer.
//
// TODO (perlu dilengkapi): hanya NAMA perusahaan yang sudah pasti. Sisanya sementara:
// - `sector`: bidang usaha. NTI dan MGK ditebak dari namanya ("Inovasi", "Garda"), TPS dan WANI
//   belum diketahui sehingga masuk "Bidang usaha lain". Mohon dikonfirmasi lalu diganti.
// - `summary`, `about`, `focus`: deskripsi singkat, profil, dan fokus usaha masih placeholder.
// - `photo`: foto sementara dari Unsplash. Ganti dengan foto kantor atau proyek
//   (simpan di public/subsidiaries/, lalu isi "/subsidiaries/nama.jpg"). Kosongkan bila belum ada.
// - Nama lengkap TPS dan WANI belum diketahui.
// - `slug`: dipakai di alamat profil (anak-perusahaan.html?slug=...), huruf kecil dan tanda hubung.

import { url } from "@/lib/url"

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=1125&q=80`

export type Sector = {
  id: string
  label: string
  /** Label pendek di chip. */
  short: string
  description: string
}

export const SECTORS: Sector[] = [
  { id: "it", label: "Teknologi Informasi", short: "IT", description: "Solusi dan inovasi teknologi informasi." },
  { id: "security", label: "Keamanan", short: "Keamanan", description: "Layanan pengamanan dan sistem keamanan." },
  { id: "other", label: "Bidang usaha lain", short: "Lainnya", description: "Anak perusahaan dengan bidang usaha lain di bawah 3DY Group." },
  // Tambahkan bidang baru di sini, mis. { id: "otomotif", label: "Otomotif", short: "Otomotif", description: "..." }
]

export type Subsidiary = {
  slug: string
  name: string
  /** id dari SECTORS */
  sector: string
  /** Satu kalimat: dipakai di kartu dan carousel. */
  summary: string
  /** Paragraf profil di halaman perusahaan. */
  about: string[]
  /** Fokus usaha / layanan utama (boleh kosong). */
  focus: string[]
  brands?: string[]
  photo?: string
  /** Titik fokus foto, mis. "50% 30%". */
  photoFocus?: string
  website?: string
  location?: string
}

const PLACEHOLDER_SUMMARY = "Anak perusahaan 3DY Group. Deskripsi singkat akan ditambahkan."
const PLACEHOLDER_ABOUT = ["Profil perusahaan akan ditambahkan. Ganti paragraf ini dengan profil asli: kapan berdiri, keahlian utama, dan klien yang dilayani."]

const RAW_SUBSIDIARIES: Subsidiary[] = [
  {
    slug: "nti-nusantara-tridaya-inovasi",
    name: "PT NTI Nusantara Tridaya Inovasi",
    sector: "it",
    summary: PLACEHOLDER_SUMMARY,
    about: PLACEHOLDER_ABOUT,
    focus: [],
    photo: unsplash("photo-1518770660439-4636190af475"),
  },
  {
    slug: "mgk-mega-garda-kencana",
    name: "PT MGK Mega Garda Kencana",
    sector: "security",
    summary: PLACEHOLDER_SUMMARY,
    about: PLACEHOLDER_ABOUT,
    focus: [],
    photo: unsplash("photo-1557597774-9d273605dfa9"),
  },
  {
    slug: "tps",
    name: "PT TPS",
    sector: "other",
    summary: PLACEHOLDER_SUMMARY,
    about: PLACEHOLDER_ABOUT,
    focus: [],
    photo: unsplash("photo-1497366216548-37526070297c"),
  },
  {
    slug: "wani",
    name: "PT WANI",
    sector: "other",
    summary: PLACEHOLDER_SUMMARY,
    about: PLACEHOLDER_ABOUT,
    focus: [],
    photo: unsplash("photo-1477959858617-67f85cf4f1df"),
  },
]

/** Foto lokal (diawali "/") disesuaikan dengan folder dasar situs. */
export const SUBSIDIARIES: Subsidiary[] = RAW_SUBSIDIARIES.map((s) =>
  s.photo && s.photo.startsWith("/") ? { ...s, photo: url(s.photo) } : s,
)

export const subsidiaryUrl = (s: Subsidiary) => url(`anak-perusahaan.html?slug=${s.slug}`)
export const sectorUrl = (id: string) => url(`anak-perusahaan.html?bidang=${id}`)
export const sectorOf = (s: Subsidiary) => SECTORS.find((x) => x.id === s.sector)

/** Bidang yang benar-benar punya anak perusahaan, urut sesuai SECTORS. */
export const activeSectors = () => SECTORS.filter((x) => SUBSIDIARIES.some((s) => s.sector === x.id))

/** "A, B, dan C" */
export function joinList(items: string[]) {
  if (items.length <= 1) return items.join("")
  return items.slice(0, -1).join(", ") + ", dan " + items[items.length - 1]
}

export const initials = (name: string) =>
  name
    .replace(/^(PT|CV)\.?\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
