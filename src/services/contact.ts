// Lapisan pengiriman data ke luar situs. Situs ini statis (tidak punya server sendiri), jadi pesan
// formulir kontak dikirim ke layanan eksternal lewat satu endpoint HTTP, mis. Formspree, Getform,
// atau API milik sendiri. Alamatnya diatur lewat variabel lingkungan VITE_CONTACT_ENDPOINT
// (lihat .env.example dan docs/BACKEND.md). Tanpa itu, formulir jujur menyatakan belum aktif.

export type ContactMessage = {
  name: string
  company: string
  email: string
  topic: string
  message: string
}

export type SubmitResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" }

const ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim()

/** True bila endpoint pengiriman sudah diatur. */
export const contactConfigured = Boolean(ENDPOINT)

export async function submitContact(data: ContactMessage): Promise<SubmitResult> {
  if (!ENDPOINT) return { ok: false, reason: "not-configured" }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    })
    return res.ok ? { ok: true } : { ok: false, reason: "failed" }
  } catch {
    return { ok: false, reason: "failed" }
  }
}
