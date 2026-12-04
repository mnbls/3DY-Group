import { activeSectors } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"

/** Tautan bidang usaha di footer. */
export function FooterAreas() {
  return (
    <ul>
      {activeSectors().map((sec) => (
        <li key={sec.id}>
          <a href={routes.sector(sec.id)}>{sec.label}</a>
        </li>
      ))}
    </ul>
  )
}
