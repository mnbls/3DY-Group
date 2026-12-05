import fs from "node:fs"
import path from "node:path"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const PARTIALS = path.resolve(__dirname, "partials")

/** Menyisipkan partials/<nama>.html di tempat komentar <!--#include nama.html --> pada setiap halaman. */
function htmlPartials(): Plugin {
  return {
    name: "html-partials",
    // "pre": disisipkan sebelum Vite memproses HTML, supaya <script> di partial ikut di-bundle.
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html.replace(/<!--#include ([\w.-]+) -->/g, (_, file: string) =>
          fs.readFileSync(path.join(PARTIALS, file), "utf-8"),
        ),
    },
    handleHotUpdate({ file, server }) {
      if (path.resolve(file).startsWith(PARTIALS)) server.ws.send({ type: "full-reload" })
    },
  }
}

/**
 * Tautan internal (<a href="/...">) diawali folder dasar situs, mis. "/3DY-Group/" di GitHub Pages.
 * Berjalan setelah Vite memproses HTML; di lokal (base "/") tidak mengubah apa pun.
 */
function htmlBaseLinks(): Plugin {
  let base = "/"
  return {
    name: "html-base-links",
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: "post",
      handler: (html) => (base === "/" ? html : html.replace(/(<a\b[^>]*\bhref=")\/(?!\/)/g, `$1${base}`)),
    },
  }
}

// "404" dipakai GitHub Pages untuk alamat yang tidak ada.
/**
 * SEO saat build: canonical, og:url, og:image, sitemap.xml, dan robots.txt.
 * Alamat lengkap situs diambil dari SITE_URL (mis. https://mnbls.github.io/3DY-Group/).
 * Tanpa SITE_URL (build lokal) hanya robots.txt dan kartu Twitter yang ditambahkan.
 */
function seo(pageNames: string[]): Plugin {
  const site = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/*$/, "/") : ""
  const pageUrl = (name: string) => (name === "index" ? site : `${site}${name}.html`)
  return {
    name: "seo",
    transformIndexHtml: {
      order: "post",
      handler: (html, ctx) => {
        const name = path.basename(ctx.filename, ".html")
        const tags = ['<meta name="twitter:card" content="summary_large_image">']
        if (site) {
          tags.push(`<meta property="og:image" content="${site}og-image.png">`)
          tags.push('<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">')
          if (name !== "404") {
            tags.push(`<link rel="canonical" href="${pageUrl(name)}">`)
            tags.push(`<meta property="og:url" content="${pageUrl(name)}">`)
          }
        }
        return html.replace("</head>", `  ${tags.join("\n  ")}\n</head>`)
      },
    },
    generateBundle() {
      const robots = ["User-agent: *", "Allow: /", ...(site ? [`Sitemap: ${site}sitemap.xml`] : [])].join("\n")
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots + "\n" })
      if (!site) return
      const urls = pageNames
        .filter((p) => p !== "404")
        .map((p) => `  <url><loc>${pageUrl(p)}</loc></url>`)
        .join("\n")
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
  }
}

const pages = ["index", "tentang", "anak-perusahaan", "artikel", "kontak", "404"]

export default defineConfig({
  // Di GitHub Pages situs ada di subfolder, mis. BASE_PATH=/3DY-Group/. Lokal cukup "/".
  base: process.env.BASE_PATH ?? "/",
  plugins: [htmlPartials(), htmlBaseLinks(), seo(pages), react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, path.resolve(__dirname, `${p}.html`)])),
    },
  },
})
