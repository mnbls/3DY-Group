// Menentukan nada (gelap/terang) untuk LiquidText (ditulis ulang karena file aslinya tidak disertakan).
// Bila prop `tone` tidak diisi, mengikuti color-scheme halaman; situs 3DY selalu gelap.
import { useSyncExternalStore } from "react"
import type { BjorkTone } from "./liquid-text-core-palette"

const query = "(prefers-color-scheme: light)"

function subscribe(cb: () => void) {
  const mq = window.matchMedia(query)
  mq.addEventListener("change", cb)
  return () => mq.removeEventListener("change", cb)
}

function getSnapshot(): BjorkTone {
  const scheme = getComputedStyle(document.documentElement).colorScheme
  if (scheme === "dark") return "dark"
  if (scheme === "light") return "light"
  return window.matchMedia(query).matches ? "light" : "dark"
}

export function useBjorkTone(tone?: BjorkTone): BjorkTone {
  const detected = useSyncExternalStore(subscribe, getSnapshot, () => "dark" as BjorkTone)
  return tone ?? detected
}
