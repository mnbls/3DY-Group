import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import "./site"
import { FooterAreas, HomeAreas, HomeQuote, HomeStatement, HomeStats, HomeValues, HomeArc, HeroLiquid } from "./home-sections"
import AboutApp from "./about-app"
import SubsidiariesApp from "./subsidiaries-app"
import ArticlesApp, { LatestArticles } from "./articles-app"

// Satu entry untuk semua halaman: setiap bagian React dipasang bila elemennya ada.
const mounts: [string, React.ReactNode][] = [
  ["hero-liquid", <HeroLiquid />],
  ["home-statement", <HomeStatement />],
  ["home-stats", <HomeStats />],
  ["home-areas", <HomeAreas />],
  ["home-arc", <HomeArc />],
  ["home-values", <HomeValues />],
  ["home-quote", <HomeQuote />],
  ["artikel-terbaru", <LatestArticles />],
  ["footer-areas", <FooterAreas />],
  ["tentang-root", <AboutApp />],
  ["anak-perusahaan-root", <SubsidiariesApp />],
  ["artikel-root", <ArticlesApp />],
]
for (const [id, node] of mounts) {
  const el = document.getElementById(id)
  if (el) createRoot(el).render(<StrictMode>{node}</StrictMode>)
}
