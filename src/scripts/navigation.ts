// Perilaku navigasi: garis bawah saat digulir, penanda halaman aktif, dan menu HP.

export function initNavigation() {
  const nav = document.querySelector<HTMLElement>(".nav")
  if (nav) {
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
  }

  // Tandai tautan halaman aktif (beranda dikenali dari "/" atau "/index.html").
  const here = location.pathname.replace(/\/index\.html$/, "/")
  document.querySelectorAll<HTMLAnchorElement>(".nav__links a, .mobile-menu a").forEach((a) => {
    if (a.pathname === here && !a.hash) a.setAttribute("aria-current", "page")
  })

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
}
