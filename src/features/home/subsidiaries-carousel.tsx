import ArcCarousel, { type ArcItem } from "@/components/ui/arc-carousel"
import { SUBSIDIARIES, sectorOf } from "@/data/subsidiaries"
import { pad } from "@/lib/format"
import { routes } from "@/lib/routes"

/** Carousel melengkung berisi anak perusahaan. */
export function SubsidiariesCarousel() {
  const items: ArcItem[] = SUBSIDIARIES.map((s, i) => ({
    title: s.name,
    meta: pad(i + 1),
    href: routes.subsidiary(s.slug),
    image: s.photo,
    focus: s.photoFocus,
    caption: s.summary,
    tag: sectorOf(s)?.label,
  }))
  return <ArcCarousel items={items} label="Anak perusahaan 3DY Group" cursorLabel="Lihat" dragLabel="Geser" />
}
