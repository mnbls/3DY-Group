export {}

document.documentElement.classList.remove("no-js")

// Nav border on scroll
const nav = document.querySelector<HTMLElement>(".nav")
if (nav) {
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8)
  window.addEventListener("scroll", onScroll, { passive: true })
  onScroll()
}

// Tandai link navigasi halaman aktif
document.querySelectorAll<HTMLAnchorElement>(".nav__links a, .mobile-menu a").forEach((a) => {
  const here = location.pathname.replace(/\/index\.html$/, "/")
  if (a.pathname === here && !a.hash) a.setAttribute("aria-current", "page")
})

// Mobile menu
const toggle = document.querySelector<HTMLButtonElement>(".nav__toggle")
const menu = document.getElementById("mobile-menu")
if (toggle && menu) {
  const setMenu = (open: boolean) => {
    toggle.setAttribute("aria-expanded", String(open))
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu")
    menu.hidden = !open
  }
  toggle.addEventListener("click", () => setMenu(menu.hasAttribute("hidden")))
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).tagName === "A") setMenu(false)
  })
}

// Reveal on scroll
const items = document.querySelectorAll(".reveal")
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in")
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 },
  )
  items.forEach((el) => io.observe(el))
} else {
  items.forEach((el) => el.classList.add("is-in"))
}

// Contact form (front-end only).
// TODO: hubungkan ke backend / layanan form (mis. endpoint API, Formspree, atau email server).
const form = document.getElementById("contact-form") as HTMLFormElement | null
if (form) {
  const status = form.querySelector<HTMLElement>(".form__status")!
  form.addEventListener("submit", (e) => {
    e.preventDefault()
    let firstInvalid: HTMLInputElement | null = null
    form.querySelectorAll<HTMLInputElement>("[required]").forEach((field) => {
      const ok = field.value.trim() !== "" && (field.type !== "email" || /^\S+@\S+\.\S+$/.test(field.value))
      field.setAttribute("aria-invalid", String(!ok))
      if (!ok && !firstInvalid) firstInvalid = field
    })
    if (firstInvalid) {
      status.textContent = "Mohon lengkapi nama, email yang valid, dan pesan Anda."
      ;(firstInvalid as HTMLInputElement).focus()
      return
    }
    status.textContent = "Terima kasih! Pesan Anda sudah kami terima. Tim kami akan segera menghubungi Anda."
    form.reset()
  })
}

const year = document.getElementById("year")
if (year) year.textContent = String(new Date().getFullYear())
