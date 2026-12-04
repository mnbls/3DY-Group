// Helper kanvas untuk LiquidText (ditulis ulang karena file aslinya tidak disertakan).
import { useEffect, useState, type RefObject } from "react"

/** Batas device pixel ratio supaya kanvas WebGL tidak terlalu berat di layar sangat tajam. */
export function defaultMaxDpr(): number {
  if (typeof window === "undefined") return 1
  return Math.min(2, window.devicePixelRatio || 1)
}

/** Mengatur resolusi kanvas (piksel fisik) dan ukuran tampilnya (CSS px). Mengembalikan dpr yang dipakai. */
export function sizeCanvas(canvas: HTMLCanvasElement, width: number, height: number, maxDpr: number): number {
  const dpr = Math.max(1, Math.min(maxDpr, window.devicePixelRatio || 1))
  const w = Math.max(1, Math.round(width * dpr))
  const h = Math.max(1, Math.round(height * dpr))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  return dpr
}

/** Lebar dan tinggi elemen (CSS px), diperbarui lewat ResizeObserver. */
export function useElementSize<T extends HTMLElement>(ref: RefObject<T | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const width = Math.round(el.clientWidth)
      const height = Math.round(el.clientHeight)
      setSize((s) => (s.width === width && s.height === height ? s : { width, height }))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return size
}
