"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

/*
 * Arc carousel: carousel tak berujung yang bisa digeser, di-scroll mendatar, atau digerakkan
 * dengan tombol. Panel di tengah sedikit membesar dan seluruh barisan melengkung; semakin
 * cepat bergerak, semakin besar efeknya, lalu kembali tenang saat berhenti. Di perangkat
 * dengan mouse, lingkaran kecil mengikuti kursor.
 *
 * Dibuat dengan transform CSS (tanpa WebGL). Terinspirasi dari perilaku "Arc Gallery" di 21st.dev,
 * tetapi kodenya ditulis sendiri.
 *
 * Aksesibilitas: setiap panel adalah tautan yang bisa difokus keyboard (fokus memusatkan
 * panelnya), ada tombol sebelumnya/berikutnya, salinan panel untuk perulangan disembunyikan
 * dari pembaca layar, dan efek gerak dimatikan bila pengguna memilih reduced motion.
 */

export type ArcItem = {
  title: string
  href: string
  image?: string
  /** Teks kecil di samping judul, mis. nomor urut. */
  meta?: string
  caption?: string
  /** Label kecil di bawah keterangan, mis. bidang usaha. */
  tag?: string
  /** Titik fokus foto, mis. "50% 30%". */
  focus?: string
}

export type ArcCarouselProps = {
  items: ArcItem[]
  /** Nama carousel untuk pembaca layar. */
  label: string
  prevLabel?: string
  nextLabel?: string
  /** Teks di lingkaran kursor saat berada di atas panel. */
  cursorLabel?: string
  /** Teks di lingkaran kursor saat berada di luar panel. */
  dragLabel?: string
  /** Kuat lengkungan, 0 sampai 2. Default 1. */
  curve?: number
  className?: string
}

const GAP = 24
const mod = (a: number, n: number) => ((a % n) + n) % n

export default function ArcCarousel({
  items,
  label,
  prevLabel = "Sebelumnya",
  nextLabel = "Berikutnya",
  cursorLabel = "Lihat",
  dragLabel = "Geser",
  curve = 1,
  className = "",
}: ArcCarouselProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const cursorRef = React.useRef<HTMLSpanElement>(null)
  const countRef = React.useRef<HTMLSpanElement>(null)
  const itemRefs = React.useRef<(HTMLAnchorElement | null)[]>([])
  const imgRefs = React.useRef<(HTMLImageElement | null)[]>([])
  const [dims, setDims] = React.useState({ cw: 0, w: 0 })
  const [height, setHeight] = React.useState(0)
  const [reduced, setReduced] = React.useState(false)
  const s = React.useRef({
    pos: 0,
    vel: 0,
    dragging: false,
    lastX: 0,
    moved: 0,
    target: null as number | null,
    raf: 0,
    suppress: false,
    placed: false,
  })

  const n = items.length
  const step = dims.w + GAP
  const loop = n * step
  const copies = dims.w ? Math.max(1, Math.ceil((dims.cw + 2 * step) / loop)) : 1
  const total = n * copies

  // Ukuran: lebar panel mengikuti lebar kontainer.
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const cw = root.clientWidth
      const w = cw < 640 ? Math.round(cw * 0.66) : Math.round(Math.min(340, Math.max(240, cw * 0.22)))
      setDims((d) => (d.cw === cw && d.w === w ? d : { cw, w }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  const layout = React.useCallback(() => {
    const { cw, w } = dims
    if (!w) return
    const st = s.current
    const stepPx = w + GAP
    const span = stepPx * total
    const speed = Math.min(Math.abs(st.vel) / 36, 1)
    // Penanda posisi "02 / 04": panel yang paling dekat ke tengah. Ditulis langsung ke DOM
    // supaya tidak memicu render ulang di setiap frame.
    const count = countRef.current
    if (count && n) {
      const current = mod(Math.round((st.pos + cw / 2 - w / 2) / stepPx), n) + 1
      const text = `${String(current).padStart(2, "0")} / ${String(n).padStart(2, "0")}`
      if (count.textContent !== text) count.textContent = text
    }
    for (let j = 0; j < total; j++) {
      const el = itemRefs.current[j]
      if (!el) continue
      const x = mod(j * stepPx - st.pos + stepPx, span) - stepPx
      if (reduced) {
        el.style.transform = `translate3d(${x}px,0,0)`
        continue
      }
      const t = Math.max(-1.4, Math.min(1.4, (x + w / 2 - cw / 2) / (cw / 2)))
      const a = Math.abs(t)
      const y = a * a * 46 * curve
      const rot = t * 3.2 * curve
      const sc = 1 + (1 - Math.min(a, 1)) * (0.03 + 0.09 * speed)
      el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${sc})`
      el.style.opacity = String(1 - Math.min(a, 1) * 0.3)
      const img = imgRefs.current[j]
      if (img) img.style.transform = `translate3d(${-t * 22}px,0,0)`
    }
  }, [dims, total, curve, reduced, n])

  const tick = React.useCallback(() => {
    const st = s.current
    st.raf = 0
    if (!st.dragging) {
      if (st.target !== null) {
        const d = st.target - st.pos
        st.pos += d * 0.14
        st.vel = d * 0.14
        if (Math.abs(d) < 0.5) {
          st.pos = st.target
          st.target = null
          st.vel = 0
        }
      } else {
        st.pos += st.vel
        st.vel *= reduced ? 0.8 : 0.94
        if (Math.abs(st.vel) < 0.05) st.vel = 0
      }
    }
    layout()
    if (st.dragging || st.vel !== 0 || st.target !== null) st.raf = requestAnimationFrame(tick)
  }, [layout, reduced])

  const kick = React.useCallback(() => {
    if (!s.current.raf) s.current.raf = requestAnimationFrame(tick)
  }, [tick])

  // Tata letak awal dan setiap perubahan ukuran. Panel pertama dipusatkan.
  React.useLayoutEffect(() => {
    if (!dims.w) return
    if (!s.current.placed) {
      s.current.pos = -(dims.cw / 2 - dims.w / 2)
      s.current.placed = true
    }
    layout()
    let h = 0
    itemRefs.current.forEach((el) => {
      if (el) h = Math.max(h, el.offsetHeight)
    })
    setHeight(h)
  }, [dims, layout, total])

  React.useEffect(() => () => cancelAnimationFrame(s.current.raf), [])

  // Scroll mendatar (trackpad). Scroll vertikal tetap menggulir halaman.
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      const st = s.current
      st.target = null
      st.vel = Math.max(-60, Math.min(60, st.vel + e.deltaX * 0.12))
      kick()
    }
    root.addEventListener("wheel", onWheel, { passive: false })
    return () => root.removeEventListener("wheel", onWheel)
  }, [kick])

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const st = s.current
    st.dragging = true
    st.lastX = e.clientX
    st.moved = 0
    st.target = null
    st.vel = 0
    rootRef.current?.classList.add("is-dragging")
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - st.lastX
      st.lastX = ev.clientX
      st.moved += Math.abs(dx)
      st.pos -= dx
      st.vel = -dx * 0.9 + st.vel * 0.1
      kick()
    }
    const end = () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", end)
      window.removeEventListener("pointercancel", end)
      st.dragging = false
      rootRef.current?.classList.remove("is-dragging")
      if (st.moved > 6) {
        st.suppress = true
        setTimeout(() => (st.suppress = false), 60)
      }
      kick()
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", end)
    window.addEventListener("pointercancel", end)
  }

  // Klik setelah menggeser tidak boleh membuka tautan.
  const onClickCapture = (e: React.MouseEvent) => {
    if (s.current.suppress) {
      e.preventDefault()
      e.stopPropagation()
    }
  }

  // Lingkaran kursor (hanya untuk mouse).
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return
    const root = rootRef.current
    const cur = cursorRef.current
    if (!root || !cur) return
    const r = root.getBoundingClientRect()
    cur.style.transform = `translate3d(${e.clientX - r.left}px,${e.clientY - r.top}px,0)`
    // Di atas tombol panah, lingkaran disembunyikan supaya tombolnya tidak tertutup.
    if ((e.target as HTMLElement).closest("button")) {
      root.classList.remove("has-cursor")
      return
    }
    const onItem = (e.target as HTMLElement).closest("a")
    cur.textContent = onItem ? cursorLabel : dragLabel
    root.classList.add("has-cursor")
  }
  const onPointerLeave = () => rootRef.current?.classList.remove("has-cursor")

  const shift = (dir: number) => {
    const st = s.current
    st.target = (st.target ?? st.pos) + dir * step
    kick()
  }

  // Fokus keyboard: pusatkan panel yang difokus.
  const focusItem = (j: number) => {
    const st = s.current
    const x = mod(j * step - st.pos + step, step * total) - step
    st.target = st.pos + (x + dims.w / 2 - dims.cw / 2)
    kick()
  }

  return (
    <div
      ref={rootRef}
      className={`arc ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerDown={onPointerDown}
      onClickCapture={onClickCapture}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="arc__track" style={{ height: height ? height + 48 : undefined }}>
        {dims.w
          ? Array.from({ length: total }, (_, j) => {
              const item = items[j % n]
              const original = j < n
              return (
                <a
                  key={j}
                  ref={(el) => {
                    itemRefs.current[j] = el
                  }}
                  href={item.href}
                  className="arc__item"
                  style={{ width: dims.w }}
                  draggable={false}
                  inert={!original}
                  aria-label={item.title}
                  onFocus={() => focusItem(j)}
                >
                  <span className="arc__title">
                    {item.meta ? <small>{item.meta}</small> : null}
                    {item.title}
                  </span>
                  <span className="arc__frame">
                    {item.image ? (
                      <img
                        ref={(el) => {
                          imgRefs.current[j] = el
                        }}
                        src={item.image}
                        alt=""
                        draggable={false}
                        loading="lazy"
                        onError={(e) => {
                          // Foto gagal dimuat: sembunyikan, bingkai polos tetap menjaga ukuran panel.
                          e.currentTarget.style.visibility = "hidden"
                        }}
                        style={{ objectPosition: item.focus || "50% 50%" }}
                      />
                    ) : null}
                  </span>
                  {item.caption ? <span className="arc__caption">{item.caption}</span> : null}
                  {item.tag ? <span className="arc__tag">{item.tag}</span> : null}
                </a>
              )
            })
          : null}
      </div>
      <div className="wrap arc__controls">
        <button type="button" onClick={() => shift(-1)} aria-label={prevLabel}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => shift(1)} aria-label={nextLabel}>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
        <span ref={countRef} className="arc__count mono-label" aria-hidden="true" />
      </div>
      <span ref={cursorRef} className="arc__cursor" aria-hidden="true">{dragLabel}</span>
    </div>
  )
}
