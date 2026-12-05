import { ArrowUpRight } from "lucide-react"
import { SUBSIDIARIES, activeSectors } from "@/data/subsidiaries"
import { pad } from "@/lib/format"
import { routes } from "@/lib/routes"

/** Daftar bidang usaha dengan nama perusahaan di dalamnya. */
export function HomeAreas() {
  return (
    <ul className="area-list">
      {activeSectors().map((sec, i) => (
        <li key={sec.id}>
          <a className="area" href={routes.sector(sec.id)}>
            <span className="area__n mono-label" aria-hidden="true">{pad(i + 1)}</span>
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
