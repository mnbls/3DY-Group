import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero"

// Pertanyaan tampil di wajah gelap, jawaban di wajah terang; keduanya berganti tiap ayunan.
// Hanya ajakan dan perkenalan: tidak ada klaim tentang layanan, angka, atau klien.
// Berbeda dari judul blok ajakan di bawahnya supaya tidak terbaca dua kali.
const QUESTIONS = ["PUNYA PERTANYAAN\nTENTANG KAMI?", "INGIN MENGENAL\nANAK PERUSAHAAN\nKAMI?"]
const ANSWERS = ["HUBUNGI\nKAMI.", "MARI\nBERKENALAN."]

/**
 * Hiasan di atas ajakan penutup beranda: label 3DY berayun dan membalik halaman antara pertanyaan dan jawaban.
 * Ajakan yang sebenarnya (judul dan tombol) adalah blok statis .cta-big di index.html, jadi komponen ini
 * disembunyikan dari pembaca layar dan urutan tab.
 */
export function CtaPendulum() {
  return (
    <PendulumWipeHero
      decorative
      height="clamp(380px, 62svh, 560px)"
      questions={QUESTIONS}
      answers={ANSWERS}
      srTitle="Ingin bekerja sama dengan 3DY Group?"
    />
  )
}
