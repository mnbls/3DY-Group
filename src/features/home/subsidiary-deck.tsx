import { SUBSIDIARIES, hasProfile, initials, sectorOf } from "@/data/subsidiaries"
import CardDeckCarousel from "@/components/ui/card-deck-carousel"
import { routes } from "@/lib/routes"

/**
 * Anak perusahaan di beranda sebagai setumpuk kartu foto: seret kartu teratas, atau pakai tombol dan tombol panah.
 * Hanya perusahaan yang profilnya sudah diisi; yang lain tetap tampil di halaman Anak Perusahaan.
 */
export function SubsidiaryDeck() {
  const filled = SUBSIDIARIES.filter(hasProfile)
  if (filled.length === 0) return null

  return (
    <div className="deck">
      <CardDeckCarousel
        ariaLabel="Anak perusahaan 3DY Group"
        aspect="16 / 9"
        cardWidth="min(88vw, 680px)"
        scatter={4}
        slides={filled.map((s) => ({
          image: s.photo,
          imageFocus: s.photoFocus,
          title: s.name,
          caption: sectorOf(s)?.label,
          mark: initials(s.name),
        }))}
      />
      <a className="btn" href={routes.subsidiaries}>
        Lihat semua anak perusahaan
      </a>
    </div>
  )
}