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

const pages = ["index", "tentang", "anak-perusahaan", "artikel", "kontak"]

export default defineConfig({
  // Di GitHub Pages situs ada di subfolder, mis. BASE_PATH=/3DY-Group/. Lokal cukup "/".
  base: process.env.BASE_PATH ?? "/",
  plugins: [htmlPartials(), htmlBaseLinks(), react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, path.resolve(__dirname, `${p}.html`)])),
    },
  },
})
