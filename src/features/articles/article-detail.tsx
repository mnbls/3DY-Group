import * as React from "react"
import { ArrowLeft } from "lucide-react"
import { ARTICLES, type Article, type Block } from "@/data/articles"
import { SECTORS, SUBSIDIARIES } from "@/data/subsidiaries"
import { routes } from "@/lib/routes"
import { ArticleCard, ArticleMeta } from "./article-card"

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

/** Halaman baca satu artikel, dengan ajakan ke bidang usaha terkait. */
export function ArticleDetail({ a }: { a: Article }) {
  const sector = SECTORS.find((x) => x.id === a.relatedSector)
  const hasCompanies = sector ? SUBSIDIARIES.some((s) => s.sector === sector.id) : false
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 2)

  React.useEffect(() => {
    document.title = `${a.title} | 3DY Group`
    document.querySelector('meta[name="description"]')?.setAttribute("content", a.excerpt)
  }, [a])

  return (
    <article className="article wrap">
      <a className="back-link" href={routes.articles}>
        <ArrowLeft size={16} aria-hidden="true" /> Berita dan artikel
      </a>
      <header className="article__head">
        <ArticleMeta a={a} />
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
          <a className="btn btn--accent" href={sector && hasCompanies ? routes.sector(sector.id) : routes.subsidiaries}>
            Lihat anak perusahaan
          </a>
          <a className="btn btn--ghost-light" href={routes.contact}>Hubungi kami</a>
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
