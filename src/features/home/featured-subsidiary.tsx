import type { ReactNode } from "react"
import { ExternalLink } from "lucide-react"
import { SUBSIDIARIES, joinList, sectorOf } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"
import { SubsidiaryPhoto } from "@/features/subsidiaries/subsidiary-photo"

type Fact = { label: string; value: ReactNode }

/**
 * Sorotan satu anak perusahaan di beranda, dengan tabel fakta.
 * Perusahaan yang disorot ditandai `featured: true` di src/data/subsidiaries.ts.
 * Hanya fakta yang sudah diisi yang tampil; bila tidak ada yang ditandai, bagian ini tidak tampil.
 */
export function FeaturedSubsidiary() {
  const s = SUBSIDIARIES.find((x) => x.featured)
  if (!s) return null
  const sector = sectorOf(s)

  const facts: Fact[] = []
  if (sector) facts.push({ label: "Bidang", value: sector.label })
  if (s.location) facts.push({ label: "Lokasi", value: s.location })
  if (s.focus.length) {
    const shown = s.focus.slice(0, 3)
    const rest = s.focus.length - shown.length
    facts.push({ label: "Fokus usaha", value: rest > 0 ? `${shown.join(", ")}, dan ${rest} lainnya` : joinList(shown) })
  }
  if (s.brands?.length) {
    const shown = s.brands.slice(0, 4)
    facts.push({ label: "Merek", value: `${s.brands.length} merek, antara lain ${joinList(shown)}` })
  }
  if (s.website) {
    facts.push({
      label: "Situs",
      value: (
        <a href={s.website} target="_blank" rel="noopener noreferrer">
          {new URL(s.website).hostname.replace(/^www\./, "")} <ExternalLink size={14} aria-hidden="true" />
        </a>
      ),
    })
  }

  return (
    <div className="featured">
      <div className="section-head">
        <p className="mono-label">Sorotan anak perusahaan</p>
        <h2 id="featured-title" className="display">{s.name}</h2>
        <p className="lead">{s.summary}</p>
      </div>
      <div className="featured__grid">
        <SubsidiaryPhoto s={s} className="featured__photo" />
        <div className="featured__facts">
          <p className="mono-label">Fakta perusahaan</p>
          <dl>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <a className="link-arrow" href={routes.subsidiary(s.slug)}>Lihat profil lengkap</a>
        </div>
      </div>
    </div>
  )
}
