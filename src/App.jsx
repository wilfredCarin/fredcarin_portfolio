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
// e.g. images: ['/projects/pawpaw-1.jpg', '/projects/pawpaw-2.jpg']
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
      '/projects/claritasks-1-dashboard.jpg',
      '/projects/claritasks-2-notifications.jpg',
      '/projects/claritasks-3-calendar.jpg',
      '/projects/claritasks-4-categories.jpg',
    ],
    text: 'A task manager for keeping up with assignments. The dashboard shows completed, pending, and in-progress tasks. You can sort tasks into categories, see due dates on a calendar, and get due-soon alerts and announcements in a notification center.',
  },
  {
    title: 'PayWEAC',
    tag: 'Solo project',
    sfx: 'MUDA!',
    images: [],
    text: 'A simple payment and tracking platform for tenants. Tenants can see their rent dues and pay through online transactions.',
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

function ProjectMedia({ project, onZoom }) {
  const [i, setI] = useState(0)
  const { images, title } = project
  if (images.length === 0) return <div className="media-empty">Screenshots coming soon</div>
  return (
    <>
      <button
        type="button"
        className="shot-main"
        onClick={() => onZoom({ src: images[i], alt: `${title} screenshot ${i + 1}` })}
        aria-label={`Enlarge ${title} screenshot ${i + 1}`}
      >
        <img src={images[i]} alt={`${title} screenshot ${i + 1}`} loading="lazy" />
      </button>
      {images.length > 1 && (
        <div className="thumbs">
          {images.map((src, n) => (
            <button
              key={src}
              type="button"
              className={n === i ? 'on' : ''}
              onClick={() => setI(n)}
              aria-label={`Show ${title} screenshot ${n + 1}`}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </>
  )
}

export default function App() {
  // Put your photo in the "public" folder as photo.jpg (or change the path below)
  const [hasPhoto, setHasPhoto] = useState(true)
  const [zoom, setZoom] = useState(null) // { src, alt }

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
              <article key={p.title} className="panel project" data-sfx={p.sfx}>
                <div className="project-media">
                  <ProjectMedia project={p} onZoom={setZoom} />
                </div>
                <div className="project-body">
                  <span className="tag">{p.tag}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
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

      {zoom && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setZoom(null)}>
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}
    </>
  )
}