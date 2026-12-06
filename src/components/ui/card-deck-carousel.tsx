// Gaya "card deck carousel" (dasarnya dari komponen 21st.dev, ditulis ulang di sini):
// foto bertumpuk seperti setumpuk cetakan. Kartu teratas dilempar (seret lalu lepas) dan masuk lagi di bawah tumpukan.
// Penyesuaian untuk situs ini:
// - Gaya di src/styles/home.css (kelas .cd), bukan <style> di dalam komponen.
// - Tanpa lanskap lukisan bawaan: slide tanpa foto memakai blok navy dengan inisial.
// - Autoplay mati secara bawaan (pengguna yang mengatur geseran); prefers-reduced-motion mematikan miring dan lemparan panjang.
import * as React from "react"

export type DeckSlide = {
  image?: string
  /** Titik fokus foto, mis. "50% 30%". */
  imageFocus?: string
  title: string
  caption?: string
  alt?: string
  /** Dipakai bila foto kosong, mis. inisial perusahaan. */
  mark?: string
}

export type CardDeckCarouselProps = {
  slides: DeckSlide[]
  /** Lebar kartu, panjang CSS apa pun. */
  cardWidth?: string
  /** CSS aspect-ratio kartu. */
  aspect?: string
  /** Kemiringan terbesar (derajat) kartu di bawah tumpukan. */
  scatter?: number
  /** ms per kartu; 0 mematikan autoplay. */
  autoplay?: number
  onChange?: (index: number) => void
  ariaLabel?: string
}

// #region logic
export function wrap(i: number, n: number): number {
  return n ? ((i % n) + n) % n : 0
}

/** Pose diam kartu yang berada `depth` tempat di bawah puncak. Hanya empat teratas terlihat. */
export function deckPose(depth: number, tilt: number, reduce = false) {
  const d = Math.min(depth, 3)
  return {
    y: d ? -d * 16 : 0,
    scale: 1 - d * 0.055,
    rot: depth === 0 || reduce ? 0 : tilt,
    opacity: depth > 3 ? 0 : 1,
    shade: 1 - d * 0.07,
  }
}

/** Kemiringan acak yang stabil per kartu, dalam [-max, max] derajat. */
export function tiltFor(i: number, max: number): number {
  const u = (((i + 1) * 2654435761) >>> 0) / 4294967296
  return (u * 2 - 1) * max
}

/** Apakah seretan berakhir sebagai lemparan? dx px, vx px/ms, w lebar kartu. */
export function isThrow(dx: number, vx: number, w: number): boolean {
  return Math.abs(dx) > w * 0.28 || (Math.abs(vx) > 0.55 && Math.abs(dx) > 24)
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n)
}
// #endregion logic

type Override = { i: number; x: number; y: number; r: number; mode: "drag" | "fly" | "snap" }

export default function CardDeckCarousel({
  slides,
  cardWidth = "min(78vw, 420px)",
  aspect = "4 / 5",
  scatter = 6,
  autoplay = 0,
  onChange,
  ariaLabel = "Galeri anak perusahaan",
}: CardDeckCarouselProps) {
  const n = slides.length
  const [top, setTop] = React.useState(0)
  const [over, setOver] = React.useState<Override | null>(null)
  const [failed, setFailed] = React.useState<Record<number, boolean>>({})
  const rootRef = React.useRef<HTMLDivElement>(null)
  const deckRef = React.useRef<HTMLDivElement>(null)
  const busy = React.useRef(false)
  const lastTouch = React.useRef(0)
  const topRef = React.useRef(0)
  topRef.current = top
  const reduce = React.useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )

  const later = (fn: () => void, ms: number) => window.setTimeout(fn, ms)

  // Lempar kartu teratas ke arah dirX, lalu selipkan di bawah tumpukan.
  const throwTop = React.useCallback(
    (dirX: number, fromX = 0, fromY = 0, dirY = 0) => {
      const w = deckRef.current?.offsetWidth || 400
      if (busy.current || n < 2) return
      busy.current = true
      const i = topRef.current
      const sx = dirX >= 0 ? 1 : -1
      setOver({ i, x: fromX + sx * w * 1.25, y: fromY + dirY * 0.4 - 40, r: reduce ? 0 : sx * 16, mode: "fly" })
      later(() => {
        setOver(null)
        setTop((t) => wrap(t + 1, n))
        busy.current = false
      }, reduce ? 200 : 430)
    },
    [n, reduce],
  )

  // Tarik kartu paling bawah kembali ke puncak dari kiri.
  const pullBack = React.useCallback(() => {
    const w = deckRef.current?.offsetWidth || 400
    if (busy.current || n < 2) return
    busy.current = true
    const i = wrap(topRef.current - 1, n)
    setOver({ i, x: -w * 1.25, y: -40, r: reduce ? 0 : -16, mode: "snap" })
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setOver({ i, x: 0, y: 0, r: 0, mode: "fly" })
        later(() => {
          setOver(null)
          setTop(i)
          busy.current = false
        }, reduce ? 200 : 450)
      }),
    )
  }, [n, reduce])

  React.useEffect(() => {
    onChange?.(top)
  }, [top, onChange])

  React.useEffect(() => {
    if (!autoplay || reduce || n < 2) return
    const root = rootRef.current
    let seen = true
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting))
    if (root) io.observe(root)
    const t = window.setInterval(() => {
      if (!seen || document.hidden || performance.now() - lastTouch.current < autoplay) return
      throwTop(1)
    }, autoplay)
    return () => {
      window.clearInterval(t)
      io.disconnect()
    }
  }, [autoplay, n, reduce, throwTop])

  // Menyeret kartu teratas.
  const drag = React.useRef<null | { x: number; y: number; lx: number; lt: number; vx: number }>(null)
  const onDown = (e: React.PointerEvent) => {
    lastTouch.current = performance.now()
    if (busy.current || (e.pointerType === "mouse" && e.button !== 0)) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, lx: e.clientX, lt: e.timeStamp, vx: 0 }
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dt = Math.max(1, e.timeStamp - d.lt)
    d.vx = 0.8 * ((e.clientX - d.lx) / dt) + 0.2 * d.vx
    d.lx = e.clientX
    d.lt = e.timeStamp
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    setOver({ i: topRef.current, x: dx, y: dy, r: reduce ? 0 : dx * 0.05, mode: "drag" })
  }
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    lastTouch.current = performance.now()
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    const w = deckRef.current?.offsetWidth || 400
    if (isThrow(dx, d.vx, w)) throwTop(dx, dx, dy, dy)
    else setOver(null)
  }
  const onKey = (e: React.KeyboardEvent) => {
    lastTouch.current = performance.now()
    if (e.key === "ArrowRight") throwTop(1)
    else if (e.key === "ArrowLeft") pullBack()
    else return
    e.preventDefault()
  }

  const s = slides[top]

  return (
    <div
      ref={rootRef}
      className="cd"
      style={{ ["--cd-w" as string]: cardWidth, ["--cd-aspect" as string]: aspect }}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
    >
      <div ref={deckRef} className="cd__deck">
        {slides.map((sl, i) => {
          const depth = wrap(i - top, n)
          const p = deckPose(depth, tiltFor(i, scatter), reduce)
          const o = over && over.i === i ? over : null
          const isTop = depth === 0
          const transform = o
            ? `translate(${o.x}px,${o.y}px) rotate(${o.r}deg)`
            : `translateY(${p.y}px) scale(${p.scale}) rotate(${p.rot.toFixed(2)}deg)`
          const showPhoto = sl.image && !failed[i]
          return (
            <div
              key={i}
              className="cd__card"
              data-top={isTop ? "1" : "0"}
              data-drag={o?.mode === "drag" ? "1" : "0"}
              data-fly={o?.mode === "fly" ? "1" : "0"}
              data-snap={o?.mode === "snap" ? "1" : "0"}
              style={{
                transform,
                zIndex: o ? n + 1 : n - depth,
                opacity: o ? 1 : p.opacity,
                filter: o || isTop ? "none" : `brightness(${p.shade})`,
              }}
              aria-hidden={isTop ? undefined : true}
              onPointerDown={isTop ? onDown : undefined}
              onPointerMove={isTop ? onMove : undefined}
              onPointerUp={isTop ? onUp : undefined}
              onPointerCancel={isTop ? onUp : undefined}
            >
              {showPhoto ? (
                <img
                  src={sl.image}
                  alt={isTop ? sl.alt || sl.title : ""}
                  loading="lazy"
                  draggable={false}
                  style={{ objectPosition: sl.imageFocus || "50% 50%" }}
                  onError={() => setFailed((f) => ({ ...f, [i]: true }))}
                />
              ) : (
                <span className="cd__mark">{sl.mark}</span>
              )}
            </div>
          )
        })}
      </div>
      <div className="cd__meta">
        <button type="button" className="cd__btn" aria-label="Sebelumnya" onClick={() => ((lastTouch.current = performance.now()), pullBack())}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        <div className="cd__cap" key={top}>
          <span className="cd__title">{s.title}</span>
          {s.caption ? <span className="cd__sub">{s.caption}</span> : null}
        </div>
        <span className="cd__count" aria-hidden="true">
          <b>{pad2(top + 1)}</b> / {pad2(n)}
        </span>
        <button type="button" className="cd__btn" aria-label="Berikutnya" onClick={() => ((lastTouch.current = performance.now()), throwTop(1))}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>
      <div className="sr-only" aria-live="polite">
        {`Kartu ${top + 1} dari ${n}: ${s.title}`}
      </div>
    </div>
  )
}
