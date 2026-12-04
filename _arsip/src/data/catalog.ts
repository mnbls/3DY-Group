// Katalog produk dan paket 3DY Group.
// TODO: semua produk di bawah ini CONTOH untuk kerangka. Cocokkan nama, model, dan
// ketersediaan dengan stok/penawaran sebenarnya sebelum situs dipublikasikan.
// Harga sengaja tidak ditampilkan: pelanggan meminta penawaran.

export type Mode = "beli" | "sewa" | "instalasi"

export const MODES: { id: Mode; label: string; note: string }[] = [
  { id: "beli", label: "Beli", note: "Produk original bergaransi resmi" },
  { id: "sewa", label: "Sewa", note: "Harian, event, atau bulanan" },
  { id: "instalasi", label: "Instalasi", note: "Survei, pemasangan, dan perawatan" },
]

export type Category = {
  id: string
  label: string
  /** Nama ikon lucide (lihat src/components/category-icon.tsx). */
  icon: "cctv" | "server" | "rack" | "network" | "video" | "license" | "office"
  summary: string
}

export const CATEGORIES: Category[] = [
  { id: "cctv", label: "CCTV dan keamanan", icon: "cctv", summary: "Kamera IP, NVR, dan sistem pemantauan untuk kantor, gudang, dan pabrik." },
  { id: "server", label: "Server", icon: "server", summary: "Server rackmount dan tower untuk aplikasi, file, dan virtualisasi." },
  { id: "rak", label: "Rak server", icon: "rack", summary: "Rak wall mount dan standing, lengkap dengan PDU dan manajemen kabel." },
  { id: "jaringan", label: "Jaringan", icon: "network", summary: "Router, switch, dan access point MikroTik, Cisco, dan merek lain." },
  { id: "meeting", label: "Ruang meeting dan video conference", icon: "video", summary: "Video bar, kamera, speakerphone, dan layar interaktif." },
  { id: "lisensi", label: "Lisensi software", icon: "license", summary: "Lisensi Zoom dan software kantor lain, resmi dan terkelola." },
  { id: "kantor", label: "Peralatan kantor", icon: "office", summary: "Laptop, printer, proyektor, dan kebutuhan kantor dari berbagai merek." },
]

export const BRANDS = ["Hikvision", "Dahua", "Dell", "HPE", "MikroTik", "Cisco", "Ubiquiti", "Yealink", "Maxhub", "Logitech", "Poly", "Zoom", "Epson", "Lenovo"]

export type Product = {
  id: string
  name: string
  brand: string
  category: string
  summary: string
  modes: Mode[]
}

export const PRODUCTS: Product[] = [
  { id: "cctv-ip-bullet", name: "Kamera IP bullet 4MP", brand: "Hikvision", category: "cctv", summary: "Kamera outdoor dengan night vision untuk area parkir dan perimeter.", modes: ["beli", "sewa", "instalasi"] },
  { id: "cctv-ip-dome", name: "Kamera IP dome 4MP", brand: "Dahua", category: "cctv", summary: "Kamera indoor untuk lobi, koridor, dan ruang kerja.", modes: ["beli", "sewa", "instalasi"] },
  { id: "cctv-nvr-16", name: "NVR 16 channel", brand: "Hikvision", category: "cctv", summary: "Perekam untuk hingga 16 kamera IP, mendukung beberapa harddisk.", modes: ["beli", "instalasi"] },
  { id: "cctv-ptz", name: "Kamera PTZ outdoor", brand: "Dahua", category: "cctv", summary: "Kamera putar dan zoom untuk area luas seperti gudang dan halaman.", modes: ["beli", "sewa", "instalasi"] },

  { id: "srv-rack-1u", name: "Server rackmount 1U", brand: "Dell", category: "server", summary: "Server ringkas untuk aplikasi bisnis dan layanan internal.", modes: ["beli", "sewa", "instalasi"] },
  { id: "srv-rack-2u", name: "Server rackmount 2U", brand: "HPE", category: "server", summary: "Ruang penyimpanan lebih besar untuk virtualisasi dan database.", modes: ["beli", "sewa", "instalasi"] },
  { id: "srv-tower", name: "Server tower", brand: "Lenovo", category: "server", summary: "Pilihan hemat untuk kantor kecil tanpa ruang server khusus.", modes: ["beli", "instalasi"] },

  { id: "rak-wall-12u", name: "Rak wall mount 12U", brand: "Berbagai merek", category: "rak", summary: "Rak dinding untuk switch, router, dan NVR di kantor kecil.", modes: ["beli", "instalasi"] },
  { id: "rak-standing-42u", name: "Rak standing 42U", brand: "Berbagai merek", category: "rak", summary: "Rak penuh untuk ruang server, lengkap dengan kipas dan PDU.", modes: ["beli", "instalasi"] },

  { id: "net-mikrotik-router", name: "Router MikroTik seri RB", brand: "MikroTik", category: "jaringan", summary: "Router untuk load balance, hotspot, dan manajemen bandwidth.", modes: ["beli", "instalasi"] },
  { id: "net-mikrotik-switch", name: "Switch MikroTik CRS", brand: "MikroTik", category: "jaringan", summary: "Switch terkelola untuk jaringan kantor dan ruang server.", modes: ["beli", "instalasi"] },
  { id: "net-cisco-switch", name: "Switch Cisco Catalyst", brand: "Cisco", category: "jaringan", summary: "Switch enterprise untuk jaringan yang butuh keandalan tinggi.", modes: ["beli", "sewa", "instalasi"] },
  { id: "net-ap", name: "Access point Wi-Fi kantor", brand: "Ubiquiti", category: "jaringan", summary: "Wi-Fi terpusat untuk kantor bertingkat dan area publik.", modes: ["beli", "sewa", "instalasi"] },

  { id: "vc-yealink-bar", name: "Yealink MeetingBar", brand: "Yealink", category: "meeting", summary: "Video bar all-in-one untuk ruang meeting kecil hingga sedang.", modes: ["beli", "sewa", "instalasi"] },
  { id: "vc-logitech-rally", name: "Logitech Rally Bar", brand: "Logitech", category: "meeting", summary: "Video bar untuk ruang meeting sedang, kompatibel Zoom dan Teams.", modes: ["beli", "sewa", "instalasi"] },
  { id: "vc-poly-studio", name: "Poly Studio", brand: "Poly", category: "meeting", summary: "Kamera dan audio terpadu dengan pembingkaian otomatis.", modes: ["beli", "sewa", "instalasi"] },
  { id: "vc-maxhub-panel", name: "Maxhub interactive display", brand: "Maxhub", category: "meeting", summary: "Layar sentuh untuk presentasi, whiteboard digital, dan video call.", modes: ["beli", "sewa", "instalasi"] },
  { id: "vc-speakerphone", name: "Speakerphone konferensi", brand: "Yealink", category: "meeting", summary: "Audio jernih untuk meeting dari meja kerja atau ruang kecil.", modes: ["beli", "sewa"] },

  { id: "lic-zoom-workplace", name: "Lisensi Zoom Workplace", brand: "Zoom", category: "lisensi", summary: "Lisensi meeting untuk pengguna, bulanan atau tahunan.", modes: ["beli"] },
  { id: "lic-zoom-rooms", name: "Lisensi Zoom Rooms", brand: "Zoom", category: "lisensi", summary: "Lisensi per ruang meeting untuk perangkat Zoom Rooms.", modes: ["beli", "instalasi"] },

  { id: "ofc-laptop", name: "Laptop bisnis", brand: "Lenovo", category: "kantor", summary: "Laptop untuk karyawan, bisa dibeli atau disewa per bulan.", modes: ["beli", "sewa"] },
  { id: "ofc-printer", name: "Printer multifungsi", brand: "Epson", category: "kantor", summary: "Cetak, pindai, dan salin untuk kebutuhan kantor harian.", modes: ["beli", "sewa"] },
  { id: "ofc-projector", name: "Proyektor ruang meeting", brand: "Epson", category: "kantor", summary: "Proyektor terang untuk ruang meeting dan pelatihan.", modes: ["beli", "sewa", "instalasi"] },
]

export type Package = {
  id: string
  name: string
  forWho: string
  items: string[]
  /** Kategori katalog yang dibuka saat tombol diklik. */
  category: string
}

export const PACKAGES: Package[] = [
  {
    id: "pkg-meeting",
    name: "Paket ruang meeting",
    forWho: "Ruang 4 sampai 8 orang",
    items: ["Video bar all-in-one", "Layar atau Maxhub", "Lisensi Zoom Rooms", "Instalasi dan pelatihan"],
    category: "meeting",
  },
  {
    id: "pkg-cctv",
    name: "Paket CCTV kantor",
    forWho: "4, 8, atau 16 titik kamera",
    items: ["Kamera IP indoor dan outdoor", "NVR dan harddisk", "Akses lewat ponsel", "Instalasi dan kabel"],
    category: "cctv",
  },
  {
    id: "pkg-server",
    name: "Paket ruang server UMKM",
    forWho: "Kantor 10 sampai 50 orang",
    items: ["Server dan rak", "Router dan switch", "UPS", "Penataan kabel"],
    category: "server",
  },
]
