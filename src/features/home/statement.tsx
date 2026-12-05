import { COMPANY } from "@/data/company"
import { SUBSIDIARIES } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"

// TODO: ganti dengan foto 3DY Group. Foto sementara dari Unsplash.
const STATEMENT_PHOTO = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=75"

const NUMBER_WORDS = ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas", "Dua belas"]

/** Kalimat pengantar dua baris ("Empat perusahaan. Satu standar kualitas."), paragraf pendukung, dan foto. */
export function HomeStatement() {
  const { highlight } = COMPANY.intro
  const count = NUMBER_WORDS[SUBSIDIARIES.length] ?? String(SUBSIDIARIES.length)
  return (
    <div className="statement__grid">
      <div>
        <h2 className="statement__lead">
          {count} perusahaan.
          <br />
          <em>{highlight}</em>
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
