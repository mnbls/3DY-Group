import { initials, sectorOf, type Subsidiary } from "@/data/subsidiaries"
import TextParallaxContent from "@/components/ui/text-parallax-content"
import { routes } from "@/lib/routes"

/** Satu anak perusahaan sebagai bagian gulir: foto besar dengan nama di atasnya, ringkasan dan tautan profil di bawahnya. */
export function CompanyParallax({ s }: { s: Subsidiary }) {
  return (
    <TextParallaxContent
      imgUrl={s.photo}
      imgFocus={s.photoFocus}
      subheading={sectorOf(s)?.label ?? ""}
      heading={s.name}
      fallbackMark={initials(s.name)}
    >
      <div className="tpc__body">
        <p className="tpc__summary">{s.summary}</p>
        <a className="btn" href={routes.subsidiary(s.slug)}>
          Lihat profil<span className="sr-only"> {s.name}</span>
        </a>
      </div>
    </TextParallaxContent>
  )
}
