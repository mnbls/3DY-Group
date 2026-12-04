import { COMPANY } from "@/data/company"
import { pad } from "@/lib/format"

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
