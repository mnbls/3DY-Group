// Formulir kontak: validasi di sisi pengguna, lalu kirim lewat services/contact.ts.
import { contactConfigured, submitContact } from "@/services/contact"

const EMAIL = /^\S+@\S+\.\S+$/

export function initContactForm() {
  const form = document.getElementById("contact-form") as HTMLFormElement | null
  if (!form) return
  const status = form.querySelector<HTMLElement>(".form__status")!
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!

  form.addEventListener("submit", async (e) => {
    e.preventDefault()

    let firstInvalid: HTMLInputElement | null = null
    form.querySelectorAll<HTMLInputElement>("[required]").forEach((field) => {
      const ok = field.value.trim() !== "" && (field.type !== "email" || EMAIL.test(field.value))
      field.setAttribute("aria-invalid", String(!ok))
      if (!ok && !firstInvalid) firstInvalid = field
    })
    if (firstInvalid) {
      status.textContent = "Mohon lengkapi nama, email yang valid, dan pesan Anda."
      ;(firstInvalid as HTMLInputElement).focus()
      return
    }

    if (!contactConfigured) {
      status.textContent = "Formulir belum aktif. Silakan hubungi kami lewat email atau telepon di samping."
      return
    }

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    button.disabled = true
    status.textContent = "Mengirim…"
    const result = await submitContact({
      name: data.name ?? "",
      company: data.company ?? "",
      email: data.email ?? "",
      topic: data.topic ?? "",
      message: data.message ?? "",
    })
    button.disabled = false
    if (result.ok) {
      status.textContent = "Terima kasih! Pesan Anda sudah kami terima. Tim kami akan segera menghubungi Anda."
      form.reset()
    } else {
      status.textContent = "Pesan belum terkirim. Coba lagi sebentar lagi, atau hubungi kami lewat email atau telepon."
    }
  })
}
