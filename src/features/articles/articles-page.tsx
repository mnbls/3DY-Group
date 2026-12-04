import { ARTICLES } from "@/data/articles"
import { ArticleCard } from "./article-card"
import { ArticleDetail } from "./article-detail"

/** Halaman artikel: daftar bila tanpa ?slug=, halaman baca bila slug cocok. */
export default function ArticlesPage() {
  const slug = new URLSearchParams(location.search).get("slug")
  const found = slug ? ARTICLES.find((a) => a.slug === slug) : null
  if (found) return <ArticleDetail a={found} />

  return (
    <div className="wrap articles-index">
      <header className="page-head">
        <h1>Berita dan artikel</h1>
        <p className="lead">
          {slug
            ? "Artikel yang Anda cari tidak ditemukan. Coba salah satu artikel di bawah ini."
            : "Kabar terbaru dari 3DY Group dan wawasan dari anak-anak perusahaan kami."}
        </p>
      </header>
      <h2 className="sr-only">Semua artikel</h2>
      <div className="article-grid">
        {ARTICLES.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </div>
  )
}
