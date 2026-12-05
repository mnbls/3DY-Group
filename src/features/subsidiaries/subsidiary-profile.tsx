import * as React from "react"
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react"
import { SUBSIDIARIES, sectorOf, type Subsidiary } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"
import { CompanyCard } from "./company-card"
import { SubsidiaryPhoto } from "./subsidiary-photo"

/** Halaman profil satu anak perusahaan. */
export function SubsidiaryProfile({ s }: { s: Subsidiary }) {
  const sector = sectorOf(s)
  const others = [
    ...SUBSIDIARIES.filter((x) => x.slug !== s.slug && x.sector === s.sector),
    ...SUBSIDIARIES.filter((x) => x.slug !== s.slug && x.sector !== s.sector),
  ].slice(0, 3)

  React.useEffect(() => {
    document.title = `${s.name} | 3DY Group`
    document.querySelector('meta[name="description"]')?.setAttribute("content", s.summary)
  }, [s])

  return (
    <div className="wrap">
      <a className="back-link" href={routes.subsidiaries}>
        <ArrowLeft size={16} aria-hidden="true" /> Semua anak perusahaan
      </a>

      <header className="profile-head">
        <div>
          <h1>{s.name}</h1>
          <p className="lead">{s.summary}</p>
          <ul className="profile-meta">
            {sector ? (
              <li>
                <a className="tag" href={routes.sector(sector.id)}>{sector.label}</a>
              </li>
            ) : null}
            <li>Anak perusahaan 3DY Group</li>
            {s.location ? (
              <li>
                <MapPin size={16} aria-hidden="true" /> {s.location}
              </li>
            ) : null}
            {s.website ? (
              <li>
                <a href={s.website} target="_blank" rel="noopener noreferrer">
                  Kunjungi situs <ExternalLink size={15} aria-hidden="true" />
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <SubsidiaryPhoto s={s} className="profile-head__photo" />
      </header>

      <div className="profile-body">
        <section className="prose" aria-labelledby="tentang-perusahaan">
          <h2 id="tentang-perusahaan">Tentang perusahaan</h2>
          {s.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <aside className="profile-aside">
          <a className="btn btn--accent" href={routes.contactAbout(s.name)}>
            Hubungi tentang {s.name}
          </a>
          {s.focus.length ? (
            <section aria-labelledby="fokus-title">
              <h2 id="fokus-title">Fokus usaha</h2>
              <ul className="focus-list">
                {s.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {s.brands?.length ? (
            <section aria-labelledby="merek-title">
              <h2 id="merek-title">Merek yang ditangani</h2>
              <ul className="brand-tags">
                {s.brands.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </aside>
      </div>

      {others.length ? (
        <section className="profile-more" aria-labelledby="lainnya-title">
          <h2 id="lainnya-title">Anak perusahaan lainnya</h2>
          <div className="company-grid">
            {others.map((x) => (
              <CompanyCard key={x.slug} s={x} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
