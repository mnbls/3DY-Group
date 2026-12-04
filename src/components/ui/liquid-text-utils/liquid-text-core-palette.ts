// Palet nada untuk LiquidText (ditulis ulang karena file aslinya tidak disertakan).
export type BjorkTone = "dark" | "light"

export const BJORK_PALETTE: Record<BjorkTone, { text: string; background: string }> = {
  dark: { text: "#f4f2ec", background: "#0b0b0c" },
  light: { text: "#111111", background: "#f6f5f1" },
}
