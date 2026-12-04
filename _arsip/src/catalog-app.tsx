import * as React from "react"
import { Check, Plus } from "lucide-react"
import { BRANDS, CATEGORIES, MODES, PRODUCTS, type Mode, type Product } from "@/data/catalog"
import { quote, openQuotePanel } from "@/lib/quote"
import CategoryIcon from "@/components/category-icon"

// Filter disimpan di URL (?kategori=cctv&merek=Yealink&mode=sewa) agar bisa dibagikan.
function readParams() {
  const p = new URLSearchParams(location.search)
  return { kategori: p.get("kategori") || "", merek: p.get("merek") || "", mode: (p.get("mode") || "") as Mode | "" }
}

function ProductCard({ p }: { p: Product }) {
  const cat = CATEGORIES.find((c) => c.id === p.category)!
  const [mode, setMode] = React.useState<Mode>(p.modes[0])
  const [added, setAdded] = React.useState(false)

  React.useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1800)
    return () => clearTimeout(t)
  }, [added])

  return (
    <article className="product">
      <div className="product__visual">
        <CategoryIcon icon={cat.icon} size={36} strokeWidth={1.6} />
      </div>
      <div className="product__body">
        <p className="product__brand">{p.brand}</p>
        <h3>{p.name}</h3>
        <p className="product__summary">{p.summary}</p>
        <div className="product__modes" role="radiogroup" aria-label={`Cara pengadaan ${p.name}`}>
          {p.modes.map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
            >
              {MODES.find((x) => x.id === m)!.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn--sm product__add"
          onClick={() => {
            quote.add(p.id, mode)
            setAdded(true)
          }}
        >
          {added ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          {added ? "Ditambahkan" : "Tambah ke penawaran"}
        </button>
        {added ? (
          <button type="button" className="product__view" onClick={openQuotePanel}>
            Lihat daftar
          </button>
        ) : null}
      </div>
    </article>
  )
}

export default function CatalogApp() {
  const [filters, setFilters] = React.useState(readParams)

  React.useEffect(() => {
    const p = new URLSearchParams()
    if (filters.kategori) p.set("kategori", filters.kategori)
    if (filters.merek) p.set("merek", filters.merek)
    if (filters.mode) p.set("mode", filters.mode)
    const qs = p.toString()
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""))
  }, [filters])

  const set = (patch: Partial<typeof filters>) => setFilters((f) => ({ ...f, ...patch }))

  const shown = PRODUCTS.filter(
    (p) =>
      (!filters.kategori || p.category === filters.kategori) &&
      (!filters.merek || p.brand === filters.merek) &&
      (!filters.mode || p.modes.includes(filters.mode)),
  )
  const brandsInUse = BRANDS.filter((b) => PRODUCTS.some((p) => p.brand === b))
  const activeCat = CATEGORIES.find((c) => c.id === filters.kategori)

  return (
    <div className="catalog wrap">
      <header className="page-head">
        <h1>{activeCat ? activeCat.label : "Katalog produk"}</h1>
        <p className="lead">
          {activeCat
            ? activeCat.summary
            : "Pilih produk, tentukan beli, sewa, atau instalasi, lalu kirim daftar Anda. Tim kami membalas dengan penawaran harga."}
        </p>
      </header>

      <div className="catalog__layout">
        <aside className="filters" aria-label="Saring produk">
          <fieldset>
            <legend>Kategori</legend>
            <button type="button" aria-pressed={!filters.kategori} onClick={() => set({ kategori: "" })}>
              Semua kategori
            </button>
            {CATEGORIES.map((c) => (
              <button key={c.id} type="button" aria-pressed={filters.kategori === c.id} onClick={() => set({ kategori: c.id })}>
                <CategoryIcon icon={c.icon} size={16} /> {c.label}
              </button>
            ))}
          </fieldset>

          <fieldset>
            <legend>Cara pengadaan</legend>
            <div className="chips">
              <button type="button" aria-pressed={!filters.mode} onClick={() => set({ mode: "" })}>Semua</button>
              {MODES.map((m) => (
                <button key={m.id} type="button" aria-pressed={filters.mode === m.id} onClick={() => set({ mode: m.id })}>
                  {m.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Merek</legend>
            <select aria-label="Merek" value={filters.merek} onChange={(e) => set({ merek: e.target.value })}>
              <option value="">Semua merek</option>
              {brandsInUse.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </fieldset>
        </aside>

        <section aria-label="Daftar produk">
          <p className="catalog__count" aria-live="polite">{shown.length} produk</p>
          {shown.length ? (
            <div className="product-grid">
              {shown.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <div className="catalog__empty">
              <p>Belum ada produk yang cocok dengan pilihan ini. Kebutuhan Anda tetap bisa kami bantu.</p>
              <div className="hero__cta">
                <button type="button" className="btn btn--ghost" onClick={() => setFilters({ kategori: "", merek: "", mode: "" })}>
                  Hapus filter
                </button>
                <a className="btn" href="/#kontak">Tanya tim kami</a>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
