// Perilaku halaman yang tidak memakai React: navigasi, animasi muncul, formulir, dan tahun footer.
import { initContactForm } from "./contact-form"
import { initNavigation } from "./navigation"
import { initReveal } from "./reveal"

export function initPageScripts() {
  document.documentElement.classList.remove("no-js")
  initNavigation()
  initReveal()
  initContactForm()
  const year = document.getElementById("year")
  if (year) year.textContent = String(new Date().getFullYear())
}
