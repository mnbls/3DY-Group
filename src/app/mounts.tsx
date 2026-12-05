import type { ReactNode } from "react"
import { StrictMode, Suspense, lazy } from "react"
import { createRoot } from "react-dom/client"
import AboutPage from "@/features/about/about-page"
import ArticlesPage from "@/features/articles/articles-page"
import { LatestArticles } from "@/features/articles/latest-articles"
import { HomeAreas } from "@/features/home/areas"
import { BrandMarquee } from "@/features/home/brand-marquee"
import { FeaturedSubsidiary } from "@/features/home/featured-subsidiary"
import { HomeQuote } from "@/features/home/quote"
import { HomeStatement } from "@/features/home/statement"
import { HomeStats } from "@/features/home/stats"
import { SubsidiariesCarousel } from "@/features/home/subsidiaries-carousel"
import { HomeValues } from "@/features/home/values"
import { FooterAreas } from "@/features/layout/footer-areas"
import SubsidiariesPage from "@/features/subsidiaries/subsidiaries-page"

// Kanvas tinta cair dimuat terpisah supaya tidak memperlambat isi halaman lain;
// selama dimuat, judul statis yang sama tetap tampil.
const HeroLiquid = lazy(() => import("@/features/home/hero-liquid").then((m) => ({ default: m.HeroLiquid })))
const heroFallback = <span className="hero__fallback display">3DY GROUP</span>

/**
 * Tabel pemasangan: id elemen di berkas HTML → komponen React yang dipasang di sana.
 * Halaman HTML hanya menyediakan elemen kosong (mis. <div id="home-stats">); isinya datang dari sini.
 * Elemen yang tidak ada di suatu halaman dilewati, jadi satu tabel melayani semua halaman.
 */
const MOUNTS: [id: string, node: ReactNode][] = [
  // Beranda (index.html)
  ["hero-liquid", <Suspense fallback={heroFallback}><HeroLiquid /></Suspense>],
  ["home-brands", <BrandMarquee />],
  ["home-statement", <HomeStatement />],
  ["home-featured", <FeaturedSubsidiary />],
  ["home-areas", <HomeAreas />],
  ["home-arc", <SubsidiariesCarousel />],
  ["home-stats", <HomeStats />],
  ["home-values", <HomeValues />],
  ["home-quote", <HomeQuote />],
  ["artikel-terbaru", <LatestArticles />],
  // Halaman dalam
  ["tentang-root", <AboutPage />],
  ["anak-perusahaan-root", <SubsidiariesPage />],
  ["artikel-root", <ArticlesPage />],
  // Footer (semua halaman)
  ["footer-areas", <FooterAreas />],
]

export function mountApp() {
  for (const [id, node] of MOUNTS) {
    const el = document.getElementById(id)
    if (el) createRoot(el).render(<StrictMode>{node}</StrictMode>)
  }
}
