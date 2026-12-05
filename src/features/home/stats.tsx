import { COMPANY, type Stat } from "@/data/company"
import { SUBSIDIARIES, activeSectors } from "@/data/subsidiaries"

/** Angka ringkas: dihitung dari data, ditambah COMPANY.extraStats bila diisi. */
export function HomeStats() {
  const stats: Stat[] = [
    ...COMPANY.extraStats,
    { value: String(SUBSIDIARIES.length), label: "Anak perusahaan" },
    { value: String(activeSectors().length), label: "Bidang usaha" },
  ]
  // Dua angka hitungan saja terlalu tipis untuk satu pita; tampil setelah extraStats diisi.
  if (stats.length < 3) return null
  return (
    <dl className="stats">
      {stats.map((s) => (
        <div key={s.label}>
          <dd className="stats__value">
            {s.value}
            {s.unit ? <span>{s.unit}</span> : null}
          </dd>
          <dt className="mono-label">{s.label}</dt>
        </div>
      ))}
    </dl>
  )
}
