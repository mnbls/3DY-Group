import RevealCompare from "@/components/ui/reveal-compare"
import { COMPANY } from "@/data/company"
import { routes } from "@/lib/routes"

// TODO: ganti kedua foto dengan foto 3DY Group bila sudah ada. Foto sementara dari Unsplash:
// kiri foto arsip kantor lama (hitam putih), kanan kantor modern berkomputer dan layar.
const PHOTO_FIRST = "https://images.unsplash.com/photo-1787749755059-987f52076250?auto=format&fit=crop&w=900&h=675&q=75"
const PHOTO_SECOND = "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&h=675&q=75"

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
        <RevealCompare
          first={{ src: PHOTO_FIRST }}
          second={{ src: PHOTO_SECOND }}
          label="Bandingkan kantor lama dengan kantor modern"
          tags={{ first: "Kantor lama", second: "Kantor modern" }}
        />
        <figcaption className="mono-label" aria-hidden="true">
          <span>Geser untuk membandingkan</span>
        </figcaption>
      </figure>
    </div>
  )
}
