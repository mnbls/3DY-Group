// Profil 3DY Group untuk halaman Tentang Kami.
// TODO: profil, visi, misi, dan nilai di bawah ini adalah DRAF yang disusun dari teks
// situs lama 3dy-group.com. Tinjau dan sesuaikan dengan pernyataan resmi perusahaan.
// Bagian `milestones` dan `certifications` baru tampil di situs setelah diisi.

export type Milestone = { year: string; text: string }
export type Certification = { name: string; issuer?: string }
export type Stat = { value: string; unit?: string; label: string }

export const COMPANY = {
  name: "3DY Group",
  /** Kalimat besar di beranda; `highlight` tampil miring dan beraksen oranye. */
  intro: {
    before: "3DY Group menaungi perusahaan-perusahaan yang ",
    highlight: "menghubungkan teknologi dan layanan",
    after: " untuk mendorong pertumbuhan bisnis.",
  },
  /** Angka tambahan di beranda, tampil setelah jumlah anak perusahaan dan bidang usaha. */
  extraStats: [] as Stat[],
  // Contoh: { value: "2018", label: "Tahun berdiri" }, { value: "250", unit: "+", label: "Karyawan" }
  tagline: "Perusahaan holding yang menaungi anak-anak perusahaan di bidang teknologi, keamanan, dan otomotif.",
  profile: [
    "3DY Group adalah perusahaan holding yang berkomitmen menghadirkan solusi inovatif dan berkualitas tinggi di berbagai sektor industri. Melalui anak-anak perusahaannya, grup ini bergerak di bidang keamanan dan surveillance, data center, jaringan, kolaborasi dan video conference, pengadaan perangkat kantor, hingga otomotif.",
    "Setiap anak perusahaan dikelola oleh tim yang ahli di bidangnya, sementara 3DY Group memastikan semuanya berjalan dengan standar kualitas yang sama. Dengan layanan yang saling terhubung, mitra dan klien dapat bekerja dengan satu grup untuk berbagai kebutuhan bisnis.",
  ],
  vision: "Menjadi grup perusahaan terpercaya yang menghubungkan teknologi dan layanan untuk mendorong pertumbuhan bisnis di Indonesia.",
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
