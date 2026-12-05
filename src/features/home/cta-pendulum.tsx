import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero"
import { routes } from "@/lib/routes"

// Pertanyaan tampil di wajah gelap, jawaban di wajah terang; keduanya berganti tiap ayunan.
// Hanya ajakan dan perkenalan: tidak ada klaim tentang layanan, angka, atau klien.
const QUESTIONS = ["INGIN BEKERJA\nSAMA DENGAN\n3DY GROUP?", "PUNYA PERTANYAAN\nTENTANG KAMI?"]
const ANSWERS = ["MARI\nBERKENALAN.", "HUBUNGI\nKAMI."]

/** Ajakan di akhir beranda: label 3DY berayun dan membalik halaman antara pertanyaan dan jawaban. */
export function CtaPendulum() {
  return (
    <PendulumWipeHero
      height="clamp(560px, 86svh, 800px)"
      questions={QUESTIONS}
      answers={ANSWERS}
      srTitle="Ingin bekerja sama dengan 3DY Group?"
      tagline="Untuk informasi umum, kerja sama, media, atau pertanyaan tentang salah satu anak perusahaan kami."
      ctaLabel="Hubungi kami"
      ctaHref={routes.contact}
      secondaryLabel="Lihat struktur grup"
      secondaryHref={routes.aboutStructure}
    />
  )
}
