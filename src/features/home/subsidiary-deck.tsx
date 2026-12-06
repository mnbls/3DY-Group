import * as React from "react"
import { SUBSIDIARIES, hasProfile, initials, sectorOf } from "@/data/subsidiaries"
import CardDeckCarousel from "@/components/ui/card-deck-carousel"
import { routes } from "@/lib/routes"

/**
 * Anak perusahaan di beranda sebagai setumpuk kartu foto: seret kartu teratas, atau pakai tombol dan tombol panah.
 * Hanya perusahaan yang profilnya sudah diisi; yang lain tetap tampil di halaman Anak Perusahaan.
 */
export function SubsidiaryDeck() {
  const filled = SUBSIDIARIES.filter(hasProfile)
  const [top, setTop] = React.useState(0)
  if (filled.length === 0) return null
  const current = filled[Math.min(top, filled.length - 1)]

  return (
    <div className="deck">
      <CardDeckCarousel
        ariaLabel="Anak perusahaan 3DY Group"
        onChange={setTop}
        slides={filled.map((s) => ({
          image: s.photo,
          imageFocus: s.photoFocus,
          title: s.name,
          caption: sectorOf(s)?.label,
          mark: initials(s.name),
        }))}
      />
      <p className="deck__summary">{current.summary}</p>
      <a className="btn" href={routes.subsidiary(current.slug)}>
        Lihat profil<span className="sr-only"> {current.name}</span>
      </a>
    </div>
  )
}
