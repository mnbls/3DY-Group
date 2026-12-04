import { Cctv, KeyRound, Network, Printer, Rows3, Server, Video, type LucideProps } from "lucide-react"
import type { Category } from "@/data/catalog"

const ICONS = {
  cctv: Cctv,
  server: Server,
  rack: Rows3,
  network: Network,
  video: Video,
  license: KeyRound,
  office: Printer,
}

export default function CategoryIcon({ icon, ...props }: { icon: Category["icon"] } & LucideProps) {
  const Icon = ICONS[icon]
  return <Icon aria-hidden="true" {...props} />
}
