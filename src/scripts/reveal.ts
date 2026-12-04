// Animasi muncul saat elemen berkelas .reveal masuk layar.

export function initReveal() {
  const items = document.querySelectorAll(".reveal")
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"))
    return
  }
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
}
