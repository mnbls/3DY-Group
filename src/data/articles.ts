// Artikel blog 3DY Group.
// Tambah artikel baru dengan menambahkan objek ke ARTICLES (paling baru di atas).
// Isi `body` berupa blok: paragraf, subjudul, daftar, atau kotak catatan.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string }

export type Article = {
  slug: string
  title: string
  excerpt: string
  category: string
  /** Format YYYY-MM-DD */
  date: string
  readMinutes: number
  /** id bidang usaha (lihat SECTORS di subsidiaries.ts) yang terkait, untuk tautan di akhir artikel. */
  relatedSector?: string
  body: Block[]
}

export const ARTICLES: Article[] = [
  {
    slug: "memilih-perangkat-video-conference-sesuai-ukuran-ruang",
    title: "Cara memilih perangkat video conference sesuai ukuran ruang meeting",
    excerpt: "Video bar, kamera PTZ, atau layar interaktif? Pilihan yang tepat bergantung pada ukuran ruangan, jumlah peserta, dan platform yang Anda pakai.",
    category: "Ruang meeting",
    date: "2026-11-24",
    readMinutes: 5,
    relatedSector: "collab",
    body: [
      { type: "p", text: "Banyak kantor membeli perangkat video conference berdasarkan merek atau harga, lalu kecewa karena suara bergema atau peserta di ujung meja tidak terlihat. Kuncinya ada pada ukuran ruangan. Perangkat yang sempurna untuk ruang empat orang bisa terasa kurang di ruang dua belas orang." },
      { type: "h2", text: "1. Ruang kecil (huddle room): 2 sampai 4 orang" },
      { type: "p", text: "Untuk ruang kecil, video bar all-in-one biasanya sudah cukup. Kamera, mikrofon, dan speaker ada dalam satu perangkat yang dipasang di bawah atau di atas layar. Pemasangannya cepat dan kabelnya sedikit." },
      { type: "ul", items: ["Pilih kamera dengan sudut pandang lebar agar semua peserta masuk bingkai meski duduk dekat layar.", "Layar 50 sampai 55 inci umumnya sudah nyaman untuk jarak duduk yang dekat.", "Speakerphone di meja bisa jadi alternatif hemat untuk meeting yang lebih banyak audio."] },
      { type: "h2", text: "2. Ruang sedang: 4 sampai 8 orang" },
      { type: "p", text: "Di ruang sedang, tantangan utamanya adalah suara peserta yang duduk jauh dari perangkat. Video bar kelas menengah dengan pembingkaian otomatis (auto framing) membantu kamera mengikuti siapa yang hadir, sementara mikrofon tambahan di meja menjaga suara tetap jelas." },
      { type: "ul", items: ["Tambahkan mikrofon meja jika panjang meja lebih dari sekitar 3 meter.", "Layar 65 inci atau layar interaktif memudahkan presentasi dan whiteboard digital.", "Pastikan perangkat tersertifikasi untuk platform yang Anda gunakan, misalnya Zoom Rooms atau Microsoft Teams Rooms."] },
      { type: "h2", text: "3. Ruang besar dan boardroom: lebih dari 8 orang" },
      { type: "p", text: "Ruang besar biasanya butuh sistem terpisah: kamera PTZ yang bisa diarahkan dan di-zoom, mikrofon plafon atau mikrofon meja di beberapa titik, serta prosesor audio untuk mengurangi gema. Dua layar sering dipakai, satu untuk wajah peserta jarak jauh dan satu untuk materi presentasi." },
      { type: "note", text: "Akustik ruangan sama pentingnya dengan perangkat. Dinding kaca dan lantai keras membuat suara memantul. Karpet, panel akustik, atau tirai bisa memperbaiki kualitas suara secara signifikan." },
      { type: "h2", text: "4. Jangan lupa lisensi dan platform" },
      { type: "p", text: "Perangkat ruang meeting modern biasanya berjalan dalam mode khusus platform, seperti Zoom Rooms atau Microsoft Teams Rooms. Mode ini membutuhkan lisensi per ruangan, terpisah dari lisensi pengguna biasa. Pastikan lisensi sudah masuk anggaran sejak awal agar ruangan bisa langsung dipakai." },
      { type: "h2", text: "Ringkasan" },
      { type: "ul", items: ["Ruang kecil: video bar all-in-one, layar 50 sampai 55 inci.", "Ruang sedang: video bar dengan auto framing, mikrofon tambahan, layar 65 inci atau interaktif.", "Ruang besar: kamera PTZ, mikrofon plafon atau multi-titik, prosesor audio, dua layar.", "Semua ukuran: cek sertifikasi platform dan siapkan lisensi ruangan."] },
      { type: "p", text: "Di 3DY Group, bidang kolaborasi dan video conference ditangani oleh anak perusahaan yang berpengalaman dengan perangkat Yealink, Logitech, Poly, dan Maxhub, serta lisensi Zoom." },
    ],
  },
  {
    slug: "menghitung-kapasitas-harddisk-nvr-cctv",
    title: "Menghitung kapasitas harddisk NVR untuk rekaman CCTV 30 hari",
    excerpt: "Berapa terabyte yang dibutuhkan untuk menyimpan rekaman 8 kamera selama sebulan? Ini cara menghitungnya, lengkap dengan contoh.",
    category: "CCTV",
    date: "2026-11-17",
    readMinutes: 4,
    relatedSector: "security",
    body: [
      { type: "p", text: "Salah satu pertanyaan paling sering dari pelanggan CCTV: berapa lama rekaman bisa disimpan? Jawabannya bergantung pada tiga hal, yaitu bitrate kamera, jumlah kamera, dan berapa hari rekaman yang ingin disimpan." },
      { type: "h2", text: "Rumus dasar" },
      { type: "p", text: "Kapasitas per kamera per hari (GB) = bitrate (Mbps) × 86.400 detik ÷ 8 ÷ 1.000. Pembagian 8 mengubah megabit menjadi megabyte, dan pembagian 1.000 mengubah megabyte menjadi gigabyte." },
      { type: "h2", text: "Contoh perhitungan" },
      { type: "p", text: "Misalnya kantor Anda memakai 8 kamera dengan bitrate rata-rata 4 Mbps, merekam terus-menerus 24 jam, dan ingin menyimpan rekaman 30 hari." },
      { type: "ul", items: ["Per kamera per hari: 4 × 86.400 ÷ 8 ÷ 1.000 = 43,2 GB.", "Per kamera selama 30 hari: 43,2 × 30 = 1.296 GB, sekitar 1,3 TB.", "Untuk 8 kamera: 1,3 TB × 8 = sekitar 10,4 TB."] },
      { type: "p", text: "Artinya, Anda butuh harddisk total sekitar 10 sampai 12 TB, misalnya dua harddisk 6 TB, ditambah sedikit cadangan." },
      { type: "note", text: "Bitrate setiap kamera berbeda, tergantung resolusi, kompresi (H.264 atau H.265), frame rate, dan seberapa ramai gambarnya. Cek bitrate aktual di pengaturan kamera atau NVR untuk angka yang lebih akurat." },
      { type: "h2", text: "Cara menghemat kapasitas" },
      { type: "ul", items: ["Gunakan kompresi H.265 jika kamera dan NVR mendukungnya. Ukuran rekaman biasanya jauh lebih kecil dibanding H.264 pada kualitas serupa.", "Aktifkan rekaman berbasis gerakan (motion) untuk area yang jarang ada aktivitas, seperti gudang di malam hari.", "Turunkan frame rate untuk kamera yang tidak memantau gerakan cepat.", "Gunakan harddisk khusus surveillance yang dirancang untuk menulis terus-menerus 24 jam."] },
      { type: "h2", text: "Ringkasan" },
      { type: "p", text: "Hitung dari bitrate, kalikan dengan jumlah kamera dan hari, lalu tambahkan cadangan agar rekaman tidak terhapus lebih cepat dari yang direncanakan." },
    ],
  },
  {
    slug: "sewa-atau-beli-peralatan-it-kantor",
    title: "Sewa atau beli peralatan IT kantor? Panduan memilih yang paling hemat",
    excerpt: "Membeli tidak selalu lebih murah, dan menyewa tidak selalu lebih fleksibel. Berikut cara menimbang keduanya untuk laptop, server, CCTV, dan perangkat meeting.",
    category: "Pengadaan",
    date: "2026-11-10",
    readMinutes: 5,
    relatedSector: "office",
    body: [
      { type: "p", text: "Saat menyiapkan kantor baru, proyek sementara, atau event, pertanyaan yang sama selalu muncul: lebih baik sewa atau beli? Tidak ada jawaban tunggal. Yang menentukan adalah berapa lama perangkat dipakai, seberapa cepat teknologinya berubah, dan bagaimana arus kas perusahaan Anda." },
      { type: "h2", text: "Kapan sebaiknya menyewa" },
      { type: "ul", items: ["Kebutuhan jangka pendek: event, pameran, pelatihan, atau proyek beberapa bulan.", "Karyawan kontrak atau tim proyek yang jumlahnya naik-turun.", "Anda ingin mencoba perangkat dulu sebelum membeli dalam jumlah besar.", "Anda ingin biaya bulanan yang tetap tanpa pengeluaran modal besar di awal."] },
      { type: "h2", text: "Kapan sebaiknya membeli" },
      { type: "ul", items: ["Perangkat dipakai terus-menerus selama bertahun-tahun, seperti server dan rak server.", "Infrastruktur yang terpasang permanen, seperti kabel jaringan dan CCTV gedung sendiri.", "Data sensitif yang harus selalu berada di perangkat milik perusahaan.", "Perangkat yang jarang berubah teknologinya dalam beberapa tahun."] },
      { type: "h2", text: "Cara menghitung sederhana" },
      { type: "p", text: "Bandingkan total biaya sewa selama periode pemakaian dengan harga beli ditambah biaya perawatan, perbaikan, dan nilai sisa perangkat di akhir periode. Jika total sewa jauh di bawah biaya kepemilikan, sewa lebih masuk akal. Jika periode pemakaian panjang, biasanya membeli menjadi lebih hemat." },
      { type: "note", text: "Jangan lupa biaya tersembunyi saat membeli: waktu tim IT untuk perawatan, perangkat cadangan saat ada yang rusak, dan biaya pembuangan atau penggantian di akhir masa pakai." },
      { type: "h2", text: "Pola yang umum dipakai" },
      { type: "ul", items: ["Server, rak, jaringan, dan CCTV permanen: beli, lalu ambil kontrak perawatan.", "Laptop dan printer untuk tim proyek: sewa bulanan.", "Perangkat video conference untuk event: sewa harian lengkap dengan teknisi.", "Ruang meeting permanen: beli perangkat, lisensi diperpanjang tahunan."] },
      { type: "p", text: "Pada akhirnya, keputusan sewa atau beli adalah soal lama pemakaian dan arus kas. Menghitungnya sejak awal membantu perusahaan menghindari biaya yang tidak perlu." },
    ],
  },
]

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
}
