import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import Icon from './components/Icon'
import { contactEmail, services, type Service } from './config/site'

function Brand() {
  return <Link className="brand" to="/" aria-label="Darkphoton IT home"><span className="brand-mark" aria-hidden="true" /><span>darkphoton<span className="brand-it"> IT</span><small>CONSULTING & PROFESSIONAL SERVICES</small></span></Link>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button ref={menuButton} className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation" onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setMenuOpen(false)
            menuButton.current?.focus()
          }
        }}>
          <div className="home-navigation">
            <NavLink to="/" end>Home</NavLink>
            <div className="home-sublinks"><Link to="/#about">About Us</Link><Link to="/#contact">Contact Us</Link></div>
          </div>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/company">Company</NavLink>
          <NavLink to="/contact" className="nav-contact">Contact Us <Icon name="arrow" /></NavLink>
        </nav>
      </div>
    </header>
  )
}

function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const service = services.find((item) => pathname === `/services/${item.slug}`)
    const title = service?.name ?? ({ '/': 'Engineering what comes next', '/services': 'Services', '/company': 'Company', '/contact': 'Contact Us' }[pathname] ?? 'Page not found')
    document.title = `${title} | Darkphoton IT`
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
    document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
  }, [pathname, hash])
  return null
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link className="service-card" to={`/services/${service.slug}`}>
      <div className="card-top"><Icon name={service.icon} /><span>0{index + 1}</span></div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <span className="card-link">Explore {service.name} <Icon name="arrow" /></span>
    </Link>
  )
}

function ContactBanner() {
  return <section id="contact" className="contact-banner container" aria-labelledby="contact-title">
    <div><p className="eyebrow">YOUR NEXT CHAPTER</p><h2 id="contact-title">Let&apos;s build something<br />that moves you forward.</h2><p>Bring your challenge. We&apos;ll bring an engineering mindset.</p></div>
    <Link className="button button-primary" to="/contact">Start a conversation <Icon name="arrow" /></Link>
  </section>
}

function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> INDEPENDENT THINKING. REAL-WORLD ENGINEERING.</p>
        <h1>Complex technology.<br /><span>Clear direction.</span></h1>
        <p className="hero-description">Turn your next big challenge into a reliable, working reality. Expert IT consulting across AI, data, cloud, and security.</p>
        <div className="button-row"><Link className="button button-primary" to="/services">Explore our services <Icon name="arrow" /></Link><Link className="button button-quiet" to="/contact">Let&apos;s talk <span aria-hidden="true">&#8599;</span></Link></div>
        <div className="hero-footnote"><span className="small-cross" aria-hidden="true">+</span> Built on experience. Focused on what&apos;s next.</div>
      </div>
      <div className="photon-art" aria-hidden="true">
        <div className="art-grid" /><div className="orbital orbital-one" /><div className="orbital orbital-two" /><div className="orbital orbital-three" /><div className="photon-core" /><span className="orbit-point point-one" /><span className="orbit-point point-two" />
        <span className="art-coordinate coordinate-top">DP / SYSTEMS IN MOTION</span><span className="art-coordinate coordinate-bottom">IDEAS &#8594; INFRASTRUCTURE &#8594; IMPACT</span>
        <span className="art-label label-one"><span /> RELIABILITY</span><span className="art-label label-two"><span /> POSSIBILITY</span>
      </div>
    </section>
    <div className="expertise-strip"><div className="container"><span>ENGINEERED FOR THE REAL WORLD</span><span>Linux foundations</span><i /><span>DevOps discipline</span><i /><span>SRE mindset</span><i /><span>Future-ready thinking</span></div></div>
    <section className="section container" aria-labelledby="services-title">
      <div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2 id="services-title">The expertise to move forward.</h2></div><Link className="text-link" to="/services">All services <Icon name="arrow" /></Link></div>
      <p className="section-intro">Connected capabilities. One hands-on partner. Technology that works for your business, not the other way around.</p>
      <div className="service-grid">{services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div>
    </section>
    <section id="about" className="about-section" aria-labelledby="about-title"><div className="container about-grid">
      <div><p className="eyebrow">ABOUT DARKPHOTON</p><h2 id="about-title">Deep technical roots.<br /><span className="muted">A forward-looking perspective.</span></h2></div>
      <div><p>Darkphoton IT is an independent IT consulting and professional services company founded by Aaron Samuel. Our perspective is shaped by hands-on experience in Linux systems administration, DevOps, and site reliability engineering.</p><p>We connect the fundamentals that keep systems running with the technologies that open new possibilities. No unnecessary complexity. Just thoughtful engineering and a clear path forward.</p><Link className="text-link" to="/company">Get to know Darkphoton <Icon name="arrow" /></Link></div>
    </div></section>
    <section className="section container approach-section" aria-labelledby="approach-title"><div className="section-heading"><div><p className="eyebrow">HOW WE WORK</p><h2 id="approach-title">Good engineering starts with listening.</h2></div></div><div className="approach-grid">
      {[
        ['01', 'Understand first.', 'Your goals, your systems, your constraints. We start with the whole picture, not a predetermined solution.'],
        ['02', 'Build with purpose.', 'Practical architecture and hands-on implementation. Every decision tied to an outcome that matters.'],
        ['03', 'Set you up to own it.', 'Clear documentation, knowledge sharing, and operable systems. A stronger team, not a permanent dependency.'],
      ].map(([number, title, copy]) => <article key={number}><span className="step-number">{number} /</span><h3>{title}</h3><p>{copy}</p></article>)}
    </div></section>
    <ContactBanner />
  </>
}

function Services() {
  return <>
    <section className="page-intro container"><p className="eyebrow">OUR SERVICES</p><h1>From possibility<br />to <span>production.</span></h1><p className="hero-description">Strategy is only the beginning. We help you design, build, and operate the technology your business depends on.</p></section>
    <section className="container services-list" aria-label="Service capabilities">{services.map((service, index) => <article key={service.slug} className="service-overview">
      <div><span className="step-number">0{index + 1} /</span><Icon name={service.icon} /><h2>{service.name}</h2><p>{service.description}</p><Link className="text-link" to={`/services/${service.slug}`}>Explore {service.name} <Icon name="arrow" /></Link></div>
      <ul>{service.capabilities.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ul>
    </article>)}</section><ContactBanner />
  </>
}

function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  if (!service) return <NotFound />
  return <>
    <section className="page-intro container"><Link className="back-link" to="/services"><span aria-hidden="true">&larr; </span>All services</Link><p className="eyebrow">{service.name.toUpperCase()} CONSULTING</p><h1>{service.label}</h1><p className="hero-description">{service.description}</p><div className="tag-row">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></section>
    <section className="section container" aria-labelledby="capabilities-title"><p className="eyebrow">HOW WE CAN HELP</p><h2 id="capabilities-title">Practical expertise. Purposeful execution.</h2><div className="approach-grid">{service.capabilities.map(([title, copy], index) => <article key={title}><span className="step-number">0{index + 1} /</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section><ContactBanner />
  </>
}

function Company() {
  return <>
    <section className="page-intro container"><p className="eyebrow">THE COMPANY</p><h1>Technology is complex.<br /><span>Working together shouldn&apos;t be.</span></h1><p className="hero-description">Darkphoton IT LLC brings an independent, operations-first perspective to IT consulting and professional services.</p></section>
    <section className="container founder-section" aria-labelledby="founder-title">
      <div className="founder-monogram" aria-hidden="true"><span>AS<span className="monogram-dot">.</span></span><small>ENGINEERING / OPERATIONS / POSSIBILITY</small></div>
      <div><p className="eyebrow">MEET THE FOUNDER</p><h2 id="founder-title">Aaron Samuel</h2><p className="founder-role">Founder & Site Reliability Engineer</p><p>My path in technology started in Linux systems administration, evolved through DevOps engineering, and led to site reliability engineering. That progression shapes how I approach every engagement: understand the system, automate deliberately, and design for the people who will operate it.</p><p>I founded Darkphoton IT to bring that perspective to organizations navigating technology decisions. Whether the challenge is a cloud platform, a data foundation, an AI integration, or a more secure environment, the goal stays the same: useful technology you can depend on.</p><Link className="text-link" to="/contact">Work with Darkphoton <Icon name="arrow" /></Link></div>
    </section>
    <section className="section container"><p className="eyebrow">WHAT GUIDES US</p><h2>Strong foundations. Honest partnerships.</h2><div className="approach-grid">
      <article><span className="step-number">01 /</span><h3>Reliability is a feature.</h3><p>A solution needs to work beyond the demo. Operability, observability, and maintainability belong in the design.</p></article>
      <article><span className="step-number">02 /</span><h3>The right tool, not every tool.</h3><p>We value fit over fashion. Start with the problem and choose the simplest technology that meets the need.</p></article>
      <article><span className="step-number">03 /</span><h3>Knowledge should be shared.</h3><p>Open communication and useful documentation help your team understand the decisions and own the result.</p></article>
    </div></section><ContactBanner />
  </>
}

function Contact() {
  return <section className="container contact-page">
    <div className="page-intro"><p className="eyebrow">CONTACT DARKPHOTON</p><h1>Good things start<br />with a <span>conversation.</span></h1><p className="hero-description">A clear challenge, an early idea, or a system that needs a fresh perspective. Tell us what you&apos;re working on.</p><a className="button button-primary" href={`mailto:${contactEmail}?subject=Darkphoton%20consultation%20inquiry`}>Email Darkphoton <Icon name="arrow" /></a><p className="contact-note">Opens your email app. No forms, trackers, or middlemen.</p></div>
    <aside className="contact-panel"><span className="status-dot" /><p className="eyebrow">LET&apos;S CONNECT</p><h2>Your next step,<br />made simple.</h2><a className="email-link" href={`mailto:${contactEmail}`}>{contactEmail}</a><div className="contact-divider" /><h3>A useful starting point</h3><ul><li>What are you trying to achieve?</li><li>What does your current environment look like?</li><li>Are there timelines or constraints to work within?</li></ul><p>Share only what you&apos;re comfortable sending by email. Please don&apos;t include passwords, credentials, or sensitive system data.</p></aside>
  </section>
}

function NotFound() {
  return <section className="page-intro container not-found"><p className="eyebrow">404 / UNCHARTED TERRITORY</p><h1>This page is<br /><span>off the grid.</span></h1><p className="hero-description">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on course.</p><Link className="button button-primary" to="/">Back to home <Icon name="arrow" /></Link></section>
}

function Footer() {
  return <footer className="container site-footer"><div className="footer-top"><div><Brand /><p>Thoughtful engineering.<br />Dependable outcomes.</p></div><div><h2>EXPLORE</h2><Link to="/#about">About Us</Link><Link to="/services">Services</Link><Link to="/company">Company</Link><Link to="/contact">Contact Us</Link></div><div><h2>EXPERTISE</h2>{services.map((service) => <Link key={service.slug} to={`/services/${service.slug}`}>{service.name}</Link>)}</div><div><h2>START A CONVERSATION</h2><a href={`mailto:${contactEmail}`}>{contactEmail} <span aria-hidden="true">&#8599;</span></a><p>Independent expertise.<br />A collaborative approach.</p></div></div><div className="footer-bottom"><span>&copy; {new Date().getFullYear()} Darkphoton IT LLC. All rights reserved.</span><span>Built with intention. Operated with care.</span></div></footer>
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a><RouteEffects /><Header />
    <main id="main" tabIndex={-1}><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/company" element={<Company />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<Navigate to="/company" replace />} />
      <Route path="/ai" element={<Navigate to="/services/genai-ml" replace />} />
      <Route path="/data" element={<Navigate to="/services/data" replace />} />
      <Route path="/cloud" element={<Navigate to="/services/cloud" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main><Footer />
  </>
}
