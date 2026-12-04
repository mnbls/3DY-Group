import { ArrowRight, Check } from "lucide-react"
import { BRANDS, CATEGORIES, PACKAGES, PRODUCTS } from "@/data/catalog"
import CategoryIcon from "@/components/category-icon"

/** Grid kategori solusi di beranda, tiap kartu membuka katalog yang sudah tersaring. */
export function SolutionsGrid() {
  return (
    <div className="solutions">
      {CATEGORIES.map((c) => {
        const n = PRODUCTS.filter((p) => p.category === c.id).length
        return (
          <a key={c.id} className="solution" href={`/katalog.html?kategori=${c.id}`}>
            <h3 className="solution__title">
              <CategoryIcon icon={c.icon} size={20} strokeWidth={2} />
              {c.label}
            </h3>
            <p>{c.summary}</p>
            <span className="solution__more">
              {n} produk <ArrowRight size={16} aria-hidden="true" />
            </span>
          </a>
        )
      })}
    </div>
  )
}

/** Deretan merek yang ditangani (teks, bukan logo, sampai ada izin pemakaian logo). */
export function BrandStrip() {
  return (
    <ul className="brands" aria-label="Merek yang kami tangani">
      {BRANDS.map((b) => (
        <li key={b}>
          <a href={`/katalog.html?merek=${encodeURIComponent(b)}`}>{b}</a>
        </li>
      ))}
    </ul>
  )
}

export function PackageCards() {
  return (
    <div className="packages">
      {PACKAGES.map((p) => (
        <article key={p.id} className="package">
          <p className="package__for">{p.forWho}</p>
          <h3>{p.name}</h3>
          <ul>
            {p.items.map((i) => (
              <li key={i}>
                <Check size={16} aria-hidden="true" /> {i}
              </li>
            ))}
          </ul>
          <div className="package__actions">
            <a className="btn btn--sm" href="/#kontak">Minta penawaran paket</a>
            <a className="package__link" href={`/katalog.html?kategori=${p.category}`}>Lihat produknya</a>
          </div>
        </article>
      ))}
    </div>
  )
}
