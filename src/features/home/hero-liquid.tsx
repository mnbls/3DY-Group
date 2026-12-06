import LiquidText from "@/components/ui/liquid-text"

/**
 * Judul hero "3DY GROUP" dengan efek tinta cair yang bisa ditarik kursor.
 * Nada "light": tanpa bayangan tepi, jadi hurufnya tidak terlalu timbul di atas latar putih-biru muda.
 * Huruf Archivo paling tebal (900) dan lebar ("expanded" = 125%), sama dengan gaya judul di navigasi dan footer.
 * Tinta biru tua (#0b2540, warna teks judul situs), kilap biru muda, dan tarikan tinta berona biru muda.
 */
export function HeroLiquid() {
  return (
    <LiquidText
      text={"3DY\nGROUP"}
      tone="light"
      fontSize={230}
      fontWeight={900}
      fontStretch="expanded"
      fontFamily='"Archivo Variable", "Archivo", "Arial Black", sans-serif'
      color="#0b2540"
      highlight="#cfe7fa"
      accentColor="#8ccaf2"
      ariaLabel="3DY Group"
    />
  )
}
