// Bidang usaha dan anak perusahaan 3DY Group.
// Data ini dipakai di galeri beranda, halaman Anak Perusahaan, profil tiap perusahaan,
// struktur grup di halaman Tentang Kami, dan formulir kontak.
//
// TODO: semua anak perusahaan di bawah ini masih CONTOH. Ganti dengan data asli:
// - tambah/hapus objek sesuai jumlah anak perusahaan
// - `slug`: dipakai di alamat profil (anak-perusahaan.html?slug=...), huruf kecil dan tanda hubung
// - `photo`: foto kantor/proyek (simpan di public/subsidiaries/, lalu isi "/subsidiaries/nama.jpg").
//   Kosongkan bila belum ada: inisial nama perusahaan akan tampil sebagai gantinya.
// - `brands`: merek yang ditangani. Jangan menulis "authorized partner" kecuali memang resmi.

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&h=960&q=80`

export type Sector = {
  id: string
  label: string
  /** Label pendek di chip kartu galeri. */
  short: string
  description: string
}

export const SECTORS: Sector[] = [
  { id: "security", label: "Surveillance & Security", short: "Security", description: "Sistem CCTV, pemantauan terpusat, dan kontrol akses." },
  { id: "datacenter", label: "Data Center & Server", short: "Data Center", description: "Server, rak server, dan infrastruktur penyimpanan data." },
  { id: "network", label: "Jaringan", short: "Jaringan", description: "Infrastruktur jaringan kantor dan gedung." },
  { id: "collab", label: "Kolaborasi & Video Conference", short: "Kolaborasi", description: "Ruang meeting, video conference, dan lisensi platform rapat." },
  { id: "office", label: "Perangkat Kantor", short: "Perangkat Kantor", description: "Pengadaan peralatan kerja dari berbagai merek." },
  { id: "auto", label: "Automotive", short: "Automotive", description: "Perawatan dan perbaikan kendaraan." },
]

export type Subsidiary = {
  slug: string
  name: string
  /** id dari SECTORS */
  sector: string
  /** Satu kalimat: dipakai di kartu dan galeri. */
  summary: string
  /** Paragraf profil di halaman perusahaan. */
  about: string[]
  /** Fokus usaha / layanan utama. */
  focus: string[]
  brands?: string[]
  photo?: string
  /** Titik fokus foto, mis. "50% 30%". */
  photoFocus?: string
  website?: string
  location?: string
}

export const SUBSIDIARIES: Subsidiary[] = [
  {
    slug: "contoh-keamanan-terpadu",
    name: "PT Contoh Keamanan Terpadu",
    sector: "security",
    summary: "Menyediakan sistem CCTV dan keamanan terintegrasi untuk kantor, gudang, dan kawasan industri.",
    about: [
      "Profil singkat perusahaan: kapan berdiri, keahlian utama, dan jenis klien yang dilayani. Ganti paragraf contoh ini dengan profil asli.",
      "Paragraf kedua dapat berisi pencapaian, cakupan wilayah layanan, atau nilai yang membedakan perusahaan ini.",
    ],
    focus: ["CCTV dan IP camera", "Pemantauan terpusat", "Kontrol akses dan alarm"],
    photo: unsplash("photo-1557597774-9d273605dfa9"),
  },
  {
    slug: "contoh-data-nusantara",
    name: "PT Contoh Data Nusantara",
    sector: "datacenter",
    summary: "Membangun dan mengelola infrastruktur server dan data center untuk kebutuhan bisnis.",
    about: [
      "Profil singkat perusahaan: kapan berdiri, keahlian utama, dan jenis klien yang dilayani. Ganti paragraf contoh ini dengan profil asli.",
    ],
    focus: ["Server rackmount dan tower", "Rak server dan manajemen kabel", "Desain ruang server"],
    photo: unsplash("photo-1558494949-ef010cbdcc31"),
  },
  {
    slug: "contoh-jaringan-prima",
    name: "PT Contoh Jaringan Prima",
    sector: "network",
    summary: "Merancang dan memasang jaringan kantor yang stabil, dari router hingga Wi-Fi gedung.",
    about: [
      "Profil singkat perusahaan: kapan berdiri, keahlian utama, dan jenis klien yang dilayani. Ganti paragraf contoh ini dengan profil asli.",
    ],
    focus: ["Router dan switch", "Wi-Fi kantor dan gedung", "Kabel terstruktur"],
    brands: ["MikroTik", "Cisco"],
    photo: unsplash("photo-1544197150-b99a580bb7a8"),
  },
  {
    slug: "contoh-kolaborasi-digital",
    name: "PT Contoh Kolaborasi Digital",
    sector: "collab",
    summary: "Menghadirkan perangkat ruang meeting dan video conference beserta lisensi platformnya.",
    about: [
      "Profil singkat perusahaan: kapan berdiri, keahlian utama, dan jenis klien yang dilayani. Ganti paragraf contoh ini dengan profil asli.",
    ],
    focus: ["Perangkat video conference", "Layar interaktif ruang meeting", "Lisensi Zoom"],
    brands: ["Zoom", "Yealink", "Maxhub", "Logitech", "Poly"],
    photo: unsplash("photo-1517245386807-bb43f82c33c4"),
  },
  {
    slug: "contoh-sarana-kantor",
    name: "PT Contoh Sarana Kantor",
    sector: "office",
    summary: "Memenuhi kebutuhan peralatan kantor dari berbagai merek dalam satu pintu.",
    about: [
      "Profil singkat perusahaan: kapan berdiri, keahlian utama, dan jenis klien yang dilayani. Ganti paragraf contoh ini dengan profil asli.",
    ],
    focus: ["Laptop dan komputer", "Printer dan proyektor", "Perlengkapan kerja kantor"],
    photo: unsplash("photo-1497215728101-856f4ea42174"),
  },
  {
    slug: "contoh-otomotif-prima",
    name: "PT Contoh Otomotif Prima",
    sector: "auto",
    summary: "Layanan perawatan dan perbaikan kendaraan dengan tenaga ahli dan peralatan modern.",
    about: [
      "Profil singkat perusahaan: kapan berdiri, keahlian utama, dan jenis klien yang dilayani. Ganti paragraf contoh ini dengan profil asli.",
    ],
    focus: ["Servis berkala", "Perbaikan dan overhaul", "Perawatan armada"],
    photo: unsplash("photo-1486262715619-67b85e0b08d3"),
  },
]

export const subsidiaryUrl = (s: Subsidiary) => `/anak-perusahaan.html?slug=${s.slug}`
export const sectorUrl = (id: string) => `/anak-perusahaan.html?bidang=${id}`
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
