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

const pages = ["index", "tentang", "anak-perusahaan", "artikel", "kontak"]

export default defineConfig({
  plugins: [htmlPartials(), react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, path.resolve(__dirname, `${p}.html`)])),
    },
  },
})
