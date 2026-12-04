import * as React from "react"
import type { Mode } from "@/data/catalog"

// Keranjang penawaran: disimpan di localStorage agar tetap ada saat pindah halaman.

export type QuoteItem = { productId: string; mode: Mode; qty: number }

const KEY = "3dy-quote"
const listeners = new Set<() => void>()
let cache: QuoteItem[] | null = null

function read(): QuoteItem[] {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(KEY)
    cache = raw ? (JSON.parse(raw) as QuoteItem[]) : []
  } catch {
    cache = []
  }
  return cache
}

function write(items: QuoteItem[]) {
  cache = items
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // penyimpanan penuh atau diblokir: tetap jalan di memori
  }
  listeners.forEach((l) => l())
}

// Sinkron antar tab.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return
    cache = null
    listeners.forEach((l) => l())
  })
}

export const quote = {
  add(productId: string, mode: Mode, qty = 1) {
    const items = read().slice()
    const found = items.find((i) => i.productId === productId && i.mode === mode)
    if (found) found.qty += qty
    else items.push({ productId, mode, qty })
    write(items.map((i) => ({ ...i })))
  },
  setQty(index: number, qty: number) {
    const items = read().map((i) => ({ ...i }))
    if (!items[index]) return
    if (qty <= 0) items.splice(index, 1)
    else items[index].qty = qty
    write(items)
  },
  setMode(index: number, mode: Mode) {
    const items = read().map((i) => ({ ...i }))
    if (items[index]) items[index].mode = mode
    write(items)
  },
  remove(index: number) {
    write(read().filter((_, i) => i !== index))
  },
  clear() {
    write([])
  },
}

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useQuote() {
  return React.useSyncExternalStore(subscribe, read, () => [] as QuoteItem[])
}

/** Event kecil agar tombol di mana saja bisa membuka panel penawaran. */
export const openQuotePanel = () => window.dispatchEvent(new Event("quote:open"))
