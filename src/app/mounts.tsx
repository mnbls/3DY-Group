import type { ReactNode } from "react"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import AboutPage from "@/features/about/about-page"
import ArticlesPage from "@/features/articles/articles-page"
import { LatestArticles } from "@/features/articles/latest-articles"
import { SubsidiaryContacts } from "@/features/contact/subsidiary-contacts"
import { HomeAreas } from "@/features/home/areas"
import { BrandMarquee } from "@/features/home/brand-marquee"
import { CtaPendulum } from "@/features/home/cta-pendulum"
import { FeaturedSubsidiary } from "@/features/home/featured-subsidiary"
import { HeroLiquid } from "@/features/home/hero-liquid"
import { HomeQuote } from "@/features/home/quote"
import { HomeStatement } from "@/features/home/statement"
import { HomeStats } from "@/features/home/stats"
import { SubsidiariesCarousel } from "@/features/home/subsidiaries-carousel"
import { HomeValues } from "@/features/home/values"
import { FooterAreas } from "@/features/layout/footer-areas"
import SubsidiariesPage from "@/features/subsidiaries/subsidiaries-page"

/**
 * Tabel pemasangan: id elemen di berkas HTML → komponen React yang dipasang di sana.
 * Halaman HTML hanya menyediakan elemen kosong (mis. <div id="home-stats">); isinya datang dari sini.
 * Elemen yang tidak ada di suatu halaman dilewati, jadi satu tabel melayani semua halaman.
 */
const MOUNTS: [id: string, node: ReactNode][] = [
  // Beranda (index.html)
  ["hero-liquid", <HeroLiquid />],
  ["home-brands", <BrandMarquee />],
  ["home-statement", <HomeStatement />],
  ["home-featured", <FeaturedSubsidiary />],
  ["home-areas", <HomeAreas />],
  ["home-arc", <SubsidiariesCarousel />],
  ["home-stats", <HomeStats />],
  ["home-values", <HomeValues />],
  ["home-quote", <HomeQuote />],
  ["artikel-terbaru", <LatestArticles />],
  ["home-cta", <CtaPendulum />],
  // Halaman dalam
  ["tentang-root", <AboutPage />],
  ["anak-perusahaan-root", <SubsidiariesPage />],
  ["artikel-root", <ArticlesPage />],
  ["contact-subsidiaries", <SubsidiaryContacts />],
  // Footer (semua halaman)
  ["footer-areas", <FooterAreas />],
]

export function mountApp() {
  for (const [id, node] of MOUNTS) {
    const el = document.getElementById(id)
    if (el) createRoot(el).render(<StrictMode>{node}</StrictMode>)
  }
}
