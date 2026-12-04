// Titik masuk semua halaman: gaya, perilaku halaman, lalu komponen React.
import "./styles/index.css"
import { mountApp } from "./app/mounts"
import { initPageScripts } from "./scripts"

initPageScripts()
mountApp()
