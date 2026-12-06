import { SUBSIDIARIES, hasProfile } from "@/data/subsidiaries"
import { CompanyCard } from "@/features/subsidiaries/company-card"

/**
 * Kartu statis anak perusahaan di beranda: terbaca tanpa geser atau kursor khusus.
 * Hanya perusahaan yang profilnya sudah diisi; yang lain tetap tampil di halaman Anak Perusahaan.
 * Carousel melengkung (features/home/subsidiaries-carousel.tsx) disimpan untuk dipakai lagi
 * sebagai tampilan sekunder setelah semua profil terisi.
 */
export function SubsidiaryCards() {
  const filled = SUBSIDIARIES.filter(hasProfile)
  if (filled.length === 0) return null
  return (
    <div className="company-grid company-grid--home">
      {filled.map((s) => (
        <CompanyCard key={s.slug} s={s} />
      ))}
    </div>
  )
}
