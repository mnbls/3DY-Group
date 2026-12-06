import { ArrowUpRight } from "lucide-react"
import { SUBSIDIARIES, hasProfile } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"

/**
 * Jalur kontak per anak perusahaan di halaman Kontak.
 * Hanya memakai data yang sudah ada di src/data/subsidiaries.ts (lokasi dan situs resmi).
 * Perusahaan yang profilnya belum diisi tetap tampil, dengan tanda "belum diisi".
 */
export function SubsidiaryContacts() {
  return (
    <ul className="sub-contacts">
      {SUBSIDIARIES.map((s) => {
        const filled = hasProfile(s)
        const host = s.website ? new URL(s.website).hostname.replace(/^www\./, "") : null
        return (
          <li key={s.slug} className="sub-contacts__item">
            <div className="sub-contacts__head">
              <h3>
                <a href={routes.subsidiary(s.slug)}>{s.name}</a>
              </h3>
              {s.location ? <p className="sub-contacts__meta">{s.location}</p> : null}
            </div>
            {filled ? (
              <p className="sub-contacts__summary">{s.summary}</p>
            ) : (
              <p className="sub-contacts__summary">
                Profil dan kontak <span className="todo-mark">belum diisi</span>
              </p>
            )}
            <div className="sub-contacts__links">
              {host ? (
                <a href={s.website} target="_blank" rel="noopener noreferrer">
                  {host} <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only"> (situs resmi, tab baru)</span>
                </a>
              ) : null}
              <a href={routes.contactAbout(s.name) + "#formulir"}>Kirim pertanyaan</a>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
