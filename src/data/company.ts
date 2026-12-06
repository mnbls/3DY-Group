// Profil 3DY Group untuk halaman Tentang Kami.
// TODO: profil, visi, misi, dan nilai di bawah ini adalah DRAF yang disusun dari teks
// situs lama 3dy-group.com. Tinjau dan sesuaikan dengan pernyataan resmi perusahaan.
// Bagian `milestones` dan `certifications` baru tampil di situs setelah diisi.

export type Milestone = { year: string; text: string }
export type Certification = { name: string; issuer?: string }
export type Stat = { value: string; unit?: string; label: string }

export const COMPANY = {
  name: "3DY Group",
  /**
   * Bagian pengantar di beranda: kalimat besar dua baris (`lead`, lalu `highlight` yang miring dan berwarna aksen)
   * dan satu paragraf (`body`). Pesannya: banyak keahlian berbeda, satu lingkup, satu standar dan prosedur kerja.
   * Teks ini khusus beranda; `profile` di bawah dipakai di halaman Tentang Kami.
   */
  intro: {
    lead: "Keahlian yang berbeda.",
    highlight: "Satu lingkup yang sama.",
    body: "Setiap anak perusahaan 3DY Group menguasai bidangnya masing-masing, dan semuanya bekerja dalam satu lingkup: menyediakan peralatan dan sarana penunjang bisnis kantor. Standar kualitas dan prosedur kerja yang sama berlaku di seluruh grup, sehingga mitra dan klien mendapat layanan yang konsisten dari anak perusahaan mana pun.",
  },
  /** Angka tambahan di beranda, tampil setelah jumlah anak perusahaan dan bidang usaha. */
  extraStats: [] as Stat[],
  // Contoh: { value: "2018", label: "Tahun berdiri" }, { value: "250", unit: "+", label: "Karyawan" }
  tagline: "Perusahaan holding yang menaungi anak-anak perusahaan penyedia peralatan kantor untuk mendukung bisnis perusahaan.",
  profile: [
    "3DY Group adalah perusahaan holding yang menaungi anak-anak perusahaan penyedia peralatan kantor. Melalui anak-anak perusahaannya, grup ini membantu perusahaan memenuhi kebutuhan peralatan kerja yang mendukung kelancaran bisnisnya.",
    "Setiap anak perusahaan dikelola oleh tim yang ahli di bidangnya, sementara 3DY Group memastikan semuanya berjalan dengan standar kualitas yang sama. Dengan layanan yang saling terhubung, mitra dan klien dapat bekerja dengan satu grup untuk berbagai kebutuhan peralatan kantor.",
  ],
  vision: "Menjadi grup perusahaan terpercaya yang menyediakan peralatan kantor untuk mendukung pertumbuhan bisnis perusahaan di Indonesia.",
  mission: [
    "Menghadirkan solusi yang andal dan berkualitas melalui setiap anak perusahaan.",
    "Mengembangkan tenaga ahli yang kompeten dan berintegritas.",
    "Membangun kemitraan jangka panjang dengan klien, prinsipal, dan masyarakat.",
    "Terus berinovasi mengikuti perkembangan teknologi.",
  ],
  values: [
    { title: "Integritas", text: "Bekerja jujur dan transparan dengan klien, mitra, dan sesama tim." },
    { title: "Keahlian", text: "Setiap anak perusahaan dijalankan oleh orang-orang yang menguasai bidangnya." },
    { title: "Kolaborasi", text: "Anak-anak perusahaan saling mendukung untuk solusi yang lebih utuh." },
    { title: "Tumbuh bersama", text: "Membangun hubungan jangka panjang dan berkembang bersama mitra." },
  ],
  milestones: [] as Milestone[],
  // Contoh: { year: "2020", text: "3DY Group resmi berdiri sebagai perusahaan holding." }
  certifications: [] as Certification[],
  // Contoh: { name: "ISO 9001:2015", issuer: "Lembaga sertifikasi" }
}
