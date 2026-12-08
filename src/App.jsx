import { useEffect, useRef, useState } from 'react'

// Your photos live in the "public" folder:
//   photo.jpg        = normal photo (shown first)
//   photo-stand.jpg  = the photo revealed when someone clicks
const PHOTO_SRC = '/photo.jpg'
const STAND_SRC = '/photo-stand.jpg'
const STAND_NAME = 'I Wonder' // rename your Stand here

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'contact', label: 'Contact Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
]

const socials = [
  { icon: 'email', name: 'Email', href: 'mailto:wilfredcarin@gmail.com', text: 'wilfredcarin@gmail.com', sfx: 'ドン!' },
  { icon: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/in/wilfred-john-carin-68a671207', text: 'wilfred-john-carin', sfx: 'ゴゴゴ' },
  { icon: 'github', name: 'GitHub', href: 'https://github.com/wilfredCarin', text: 'wilfredCarin', sfx: 'バァーン!' },
  { icon: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/wlfrdj0hn/', text: '@wlfrdj0hn', sfx: 'ORA!' },
  { icon: 'tiktok', name: 'TikTok', href: 'https://www.tiktok.com/@wilfredjohn_', text: '@wilfredjohn_', sfx: 'MUDA!' },
]

// Add screenshots by putting files in public/projects/ and listing them in "images",
// e.g. images: [{ src: '/projects/pawpaw-1.jpg', caption: 'Title screen' }]
const projects = [
  {
    title: 'PawPaw Dungeon Adventure',
    tag: 'Java game',
    sfx: 'ORA!',
    images: [
      { src: '/projects/pawpaw-1-title.jpg', caption: 'PawPaw' },
      { src: '/projects/pawpaw-2-group.jpg', caption: 'Group photo' },
      { src: '/projects/pawpaw-3-select-cat.jpg', caption: 'Choose your cat: Tabby or Fancy' },
      { src: '/projects/pawpaw-4-keys.jpg', caption: 'Collecting keys against the timer' },
      { src: '/projects/pawpaw-5-door.jpg', caption: 'Opening the door to the treasure chest' },
      { src: '/projects/pawpaw-6-power-up.jpg', caption: 'Gaining a power-up' },
      { src: '/projects/pawpaw-7-desert.jpg', caption: 'The desert map' },
    ],
    text: 'A 2D adventure game made in Java. Pick one of two cats, Tabby or Fancy, then explore the map, fight different creatures, and collect keys to open doors and clear the dungeon, all against a timer. Includes power-ups, player settings, and audio.',
  },
  {
    title: 'Edify',
    tag: 'Team project',
    sfx: 'ドドド',
    images: [
      { src: '/projects/edify-1-overview.jpg', caption: 'Overview (updated design)' },
      { src: '/projects/edify-2-uploads.jpg', caption: 'My Uploads (updated design)' },
      { src: '/projects/edify-3-favorites.jpg', caption: 'My Favorites (updated design)' },
      { src: '/projects/edify-4-old-overview.jpg', caption: 'Overview (previous design)' },
      { src: '/projects/edify-5-old-uploads.jpg', caption: 'My Uploads (previous design)' },
      { src: '/projects/edify-6-old-favorites.jpg', caption: 'My Favorites (previous design)' },
    ],
    text: 'A web platform where Filipino educators share and find teaching resources. Teachers upload files tagged by subject and grade level, save favorites, search and filter their materials, and browse public files shared by the community. Built together by our Project Management and Information Management teams.',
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
  { title: 'EY GDS ServiceNow Hackathon: Finalist', issuer: 'EY GDS, ServiceNow, and CIT-U', date: 'April 29, 2026', img: '/certificates/ey-servicenow-hackathon.jpg' },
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

const ICONS = {
  email: (
    <>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </>
  ),
  github: (
    <>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.4 2.4 2.1 4.2 5 4.5" />
    </>
  ),
}

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

function Panel({ title, sfx = 'ドン!', href, icon, children }) {
  const Tag = href ? 'a' : 'div'
  const extra = href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {}
  return (
    <Tag className="panel" data-sfx={sfx} {...extra}>
      {icon && (
        <span className="p-icon">
          <Icon name={icon} />
        </span>
      )}
      <h3>{title}</h3>
      <p>{children}</p>
    </Tag>
  )
}

// Stand stats: change a rank to A, B, C, D or E (A is the best).
const STATS = [
  { name: 'Power', rank: 'B', note: 'Backend logic and building features that work' },
  { name: 'Speed', rank: 'A', note: 'How quickly I pick up new tools' },
  { name: 'Range', rank: 'C', note: 'Breadth across web, game, data, and networking' },
  { name: 'Durability', rank: 'B', note: 'Staying consistent on long projects' },
  { name: 'Precision', rank: 'B', note: 'Attention to detail in code and data' },
  { name: 'Potential', rank: 'A', note: 'Just getting started' },
]
const RANK = { A: 1, B: 0.8, C: 0.6, D: 0.4, E: 0.2 }

const abilities = [
  {
    stand: 'Star Platinum',
    role: 'Backend and Software Development',
    skills: ['Java', 'Kotlin', 'Java Spring Boot', 'Git and GitHub'],
    text: 'The solid core: Java, Spring Boot, and the logic nobody sees.',
    sfx: 'ORA!',
  },
  {
    stand: 'Gold Experience',
    role: 'Frontend Development',
    skills: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    text: 'Where plain HTML turns into something alive.',
    sfx: 'ゴゴゴ',
  },
  {
    stand: 'Crazy Diamond',
    role: 'Data Cleaning and Analysis',
    skills: ['Python', 'Pandas', 'SQL', 'Data Visualization'],
    text: 'Fixes broken, messy data until it’s usable again.',
    sfx: 'DORA!',
  },
  {
    stand: 'Hierophant Green',
    role: 'Networking and Security (learning)',
    skills: ['Network Administration', 'Cybersecurity Fundamentals'],
    text: 'Still learning this one. The goal: keep every connection in view.',
    sfx: 'ドドド',
  },
  {
    stand: 'Stardust Crusaders',
    role: 'Teamwork',
    skills: ['Teamwork', 'Communication', 'Collaboration', 'Leadership'],
    text: 'Different Stands, same mission. I do my best work on a team.',
    sfx: 'ババーン!',
  },
  {
    stand: 'Joseph Joestar',
    role: 'Thinking',
    skills: ['Analytical Thinking', 'Critical Thinking', 'Resourcefulness', 'Open-Mindedness'],
    text: 'Reads the situation first, then improvises a plan.',
    sfx: 'ドン!',
  },
]

function StatChart() {
  const cx = 200
  const cy = 150
  const R = 100
  const pt = (i, r) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  }
  const poly = (f) => STATS.map((st, i) => pt(i, R * f(st)).join(',')).join(' ')
  return (
    <>
      <svg
        className="chart"
        viewBox="0 0 400 300"
        role="img"
        aria-label={`Stand stats: ${STATS.map((st) => `${st.name} ${st.rank}`).join(', ')}`}
      >
        {[0.2, 0.4, 0.6, 0.8, 1].map((f) => (
          <polygon key={f} points={poly(() => f)} className="ring" />
        ))}
        {STATS.map((st, i) => {
          const [x, y] = pt(i, R)
          return <line key={st.name} x1={cx} y1={cy} x2={x} y2={y} className="axis" />
        })}
        <polygon points={poly((st) => RANK[st.rank])} className="shape" />
        {STATS.map((st, i) => {
          const [x, y] = pt(i, R + 20)
          const anchor = x < cx - 5 ? 'end' : x > cx + 5 ? 'start' : 'middle'
          return (
            <text key={st.name} x={x} y={y} textAnchor={anchor} dominantBaseline="middle" className="lbl">
              {st.name} <tspan className="rk">{st.rank}</tspan>
            </text>
          )
        })}
      </svg>
      <ul className="stat-list">
        {STATS.map((st) => (
          <li key={st.name}>
            <strong>{st.name} {st.rank}</strong> {st.note}
          </li>
        ))}
      </ul>
    </>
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
  const [failed, setFailed] = useState({}) // image paths that did not load
  const [mode, setMode] = useState('normal') // 'normal' or 'stand'
  const [reveal, setReveal] = useState(null) // null, or { to, x, y } while the effect plays
  const photoRef = useRef(null)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const toggleStand = () => {
    if (reveal) return
    const to = mode === 'normal' ? 'stand' : 'normal'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMode(to)
      return
    }
    const r = photoRef.current.getBoundingClientRect()
    setReveal({ to, x: r.left + r.width / 2, y: r.top + r.height / 2 })
    timers.current = [setTimeout(() => setMode(to), 300), setTimeout(() => setReveal(null), to === 'stand' ? 1650 : 850)]
  }
  const photoSrc = mode === 'stand' ? STAND_SRC : PHOTO_SRC
  const [zoom, setZoom] = useState(null) // { src, alt }
  const [gallery, setGallery] = useState(null) // { project, start }
  const [showCv, setShowCv] = useState(false)

  useEffect(() => {
    document.body.style.overflow = showCv ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [showCv])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setZoom(null)
        setShowCv(false)
      }
    }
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

      <main className={reveal ? 'quake' : undefined}>
        {/* HOME */}
        <section id="home" className="hero">
          <span className="gogogo" aria-hidden="true">
            ゴゴゴゴゴ
          </span>

          <div className="hero-text">
            <p className="hi">My name is...</p>
            <p className="name">Wilfred John Carin</p>
            <h1>
              <span>Aspiring Backend</span>
              <span>Developer</span>
            </h1>
            <p className="tagline">The Stand behind the software.</p>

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
                  <Icon name={s.icon} />
                </a>
              ))}
            </div>

            <div className="cta">
              <a className="btn" href="/resume.pdf" download data-sfx="ORA ORA ORA!">
                Download CV
              </a>
              <button type="button" className="btn btn-alt" onClick={() => setShowCv(true)} data-sfx="MUDA!">
                View CV
              </button>
            </div>

            <ul className="stats">
              {stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            ref={photoRef}
            className={`photo-wrap${mode === 'stand' ? ' stand' : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={mode === 'stand'}
            aria-label={mode === 'stand' ? 'Hide my Stand' : 'Reveal my Stand'}
            onClick={toggleStand}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggleStand()
              }
            }}
          >
            {failed[photoSrc] ? (
              <div className="photo-placeholder">Your photo here</div>
            ) : (
              <img
                src={photoSrc}
                alt={mode === 'stand' ? `Wilfred Carin striking a pose with his Stand, ${STAND_NAME}` : 'Wilfred Carin'}
                onError={() => setFailed((f) => ({ ...f, [photoSrc]: true }))}
              />
            )}
            <span className="photo-sfx" aria-hidden="true">ゴゴゴゴ</span>
            {mode === 'stand' && <span className="stand-tag">『 {STAND_NAME} 』</span>}
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="section">
          <h2>About Me</h2>
          <div className="panel-grid two">
            <div className="panel profile" data-sfx="ドドド">
              <h3>Stand User Profile</h3>
              <p>
                I’m Wilfred John R. Carin, a fourth-year Bachelor of Science in Information Technology
                student at Cebu Institute of Technology – University. I’m interested in becoming a
                backend developer, software developer, or network administrator.
              </p>
              <p>
                I like building things that work, from a Java game to full-stack web apps and a platform
                made with my team. I’m hardworking, always eager to learn, and ready to start my career
                and help a team grow.
              </p>
              <dl className="profile-list">
                <div><dt>Name</dt><dd>Wilfred John R. Carin</dd></div>
                <div><dt>Course</dt><dd>BS Information Technology, 4th year</dd></div>
                <div><dt>School</dt><dd>Cebu Institute of Technology – University</dd></div>
                <div><dt>Aspiring</dt><dd>Backend Developer, Software Developer, Network Administrator</dd></div>
              </dl>
            </div>
            <div className="panel" data-sfx="ババーン!">
              <h3>Stand Stats</h3>
              <StatChart />
            </div>
          </div>

          <h3 className="sub">Stand Abilities</h3>
          <div className="panel-grid three">
            {abilities.map((a) => (
              <article key={a.stand} className="panel ability" data-sfx={a.sfx}>
                <h3>{a.stand}</h3>
                <p className="role">{a.role}</p>
                <ul className="chips">
                  {a.skills.map((sk) => (
                    <li key={sk}>{sk}</li>
                  ))}
                </ul>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT ME */}
        <section id="contact" className="section">
          <h2>Contact Me</h2>
          <div className="panel-grid three">
            {socials.map((s) => (
              <Panel key={s.name} title={s.name} sfx={s.sfx} href={s.href} icon={s.icon}>
                {s.text}
              </Panel>
            ))}
            <Panel title="Phone" sfx="ドン!" icon="phone" href="tel:+639636455416">
              +63 963 645 5416
            </Panel>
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

      {reveal && (
        <div
          className={`reveal${reveal.to === 'normal' ? ' quick' : ''}`}
          aria-hidden="true"
          style={{ '--cx': `${reveal.x}px`, '--cy': `${reveal.y}px` }}
        >
          <div className="reveal-bg" />
          <div className="reveal-lines" />
          {reveal.to === 'stand' && (
            <>
              <div className="reveal-go">ゴゴゴゴゴ</div>
              <p className="reveal-title">STAND REVEALED</p>
              <p className="reveal-name">『 {STAND_NAME} 』</p>
            </>
          )}
          <div className="reveal-flash" />
        </div>
      )}

      {showCv && (
        <div className="gal" role="dialog" aria-modal="true" aria-label="Resume preview" onClick={() => setShowCv(false)}>
          <div className="g-inner cv-inner" onClick={(e) => e.stopPropagation()}>
            <div className="g-head">
              <h3>Resume</h3>
              <a className="cv-link" href="/resume.pdf" target="_blank" rel="noreferrer">Open in new tab</a>
              <a className="cv-link" href="/resume.pdf" download>Download</a>
              <button type="button" className="g-close" onClick={() => setShowCv(false)} aria-label="Close resume preview">✕</button>
            </div>
            <iframe className="cv-frame" src="/resume.pdf" title="Wilfred John Carin resume" />
          </div>
        </div>
      )}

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