import { COMPANY } from "@/data/company"
import { routes } from "@/lib/routes"

// TODO: ganti dengan foto 3DY Group. Foto sementara dari Unsplash.
const STATEMENT_PHOTO = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=75"

/** Kalimat pengantar besar dengan frasa beraksen, paragraf pendukung, dan foto. */
export function HomeStatement() {
  const { before, highlight, after } = COMPANY.intro
  return (
    <div className="statement__grid">
      <div>
        <h2 className="statement__lead">
          {before}
          <em>{highlight}</em>
          {after}
        </h2>
        <p className="statement__body">{COMPANY.profile[1] ?? COMPANY.profile[0]}</p>
        <a className="link-arrow" href={routes.about}>Selengkapnya tentang kami</a>
      </div>
      <figure className="figure">
        <img src={STATEMENT_PHOTO} alt="" loading="lazy" width="900" height="675" />
        <figcaption className="mono-label" aria-hidden="true">
          <span>Fig. 01</span>
          <span>001</span>
        </figcaption>
      </figure>
    </div>
  )
}
