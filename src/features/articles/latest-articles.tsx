import { ARTICLES } from "@/data/articles"
import { ArticleCard } from "./article-card"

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
