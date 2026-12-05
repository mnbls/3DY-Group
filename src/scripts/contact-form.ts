// Formulir kontak: validasi di sisi pengguna, lalu kirim lewat services/contact.ts.
import { contactConfigured, submitContact } from "@/services/contact"

const EMAIL = /^\S+@\S+\.\S+$/

type Field = HTMLInputElement | HTMLTextAreaElement

/** Pesan galat per kolom: menyebut masalahnya dan cara memperbaikinya. */
function errorFor(field: Field): string {
  const value = field.value.trim()
  if (field.name === "name" && !value) return "Isi nama Anda."
  if (field.name === "email") {
    if (!value) return "Isi alamat email Anda."
    if (!EMAIL.test(value)) return "Periksa alamat email, contoh: nama@perusahaan.com."
  }
  if (field.name === "message" && !value) return "Tulis pesan Anda."
  return ""
}

function showError(field: Field, message: string) {
  field.setAttribute("aria-invalid", String(message !== ""))
  const slot = document.getElementById(`${field.id}-err`)
  if (slot) slot.textContent = message
}

export function initContactForm() {
  const form = document.getElementById("contact-form") as HTMLFormElement | null
  if (!form) return
  const status = form.querySelector<HTMLElement>(".form__status")!
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!
  const fields = Array.from(form.querySelectorAll<Field>("[required]"))

  // Pengunjung tahu sejak awal bila formulir belum tersambung ke penerima pesan.
  const notice = document.getElementById("form-notice")
  if (notice && !contactConfigured) notice.hidden = false

  // ?topik=karier memilih keperluan otomatis, mis. dari tautan Karier di footer.
  const params = new URLSearchParams(location.search)
  const topic = params.get("topik")
  const select = form.querySelector<HTMLSelectElement>("#f-topic")
  if (topic && select && Array.from(select.options).some((o) => o.value === topic)) select.value = topic
  const company = params.get("perusahaan")
  const message = form.querySelector<HTMLTextAreaElement>("#f-msg")
  if (company && message && !message.value) message.value = `Untuk ${company}: `

  // Setelah ditandai salah, galat diperbarui saat pengguna mengetik.
  fields.forEach((field) =>
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") showError(field, errorFor(field))
    }),
  )

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    let firstInvalid: Field | null = null
    for (const field of fields) {
      const msg = errorFor(field)
      showError(field, msg)
      if (msg && !firstInvalid) firstInvalid = field
    }
    if (firstInvalid) {
      status.textContent = "Ada kolom yang perlu dilengkapi."
      firstInvalid.focus()
      return
    }

    if (!contactConfigured) {
      status.textContent = "Formulir belum aktif, jadi pesan belum bisa dikirim. Silakan hubungi kami lewat email atau telepon kantor pusat."
      return
    }

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    button.disabled = true
    status.textContent = "Mengirim…"
    const result = await submitContact({
      name: data.name ?? "",
      company: data.company ?? "",
      email: data.email ?? "",
      topic: select?.selectedOptions[0]?.text ?? data.topic ?? "",
      message: data.message ?? "",
    })
    button.disabled = false
    if (result.ok) {
      status.textContent = "Terima kasih. Pesan Anda sudah kami terima dan tim kami akan menghubungi Anda."
      form.reset()
    } else {
      status.textContent = "Pesan belum terkirim. Coba lagi sebentar lagi, atau hubungi kami lewat email atau telepon."
    }
  })
}
