import { SUBSIDIARIES, activeSectors } from "@/data/subsidiaries"
import { CompanyParallax } from "./company-parallax"

/** Daftar semua anak perusahaan, satu bagian gulir per perusahaan. */
export function SubsidiaryList({ notFound }: { notFound: boolean }) {
  const sectors = activeSectors()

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

      <h2 className="sr-only">Daftar anak perusahaan</h2>
      <div className="tpc-list">
        {SUBSIDIARIES.map((s) => (
          <CompanyParallax key={s.slug} s={s} />
        ))}
      </div>
    </div>
  )
}
