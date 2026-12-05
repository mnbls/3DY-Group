import * as React from "react"
import { SUBSIDIARIES, activeSectors } from "@/data/subsidiaries"
import { CompanyCard } from "./company-card"

/** Daftar semua anak perusahaan dengan filter bidang usaha (tersimpan di ?bidang=). */
export function SubsidiaryList({ notFound }: { notFound: boolean }) {
  const sectors = activeSectors()
  const initial = new URLSearchParams(location.search).get("bidang") || ""
  const [filter, setFilter] = React.useState(sectors.some((x) => x.id === initial) ? initial : "")

  React.useEffect(() => {
    history.replaceState(null, "", location.pathname + (filter ? "?bidang=" + filter : ""))
  }, [filter])

  const shown = filter ? SUBSIDIARIES.filter((s) => s.sector === filter) : SUBSIDIARIES
  const active = sectors.find((x) => x.id === filter)

  return (
    <div className="wrap">
      <header className="page-head">
        <h1>Anak perusahaan</h1>
        <p className="lead">
          {notFound
            ? "Profil yang Anda cari tidak ditemukan. Silakan pilih salah satu anak perusahaan di bawah ini."
            : `3DY Group menaungi ${SUBSIDIARIES.length} perusahaan di ${sectors.length} bidang usaha.`}
        </p>
      </header>

      <div className="chips chips--filter" role="group" aria-label="Saring berdasarkan bidang usaha">
        <button type="button" aria-pressed={!filter} onClick={() => setFilter("")}>
          Semua <span>{SUBSIDIARIES.length}</span>
        </button>
        {sectors.map((x) => (
          <button key={x.id} type="button" aria-pressed={filter === x.id} onClick={() => setFilter(x.id)}>
            {x.label} <span>{SUBSIDIARIES.filter((s) => s.sector === x.id).length}</span>
          </button>
        ))}
      </div>

      {active ? <p className="filter-note">{active.description}</p> : null}

      <h2 className="sr-only">Daftar anak perusahaan</h2>
      {/* Pembaca layar cukup mendengar ringkasan hasil, bukan seluruh isi kartu. */}
      <p className="sr-only" role="status">
        {active ? `${shown.length} perusahaan di bidang ${active.label}` : `${shown.length} perusahaan, semua bidang`}
      </p>
      <div className="company-grid">
        {shown.map((s) => (
          <CompanyCard key={s.slug} s={s} />
        ))}
      </div>
    </div>
  )
}
