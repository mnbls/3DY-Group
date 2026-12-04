import { ArrowRight } from "lucide-react"
import { sectorOf, type Subsidiary } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"
import { SubsidiaryPhoto } from "./subsidiary-photo"

export function CompanyCard({ s }: { s: Subsidiary }) {
  return (
    <article className="company-card">
      <SubsidiaryPhoto s={s} className="company-card__photo" />
      <div className="company-card__body">
        <p className="company-card__sector">{sectorOf(s)?.label}</p>
        <h3>
          <a href={routes.subsidiary(s.slug)}>{s.name}</a>
        </h3>
        <p>{s.summary}</p>
        <span className="company-card__more" aria-hidden="true">
          Lihat profil <ArrowRight size={16} />
        </span>
      </div>
    </article>
  )
}
