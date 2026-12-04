import { ArrowRight } from "lucide-react"
import { formatDate, type Article } from "@/data/articles"
import { routes } from "@/lib/routes"

/** Baris keterangan: kategori, tanggal, dan lama baca. */
export function ArticleMeta({ a }: { a: Article }) {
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
      <ArticleMeta a={a} />
      <h3>
        <a href={routes.article(a.slug)}>{a.title}</a>
      </h3>
      <p>{a.excerpt}</p>
      <span className="article-card__more" aria-hidden="true">
        Baca artikel <ArrowRight size={16} />
      </span>
    </article>
  )
}
