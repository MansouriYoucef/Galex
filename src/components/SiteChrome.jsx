import { useState } from 'react'

export function Icon({ name }) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    shield: (
      <>
        <path d="M12 22s8-3.8 8-10V5l-8-3-8 3v7c0 6.2 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">{paths[name]}</svg>
}

export function Button({ children, href = '#contact', variant = 'primary', className = '' }) {
  return <a className={`button button-${variant} ${className}`} href={href}>{children}</a>
}

export function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'is-centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? 'footer-brand' : ''}`} href="/">
      <span className="brand-mark"><Icon name="shield" /></span>
      <span>GALEX<span>GESTION PARASITAIRE</span></span>
    </a>
  )
}

export function SiteHeader({ home = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const contactHref = home ? '#contact' : '/contact'
  const links = [
    { href: '/services', label: 'Nos services' },
    { href: '/methode', label: 'Notre méthode' },
    { href: '/a-propos', label: 'À propos' },
    { href: '/faq', label: 'FAQ' },
  ]

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><span className="status-dot" /> Gestion parasitaire résidentielle & commerciale</span>
          <a href={contactHref}>Parlons de votre situation <Icon name="arrow" /></a>
        </div>
      </div>
      <header className="navbar">
        <div className="container nav-inner">
          <Brand />
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Navigation principale">
            {links.map((link) => (
              <a
                href={link.href}
                key={link.href}
                aria-current={path === link.href ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button className="nav-cta" href={contactHref}>
              Demander une soumission <Icon name="arrow" />
            </Button>
          </nav>
        </div>
      </header>
    </>
  )
}

function SiteFooter({ home = false }) {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <Brand footer />
        <p>La maîtrise des nuisibles.<br />La tranquillité retrouvée.</p>
        <nav className="footer-links" aria-label="Navigation de pied de page">
          <a href="/services">Services</a>
          <a href="/methode">Notre méthode</a>
          <a href="/faq">FAQ</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© Galex Gestion Parasitaire.</span>
        <a href={home ? '#accueil' : '/'}>{home ? 'Retour en haut ↑' : 'Retour à l’accueil ↑'}</a>
      </div>
    </footer>
  )
}

export function PageShell({ children, home = false }) {
  return (
    <div className="site-shell">
      <SiteHeader home={home} />
      <main>{children}</main>
      <SiteFooter home={home} />
    </div>
  )
}

export function FeaturedService({ group }) {
  return (
    <article className={`featured-service ${group.tone}`}>
      <a className="featured-service-image" href={`/services#${group.id}`} aria-label={`Découvrir nos services ${group.title}`}>
        <img src={group.services[0].image?.src} alt={`${group.title} — Galex Gestion Parasitaire`} loading="lazy" />
        <span className="image-index">{String(group.services.length).padStart(2, '0')} solutions</span>
      </a>
      <div className="featured-service-copy">
        <span className="eyebrow">Expertise Galex</span>
        <h3>{group.title}</h3>
        <p>{group.intro}</p>
        <span className="featured-service-list">{group.services.map((service) => service.title).join(' · ')}</span>
        <a href={`/services#${group.id}`} className="card-link">Découvrir nos services <Icon name="arrow" /></a>
      </div>
    </article>
  )
}

export function ServiceDetails({ group }) {
  return (
    <section className={`service-category ${group.tone}`} id={group.id}>
      <div className="container">
        <div className="service-category-heading">
          <span className="eyebrow">Expertise Galex</span>
          <h2>{group.title}</h2>
          <p>{group.intro}</p>
        </div>
        <div className="service-detail-grid">
          {group.services.map((service) => (
            <article className="service-detail-card" key={service.title}>
              <div className="service-detail-image">
                <img src={service.image?.src} alt={service.image?.alt ?? service.title} loading="lazy" />
                <span>{group.title}</span>
              </div>
              <div className="service-detail-copy">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href={`/contact?service=${encodeURIComponent(service.title)}`} className="card-link">
                  Parler de ce problème <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
