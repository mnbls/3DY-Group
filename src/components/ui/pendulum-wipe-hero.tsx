"use client"

import * as React from "react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

/**
 * PendulumWipeHero (disesuaikan untuk 3DY Group)
 *
 * Sebuah label tergantung pada tali dari titik tumpu di atas bingkai. Garis tali
 * adalah tepi penghapus (wipe) antara dua wajah halaman yang sama: gelap (pertanyaan)
 * dan terang (jawaban). Setiap ayunan membalik halaman di bawah tali, dan tiap wajah
 * baru memuat judul berikutnya hanya saat wajah itu tersembunyi penuh, jadi teks tidak "loncat".
 *
 * Fisika: pendulum ganda teredam (tali + label yang berputar pada cincinnya), langkah tetap 240 Hz.
 * Label bisa ditarik dan dilempar, diketuk untuk dorongan kecil, atau difokus lalu digerakkan
 * dengan tombol panah. Bila tak disentuh, pompa energi menjaganya tetap berayun cukup lebar.
 *
 * Aksesibilitas: hanya wajah gelap yang masuk pohon aksesibilitas dan urutan tab; wajah terang
 * adalah bayangannya (aria-hidden). Judul yang berganti disembunyikan dari pembaca layar dan
 * diganti satu judul statis (`srTitle`). Dengan "kurangi gerakan", tali diam di tepi kiri.
 */

export type PendulumWipeHeroProps = {
  /** Panjang CSS apa pun. Harus pasti: hero menata diri terhadapnya. */
  height?: number | string
  /** Judul wajah gelap (pertanyaan). Pakai "\n" untuk baris baru. */
  questions: string[]
  /** Judul wajah terang (jawaban). Pakai "\n" untuk baris baru. */
  answers: string[]
  /** Judul statis untuk pembaca layar (judul yang berganti disembunyikan dari mereka). */
  srTitle: string
  /** Kalimat pendukung di bawah judul. */
  tagline?: string
  /** Tombol utama, opsional: tanpa ini komponen hanya hiasan bergerak. */
  ctaLabel?: string
  ctaHref?: string
  /** Tautan kedua yang lebih kecil, opsional. */
  secondaryLabel?: string
  secondaryHref?: string
  /** Gambar label: transparan, cincin di tengah atas, rasio 240 x 292. */
  charm?: string
  /** Label aksesibel untuk tombol label. */
  charmLabel?: string
  /** Tetap berayun saat tidak disentuh. */
  autoplay?: boolean
  /** Hanya hiasan: disembunyikan dari pembaca layar dan urutan tab; ajakan nyata ada di luar komponen. */
  decorative?: boolean
  className?: string
}

const INK = "#0b2540"
const BONE = "#ffffff"
const ACCENT = "#8ccaf2"
const DISPLAY = '"Archivo Variable", "Archivo", "Arial Black", sans-serif'
/** 112.5% = "semi-expanded" pada sumbu lebar Archivo. */
const STRETCH = 112.5

/** Label kunci oranye bertuliskan 3DY, digambar sendiri (tanpa gambar dari luar). */
const CHARM_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 292">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe3fa"/><stop offset="1" stop-color="#6db8ec"/></linearGradient></defs>' +
      '<path fill="url(#g)" fill-rule="evenodd" d="M62 44h116a26 26 0 0 1 26 26v196a26 26 0 0 1-26 26H62a26 26 0 0 1-26-26V70a26 26 0 0 1 26-26zm58 12a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/>' +
      '<rect x="68" y="214" width="104" height="5" rx="2.5" fill="#0b2540" opacity=".35"/>' +
      '<circle cx="120" cy="22" r="14" fill="none" stroke="#c9c6bd" stroke-width="5"/>' +
      "</svg>",
  )

// #region physics
// Sudut dalam radian dari lurus ke bawah, positif = label ke kanan.
// Tali (titik tumpu ke cincin) dan label (cincin ke pusatnya) membentuk pendulum ganda teredam.
// Panjang dalam satuan tali, jadi rasa ayunan tidak berubah mengikuti ukuran hero.
export type Swing = { a1: number; w1: number; a2: number; w2: number }

export const SWING = {
  g: 4.6,
  l1: 1,
  l2: 0.08,
  m1: 1.5,
  m2: 1,
  /** Hambatan udara pada tali: sekitar 0,86 amplitudo tersisa tiap setengah ayunan. */
  c1: 0.2,
  /** Gesekan pada cincin: goyangan label mereda kurang dari satu detik. */
  c2: 3,
  /** Kekakuan tangan saat menarik (rad/s^2 per rad). */
  hand: 70,
  /** Seberapa jauh label boleh berputar dari tali sebelum cincin menahannya. */
  lagMax: 1.05,
  stop: 900,
  dt: 1 / 240,
}

/** Percepatan ayunan bebas, ditambah torsi luar pada tali. */
export function swingAcc(s: Swing, torque: number): [number, number] {
  const { g, l1, l2, m1, m2, c1, c2 } = SWING
  const d = s.a1 - s.a2
  const den = 2 * m1 + m2 - m2 * Math.cos(2 * d)
  const acc1 =
    (-g * (2 * m1 + m2) * Math.sin(s.a1) -
      m2 * g * Math.sin(s.a1 - 2 * s.a2) -
      2 * Math.sin(d) * m2 * (s.w2 * s.w2 * l2 + s.w1 * s.w1 * l1 * Math.cos(d))) /
    (l1 * den)
  const acc2 =
    (2 * Math.sin(d) * (s.w1 * s.w1 * l1 * (m1 + m2) + g * (m1 + m2) * Math.cos(s.a1) + s.w2 * s.w2 * l2 * m2 * Math.cos(d))) /
    (l2 * den)
  return [acc1 - c1 * s.w1 + torque, acc2 - c2 * (s.w2 - s.w1)]
}

/** Label saja, tergantung pada cincin yang sedang digerakkan (saat ditarik). */
export function charmAcc(s: Swing, acc1: number): number {
  const { g, l1, l2, c2 } = SWING
  const ax = l1 * (acc1 * Math.cos(s.a1) - s.w1 * s.w1 * Math.sin(s.a1))
  const ay = l1 * (acc1 * Math.sin(s.a1) + s.w1 * s.w1 * Math.cos(s.a1))
  return -((g + ay) * Math.sin(s.a2) + ax * Math.cos(s.a2)) / l2 - c2 * (s.w2 - s.w1)
}

/** Satu langkah tetap (semi-implicit Euler). Bebas kecuali ada target tarikan. */
export function stepSwing(s: Swing, torque: number, dragTo: number | null): void {
  const dt = SWING.dt
  let acc1: number
  let acc2: number
  if (dragTo === null) {
    ;[acc1, acc2] = swingAcc(s, torque)
  } else {
    // Tangan menahan tali pada pegas kaku yang teredam kritis.
    acc1 = SWING.hand * (dragTo - s.a1) - 2 * Math.sqrt(SWING.hand) * s.w1
    acc2 = charmAcc(s, acc1)
  }
  // Mata cincin menahan label agar tak berputar lebih dari sekitar 60 derajat dari tali.
  const lag = s.a2 - s.a1
  const over = Math.abs(lag) - SWING.lagMax
  if (over > 0) acc2 -= Math.sign(lag) * (SWING.stop * over + 14 * Math.abs(s.w2 - s.w1))
  s.w1 += acc1 * dt
  s.w2 += acc2 * dt
  // Batas lunak jauh di luar kebutuhan hero, supaya lemparan liar tetap wajar.
  const lim = 1.25
  if (s.a1 > lim && s.w1 > 0) s.w1 *= 0.9
  if (s.a1 < -lim && s.w1 < 0) s.w1 *= 0.9
  s.a1 += s.w1 * dt
  s.a2 += s.w2 * dt
}

/** Energi ayunan dinyatakan sebagai amplitudo (radian) yang akan dicapainya. */
export function amplitudeOf(s: Swing): number {
  const w0sq = SWING.g / (SWING.l1 + SWING.l2)
  const e = (s.w1 * s.w1) / (2 * w0sq) + (1 - Math.cos(s.a1))
  return Math.acos(Math.max(-1, 1 - e))
}

/** Torsi pompa yang mengarahkan ayunan ke amplitudo target. */
export function pumpTorque(s: Swing, target: number): number {
  const err = target - amplitudeOf(s)
  const k = Math.max(-0.7, Math.min(0.9, 9 * err))
  return (k * s.w1) / (Math.abs(s.w1) + 0.25)
}
// #endregion physics

// #region wipe
// Garis penghapus melalui titik tumpu P pada sudut a. Titik X ada di kanan garis bila
// sudutnya dari P (dari lurus ke bawah) lebih besar dari a.
export type Pt = [number, number]

export function angleFrom(p: Pt, x: Pt): number {
  return Math.atan2(x[0] - p[0], x[1] - p[1])
}

/** Bagian kotak w x h di kanan garis, sebagai poligon. */
export function rightOfLine(p: Pt, a: number, w: number, h: number): Pt[] {
  const c = Math.cos(a)
  const s = Math.sin(a)
  const f = (q: Pt) => (q[0] - p[0]) * c - (q[1] - p[1]) * s
  const box: Pt[] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ]
  const out: Pt[] = []
  for (let i = 0; i < 4; i++) {
    const A = box[i]
    const B = box[(i + 1) % 4]
    const fa = f(A)
    const fb = f(B)
    if (fa >= 0) out.push(A)
    if ((fa >= 0) !== (fb >= 0)) {
      const t = fa / (fa - fb)
      out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t])
    }
  }
  return out
}

/** Rentang sudut [min, maks] sebuah persegi panjang bila dilihat dari titik tumpu. */
export function spanOf(p: Pt, x0: number, y0: number, x1: number, y1: number): [number, number] {
  const as = [angleFrom(p, [x0, y0]), angleFrom(p, [x1, y0]), angleFrom(p, [x1, y1]), angleFrom(p, [x0, y1])]
  return [Math.min(...as), Math.max(...as)]
}

/**
 * Wajah L (jawaban) ada di kiri garis dan wajah R (pertanyaan) di kanannya. L tersembunyi di
 * suatu daerah bila garis ada di kiri seluruh daerah itu; R tersembunyi bila garis ada di kanannya.
 */
export function hiddenSide(a: number, span: [number, number]): "L" | "R" | null {
  if (a < span[0]) return "L"
  if (a > span[1]) return "R"
  return null
}
// #endregion wipe

type Fit = { q: number[]; a: number[]; w: number; h: number }

const lines = (s: string) => s.split("\n")

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export function PendulumWipeHero({
  height = "100svh",
  questions,
  answers,
  srTitle,
  tagline,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  charm = CHARM_SVG,
  charmLabel = "Ayunkan label untuk membalik halaman",
  autoplay = true,
  decorative = false,
  className,
}: PendulumWipeHeroProps) {
  const reducedMotion = useReducedMotion()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const faceRRef = React.useRef<HTMLDivElement>(null)
  const shadeRef = React.useRef<HTMLDivElement>(null)
  const ropeRef = React.useRef<SVGLineElement>(null)
  const ropeShRef = React.useRef<SVGLineElement>(null)
  const ropeHiRef = React.useRef<SVGLineElement>(null)
  const boxRef = React.useRef<HTMLDivElement>(null)
  const charmRef = React.useRef<HTMLButtonElement>(null)

  // L = wajah terang (jawaban), R = wajah gelap (pertanyaan), masing-masing dengan indeks barisnya.
  const [faces, setFaces] = React.useState({ L: 0, R: 0 })
  const [fit, setFit] = React.useState<Fit | null>(null)
  const [size, setSize] = React.useState({ w: 0, h: 0 })

  // Semua yang dibaca loop animasi ada di sini, jadi loop tak perlu dimulai ulang.
  const live = React.useRef({
    s: { a1: -0.5, w1: 0, a2: -0.5, w2: 0 } as Swing,
    faces: { L: 0, R: 0 },
    armed: { L: false, R: false },
    w: 0,
    h: 0,
    fit: null as Fit | null,
    drag: null as null | { id: number; to: number; hist: [number, number][]; moved: number; x0: number; y0: number },
    lastUser: -1e9,
    t0: 0,
    reduced: false,
    autoplay,
    nq: questions.length,
    na: answers.length,
    hover: null as null | [number, number, number],
  })
  live.current.autoplay = autoplay
  live.current.nq = questions.length
  live.current.na = answers.length

  // Geometri: titik tumpu di atas tengah bingkai; label beristirahat di 66%.
  const geo = React.useCallback((w: number, h: number, reduced: boolean) => {
    // Tali cukup panjang agar terasa berat, dan titik tumpu cukup tinggi agar seluruh
    // bingkai terlewati pada sekitar 41 derajat, bahkan di layar ponsel yang sempit.
    const base = Math.max(0.72 * h, Math.min(1.9 * h, 1.25 * w))
    const g = Math.max(16, Math.min(48, w * 0.034))
    // Dengan kurangi gerakan, tali diam di tepi kiri, jauh dari semua kata.
    const px = reduced ? g * 0.5 : w / 2
    const py = Math.min(0.66 * h - base, -(w / 2) / Math.tan(0.72))
    const L = 0.66 * h - py
    const charmSize = Math.max(56, Math.min(104, h * 0.1, w * 0.17))
    return { L, p: [px, py] as Pt, charm: charmSize }
  }, [])

  // Ukur tiap judul menurut teksnya sendiri, setelah font siap.
  React.useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    let alive = true
    const measure = () => {
      const r = el.getBoundingClientRect()
      const w = r.width
      const h = r.height
      if (!w || !h) return
      const g = Math.max(16, Math.min(48, w * 0.034))
      const ctx = document.createElement("canvas").getContext("2d")
      if (!ctx) return
      ctx.font = `900 100px ${DISPLAY}`
      // Jika kanvas tak mengenal fontStretch, ukuran lebarnya dikoreksi kira-kira.
      const stretchSupported = "fontStretch" in ctx
      if (stretchSupported) (ctx as CanvasRenderingContext2D & { fontStretch: string }).fontStretch = "semi-expanded"
      const widen = stretchSupported ? 1 : 1.12
      const avail = w - 2 * g - 8
      const sizeOf = (t: string) => {
        const ls = lines(t)
        let widest = 0
        for (const l of ls) widest = Math.max(widest, ctx.measureText(l).width * widen)
        const s = Math.max(28, Math.min((avail / widest) * 100, w * 0.125, (h * 0.34) / (ls.length * 0.9)))
        return { s, w: (widest * s) / 100, h: ls.length * 0.92 * s }
      }
      const q = questions.map(sizeOf)
      const a = answers.map(sizeOf)
      const all = q.concat(a)
      // Zona tukar = kotak terbesar yang dipakai satu baris judul, jadi satu wajah hanya
      // ditulis ulang saat setiap kandidat tersembunyi.
      const out: Fit = {
        q: q.map((x) => x.s),
        a: a.map((x) => x.s),
        w: Math.max(...all.map((x) => x.w)),
        h: Math.max(...all.map((x) => x.h)),
      }
      if (!alive) return
      live.current.fit = out
      live.current.w = w
      live.current.h = h
      setFit(out)
      setSize({ w, h })
    }
    measure()
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
    if (fonts) {
      fonts
        .load(`900 100px ${DISPLAY}`)
        .then(measure)
        .catch(() => {})
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => {
      alive = false
      ro.disconnect()
    }
  }, [questions, answers])

  // Loop animasi.
  React.useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const st = live.current
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    st.reduced = mq.matches
    const onMq = () => {
      st.reduced = mq.matches
      if (st.reduced) {
        st.s.a1 = 0
        st.s.a2 = 0
        st.s.w1 = 0
        st.s.w2 = 0
      }
    }
    mq.addEventListener("change", onMq)

    let raf = 0
    let last = performance.now()
    st.t0 = last
    let acc = 0
    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[0] ? es[0].isIntersecting : true
    })
    io.observe(el)

    if (st.reduced) {
      st.s.a1 = 0
      st.s.a2 = 0
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dtw = Math.min(0.05, (now - last) / 1000)
      last = now
      const w = st.w
      const h = st.h
      const f = st.fit
      if (!w || !h || !f || !visible) return
      const { L, p, charm: cs } = geo(w, h, st.reduced)
      const s = st.s
      const t = (now - st.t0) / 1000

      // --- kendali: pompa sedikit melewati zona judul saat tak disentuh -------
      const cx = w / 2
      const cy = h * 0.42
      const zone = spanOf(p, cx - f.w / 2, cy - f.h / 2, cx + f.w / 2, cy + f.h / 2)
      const copyAmp = Math.max(-zone[0], zone[1]) + 0.06
      const idle = now - st.lastUser > 3200 && !st.drag
      let torque = 0
      if (!st.reduced && !st.drag && st.autoplay && idle && t > 1.6) torque = pumpTorque(s, Math.min(1.05, copyAmp + 0.03))

      // --- integrasi ----------------------------------------------------------
      acc += dtw
      let steps = 0
      while (acc >= SWING.dt && steps < 40) {
        stepSwing(s, torque, st.drag ? st.drag.to : null)
        acc -= SWING.dt
        steps++
      }
      if (steps >= 40) acc = 0

      // --- teks: satu wajah berganti hanya saat tersembunyi di seluruh zona ----
      const a = s.a1
      const hid = hiddenSide(a, zone)
      let changed = false
      if (hid === "L") {
        if (st.armed.L) {
          st.faces = { L: (st.faces.L + 1) % st.na, R: st.faces.R }
          st.armed.L = false
          changed = true
        }
      } else st.armed.L = true
      if (hid === "R") {
        if (st.armed.R) {
          st.faces = { L: st.faces.L, R: (st.faces.R + 1) % st.nq }
          st.armed.R = false
          changed = true
        }
      } else st.armed.R = true
      if (changed) setFaces({ ...st.faces })

      // --- gambar ---------------------------------------------------------------
      const drop = st.reduced ? 1 : dropIn(t)
      const rl = L * drop
      const rx = p[0] + rl * Math.sin(a)
      const ry = p[1] + rl * Math.cos(a)
      const poly = rightOfLine(p, a, w, h)
      const fr = faceRRef.current
      if (fr) {
        fr.style.clipPath = poly.length
          ? "polygon(" + poly.map((q) => q[0].toFixed(2) + "px " + q[1].toFixed(2) + "px").join(",") + ")"
          : "polygon(0 0,0 0,0 0)"
      }
      const sh = shadeRef.current
      if (sh) {
        sh.style.height = (L + h * 2).toFixed(0) + "px"
        sh.style.transform =
          "translate(" + p[0].toFixed(2) + "px," + p[1].toFixed(2) + "px) rotate(" + (-a).toFixed(5) + "rad) translateX(-100%)"
      }
      const rope = ropeRef.current
      const ropeSh = ropeShRef.current
      const ropeHi = ropeHiRef.current
      if (rope && ropeSh && ropeHi) {
        // Kilau ada di sisi tali yang terkena cahaya (kiri atas), jadi tetap terbaca di wajah gelap.
        const hx = -0.7 * Math.cos(a)
        const hy = 0.7 * Math.sin(a)
        for (const [ln, dx, dy] of [
          [rope, 0, 0],
          [ropeSh, 7, 11],
          [ropeHi, hx, hy],
        ] as [SVGLineElement, number, number][]) {
          ln.setAttribute("x1", (p[0] + dx).toFixed(2))
          ln.setAttribute("y1", (p[1] + dy).toFixed(2))
          ln.setAttribute("x2", (rx + dx).toFixed(2))
          ln.setAttribute("y2", (ry + dy).toFixed(2))
        }
      }
      const box = boxRef.current
      const ch = charmRef.current
      if (box && ch) {
        box.style.transform = "translate(" + (rx - cs / 2).toFixed(2) + "px," + (ry - cs * 0.012).toFixed(2) + "px)"
        ch.style.transform = "rotate(" + (-s.a2).toFixed(5) + "rad)"
      }
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      mq.removeEventListener("change", onMq)
    }
  }, [geo])

  // --- input ------------------------------------------------------------------
  const local = (e: { clientX: number; clientY: number }): Pt => {
    const r = rootRef.current!.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }

  const kick = (dir: number, amount: number) => {
    const st = live.current
    if (st.reduced) return
    st.s.w1 += dir * amount
    st.lastUser = performance.now()
  }
  const tugDir = () => {
    const s = live.current.s
    return s.w1 !== 0 ? Math.sign(s.w1) : -Math.sign(s.a1 || 1)
  }

  const onCharmDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = live.current
    if (!st.w || st.reduced) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const { p } = geo(st.w, st.h, st.reduced)
    const q = local(e)
    const a = angleFrom(p, q)
    st.drag = { id: e.pointerId, to: a, hist: [[performance.now(), a]], moved: 0, x0: q[0], y0: q[1] }
    st.lastUser = performance.now()
  }
  const onCharmMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = live.current
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    const { p } = geo(st.w, st.h, st.reduced)
    const q = local(e)
    const a = Math.max(-1.2, Math.min(1.2, angleFrom(p, q)))
    d.to = a
    d.moved = Math.max(d.moved, Math.hypot(q[0] - d.x0, q[1] - d.y0))
    const now = performance.now()
    d.hist.push([now, a])
    while (d.hist.length > 2 && now - d.hist[0][0] > 90) d.hist.shift()
    st.lastUser = now
  }
  const onCharmUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const st = live.current
    const d = st.drag
    if (!d || d.id !== e.pointerId) return
    st.drag = null
    st.lastUser = performance.now()
    if (d.moved < 6) {
      // Ketukan = dorongan: kirim ke arah yang sudah dituju.
      kick(tugDir(), 0.75)
      return
    }
    const h0 = d.hist[0]
    const h1 = d.hist[d.hist.length - 1]
    const dt = (h1[0] - h0[0]) / 1000
    if (dt > 0.008) st.s.w1 = Math.max(-3.2, Math.min(3.2, (h1[1] - h0[1]) / dt))
  }

  // Menyapu tali atau label dengan mouse mendorongnya.
  const onRootMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = live.current
    if (st.drag || st.reduced || e.pointerType !== "mouse" || !st.w) return
    const { L, p } = geo(st.w, st.h, st.reduced)
    const q = local(e)
    const prev = st.hover
    const now = performance.now()
    st.hover = [q[0], q[1], now]
    if (!prev || now - prev[2] > 80) return
    const a = st.s.a1
    const c = Math.cos(a)
    const s = Math.sin(a)
    const along = (q[0] - p[0]) * s + (q[1] - p[1]) * c
    const across = (q[0] - p[0]) * c - (q[1] - p[1]) * s
    if (along < 0 || along > L * 1.08 || Math.abs(across) > 26) return
    const mv = (q[0] - prev[0]) * c - (q[1] - prev[1]) * s
    st.s.w1 += Math.max(-0.12, Math.min(0.12, (mv / L) * 1.6))
    st.lastUser = now
  }

  const onCharmKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault()
      kick(e.key === "ArrowLeft" ? -1 : 1, 0.6)
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      kick(tugDir(), 0.75)
    }
  }

  const { charm: charmSize } = geo(size.w || 1440, size.h || 900, false)

  const renderFace = (side: "L" | "R") => {
    const bone = side === "L"
    const list = bone ? answers : questions
    const idx = faces[side] % list.length
    const fs = fit ? (bone ? fit.a : fit.q)[idx] : 0
    // Wajah gelap yang bisa diajak berinteraksi; wajah terang hanyalah bayangannya
    // dan tetap di luar pohon aksesibilitas serta urutan tab.
    const tab = bone ? -1 : undefined
    return (
      <div
        ref={bone ? undefined : faceRRef}
        className={"pwh-face " + (bone ? "pwh-face--bone" : "pwh-face--ink")}
        aria-hidden={bone ? true : undefined}
        style={{ zIndex: bone ? 0 : 2 }}
      >
        <div className="pwh-wash" />
        {/* Judul visual berganti-ganti; pembaca layar memakai srTitle di luar komponen ini. */}
        <p className="pwh-head" aria-hidden="true" style={{ fontSize: fs ? fs.toFixed(2) + "px" : "11cqw", visibility: fit ? "visible" : "hidden" }}>
          {lines(list[idx]).map((l, i) => (
            // Animasi masuk berjalan pada barisnya, bukan pada elemen utama, supaya keadaan
            // akhirnya tak menghapus translateY(-50%) yang memusatkan judul.
            <span key={i} className="pwh-line pwh-in" style={{ animationDelay: (0.2 + i * 0.09).toFixed(2) + "s" }}>
              {l}
            </span>
          ))}
        </p>
        {tagline || ctaLabel ? (
          <div className="pwh-foot pwh-fade">
            {tagline ? <p className="pwh-tagline">{tagline}</p> : null}
            <div className="pwh-actions">
              {ctaLabel && ctaHref ? (
                <a className="pwh-cta" href={ctaHref} tabIndex={tab}>
                  {ctaLabel}
                  <ArrowIcon />
                </a>
              ) : null}
              {secondaryLabel && secondaryHref ? (
                <a className="pwh-sub" href={secondaryHref} tabIndex={tab}>
                  {secondaryLabel}
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={"pwh-root" + (className ? " " + className : "")}
      onPointerMove={onRootMove}
      aria-hidden={decorative || undefined}
      style={{ height, "--pwh-ink": INK, "--pwh-bone": BONE, "--pwh-accent": ACCENT, "--pwh-stretch": STRETCH + "%", "--pwh-display": DISPLAY } as React.CSSProperties}
    >
      {decorative ? null : <h2 className="sr-only">{srTitle}</h2>}
      {renderFace("L")}
      <div ref={shadeRef} className="pwh-shade" style={{ zIndex: 1 }} />
      {renderFace("R")}
      <svg className="pwh-rope" aria-hidden="true">
        <line ref={ropeShRef} stroke="rgba(0,0,0,.14)" strokeWidth={3} strokeLinecap="round" />
        <line ref={ropeRef} stroke="#7d7870" strokeWidth={2} strokeLinecap="round" />
        <line ref={ropeHiRef} stroke="rgba(255,255,255,.3)" strokeWidth={0.8} strokeLinecap="round" />
      </svg>
      <div ref={boxRef} className="pwh-charmbox" style={{ width: charmSize, height: charmSize * 1.2167 }}>
        <button
          ref={charmRef}
          type="button"
          className="pwh-charm"
          aria-label={charmLabel}
          // Dengan "kurangi gerakan" label hanya hiasan diam: keluar dari urutan tab.
          tabIndex={reducedMotion || decorative ? -1 : undefined}
          aria-hidden={reducedMotion ? true : undefined}
          onPointerDown={onCharmDown}
          onPointerMove={onCharmMove}
          onPointerUp={onCharmUp}
          onPointerCancel={onCharmUp}
          onKeyDown={onCharmKey}
          style={{ width: charmSize, height: charmSize * 1.2167 }}
        >
          <img src={charm} alt="" width={Math.round(charmSize)} height={Math.round(charmSize * 1.2167)} draggable={false} />
          {/* Tulisan label memakai font situs yang benar-benar dimuat (gambar SVG tak bisa memuat font web). */}
          {charm === CHARM_SVG ? (
            <span className="pwh-charm__text" aria-hidden="true" style={{ fontSize: charmSize * 0.2667 }}>
              3DY
            </span>
          ) : null}
        </button>
      </div>
    </div>
  )
}

// Jatuh masuk: tali memanjang dari 55% ke penuh dengan pendaratan memantul.
function dropIn(t: number) {
  const u = Math.max(0, t - 0.15)
  if (u <= 0) return 0.55
  const k = 1 - Math.exp(-5.2 * u) * Math.cos(7.5 * u)
  return 0.55 + 0.45 * Math.min(1.04, k)
}

export default PendulumWipeHero
