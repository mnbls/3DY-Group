import { SUBSIDIARIES } from "@/data/subsidiaries"

/**
 * Deretan merek yang ditangani anak-anak perusahaan, bergerak pelan ke kiri.
 * Nama merek diambil dari `brands` tiap anak perusahaan di src/data/subsidiaries.ts (berupa teks, bukan logo).
 * Daftar kedua hanya salinan untuk perulangan, jadi disembunyikan dari pembaca layar.
 * Bila pengguna memilih kurangi gerakan, deretan berhenti dan tampil sebagai daftar biasa (lihat home.css).
 */
export function BrandMarquee() {
  const brands = [...new Set(SUBSIDIARIES.flatMap((s) => s.brands ?? []))].sort((a, b) => a.localeCompare(b))
  if (brands.length < 4) return null

  const list = (hidden: boolean) => (
    <ul className="marquee__track" aria-hidden={hidden || undefined}>
      {brands.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  )

  return (
    <div className="marquee">
      <p className="mono-label wrap marquee__label">Merek yang ditangani anak perusahaan kami</p>
      <div className="marquee__viewport">
        {list(false)}
        {list(true)}
      </div>
    </div>
  )
}
