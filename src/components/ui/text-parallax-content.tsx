// Gaya "text parallax content" (dasarnya dari komponen 21st.dev @uniquesonu, ditulis ulang di sini):
// foto besar menempel di layar sambil mengecil dan menggelap, sementara judul meluncur masuk, tampil, lalu keluar.
// Penyesuaian untuk situs ini:
// - Gaya di src/styles/subsidiaries.css (kelas .tpc), bukan utilitas Tailwind; posisi foto memperhitungkan tinggi navigasi.
// - Foto kosong atau gagal dimuat diganti blok navy dengan inisial, supaya teks putih tetap terbaca.
// - Bila pengguna memilih prefers-reduced-motion, tidak ada efek gulir: foto, judul, dan isi tampil tumpuk biasa.
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef, useState, type ReactNode } from "react"

export interface TextParallaxContentProps {
  imgUrl?: string
  /** Titik fokus foto, mis. "50% 30%". */
  imgFocus?: string
  /** Teks kecil di atas judul. */
  subheading: string
  /** Judul utama (dirender sebagai h3). */
  heading: string
  /** Isi yang tampil di bawah foto. */
  children?: ReactNode
  /** Dipakai bila foto kosong, mis. inisial perusahaan. */
  fallbackMark?: string
}

export default function TextParallaxContent({
  imgUrl,
  imgFocus,
  subheading,
  heading,
  children,
  fallbackMark,
}: TextParallaxContentProps) {
  const reduce = useReducedMotion()
  return (
    <section className={`tpc${reduce ? " tpc--static" : ""}`} aria-label={heading}>
      <div className="tpc__stage">
        <StickyImage imgUrl={imgUrl} imgFocus={imgFocus} fallbackMark={fallbackMark} reduce={Boolean(reduce)} />
        <OverlayCopy subheading={subheading} heading={heading} reduce={Boolean(reduce)} />
      </div>
      {children}
    </section>
  )
}

function StickyImage({
  imgUrl,
  imgFocus,
  fallbackMark,
  reduce,
}: {
  imgUrl?: string
  imgFocus?: string
  fallbackMark?: string
  reduce: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85])
  const shade = useTransform(scrollYProgress, [0, 1], [0.5, 0.82])
  const showPhoto = imgUrl && !failed

  return (
    <motion.div
      ref={ref}
      className="tpc__image"
      style={reduce ? undefined : { scale }}
      aria-hidden="true"
    >
      {showPhoto ? (
        <img src={imgUrl} alt="" loading="lazy" style={{ objectPosition: imgFocus || "50% 50%" }} onError={() => setFailed(true)} />
      ) : (
        <span className="tpc__mark">{fallbackMark}</span>
      )}
      <motion.div className="tpc__shade" style={reduce ? { opacity: 0.55 } : { opacity: shade }} />
    </motion.div>
  )
}

function OverlayCopy({ subheading, heading, reduce }: { subheading: string; heading: string; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [220, -220])
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0])

  return (
    <motion.div ref={ref} className="tpc__copy" style={reduce ? undefined : { y, opacity }}>
      <p className="tpc__sub">{subheading}</p>
      <h3 className="tpc__heading">{heading}</h3>
    </motion.div>
  )
}
