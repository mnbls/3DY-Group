import { Pause, Play } from "lucide-react"
import { useState } from "react"
import { SUBSIDIARIES } from "@/data/subsidiaries"

/** Di layar sentuh (tanpa hover) deretan mulai dalam keadaan berhenti. */
const startPaused = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches

/**
 * Deretan merek yang ditangani anak-anak perusahaan, bergerak pelan ke kiri.
 * Nama merek diambil dari `brands` tiap anak perusahaan di src/data/subsidiaries.ts (berupa teks, bukan logo).
 * Daftar kedua hanya salinan untuk perulangan, jadi disembunyikan dari pembaca layar.
 * Tombol jeda memenuhi WCAG 2.2.2 untuk pengguna keyboard dan layar sentuh.
 * Bila pengguna memilih kurangi gerakan, deretan berhenti dan tampil sebagai daftar biasa (lihat home.css).
 */
export function BrandMarquee() {
  const [paused, setPaused] = useState(startPaused)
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
    <div className={"marquee" + (paused ? " is-paused" : "")}>
      <div className="wrap marquee__head">
        <p className="mono-label marquee__label">Merek yang ditangani anak perusahaan kami</p>
        <button type="button" className="marquee__toggle" onClick={() => setPaused((p) => !p)}>
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          {paused ? "Putar" : "Jeda"}
          <span className="sr-only"> deretan merek</span>
        </button>
      </div>
      <div className="marquee__viewport">
        {list(false)}
        {list(true)}
      </div>
    </div>
  )
}
