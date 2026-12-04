// Loop animasi untuk LiquidText (ditulis ulang karena file aslinya tidak disertakan).
// Hanya berjalan saat elemen terlihat di layar dan tab browser aktif, supaya hemat baterai.
import { useEffect, useRef, type RefObject } from "react"

export function useVisibleLoop<T extends HTMLElement>(
  ref: RefObject<T | null>,
  frame: (dt: number) => void,
  options: { enabled?: boolean } = {},
) {
  const enabled = options.enabled ?? true
  const frameRef = useRef(frame)
  frameRef.current = frame

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    let raf = 0
    let last = 0
    let inView = false

    const loop = (now: number) => {
      raf = 0
      // dt dalam detik, dibatasi agar simulasi tidak "melompat" setelah tab tidak aktif.
      const dt = last ? Math.min(1 / 20, (now - last) / 1000) : 1 / 60
      last = now
      frameRef.current(dt)
      start()
    }
    const start = () => {
      if (!raf && inView && !document.hidden) raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) start()
      else stop()
    })
    io.observe(el)
    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
      stop()
    }
  }, [ref, enabled])
}
