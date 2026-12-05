import { useEffect, useState } from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'contact', label: 'Contact Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
]

const socials = [
  { short: '@', name: 'Email', href: 'mailto:wilfredcarin@gmail.com', text: 'wilfredcarin@gmail.com', sfx: 'ドン!' },
  { short: 'in', name: 'LinkedIn', href: 'https://www.linkedin.com/in/wilfred-john-carin-68a671207', text: 'wilfred-john-carin', sfx: 'ゴゴゴ' },
  { short: 'GH', name: 'GitHub', href: 'https://github.com/wilfredCarin', text: 'wilfredCarin', sfx: 'バァーン!' },
  { short: 'IG', name: 'Instagram', href: 'https://www.instagram.com/wlfrdj0hn/', text: '@wlfrdj0hn', sfx: 'ORA!' },
  { short: 'TT', name: 'TikTok', href: 'https://www.tiktok.com/@wilfredjohn_', text: '@wilfredjohn_', sfx: 'MUDA!' },
]

// Add screenshots by putting files in public/projects/ and listing them in "images",
// e.g. images: [{ src: '/projects/pawpaw-1.jpg', caption: 'Title screen' }]
const projects = [
  {
    title: 'PawPaw Dungeon Adventure',
    tag: 'Java game',
    sfx: 'ORA!',
    images: [],
    text: 'A 2D adventure game about two cats exploring a dungeon. Fight different creatures, collect keys, and clear the dungeon. Includes player settings and audio for a more immersive game.',
  },
  {
    title: 'Edify',
    tag: 'Team project',
    sfx: 'ドドド',
    images: [],
    text: 'A web platform where Filipino educators share resources, collaborate, and access professional development materials. Built together by our Project Management and Information Management teams.',
  },
  {
    title: 'ClariTasks',
    tag: 'Full-stack web app',
    sfx: 'ババーン!',
    images: [
      { src: '/projects/claritasks-1-dashboard.jpg', caption: 'Dashboard' },
      { src: '/projects/claritasks-2-notifications.jpg', caption: 'Notification center' },
      { src: '/projects/claritasks-3-calendar.jpg', caption: 'Calendar' },
      { src: '/projects/claritasks-4-categories.jpg', caption: 'Categories and tasks' },
    ],
    text: 'A task manager for keeping up with assignments. The dashboard shows completed, pending, and in-progress tasks. You can sort tasks into categories, see due dates on a calendar, and get due-soon alerts and announcements in a notification center.',
  },
  {
    title: 'PayWEAC',
    tag: 'Solo project',
    sfx: 'MUDA!',
    images: [
      { src: '/projects/payweac-1-login.jpg', caption: 'Login' },
      { src: '/projects/payweac-2-register.jpg', caption: 'Register with your room' },
      { src: '/projects/payweac-3-tenant-dashboard.jpg', caption: 'Tenant dashboard: balance and rent dues' },
      { src: '/projects/payweac-4-submit-payment.jpg', caption: 'Submit a payment with a receipt' },
      { src: '/projects/payweac-5-rent-status.jpg', caption: 'Rent status after paying' },
      { src: '/projects/payweac-6-admin-tenants.jpg', caption: 'Admin: tenants' },
      { src: '/projects/payweac-7-admin-rents.jpg', caption: 'Admin: all rents' },
      { src: '/projects/payweac-8-admin-payments.jpg', caption: 'Admin: payment history' },
    ],
    text: 'A simple payment and tracking platform for tenants. Tenants register with their room, see their total balance and rent dues, and submit payments with a reference number and receipt photo. An admin dashboard lists tenants, rents, and payment history with paid, pending, and missed statuses.',
  },
]

// To add a missing certificate image, put it in public/certificates/ and set img below.
const certs = [
  { title: 'Cybersecurity Fundamentals', issuer: 'IBM SkillsBuild', date: 'October 14, 2026', img: '/certificates/cybersecurity-fundamentals.jpg', verify: 'https://www.credly.com/badges/200a5cb4-1454-4ed0-9fe6-104317fe3248' },
  { title: 'Data Cleaning', issuer: 'Kaggle', date: 'April 10, 2026', img: '/certificates/data-cleaning.jpg' },
  { title: 'Pandas', issuer: 'Kaggle', date: 'March 22, 2026', img: '/certificates/pandas.jpg' },
  { title: 'Advanced SQL', issuer: 'Kaggle', date: 'March 13, 2026', img: '/certificates/advanced-sql.jpg' },
  { title: 'Intro to SQL', issuer: 'Kaggle', date: 'February 27, 2026', img: '/certificates/intro-to-sql.jpg' },
  { title: 'Introduction to HTML', issuer: 'Sololearn', date: 'January 30, 2025', img: '/certificates/introduction-to-html.jpg' },
]

const stats = [
  { value: String(projects.length), label: 'Projects' },
  { value: String(certs.length), label: 'Certifications' },
  { value: '8', label: 'Tech Skills' },
]

function Panel({ title, sfx = 'ドン!', href, children }) {
  const Tag = href ? 'a' : 'div'
  const extra = href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {}
  return (
    <Tag className="panel" data-sfx={sfx} {...extra}>
      <h3>{title}</h3>
      <p>{children}</p>
    </Tag>
  )
}

function ProjectCard({ p, onOpen }) {
  const [i, setI] = useState(0)
  const n = p.images.length
  const has = n > 0
  return (
    <article
      className={`panel project${has ? ' clickable' : ''}`}
      data-sfx={p.sfx}
      onClick={has ? () => onOpen(i) : undefined}
    >
      <div className="project-media">
        {has ? (
          <>
            <img
              className="shot-main"
              src={p.images[i].src}
              alt={`${p.title}: ${p.images[i].caption}`}
              loading="lazy"
            />
            <button type="button" className="view-all">
              View all {n} screenshots
            </button>
            {n > 1 && (
              <div className="thumbs">
                {p.images.map((img, k) => (
                  <button
                    key={img.src}
                    type="button"
                    className={k === i ? 'on' : ''}
                    onClick={(e) => {
                      e.stopPropagation()
                      setI(k)
                    }}
                    aria-label={`Preview ${img.caption}`}
                  >
                    <img src={img.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="media-empty">Screenshots coming soon</div>
        )}
      </div>
      <div className="project-body">
        <span className="tag">{p.tag}</span>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
      </div>
    </article>
  )
}

function Gallery({ project, start, onClose }) {
  const [i, setI] = useState(start)
  const n = project.images.length
  const img = project.images[i]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n)
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [n, onClose])

  useEffect(() => {
    document.querySelector('.g-thumbs .on')?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [i])

  return (
    <div className="gal" role="dialog" aria-modal="true" aria-label={`${project.title} screenshots`} onClick={onClose}>
      <div className="g-inner" onClick={(e) => e.stopPropagation()}>
        <div className="g-head">
          <h3>{project.title}</h3>
          <span>{i + 1} / {n}</span>
          <button type="button" className="g-close" onClick={onClose} aria-label="Close gallery">✕</button>
        </div>
        <div className="g-stage">
          {n > 1 && (
            <button type="button" className="g-nav prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous screenshot">‹</button>
          )}
          <img src={img.src} alt={`${project.title}: ${img.caption}`} />
          {n > 1 && (
            <button type="button" className="g-nav next" onClick={() => setI((i + 1) % n)} aria-label="Next screenshot">›</button>
          )}
        </div>
        <p className="g-cap">{img.caption}</p>
        {n > 1 && (
          <div className="g-thumbs">
            {project.images.map((t, k) => (
              <button key={t.src} type="button" className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Show ${t.caption}`}>
                <img src={t.src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function App() {
  // Put your photo in the "public" folder as photo.jpg (or change the path below)
  const [hasPhoto, setHasPhoto] = useState(true)
  const [zoom, setZoom] = useState(null) // { src, alt }
  const [gallery, setGallery] = useState(null) // { project, start }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setZoom(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <nav className="nav">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`}>
            {l.label}
          </a>
        ))}
      </nav>

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <span className="gogogo" aria-hidden="true">
            ゴゴゴゴゴ
          </span>

          <div className="hero-text">
            <p className="hi">Hi I am</p>
            <p className="name">Wilfred Carin</p>
            <h1>
              <span>Your Title</span>
              <span>Here</span>
            </h1>

            <div className="socials">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  title={s.name}
                  data-sfx={s.sfx}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {s.short}
                </a>
              ))}
            </div>

            <a className="btn" href="/resume.pdf" download data-sfx="ORA ORA ORA!">
              Download CV
            </a>

            <ul className="stats">
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="photo-wrap">
            {hasPhoto ? (
              <img src="/photo.jpg" alt="Wilfred Carin" onError={() => setHasPhoto(false)} />
            ) : (
              <div className="photo-placeholder">Your photo here</div>
            )}
            <span className="photo-sfx" aria-hidden="true">ゴゴゴゴ</span>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="section">
          <h2>About Me</h2>
          <div className="panel-grid two">
            <Panel title="Stand User Profile" sfx="ドドド">Your introduction goes here.</Panel>
            <Panel title="Stand Stats" sfx="ババーン!">Your skills chart goes here.</Panel>
          </div>
        </section>

        {/* CONTACT ME */}
        <section id="contact" className="section">
          <h2>Contact Me</h2>
          <div className="panel-grid three">
            {socials.map((s) => (
              <Panel key={s.name} title={s.name} sfx={s.sfx} href={s.href}>
                {s.text}
              </Panel>
            ))}
            <Panel title="Phone" sfx="ドン!">Your number goes here.</Panel>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="panel-grid two">
            {projects.map((p) => (
              <ProjectCard key={p.title} p={p} onOpen={(i) => setGallery({ project: p, start: i })} />
            ))}
          </div>
        </section>

        {/* CREDENTIALS */}
        <section id="credentials" className="section">
          <h2>Credentials</h2>

          <h3 className="sub">Education</h3>
          <div className="panel-grid two">
            <Panel title="Cebu Institute of Technology – University" sfx="ドドド">
              B.S. Information Technology, 2022 – Present
            </Panel>
            <Panel title="Bohol Wisdom School" sfx="ゴゴゴ">
              STEM (Science, Technology, Engineering &amp; Mathematics), 2019 – 2021. Graduated with honors.
            </Panel>
          </div>

          <h3 className="sub">Certifications</h3>
          <div className="panel-grid certs">
            {certs.map((c) => (
              <article key={c.title} className="panel cert" data-sfx="ババーン!">
                {c.img ? (
                  <button
                    type="button"
                    className="cert-media"
                    onClick={() => setZoom({ src: c.img, alt: `${c.title} certificate` })}
                    aria-label={`Enlarge ${c.title} certificate`}
                  >
                    <img src={c.img} alt={`${c.title} certificate`} loading="lazy" />
                  </button>
                ) : (
                  <div className="cert-media">
                    <div className="media-empty">Certificate image coming soon</div>
                  </div>
                )}
                <h3>{c.title}</h3>
                <p>{c.issuer}, {c.date}</p>
                {c.verify && (
                  <a className="verify" href={c.verify} target="_blank" rel="noreferrer">
                    Verify on Credly
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">To be continued</footer>

      {gallery && (
        <Gallery project={gallery.project} start={gallery.start} onClose={() => setGallery(null)} />
      )}

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}
    </>
  )
}