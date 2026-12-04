import { COMPANY } from "@/data/company"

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
