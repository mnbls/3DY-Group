import { COMPANY } from "@/data/company"
import { SUBSIDIARIES, activeSectors } from "@/data/subsidiaries"
import { GroupStructure } from "./group-sections"
import { url } from "@/lib/url"

export default function AboutApp() {
  const sectorCount = activeSectors().length
  return (
    <>
      <header className="wrap page-head">
        <h1>Tentang 3DY Group</h1>
        <p className="lead">{COMPANY.tagline}</p>
      </header>

      <section className="wrap split" aria-labelledby="profil-title">
        <h2 id="profil-title">Profil perusahaan</h2>
        <div className="prose">
          {COMPANY.profile.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="facts">
            <div>
              <dt>Anak perusahaan</dt>
              <dd>{SUBSIDIARIES.length}</dd>
            </div>
            <div>
              <dt>Bidang usaha</dt>
              <dd>{sectorCount}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section section--white" aria-labelledby="visi-title">
        <div className="wrap vision">
          <div>
            <h2 id="visi-title">Visi</h2>
            <p className="vision__text">{COMPANY.vision}</p>
          </div>
          <div>
            <h2>Misi</h2>
            <ol className="mission">
              {COMPANY.mission.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="nilai-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="nilai-title">Nilai yang kami pegang</h2>
          </div>
          <div className="approach__grid">
            {COMPANY.values.map((v) => (
              <div key={v.title} className="point">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" id="struktur" aria-labelledby="struktur-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="struktur-title">Struktur grup</h2>
            <p className="lead">
              3DY Group menaungi {SUBSIDIARIES.length} anak perusahaan yang terbagi dalam {sectorCount} bidang usaha.
            </p>
          </div>
          <GroupStructure />
        </div>
      </section>

      {COMPANY.milestones.length ? (
        <section className="section" aria-labelledby="perjalanan-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="perjalanan-title">Perjalanan kami</h2>
            </div>
            <ol className="timeline">
              {COMPANY.milestones.map((m) => (
                <li key={m.year + m.text}>
                  <span>{m.year}</span>
                  <p>{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {COMPANY.certifications.length ? (
        <section className="section" aria-labelledby="legal-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="legal-title">Legalitas dan sertifikasi</h2>
            </div>
            <ul className="certs">
              {COMPANY.certifications.map((c) => (
                <li key={c.name}>
                  <strong>{c.name}</strong>
                  {c.issuer ? <span>{c.issuer}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="wrap cta-band" aria-labelledby="cta-title">
        <h2 id="cta-title">Kenali anak-anak perusahaan kami</h2>
        <div className="hero__cta">
          <a className="btn btn--accent" href={url("anak-perusahaan.html")}>Lihat anak perusahaan</a>
          <a className="btn btn--ghost-light" href={url("kontak.html")}>Hubungi kami</a>
        </div>
      </section>
    </>
  )
}
