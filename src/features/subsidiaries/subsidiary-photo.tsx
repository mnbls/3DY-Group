import * as React from "react"
import { initials, type Subsidiary } from "@/data/subsidiaries"

/** Foto perusahaan; bila kosong atau gagal dimuat, tampil inisial nama perusahaan. */
export function SubsidiaryPhoto({ s, className }: { s: Subsidiary; className: string }) {
  const [failed, setFailed] = React.useState(false)
  return (
    <div className={className}>
      {s.photo && !failed ? (
        <img
          src={s.photo}
          alt=""
          loading="lazy"
          style={{ objectPosition: s.photoFocus || "50% 50%" }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="mono" aria-hidden="true">{initials(s.name)}</span>
      )}
    </div>
  )
}
