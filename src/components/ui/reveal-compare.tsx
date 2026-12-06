// Disesuaikan dari komponen "reveal2" (21st.dev): slider yang membuka dua foto berdampingan dengan menggesernya.
// Perbedaan dari aslinya:
// - Gaya ada di src/styles/home.css (kelas .compare), bukan utilitas Tailwind; tanpa Badge dan kartu sorotan.
// - Memakai pointer events dengan pointer capture (satu jalur untuk mouse, sentuh, dan pena), bukan listener dokumen.
// - Bisa dioperasikan dengan keyboard (panah, Home, End), dan memakai tag role="slider" lengkap dengan aria-valuetext.
// - Gerak hanya mengikuti jari atau kursor; tidak ada animasi otomatis, jadi aman untuk prefers-reduced-motion.
import { GripVertical } from "lucide-react"
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react"

export interface RevealCompareProps {
  /** Foto yang tampak di sisi kiri garis pemisah. */
  first: { src: string; alt?: string }
  /** Foto yang tampak di sisi kanan garis pemisah. */
  second: { src: string; alt?: string }
  /** Nama untuk pembaca layar, mis. "Bandingkan kantor lama dengan kantor modern". */
  label: string
  /** Tulisan pendek di pojok atas tiap foto (opsional). Tersembunyi bagi pembaca layar karena `label` sudah menjelaskan. */
  tags?: { first: string; second: string }
  /** Posisi awal garis pemisah, 0-100. */
  initialPosition?: number
  width?: number
  height?: number
  className?: string
}

const KEY_STEP = 5

export default function RevealCompare({
  first,
  second,
  label,
  tags,
  initialPosition = 50,
  width = 900,
  height = 675,
  className = "",
}: RevealCompareProps) {
  const [position, setPosition] = useState(initialPosition)
  const [dragging, setDragging] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const moveTo = useCallback((clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0) return
    setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)))
  }, [])

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    moveTo(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveTo(e.clientX)
  }
  const onPointerUp = () => setDragging(false)

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next =
      e.key === "ArrowLeft" || e.key === "ArrowDown"
        ? position - KEY_STEP
        : e.key === "ArrowRight" || e.key === "ArrowUp"
          ? position + KEY_STEP
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? 100
              : null
    if (next === null) return
    e.preventDefault()
    setPosition(Math.max(0, Math.min(100, next)))
  }

  const rounded = Math.round(position)

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={rounded}
      aria-valuetext={`Foto pertama terlihat ${rounded} persen`}
      className={`compare${dragging ? " is-dragging" : ""} ${className}`.trim()}
      style={{ ["--pos" as string]: `${position}%` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <img className="compare__img" src={second.src} alt={second.alt ?? ""} loading="lazy" width={width} height={height} draggable={false} />
      <img className="compare__img compare__img--top" src={first.src} alt={first.alt ?? ""} loading="lazy" width={width} height={height} draggable={false} />
      {tags && (
        <>
          <span className="compare__tag compare__tag--first" aria-hidden="true">{tags.first}</span>
          <span className="compare__tag compare__tag--second" aria-hidden="true">{tags.second}</span>
        </>
      )}
      <span className="compare__line" aria-hidden="true">
        <span className="compare__handle">
          <GripVertical size={18} strokeWidth={2} />
        </span>
      </span>
    </div>
  )
}
