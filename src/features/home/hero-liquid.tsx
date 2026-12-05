import LiquidText from "@/components/ui/liquid-text"

/** Judul hero "3DY GROUP" dengan efek tinta cair yang bisa ditarik kursor. */
export function HeroLiquid() {
  return (
    <LiquidText
      text="3DY GROUP"
      tone="dark"
      fontSize={230}
      fontWeight={800}
      fontFamily='"Archivo Variable", "Archivo", "Arial Black", sans-serif'
      color="#f4f2ec"
      accentColor="#e8622c"
      ariaLabel="3DY Group"
    />
  )
}
