import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { ARTICLES, formatDate, type Article, type Block } from "@/data/articles"
import { SECTORS, SUBSIDIARIES, sectorUrl } from "@/data/subsidiaries"
import { url } from "@/lib/url"

const articleUrl = (a: Article) => url(`artikel.html?slug=${a.slug}`)

function Meta({ a }: { a: Article }) {
  return (
    <p className="article-meta">
      <span>{a.category}</span>
      <time dateTime={a.date}>{formatDate(a.date)}</time>
      <span>{a.readMinutes} menit baca</span>
    </p>
  )
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <article className="article-card">
      <Meta a={a} />
      <h3>
        <a href={articleUrl(a)}>{a.title}</a>
      </h3>
      <p>{a.excerpt}</p>
      <span className="article-card__more" aria-hidden="true">
        Baca artikel <ArrowRight size={16} />
      </span>
    </article>
  )
}

/** Tiga artikel terbaru, untuk beranda. */
export function LatestArticles() {
  return (
    <div className="article-grid">
      {ARTICLES.slice(0, 3).map((a) => (
        <ArticleCard key={a.slug} a={a} />
      ))}
    </div>
  )
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i}>{b.text}</h2>
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )
    case "note":
      return (
        <aside key={i} className="article-note">
          {b.text}
        </aside>
      )
    default:
      return <p key={i}>{b.text}</p>
  }
}

function ArticleDetail({ a }: { a: Article }) {
  const sector = SECTORS.find((x) => x.id === a.relatedSector)
  const hasCompanies = sector ? SUBSIDIARIES.some((s) => s.sector === sector.id) : false
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2)

  React.useEffect(() => {
    document.title = `${a.title} | 3DY Group`
    document.querySelector('meta[name="description"]')?.setAttribute("content", a.excerpt)
  }, [a])

  return (
    <article className="article wrap">
      <a className="back-link" href={url("artikel.html")}>
        <ArrowLeft size={16} aria-hidden="true" /> Berita dan artikel
      </a>
      <header className="article__head">
        <Meta a={a} />
        <h1>{a.title}</h1>
        <p className="lead">{a.excerpt}</p>
      </header>
      <div className="article__body">{a.body.map(renderBlock)}</div>

      <aside className="article-cta">
        <div>
          <h2>{sector && hasCompanies ? `Bidang terkait: ${sector.label}` : "Kenali 3DY Group"}</h2>
          <p>
            {sector && hasCompanies
              ? `Kenali anak perusahaan 3DY Group yang bergerak di bidang ${sector.label.toLowerCase()}.`
              : "Kenali anak-anak perusahaan yang bernaung di bawah 3DY Group."}
          </p>
        </div>
        <div className="hero__cta">
          <a className="btn btn--accent" href={sector && hasCompanies ? sectorUrl(sector.id) : url("anak-perusahaan.html")}>
            Lihat anak perusahaan
          </a>
          <a className="btn btn--ghost-light" href={url("kontak.html")}>Hubungi kami</a>
        </div>
      </aside>

      {others.length ? (
        <section className="article-more" aria-labelledby="more-title">
          <h2 id="more-title">Artikel lainnya</h2>
          <div className="article-grid article-grid--2">
            {others.map((x) => (
              <ArticleCard key={x.slug} a={x} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  )
}

export default function ArticlesApp() {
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
