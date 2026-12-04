import { SUBSIDIARIES } from "@/data/subsidiaries"
import { SubsidiaryList } from "./subsidiary-list"
import { SubsidiaryProfile } from "./subsidiary-profile"

/** Halaman anak perusahaan: daftar bila tanpa ?slug=, profil bila slug cocok. */
export default function SubsidiariesPage() {
  const slug = new URLSearchParams(location.search).get("slug")
  const found = slug ? SUBSIDIARIES.find((s) => s.slug === slug) : null
  return found ? <SubsidiaryProfile s={found} /> : <SubsidiaryList notFound={Boolean(slug)} />
}
