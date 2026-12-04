import * as React from "react"
import { ClipboardList, Copy, Minus, Plus, Send, Trash2, X } from "lucide-react"
import { MODES, PRODUCTS, type Mode } from "@/data/catalog"
import { quote, useQuote } from "@/lib/quote"
import { WHATSAPP_NUMBER, whatsappLink } from "@/config"

/** Tombol mengambang + panel daftar penawaran. Dipasang di semua halaman. */
export default function QuotePanel() {
  const items = useQuote()
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [note, setNote] = React.useState("")
  const [status, setStatus] = React.useState("")
  const [error, setError] = React.useState("")
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const count = items.reduce((n, i) => n + i.qty, 0)

  React.useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener("quote:open", onOpen)
    return () => window.removeEventListener("quote:open", onOpen)
  }, [])

  React.useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  const message = () => {
    const lines = items.map((i, n) => {
      const p = PRODUCTS.find((x) => x.id === i.productId)
      const mode = MODES.find((m) => m.id === i.mode)?.label
      return `${n + 1}. ${p ? p.name + " (" + p.brand + ")" : i.productId} x${i.qty} - ${mode}`
    })
    const out = ["Halo 3DY Group, saya ingin meminta penawaran:", "", ...lines, "", `Nama: ${name}`]
    if (company) out.push(`Perusahaan: ${company}`)
    if (note) out.push(`Catatan: ${note}`)
    return out.join("\n")
  }

  const validate = () => {
    if (!name.trim()) {
      setError("Isi nama Anda dulu.")
      return false
    }
    setError("")
    return true
  }

  const send = () => {
    if (!validate()) return
    const link = whatsappLink(message())
    if (link) window.open(link, "_blank", "noopener")
  }

  const copy = async () => {
    if (!validate()) return
    try {
      await navigator.clipboard.writeText(message())
      setStatus("Daftar disalin. Tempelkan ke email atau WhatsApp tim kami.")
    } catch {
      setStatus("Tidak bisa menyalin otomatis. Pilih teks secara manual.")
    }
  }

  return (
    <>
      <button type="button" className="quote-fab" onClick={() => setOpen(true)} aria-label={`Buka daftar penawaran, ${count} barang`}>
        <ClipboardList size={18} aria-hidden="true" />
        <span>Penawaran</span>
        <b>{count}</b>
      </button>

      {open ? (
        <div className="quote-overlay" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <aside className="quote-panel" role="dialog" aria-modal="true" aria-labelledby="quote-title">
            <header className="quote-panel__head">
              <h2 id="quote-title">Daftar penawaran</h2>
              <button ref={closeRef} type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Tutup">
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="quote-empty">
                <p>Belum ada produk di daftar. Pilih produk di katalog, tentukan beli, sewa, atau instalasi, lalu tambahkan ke sini.</p>
                <a className="btn" href="/katalog.html">Buka katalog</a>
              </div>
            ) : (
              <>
                <ul className="quote-list">
                  {items.map((i, n) => {
                    const p = PRODUCTS.find((x) => x.id === i.productId)
                    if (!p) return null
                    return (
                      <li key={i.productId + i.mode}>
                        <div className="quote-list__info">
                          <strong>{p.name}</strong>
                          <span>{p.brand}</span>
                        </div>
                        <select
                          aria-label={`Cara pengadaan ${p.name}`}
                          value={i.mode}
                          onChange={(e) => quote.setMode(n, e.target.value as Mode)}
                        >
                          {MODES.filter((m) => p.modes.includes(m.id)).map((m) => (
                            <option key={m.id} value={m.id}>{m.label}</option>
                          ))}
                        </select>
                        <div className="qty">
                          <button type="button" onClick={() => quote.setQty(n, i.qty - 1)} aria-label={`Kurangi ${p.name}`}><Minus size={14} aria-hidden="true" /></button>
                          <span aria-live="polite">{i.qty}</span>
                          <button type="button" onClick={() => quote.setQty(n, i.qty + 1)} aria-label={`Tambah ${p.name}`}><Plus size={14} aria-hidden="true" /></button>
                        </div>
                        <button type="button" className="icon-btn" onClick={() => quote.remove(n)} aria-label={`Hapus ${p.name}`}>
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </li>
                    )
                  })}
                </ul>

                <div className="quote-form">
                  <label>
                    Nama
                    <input value={name} onChange={(e) => { setName(e.target.value); setError("") }} autoComplete="name" aria-invalid={error ? true : undefined} />
                  </label>
                  {error ? <p className="quote-error">{error}</p> : null}
                  <label>
                    Perusahaan
                    <input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
                  </label>
                  <label>
                    Catatan
                    <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Lokasi, jadwal, atau kebutuhan khusus" />
                  </label>
                </div>

                <footer className="quote-panel__foot">
                  {WHATSAPP_NUMBER ? (
                    <button type="button" className="btn btn--accent" onClick={send}>
                      <Send size={16} aria-hidden="true" /> Kirim lewat WhatsApp
                    </button>
                  ) : null}
                  <button type="button" className="btn btn--ghost" onClick={copy}>
                    <Copy size={16} aria-hidden="true" /> Salin daftar
                  </button>
                  <p className="quote-status" role="status">{status}</p>
                </footer>
              </>
            )}
          </aside>
        </div>
      ) : null}
    </>
  )
}
