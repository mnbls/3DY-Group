import { ArrowUpRight } from "lucide-react"
import { COMPANY, type Stat } from "@/data/company"
import { SUBSIDIARIES, activeSectors, initials, sectorOf, sectorUrl, subsidiaryUrl } from "@/data/subsidiaries"

const pad = (n: number) => String(n).padStart(2, "0")

// TODO: ganti dengan foto 3DY Group. Foto sementara dari Unsplash.
const STATEMENT_PHOTO = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=75"

/** Kalimat pengantar besar dengan frasa beraksen, paragraf pendukung, dan foto. */
export function HomeStatement() {
  const { before, highlight, after } = COMPANY.intro
  return (
    <div className="statement__grid">
      <div>
        <p className="statement__lead">
          {before}
          <em>{highlight}</em>
          {after}
        </p>
        <p className="statement__body">{COMPANY.profile[1] ?? COMPANY.profile[0]}</p>
        <a className="link-arrow" href="/tentang.html">Selengkapnya tentang kami</a>
      </div>
      <figure className="figure">
        <img src={STATEMENT_PHOTO} alt="" loading="lazy" width="900" height="1100" />
        <figcaption className="mono-label">
          <span>Fig. 01</span>
          <span>001</span>
        </figcaption>
      </figure>
    </div>
  )
}

/** Angka ringkas: dihitung dari data, ditambah COMPANY.extraStats bila diisi. */
export function HomeStats() {
  const stats: Stat[] = [
    ...COMPANY.extraStats,
    { value: String(SUBSIDIARIES.length), label: "Anak perusahaan" },
    { value: String(activeSectors().length), label: "Bidang usaha" },
  ]
  return (
    <dl className="stats">
      {stats.map((s) => (
        <div key={s.label}>
          <dd className="stats__value">
            {s.value}
            {s.unit ? <span>{s.unit}</span> : null}
          </dd>
          <dt className="mono-label">{s.label}</dt>
        </div>
      ))}
    </dl>
  )
}

/** Daftar bidang usaha dengan nama perusahaan di dalamnya. */
export function HomeAreas() {
  return (
    <ul className="area-list">
      {activeSectors().map((sec, i) => (
        <li key={sec.id}>
          <a className="area" href={sectorUrl(sec.id)}>
            <span className="area__n mono-label">{pad(i + 1)}</span>
            <span className="area__body">
              <span className="area__title">{sec.label}</span>
              <span className="area__desc">{sec.description}</span>
              <span className="area__cos">
                {SUBSIDIARIES.filter((s) => s.sector === sec.id)
                  .map((s) => s.name)
                  .join(" · ")}
              </span>
            </span>
            <ArrowUpRight className="area__arrow" size={22} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Kartu anak perusahaan yang saling menumpuk saat digulir. */
export function HomeWorks() {
  return (
    <div className="works__list">
      {SUBSIDIARIES.map((s, i) => (
        <article key={s.slug} className="work" style={{ ["--i" as string]: i }}>
          <div className="work__media">
            {s.photo ? (
              <img src={s.photo} alt="" loading="lazy" style={{ objectPosition: s.photoFocus || "50% 50%" }} />
            ) : (
              <span className="work__mono" aria-hidden="true">{initials(s.name)}</span>
            )}
          </div>
          <div className="work__body">
            <p className="mono-label work__meta">
              <span>
                {pad(i + 1)} / {pad(SUBSIDIARIES.length)}
              </span>
              <span>{sectorOf(s)?.label}</span>
            </p>
            <h3 className="display">{s.name}</h3>
            <p className="work__summary">{s.summary}</p>
            <ul className="pills">
              {s.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a className="btn btn--dark btn--sm" href={subsidiaryUrl(s)}>
              Lihat profil <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  )
}

/** Nilai perusahaan sebagai baris bernomor. */
export function HomeValues() {
  return (
    <ol className="value-list">
      {COMPANY.values.map((v, i) => (
        <li key={v.title}>
          <span className="value__n mono-label">{pad(i + 1)}</span>
          <div>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Visi perusahaan sebagai kutipan besar di tengah. */
export function HomeQuote() {
  return (
    <figure className="quote">
      <span className="quote__mark" aria-hidden="true">“</span>
      <blockquote>{COMPANY.vision}</blockquote>
      <figcaption className="mono-label">Visi 3DY Group</figcaption>
    </figure>
  )
}

/** Tautan bidang usaha di footer. */
export function FooterAreas() {
  return (
    <ul>
      {activeSectors().map((sec) => (
        <li key={sec.id}>
          <a href={sectorUrl(sec.id)}>{sec.label}</a>
        </li>
      ))}
    </ul>
  )
}
