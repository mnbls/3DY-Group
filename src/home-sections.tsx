import { ArrowUpRight } from "lucide-react"
import ArcCarousel, { type ArcItem } from "@/components/ui/arc-carousel"
import LiquidText from "@/components/ui/liquid-text"
import { COMPANY, type Stat } from "@/data/company"
import { SUBSIDIARIES, activeSectors, initials, sectorOf, sectorUrl, subsidiaryUrl } from "@/data/subsidiaries"
import { url } from "@/lib/url"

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
        <a className="link-arrow" href={url("tentang.html")}>Selengkapnya tentang kami</a>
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

/** Carousel melengkung berisi anak perusahaan. */
export function HomeArc() {
  const items: ArcItem[] = SUBSIDIARIES.map((s, i) => ({
    title: s.name,
    meta: pad(i + 1),
    href: subsidiaryUrl(s),
    image: s.photo,
    focus: s.photoFocus,
    caption: s.summary,
    tag: sectorOf(s)?.label,
  }))
  return <ArcCarousel items={items} label="Anak perusahaan 3DY Group" cursorLabel="Lihat" dragLabel="Geser" />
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

/** Judul hero "3DY GROUP" dengan efek tinta cair yang bisa ditarik kursor. */
export function HeroLiquid() {
  return (
    <LiquidText
      text="3DY GROUP"
      tone="dark"
      fontSize={230}
      fontWeight={800}
      fontFamily='"Archivo", "Arial Black", sans-serif'
      color="#f4f2ec"
      accentColor="#e8622c"
      ariaLabel="3DY Group"
    />
  )
}
