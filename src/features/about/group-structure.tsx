import { SUBSIDIARIES, activeSectors } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"

/** Bagan struktur grup: holding → bidang usaha → anak perusahaan. */
export function GroupStructure() {
  const sectors = activeSectors()
  return (
    <figure className="org" aria-label="Struktur 3DY Group">
      <div className="org__root">
        <strong>3DY Group</strong>
        <span>Perusahaan holding</span>
      </div>
      <div className="org__branches" style={{ ["--n" as string]: sectors.length }}>
        {sectors.map((sec) => (
          <div key={sec.id} className="org__sector">
            <a className="org__sector-name" href={routes.sector(sec.id)}>{sec.label}</a>
            <ul>
              {SUBSIDIARIES.filter((s) => s.sector === sec.id).map((s) => (
                <li key={s.slug}>
                  <a href={routes.subsidiary(s.slug)}>{s.name}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </figure>
  )
}
