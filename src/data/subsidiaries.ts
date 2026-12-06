// Anak perusahaan 3DY Group.
// Data ini dipakai di carousel beranda, halaman Anak Perusahaan, profil tiap perusahaan,
// bagan struktur grup di halaman Tentang Kami, dan footer.
//
// Sumber isi:
// - NTI: https://ptnti.com/ (beranda, bagian Tentang Kami, daftar solusi, dan Brand Utama).
// - MGK: https://megagada.co.id/ (beranda, About Us, Contact Us).
//   Isi diringkas dengan kata-kata sendiri; klaim pemasaran dan daftar klien sengaja tidak disalin.
//
// TODO (perlu dilengkapi):
// - `sector`: NTI dan MGK sudah sesuai situsnya. TPS dan WANI belum diketahui sehingga masuk
//   "Bidang usaha lain". Mohon dikonfirmasi lalu diganti.
// - `summary`, `about`, `focus` TPS dan WANI masih placeholder.
// - `photo`: foto sementara dari Unsplash. Ganti dengan foto kantor atau proyek
//   (simpan di public/subsidiaries/, lalu isi "/subsidiaries/nama.jpg"). Kosongkan bila belum ada.
// - Nama lengkap TPS dan WANI belum diketahui.
// - `slug`: dipakai di alamat profil (anak-perusahaan.html?slug=...), huruf kecil dan tanda hubung.

import { url } from "@/lib/url"

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=900&q=80`

export type Sector = {
  id: string
  label: string
  /** Label pendek di chip. */
  short: string
  description: string
}

export const SECTORS: Sector[] = [
  { id: "it", label: "Teknologi Informasi", short: "IT", description: "Solusi dan inovasi teknologi informasi." },
  { id: "security", label: "Keamanan", short: "Keamanan", description: "Sistem keamanan perusahaan, seperti CCTV dan akses kontrol." },
  { id: "other", label: "Bidang usaha lain", short: "Lainnya", description: "Anak perusahaan dengan bidang usaha lain di bawah 3DY Group." },
  // Tambahkan bidang baru di sini, mis. { id: "perabot", label: "Perabot kantor", short: "Perabot", description: "..." }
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
  /** Penanda perusahaan unggulan. Belum dipakai di tampilan mana pun (bagian Sorotan di beranda sudah dihapus). */
  featured?: boolean
}

const PLACEHOLDER_SUMMARY = "Anak perusahaan 3DY Group. Deskripsi singkat akan ditambahkan."
// Ganti dengan profil asli: kapan berdiri, keahlian utama, dan klien yang dilayani.
const PLACEHOLDER_ABOUT = ["Profil lengkap perusahaan ini belum diisi dan akan ditambahkan."]

const RAW_SUBSIDIARIES: Subsidiary[] = [
  {
    slug: "nti-nusantara-tridaya-inovasi",
    name: "PT Nusantara Tridaya Inovasi (NTI)",
    sector: "it",
    summary: "Penyedia solusi teknologi dan komunikasi untuk ruang kerja dan ruang rapat perusahaan.",
    about: [
      "PT Nusantara Tridaya Inovasi (NTI) bergerak di bidang teknologi dan inovasi. NTI menyediakan perangkat dan solusi yang membantu perusahaan bekerja lebih efisien, mempermudah proses bisnis, dan menambah nilai bagi mitranya.",
      "Nilai yang dipegang NTI adalah inovasi, fokus pada pelanggan, keunggulan, integritas, dan kolaborasi. NTI melihat setiap kebutuhan secara menyeluruh, berkomunikasi terbuka dengan klien, dan membangun hubungan jangka panjang lewat layanan dan dukungan purna jual.",
    ],
    focus: ["Solusi audio", "Display dan panel interaktif (IFP)", "Solusi jaringan", "Solusi server", "Solusi video conference"],
    brands: ["Cisco", "Logitech", "Zoom", "Panasonic", "Axis Communications", "Jabra", "APC", "Aruba", "Poly", "Barco"],
    photo: unsplash("photo-1518770660439-4636190af475"),
    website: "https://ptnti.com/",
    location: "Jakarta Barat",
    featured: true,
  },
  {
    slug: "mega-gada-kencana",
    name: "PT Mega Gada Kencana (MGK)",
    sector: "security",
    summary: "Integrator sistem teknologi: komunikasi, jaringan, dan keamanan, dari perencanaan sampai pemeliharaan.",
    about: [
      "PT Mega Gada Kencana (MGK) adalah penyedia solusi teknologi informasi dan komunikasi (ICT) untuk perusahaan. MGK mendampingi klien dari perencanaan, pengadaan perangkat, dan instalasi sampai pemeliharaan.",
      "Solusi MGK mencakup sistem keamanan fisik seperti CCTV dan akses kontrol, keamanan jaringan, komunikasi kantor lewat IP phone dan IP PBX, server, serta perangkat rapat seperti video conference dan panel interaktif.",
    ],
    focus: [
      "Sistem keamanan fisik (CCTV dan akses kontrol)",
      "Keamanan jaringan",
      "IP phone dan IP PBX",
      "Jaringan dan server",
      "Video conference dan panel interaktif (IFP)",
      "Videotron",
    ],
    brands: ["Hikvision", "Honeywell", "Mobotix", "Uniview", "ZKTeco", "Yealink", "Yeastar", "Alcatel", "Fanvil", "Poly", "Cisco", "Aruba", "Fortinet", "Ruijie", "Omada", "Dell", "Lenovo", "Maxhub"],
    photo: unsplash("photo-1557597774-9d273605dfa9"),
    website: "https://megagada.co.id/",
    location: "Jakarta Barat",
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

export const sectorOf = (s: Subsidiary) => SECTORS.find((x) => x.id === s.sector)

/** Profil sudah diisi (bukan teks placeholder). */
export const hasProfile = (s: Subsidiary) => s.summary !== PLACEHOLDER_SUMMARY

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
