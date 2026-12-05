// Titik masuk semua halaman: gaya, perilaku halaman, lalu komponen React.
// Font di-host sendiri (paket @fontsource), tanpa permintaan ke Google Fonts.
import "@fontsource-variable/archivo/wdth.css"
import "@fontsource-variable/onest/index.css"
import "@fontsource/jetbrains-mono/400.css"
import "@fontsource/jetbrains-mono/500.css"
import "./styles/index.css"
import { mountApp } from "./app/mounts"
import { initPageScripts } from "./scripts"

initPageScripts()
mountApp()
