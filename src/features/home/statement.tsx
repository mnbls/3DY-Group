import RevealCompare from "@/components/ui/reveal-compare"
import { COMPANY } from "@/data/company"
import { routes } from "@/lib/routes"

// TODO: ganti kedua foto dengan foto 3DY Group (ruang kerja anak-anak perusahaan). Foto sementara dari Unsplash.
const PHOTO_FIRST = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=75"
const PHOTO_SECOND = "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=75"

/**
 * Kalimat pengantar dua baris, satu paragraf pendukung, dan slider dua foto (geser untuk membandingkan).
 * Teksnya ada di COMPANY.intro (src/data/company.ts).
 */
export function HomeStatement() {
  const { lead, highlight, body } = COMPANY.intro
  return (
    <div className="statement__grid">
      <div>
        <h2 className="statement__lead">
          {lead}
          <br />
          <em>{highlight}</em>
        </h2>
        <p className="statement__body">{body}</p>
        <a className="link-arrow" href={routes.about}>Selengkapnya tentang kami</a>
      </div>
      <figure className="figure">
        <RevealCompare first={{ src: PHOTO_FIRST }} second={{ src: PHOTO_SECOND }} label="Bandingkan dua foto ruang kerja" />
        <figcaption className="mono-label" aria-hidden="true">
          <span>Geser untuk membandingkan</span>
        </figcaption>
      </figure>
    </div>
  )
}
