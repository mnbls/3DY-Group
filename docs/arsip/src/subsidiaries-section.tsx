import DuotoneTeamRoster, { type TeamMember } from "@/components/ui/duotone-team-roster"
import { SUBSIDIARIES, activeSectors, joinList, sectorOf, subsidiaryUrl } from "@/data/subsidiaries"

// Komponen roster memakai bentuk data "TeamMember"; tiap anak perusahaan dipetakan ke situ.
const cards: TeamMember[] = SUBSIDIARIES.map((s) => {
  const sector = sectorOf(s)
  return {
    name: s.name,
    role: sector ? sector.label : "",
    craft: sector ? sector.short : undefined,
    bio: s.summary,
    photo: s.photo,
    focus: s.photoFocus || "50% 50%",
    href: subsidiaryUrl(s),
    linkLabel: "Lihat profil",
  }
})

const sectorList = joinList(activeSectors().map((x) => x.label))

// Hero / landing page: judul jadi <h1>, tinggi = layar dikurangi navbar.
export default function SubsidiariesSection() {
  return (
    <DuotoneTeamRoster
      members={cards}
      headingAs="h1"
      eyebrow=""
      title={"3DY\nGroup"}
      intro={`Perusahaan holding yang menaungi ${SUBSIDIARIES.length} anak perusahaan di bidang ${sectorList}.`}
      cta={{ label: "Kenali anak perusahaan", href: "/anak-perusahaan.html" }}
      secondaryCta={{ label: "Tentang kami", href: "/tentang.html" }}
      palette={{
        ground: "#08121f",
        deep: "#0c1a2e",
        hot: "#c98428",
        glow: "#f2c06b",
        ink: "#fff6e6",
        shadow: "#08121f",
        highlight: "#ffe9c4",
      }}
      fontFamily='"Onest", system-ui, sans-serif'
      stretch={1}
      height="calc(100svh - 72px)"
      labels={{
        pause: "Jeda",
        play: "Putar",
        team: "Anak perusahaan 3DY Group",
        openRole: "Info",
        hiring: "Info",
        roleLink: "Selengkapnya",
        memberLink: "Lihat profil",
      }}
    />
  )
}
