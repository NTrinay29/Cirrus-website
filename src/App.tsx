import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type PageKey = 'home' | 'features' | 'how-it-works' | 'download' | 'security' | 'faq' | 'contact'

const routes: Record<PageKey, string> = {
  home: '/',
  features: '/features',
  'how-it-works': '/how-it-works',
  download: '/download',
  security: '/security',
  faq: '/faq',
  contact: '/contact',
}

function useRoute() {
  const getPage = (): PageKey => {
    const path = window.location.pathname.replace(/\/$/, '') || '/'
    return (Object.entries(routes).find(([, value]) => value === path)?.[0] as PageKey) || 'home'
  }
  const [page, setPage] = useState<PageKey>(getPage)

  useEffect(() => {
    const onPop = () => {
      setPage(getPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (next: PageKey) => {
    window.history.pushState({}, '', routes[next])
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return { page, navigate }
}

function CloudMark({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo-mark ${light ? 'logo-mark-light' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none">
        <path d="M9.2 22.5h13.1a4.7 4.7 0 0 0 .5-9.37 7.1 7.1 0 0 0-13.35-1.7A5.6 5.6 0 0 0 9.2 22.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="logo">
      <CloudMark light={light} />
      <span>Cirrus</span>
    </span>
  )
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></>,
    shield: <path d="M12 3 5 6v5c0 4.6 2.9 8 7 10 4.1-2 7-5.4 7-10V6l-7-3Z" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" /></>,
    folder: <path d="M3 7.5h6l2-2h10v13H3v-11Z" />,
    refresh: <><path d="M20 7v5h-5" /><path d="M19 12a7 7 0 1 0-1.5 5" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    chevron: <path d="m8 10 4 4 4-4" />,
    search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    file: <><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v5h5" /></>,
    device: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    key: <><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8M16 7l3 3" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M7 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-5Z" />,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.7 1.4a12.8 12.8 0 0 0-6.7 0C5.8 1.1 4.6 1.5 4.6 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 3.1 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" /></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7m0-10v.01M12 17v-4a3 3 0 0 1 6 0v4" /></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function Button({ children, to, variant = 'primary', icon }: { children: ReactNode; to?: PageKey; variant?: 'primary' | 'secondary' | 'ghost' | 'light'; icon?: string }) {
  return <a className={`button button-${variant}`} href={to ? routes[to] : '#'} data-route={to}>{children}{icon && <Icon name={icon} size={18} />}</a>
}

function Nav({ page, navigate }: { page: PageKey; navigate: (page: PageKey) => void }) {
  const [open, setOpen] = useState(false)
  const links: [PageKey, string][] = [['features', 'Features'], ['how-it-works', 'How it works'], ['security', 'Security'], ['download', 'Download'], ['faq', 'FAQ'], ['contact', 'Contact']]
  const click = (event: React.MouseEvent<HTMLElement>) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-route]')
    const route = target?.dataset.route as PageKey | undefined
    if (route) {
      event.preventDefault()
      navigate(route)
      setOpen(false)
    }
  }
  return (
    <header className="nav-shell" onClick={click}>
      <nav className="nav container" aria-label="Main navigation">
        <a href="/" data-route="home" aria-label="Cirrus home"><Logo /></a>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([key, label]) => <a key={key} href={routes[key]} data-route={key} className={page === key ? 'active' : ''}>{label}</a>)}
          <Button to="download">Download <Icon name="download" size={17} /></Button>
        </div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}><Icon name={open ? 'close' : 'menu'} size={24} /></button>
      </nav>
    </header>
  )
}

function Footer({ navigate }: { navigate: (page: PageKey) => void }) {
  const links: [PageKey, string][] = [['features', 'Features'], ['how-it-works', 'How it works'], ['security', 'Security'], ['download', 'Download'], ['faq', 'FAQ'], ['contact', 'Contact us']]
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><a href="/" data-route="home" onClick={(e) => { e.preventDefault(); navigate('home') }}><Logo /></a><p>A private cloud you own.</p></div>
        <div className="footer-links">{links.map(([key, label]) => <a href={routes[key]} key={key} onClick={(e) => { e.preventDefault(); navigate(key) }}>{label}</a>)}</div>
        <p className="footer-note">Your files stay on hardware you control. Keep your own backups of anything important.</p>
      </div>
    </footer>
  )
}

function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return <section className="page-hero container reveal"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{children}</p></section>
}

function BrowserMockup({ compact = false }: { compact?: boolean }) {
  const files = [
    ['Summer trip', '42 photos', 'photo'],
    ['Project notes', 'PDF · 2.4 MB', 'doc'],
    ['Studio session', 'Audio · 18 MB', 'audio'],
    ['Archive', '12 items', 'folder'],
  ]
  return (
    <div className={`browser-mockup ${compact ? 'compact' : ''}`} aria-label="Cirrus file browser interface">
      <div className="window-bar"><i /><i /><i /><span>Cirrus</span><div className="connected"><b />Connected</div></div>
      <div className="mock-body">
        <aside className="mock-sidebar">
          <Logo />
          <div className="mock-nav active"><Icon name="folder" size={16} /> My files</div>
          <div className="mock-nav"><Icon name="share" size={16} /> Shared links</div>
          <div className="mock-nav"><Icon name="file" size={16} /> Trash</div>
          <div className="mock-nav"><Icon name="device" size={16} /> Device & access</div>
          <div className="device-link">my-old-phone<br />.yourname.ts.net</div>
        </aside>
        <main className="mock-main">
          <div className="mock-top"><div className="mock-search"><Icon name="search" size={15} /> Search your files</div><span>AN</span></div>
          <div className="mock-heading"><div><small>MY FILES</small><h3>Everything</h3></div><button>+ Upload</button></div>
          <div className="file-grid">
            {files.map(([name, meta, kind], i) => <div className="file-card" key={name}><div className={`file-preview ${kind}`}><span>{kind === 'photo' ? '✦' : kind === 'audio' ? '≈' : kind === 'folder' ? '▱' : 'PDF'}</span>{i === 0 && <div className="sun" />}</div><strong>{name}</strong><small>{meta}</small></div>)}
          </div>
        </main>
      </div>
    </div>
  )
}

const features = [
  { icon: 'folder', title: 'A familiar file space', text: 'Upload by drag and drop, search, preview, rename, move, delete and restore—without learning a new workflow.', visual: 'files' },
  { icon: 'globe', title: 'Access from anywhere', text: 'Open a private personal link from any browser. An optional public HTTPS link is there when you need it.', visual: 'link' },
  { icon: 'share', title: 'Share on your terms', text: 'Create links to a file or folder, add an expiry, and manage every shared link in one place.', visual: 'share' },
  { icon: 'device', title: 'Use it like a drive', text: 'Connect over WebDAV from Finder, Windows Explorer, or a WebDAV app on your phone.', visual: 'drive' },
  { icon: 'refresh', title: 'Ready when you are', text: 'Cirrus can start at boot, keep its host awake, and restart after a crash.', visual: 'status' },
  { icon: 'shield', title: 'Private by design', text: 'Password login, attempt limits, encrypted connections, and access restricted to the folder you choose.', visual: 'security' },
]

function FeatureVisual({ kind }: { kind: string }) {
  if (kind === 'files') return <div className="mini-files"><div className="mini-toolbar"><Icon name="search" size={15} /> Search <b>+ Upload</b></div><div className="mini-file-row"><span>▧</span><span>Photos<small>124 items</small></span><i>•••</i></div><div className="mini-file-row"><span>PDF</span><span>Travel plan<small>2.4 MB</small></span><i>•••</i></div></div>
  if (kind === 'link') return <div className="link-visual"><span className="status-dot" /> Private link<strong>https://home.yourname.ts.net</strong><button>Copy</button></div>
  if (kind === 'share') return <div className="share-visual"><div><Icon name="file" /><span>Family photos<small>Expires in 7 days</small></span></div><div className="share-bar"><i /><i /><i /><span>Share link ready</span></div></div>
  if (kind === 'drive') return <div className="drive-visual"><div><span>Cirrus</span><small>Connected via WebDAV</small></div><div className="drive-line"><Icon name="folder" /> My cloud <Icon name="chevron" /></div></div>
  if (kind === 'status') return <div className="status-visual"><span className="pulse-ring"><i /></span><strong>Cirrus is running</strong><small>Starts automatically · Device kept awake</small></div>
  return <div className="security-visual"><div><Icon name="lock" size={28} /></div><span><strong>Protected access</strong><small>Chosen folder only</small></span><span className="secure-check"><Icon name="check" /></span></div>
}

function FeatureGrid() {
  return <div className="bento-grid">{features.map((item, i) => <article className={`feature-card feature-${i + 1}`} key={item.title}><div className="feature-icon"><Icon name={item.icon} /></div><h3>{item.title}</h3><p>{item.text}</p><FeatureVisual kind={item.visual} /></article>)}</div>
}

function FeatureJourney() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const chapters = [
    { eyebrow: 'An old phone', title: 'Don’t leave it in a drawer.', text: 'That device still has a useful job to do.' },
    { eyebrow: 'A new purpose', title: 'Put it away. Keep it working.', text: 'Plug it in, choose a folder, and let Cirrus run quietly at home.' },
    { eyebrow: 'Inside your device', title: 'Your storage becomes your cloud.', text: 'Files stay on the phone you own, protected by your password.' },
    { eyebrow: 'Meet Cirrus', title: 'A familiar drive, in any browser.', text: 'Search, preview, upload, organize, and share through your personal link.' },
    { eyebrow: 'Access from anywhere', title: 'Your cloud, around the world.', text: 'Open it securely from any browser, anywhere—free, with no subscription.' },
  ]

  useEffect(() => {
    let frame = 0
    const update = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const distance = Math.max(1, section.offsetHeight - window.innerHeight)
      setProgress(Math.min(1, Math.max(0, -rect.top / distance)))
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const active = Math.min(chapters.length - 1, Math.floor(progress * chapters.length))
  const journeyStyle = {
    '--journey-progress': progress,
  } as CSSProperties

  return (
    <section className="cinema" ref={sectionRef} style={journeyStyle}>
      <div className={`cinema-sticky cinema-stage-${active}`}>
        <div className="cinema-scene" aria-hidden="true">
          <img src="/assets/cirrus-drawer.png" alt="" />
          <div className="cinema-vignette" />
          <div className="drawer-front"><span /></div>
          <div className="camera-tunnel"><i /><i /><i /><i /></div>
        </div>

        <div className="cinema-phone" aria-hidden="true">
          <div className="cinema-phone-speaker" />
          <div className="cinema-phone-screen">
            <div className="cinema-ui-head"><Logo /><span><i />Connected</span></div>
            <div className="cinema-ui-search"><Icon name="search" size={13} />Search your files</div>
            <div className="cinema-ui-title"><small>MY FILES</small><strong>Everything</strong></div>
            <div className="cinema-ui-grid"><i /><i /><i /><i /></div>
            <div className="cinema-ui-link"><Icon name="lock" size={12} />home.yourname.ts.net</div>
          </div>
        </div>

        <div className="world-stage" aria-hidden="true">
          <div className="earth">
            <div className="earth-grid" />
            <span className="continent continent-one" />
            <span className="continent continent-two" />
            <span className="continent continent-three" />
            <i className="world-pin pin-one" /><i className="world-pin pin-two" /><i className="world-pin pin-three" />
          </div>
          <div className="orbit orbit-one"><span><Icon name="device" size={17} /></span></div>
          <div className="orbit orbit-two"><span><Icon name="globe" size={17} /></span></div>
          <div className="orbit orbit-three"><span><Icon name="file" size={17} /></span></div>
          <div className="world-badge"><Logo light /><div><strong>Free from anywhere</strong><small>No subscription · No router setup</small></div></div>
        </div>

        <div className="cinema-copy container">
          <span className="cinema-kicker"><i />The Cirrus story</span>
          <div className="cinema-chapters">
            {chapters.map((chapter, index) => (
              <article className={active === index ? 'active' : ''} key={chapter.title} aria-hidden={active !== index}>
                <span>{chapter.eyebrow}</span>
                <h2>{chapter.title}</h2>
                <p>{chapter.text}</p>
              </article>
            ))}
          </div>
          <div className="cinema-progress" aria-label={`Scene ${active + 1} of ${chapters.length}`}>
            {chapters.map((chapter, index) => <i className={index <= active ? 'active' : ''} key={chapter.title} />)}
          </div>
        </div>
        <span className="scroll-cue">Scroll to begin <i /></span>
      </div>
    </section>
  )
}

const platforms = [
  ['Android', 'APK', 'AN'],
  ['Windows', '64-bit', '⊞'],
  ['macOS', 'Apple Silicon & Intel', '●'],
  ['Linux', '64-bit', '⌁'],
]

function DownloadBand({ navigate }: { navigate: (p: PageKey) => void }) {
  return <section className="download-band"><div className="container"><div className="band-head"><div><span className="eyebrow dark">Download</span><h2>Make a device your cloud.</h2><p>Choose the device that will store your files. Setup takes just a few clear steps.</p></div><a className="button button-light" href="/download" onClick={(e) => { e.preventDefault(); navigate('download') }}>All downloads <Icon name="arrow" /></a></div><div className="platform-grid">{platforms.map(([name, detail, mark]) => <div className="platform-card" key={name}><span className="platform-mark">{mark}</span><div><strong>{name}</strong><small>{detail}</small></div><Icon name="download" /></div>)}</div></div></section>
}

const faqs = [
  ['Is Cirrus really free?', 'Yes. Cirrus has no subscription fee. You provide the device and storage, so your cloud stays yours.'],
  ['Do I need a Tailscale account?', 'Yes, for private remote access. Cirrus includes the Tailscale connection inside the app, so there is nothing else to install. You sign in once during setup.'],
  ['Can I use an iPhone as the storage device?', 'No. iOS cannot host the files for Cirrus, but you can open your cloud in Safari and add it to your Home Screen.'],
  ['What happens if my device is turned off?', 'Your cloud will be unavailable until the device is switched on and connected again. Your files remain stored on that device.'],
  ['Can I connect Finder or Windows Explorer?', 'Yes. Cirrus supports WebDAV, so it can appear as a connected location in Finder, Windows Explorer, and compatible mobile apps.'],
  ['Is each device a separate cloud?', 'Yes. Each Cirrus host has its own chosen folder, login, and personal link.'],
  ['Should I keep backups?', 'Yes. Cirrus gives you access to your files, but it is not a backup by itself. Keep a separate backup of anything important.'],
]

function FAQList({ short = false }: { short?: boolean }) {
  const [open, setOpen] = useState(0)
  return <div className="faq-list">{faqs.slice(0, short ? 4 : undefined).map(([q, a], i) => <div className={`faq-item ${open === i ? 'open' : ''}`} key={q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{q}</span><Icon name="chevron" /></button><div className="faq-answer"><p>{a}</p></div></div>)}</div>
}

function Home({ navigate }: { navigate: (p: PageKey) => void }) {
  return <>
    <FeatureJourney />
    <section className="hero container">
      <div className="hero-copy reveal"><span className="pill"><i />Free · Self-hosted · Private</span><h1>Turn any device into your own private cloud.</h1><p>Run Cirrus on a device you already own, then open your files from any browser, anywhere—without a subscription or router setup.</p><div className="button-row"><Button to="download" icon="download">Download Cirrus</Button><Button to="how-it-works" variant="secondary" icon="arrow">See how it works</Button></div><div className="trust-line"><span><Icon name="check" /> No subscription</span><span><Icon name="check" /> Your own storage</span></div></div>
      <div className="hero-visual reveal"><div className="orb orb-one" /><div className="orb orb-two" /><BrowserMockup /><div className="floating-card float-one"><span className="feature-icon"><Icon name="shield" /></span><div><strong>Stored at home</strong><small>Your device, your files</small></div></div><div className="floating-card float-two"><i /><div><strong>Online</strong><small>Ready in any browser</small></div></div></div>
    </section>
    <section className="works-strip container"><span>Works on</span>{platforms.map(([name, , mark]) => <div key={name}><b>{mark}</b>{name}</div>)}<div><b>◒</b>Raspberry Pi</div></section>
    <section className="section container"><div className="section-head centered"><span className="eyebrow">Simple by design</span><h2>Your cloud in three steps.</h2><p>No command line, port forwarding, or separate network software.</p></div><div className="steps-grid">{[
      ['01', 'Install Cirrus', 'Download Cirrus for the device that will store your files.'],
      ['02', 'Choose and connect', 'Pick a folder and password, then sign in to Tailscale once.'],
      ['03', 'Open it anywhere', 'Use your personal link from any browser on any device.'],
    ].map(([n, title, text], i) => <article className="step-card" key={n}><span className="step-number">{n}</span><div className="step-art"><Icon name={i === 0 ? 'download' : i === 1 ? 'key' : 'globe'} size={30} /></div><h3>{title}</h3><p>{text}</p>{i < 2 && <i className="step-line" />}</article>)}</div></section>
    <section className="section container"><div className="section-head split"><div><span className="eyebrow">Everything in its place</span><h2>A personal cloud that feels familiar.</h2></div><p>All the essentials for storing, finding, opening and sharing your files—without handing them to a storage provider.</p></div><FeatureGrid /></section>
    <DownloadBand navigate={navigate} />
    <section className="section container faq-section"><div className="section-head split"><div><span className="eyebrow">Common questions</span><h2>Good to know.</h2></div><Button to="faq" variant="ghost" icon="arrow">View all questions</Button></div><FAQList short /></section>
    <CTA navigate={navigate} />
  </>
}

function FeaturesPage() {
  return <><PageHero eyebrow="Features" title="Everything you need. Nothing you don’t.">Cirrus gives you a calm, familiar way to manage files on hardware you control.</PageHero><section className="section container page-section"><FeatureGrid /></section><section className="section container showcase"><div><span className="eyebrow">Your files at a glance</span><h2>Built to feel familiar from the first click.</h2><p>Browse folders, see visual previews, search quickly, and keep deleted files in Trash until you are ready to remove them.</p><ul className="check-list"><li><Icon name="check" />Photo, video, audio, PDF and text previews</li><li><Icon name="check" />Drag-and-drop files and entire folders</li><li><Icon name="check" />Search, rename, move, restore</li></ul></div><BrowserMockup compact /></section></>
}

function HowPage() {
  const steps = [
    ['Download Cirrus', 'Install it on an Android phone, Windows PC, Mac, Linux machine or Raspberry Pi you already own.', 'download'],
    ['Choose your cloud folder', 'Pick the folder Cirrus can access. Everything outside it stays outside the app.', 'folder'],
    ['Protect and connect', 'Create a password, then sign in to Tailscale once. Cirrus includes the connection inside the app, so there is nothing else to install.', 'key'],
    ['Open your personal link', 'Use the private address Cirrus gives you in any modern browser. Your files are ready whenever the host device is online.', 'globe'],
  ]
  return <><PageHero eyebrow="How it works" title="From spare device to personal cloud.">A guided setup handles the details. No router changes, command line, or separate connection app required.</PageHero><section className="section container timeline">{steps.map(([title, text, icon], i) => <article className="timeline-step" key={title}><span className="timeline-number">{i + 1}</span><div className="timeline-copy"><span className="eyebrow">Step {i + 1}</span><h2>{title}</h2><p>{text}</p></div><div className="timeline-art"><Icon name={icon} size={38} /><div className="art-lines"><i /><i /><i /></div></div></article>)}</section><section className="section container connection-section"><div className="section-head centered"><span className="eyebrow">The simple version</span><h2>Your files stay there. Access travels securely.</h2></div><div className="connection-diagram"><div className="diagram-node"><Icon name="device" size={32} /><strong>Your device</strong><small>Stores your files</small></div><div className="connection-line"><span><Icon name="lock" size={16} /> Encrypted connection</span></div><div className="diagram-node"><Icon name="globe" size={32} /><strong>Any browser</strong><small>Phone, tablet or computer</small></div></div></section></>
}

function DownloadPage() {
  const groups = [
    {
      label: 'Phones',
      cards: [
        { name: 'Android', forText: 'For phones and tablets.', file: 'Cirrus-Android.apk', size: '25 MB', tip: 'Allow installs from your browser, then open the file.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/Cirrus-Android.apk', icon: 'device' },
        { name: 'iPhone and iPad', forText: 'For viewing your cloud from an iPhone or iPad.', file: '', size: '', tip: "iOS can't host files, but your cloud opens in Safari. Tap Share, then Add to Home Screen.", href: '', icon: 'globe', safari: true },
      ],
    },
    {
      label: 'Windows',
      cards: [
        { name: 'Windows 64-bit (Intel and AMD)', forText: 'For most Windows PCs and laptops.', file: 'Cirrus-Windows-x64.exe', size: '22.6 MB', tip: 'If Windows shows a warning, click More info, then Run anyway.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/Cirrus-Windows-x64.exe', icon: 'device' },
        { name: 'Windows ARM64', forText: 'For Windows on ARM devices such as Snapdragon laptops.', file: 'Cirrus-Windows-ARM64.exe', size: '20.7 MB', tip: 'Check Settings, System, About. It should say ARM-based.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/Cirrus-Windows-ARM64.exe', icon: 'device' },
      ],
    },
    {
      label: 'Mac',
      cards: [
        { name: 'macOS Apple Silicon', forText: 'For Macs with M1 or newer.', file: 'Cirrus-macOS-AppleSilicon.zip', size: '7.93 MB', tip: 'Unzip, drag Cirrus to Applications. If macOS blocks it, use System Settings, Privacy and Security, Open Anyway.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/Cirrus-macOS-AppleSilicon.zip', icon: 'device' },
        { name: 'macOS Intel', forText: 'For Macs with an Intel chip.', file: 'Cirrus-macOS-Intel.zip', size: '8.87 MB', tip: 'Unzip, drag Cirrus to Applications. If macOS blocks it, use System Settings, Privacy and Security, Open Anyway.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/Cirrus-macOS-Intel.zip', icon: 'device' },
      ],
    },
    {
      label: 'Linux',
      cards: [
        { name: 'Linux 64-bit', forText: 'For Linux PCs and laptops (x86_64).', file: 'cirrus-linux-x64', size: '22.4 MB', tip: 'Run chmod +x cirrus-linux-x64, then ./cirrus-linux-x64.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/cirrus-linux-x64', icon: 'file' },
      ],
    },
    {
      label: 'Raspberry Pi',
      cards: [
        { name: 'Raspberry Pi and Linux ARM', forText: 'For Raspberry Pi 3, 4, 5 and Zero 2 W with a 64-bit OS, and other 64-bit ARM Linux.', file: 'cirrus-linux-arm64', size: '20.8 MB', tip: 'Run chmod +x cirrus-linux-arm64, then ./cirrus-linux-arm64.', href: 'https://github.com/NTrinay29/cirrus/releases/latest/download/cirrus-linux-arm64', icon: 'device' },
      ],
    },
  ]

  function DownloadCard({ card }: { card: (typeof groups)[number]['cards'][number] }) {
    return <article className={`download-card ${card.safari ? 'download-card-quiet' : ''}`}>
      <span className="download-platform-icon"><Icon name={card.icon} size={23} /></span>
      <div className="download-card-copy">
        <h3>{card.name}</h3>
        <p className="download-for">{card.forText}</p>
        {card.file && <div className="download-file"><code>{card.file}</code><span>{card.size}</span></div>}
      </div>
      {card.safari
        ? <span className="safari-label"><Icon name="globe" size={17} />Use in Safari</span>
        : <a className="button button-primary" href={card.href} download={card.file}>Download <Icon name="download" /></a>}
      <p className="download-tip">{card.tip}</p>
    </article>
  }

  return <><PageHero eyebrow="Download" title="Choose where your cloud lives.">Install Cirrus on the device that will stay home and hold your files. Downloads are currently placeholder links.</PageHero><section className="section container download-list">{groups.map((group) => <div className="download-group" key={group.label}><h2>{group.label}</h2><div className="download-group-grid">{group.cards.map((card) => <DownloadCard card={card} key={card.name} />)}</div></div>)}</section><section className="container download-help"><div><span className="eyebrow">Choosing a file</span><h2>Not sure which one to pick?</h2></div><div className="download-help-grid"><article><strong>Windows</strong><p>Open Settings, System, About. “x64-based” means the x64 file. “ARM-based” means the ARM64 file.</p></article><article><strong>Mac</strong><p>Open the Apple menu, About This Mac. “Chip: Apple M” means Apple Silicon. “Intel” means the Intel file.</p></article><article><strong>Raspberry Pi</strong><p>Run <code>uname -m</code> in the terminal. “aarch64” means the ARM64 file.</p></article></div></section><section className="section container notice-card"><div className="feature-icon"><Icon name="shield" /></div><div><span className="eyebrow">First launch</span><h2>A quick confirmation</h2><p>Cirrus installers are not code-signed yet. Windows and macOS will ask you to confirm that you want to open the app the first time. Follow the on-screen system prompt to continue.</p></div></section></>
}

function SecurityPage() {
  const items = [
    ['Files stay on your device', 'Cirrus serves files from the folder you choose on your own hardware. It does not move them to a Cirrus storage service.', 'device'],
    ['A password guards the door', 'Your Cirrus login is protected by the password you set during setup.', 'key'],
    ['Attempt limits slow guessing', 'Repeated login attempts are limited to make automated password guessing harder.', 'shield'],
    ['Access stops at your folder', 'Cirrus is limited to the folder you select. It cannot browse unrelated folders through the app.', 'folder'],
    ['Connections are encrypted', 'Connections to your Cirrus cloud use encryption while your files travel between the host and your browser.', 'lock'],
  ]
  return <><PageHero eyebrow="Security & privacy" title="Clear boundaries around your files.">Cirrus is designed so that storage stays with you, access is protected, and the app only reaches what you choose.</PageHero><section className="section container security-layout"><div className="security-sticky"><div className="shield-art"><span><Icon name="shield" size={52} /></span><i className="ring-one" /><i className="ring-two" /></div><h2>Private by design.</h2><p>No vague promises—just a straightforward model you can understand.</p></div><div className="security-items">{items.map(([title, text, icon], i) => <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><div className="feature-icon"><Icon name={icon} /></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section><section className="container honest-note"><Icon name="refresh" size={25} /><div><strong>One important reminder</strong><p>Cirrus is a way to access your storage, not a backup by itself. Keep a separate copy of files you cannot replace.</p></div></section></>
}

function FAQPage() {
  return <><PageHero eyebrow="FAQ" title="Questions, answered plainly.">The practical details about hosting, connecting, and keeping your personal cloud available.</PageHero><section className="section container faq-page"><FAQList /><aside><span className="feature-icon"><Icon name="globe" /></span><h3>Ready to set up your cloud?</h3><p>Choose a device you already own and follow the guided setup.</p><Button to="download" icon="arrow">Get Cirrus</Button></aside></section></>
}

function ContactPage() {
  const contacts = [
    { label: 'Email', value: 'trinayn29@gmail.com', href: 'mailto:trinayn29@gmail.com', icon: 'mail' },
    { label: 'Contact number', value: '+91 8296442989', href: 'tel:+918296442989', icon: 'phone' },
    { label: 'GitHub', value: '@NTrinay29', href: 'https://github.com/NTrinay29', icon: 'github' },
    { label: 'LinkedIn', value: '@n-trinay', href: 'https://linkedin.com/in/n-trinay', icon: 'linkedin' },
  ]

  return <>
    <PageHero eyebrow="Contact us" title="Let’s get in touch.">Have a question about Cirrus or want to connect? Reach out to the creator using any of the links below.</PageHero>
    <section className="container contact-layout">
      <article className="contact-intro">
        <span className="eyebrow">Developer</span>
        <h2>N TRINAY</h2>
        <p>Developer of Cirrus.</p>
        <a className="button button-primary" href="mailto:trinayn29@gmail.com">Send an email <Icon name="arrow" /></a>
      </article>
      <div className="contact-methods" aria-label="Contact details">
        {contacts.map(({ label, value, href, icon }) => (
          <a className="contact-method" href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
            <span className="feature-icon"><Icon name={icon} /></span>
            <span><small>{label}</small><strong>{value}</strong></span>
            <Icon name="arrow" size={18} />
          </a>
        ))}
      </div>
    </section>
  </>
}

function CTA({ navigate }: { navigate: (p: PageKey) => void }) {
  return <section className="cta-wrap container"><div className="cta"><div><span className="eyebrow dark">Your files. Your device.</span><h2>Bring your cloud home.</h2><p>Give an old device a useful new job—free, private file access from anywhere.</p></div><a href="/download" className="button button-light" onClick={(e) => { e.preventDefault(); navigate('download') }}>Download Cirrus <Icon name="download" /></a></div></section>
}

export default function App() {
  const { page, navigate } = useRoute()
  const handleRouteClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented) return
    const target = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[data-route]')
    if (!target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || target.target === '_blank' || target.hasAttribute('download')) return
    const route = (Object.keys(routes) as PageKey[]).find((key) => key === target.dataset.route)
    if (!route) return
    event.preventDefault()
    navigate(route)
  }
  const pages: Record<PageKey, ReactNode> = {
    home: <Home navigate={navigate} />,
    features: <FeaturesPage />,
    'how-it-works': <HowPage />,
    download: <DownloadPage />,
    security: <SecurityPage />,
    faq: <FAQPage />,
    contact: <ContactPage />,
  }
  return <div className="app" onClick={handleRouteClick}><Nav page={page} navigate={navigate} /><main>{pages[page]}</main><Footer navigate={navigate} /></div>
}
