import LiquidText from "@/components/ui/liquid-text"

/**
 * Judul hero "3DY GROUP" dengan efek tinta cair yang bisa ditarik kursor.
 * Nada "light": tanpa bayangan tepi, jadi hurufnya tidak terlalu timbul di atas latar putih-biru muda.
 * Tinta biru (#155fa3, 6,6:1 terhadap putih), kilap putih kebiruan, dan tarikan tinta berona biru muda.
 */
export function HeroLiquid() {
  return (
    <LiquidText
      text="3DY GROUP"
      tone="light"
      fontSize={230}
      fontWeight={800}
      fontFamily='"Archivo Variable", "Archivo", "Arial Black", sans-serif'
      color="#155fa3"
      highlight="#e6f3fd"
      accentColor="#8ccaf2"
      ariaLabel="3DY Group"
    />
  )
}
