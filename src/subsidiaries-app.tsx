import * as React from "react"
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from "lucide-react"
import {
  SUBSIDIARIES,
  activeSectors,
  initials,
  sectorOf,
  sectorUrl,
  subsidiaryUrl,
  type Subsidiary,
} from "@/data/subsidiaries"
import { url } from "@/lib/url"

function Photo({ s, className }: { s: Subsidiary; className: string }) {
  const [failed, setFailed] = React.useState(false)
  return (
    <div className={className}>
      {s.photo && !failed ? (
        <img
          src={s.photo}
          alt=""
          loading="lazy"
          style={{ objectPosition: s.photoFocus || "50% 50%" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="mono" aria-hidden="true">{initials(s.name)}</span>
      )}
    </div>
  )
}

function CompanyCard({ s }: { s: Subsidiary }) {
  return (
    <article className="company-card">
      <Photo s={s} className="company-card__photo" />
      <div className="company-card__body">
        <p className="company-card__sector">{sectorOf(s)?.label}</p>
        <h3>
          <a href={subsidiaryUrl(s)}>{s.name}</a>
        </h3>
        <p>{s.summary}</p>
        <span className="company-card__more" aria-hidden="true">
          Lihat profil <ArrowRight size={16} />
        </span>
      </div>
    </article>
  )
}

function SubsidiaryIndex({ notFound }: { notFound: boolean }) {
  const sectors = activeSectors()
  const initial = new URLSearchParams(location.search).get("bidang") || ""
  const [filter, setFilter] = React.useState(sectors.some((x) => x.id === initial) ? initial : "")

  React.useEffect(() => {
    history.replaceState(null, "", location.pathname + (filter ? "?bidang=" + filter : ""))
  }, [filter])

  const shown = filter ? SUBSIDIARIES.filter((s) => s.sector === filter) : SUBSIDIARIES
  const active = sectors.find((x) => x.id === filter)

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Anak perusahaan</h1>
        <p className="lead">
          {notFound
            ? "Profil yang Anda cari tidak ditemukan. Silakan pilih salah satu anak perusahaan di bawah ini."
            : `3DY Group menaungi ${SUBSIDIARIES.length} perusahaan di ${sectors.length} bidang usaha.`}
        </p>
      </header>

      <div className="chips chips--filter" role="group" aria-label="Saring berdasarkan bidang usaha">
        <button type="button" aria-pressed={!filter} onClick={() => setFilter("")}>
          Semua <span>{SUBSIDIARIES.length}</span>
        </button>
        {sectors.map((x) => (
          <button key={x.id} type="button" aria-pressed={filter === x.id} onClick={() => setFilter(x.id)}>
            {x.label} <span>{SUBSIDIARIES.filter((s) => s.sector === x.id).length}</span>
          </button>
        ))}
      </div>

      {active ? <p className="filter-note">{active.description}</p> : null}

      <h2 className="sr-only">Daftar anak perusahaan</h2>
      <div className="company-grid" aria-live="polite">
        {shown.map((s) => (
          <CompanyCard key={s.slug} s={s} />
        ))}
      </div>
    </div>
  )
}

function SubsidiaryProfile({ s }: { s: Subsidiary }) {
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
      <a className="back-link" href={url("anak-perusahaan.html")}>
        <ArrowLeft size={16} aria-hidden="true" /> Semua anak perusahaan
      </a>

      <header className="profile-head">
        <div>
          <h1>{s.name}</h1>
          <p className="lead">{s.summary}</p>
          <ul className="profile-meta">
            {sector ? (
              <li>
                <a className="tag" href={sectorUrl(sector.id)}>{sector.label}</a>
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
        <Photo s={s} className="profile-head__photo" />
      </header>

      <div className="profile-body">
        <section className="prose" aria-labelledby="tentang-perusahaan">
          <h2 id="tentang-perusahaan">Tentang perusahaan</h2>
          {s.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <aside className="profile-aside">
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

export default function SubsidiariesApp() {
  const slug = new URLSearchParams(location.search).get("slug")
  const found = slug ? SUBSIDIARIES.find((s) => s.slug === slug) : null
  return found ? <SubsidiaryProfile s={found} /> : <SubsidiaryIndex notFound={Boolean(slug)} />
}
