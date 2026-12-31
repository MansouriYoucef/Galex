import { useEffect, useRef, useState } from 'react'
import logo from '../assets/Logo.png'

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
      <img className="brand-logo" src={logo} alt="Galex Gestion parasitaire" />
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
      <div className="top-ribbon">
        <div className="container top-ribbon-inner">
          <div className="top-ribbon-contact">
            <a href="tel:+15149724387">+1 514 972 4387</a>
            <a href="mailto:Galextermination@gmail.com">Galextermination@gmail.com</a>
          </div>
          <div className="ticker">
            <div className="ticker-track" aria-hidden="true">
              <span>Gestion résidentielle et commerciale · Rongeurs, insectes et animaux nuisibles · Inspection, intervention et prévention · Soumission sans engagement</span>
              <span>Gestion résidentielle et commerciale · Rongeurs, insectes et animaux nuisibles · Inspection, intervention et prévention · Soumission sans engagement</span>
              <span>Gestion résidentielle et commerciale · Rongeurs, insectes et animaux nuisibles · Inspection, intervention et prévention · Soumission sans engagement</span>
            </div>
            <span className="sr-only">Gestion résidentielle et commerciale. Rongeurs, insectes et animaux nuisibles. Inspection, intervention et prévention. Soumission sans engagement.</span>
          </div>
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
        <div className="footer-contact">
          <a className="footer-phone" href="tel:+15149724387">+1 514 972 4387</a>
          <address className="footer-address">3737, rue Crémazie Est<br />Montréal (QC) H1Z 2K4</address>
          <Brand footer />
        </div>
        <p>La maîtrise des nuisibles.<br />La tranquillité retrouvée.</p>
        <nav className="footer-links" aria-label="Navigation de pied de page">
          <a href="/services">Services</a>
          <a href="/methode">Notre méthode</a>
          <a href="/faq">FAQ</a>
          <a href="/contact">Contact</a>
          <a href="/confidentialite">Confidentialité et cookies</a>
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
  const [dialogOpen, setDialogOpen] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (dialogOpen) dialogRef.current?.showModal()
  }, [dialogOpen])

  const openDialog = () => setDialogOpen(true)

  return (
    <>
      <article
        className={`featured-service ${group.tone}`}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={openDialog}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            openDialog()
          }
        }}
      >
        <div className="featured-service-image">
          <img src={group.services[0].image?.src} alt={`${group.title} — Galex Gestion Parasitaire`} loading="lazy" />
          <span className="image-index">{String(group.services.length).padStart(2, '0')} solutions</span>
        </div>
        <div className="featured-service-copy">
          <span className="eyebrow">Expertise Galex</span>
          <h3>{group.title}</h3>
          <p>{group.intro}</p>
          <span className="featured-service-list">{group.services.map((service) => service.title).join(' · ')}</span>
          <span className="card-link">Voir les détails <Icon name="arrow" /></span>
        </div>
      </article>
      {dialogOpen && (
        <dialog
          className="service-dialog"
          ref={dialogRef}
          aria-labelledby={`service-dialog-title-${group.id}`}
          onClick={(event) => {
            if (event.target === dialogRef.current) dialogRef.current.close()
          }}
          onClose={() => setDialogOpen(false)}
        >
          <button className="service-dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Fermer">
            <Icon name="close" />
          </button>
          <div className="service-dialog-image">
            <img src={group.services[0].image?.src} alt={group.services[0].image?.alt ?? group.title} />
          </div>
          <div className="service-dialog-copy">
            <span className="eyebrow">Expertise Galex</span>
            <h2 id={`service-dialog-title-${group.id}`}>{group.title}</h2>
            <p>{group.intro}</p>
            <ul>{group.services.map((service) => <li key={service.title}>{service.title}</li>)}</ul>
            <a className="button button-primary" href={`/services#${group.id}`}>Découvrir les services <Icon name="arrow" /></a>
          </div>
        </dialog>
      )}
    </>
  )
}

function ServiceDetailCard({ group, service }) {
  const [dialogOpen, setDialogOpen] = useState(false)
  const dialogRef = useRef(null)
  const dialogTitleId = `service-dialog-title-${group.id}-${service.title.replace(/\s+/g, '-')}`

  useEffect(() => {
    if (dialogOpen) dialogRef.current?.showModal()
  }, [dialogOpen])

  return (
    <>
      <button
        className="service-detail-card"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setDialogOpen(true)}
      >
        <span className="service-detail-copy">
          <span className="service-detail-title">{service.title}</span>
          <span className="service-detail-description">{service.text}</span>
          <span className="card-link">Voir les détails <Icon name="arrow" /></span>
        </span>
        <span className="service-detail-image">
          <img src={service.image?.src} alt={service.image?.alt ?? service.title} loading="lazy" />
          <span>{group.title}</span>
        </span>
      </button>
      {dialogOpen && (
        <dialog
          className="service-dialog"
          ref={dialogRef}
          aria-labelledby={dialogTitleId}
          onClick={(event) => {
            if (event.target === dialogRef.current) dialogRef.current.close()
          }}
          onClose={() => setDialogOpen(false)}
        >
          <button className="service-dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Fermer">
            <Icon name="close" />
          </button>
          <div className="service-dialog-image">
            <img src={service.image?.src} alt={service.image?.alt ?? service.title} />
          </div>
          <div className="service-dialog-copy">
            <span className="eyebrow">{group.title}</span>
            <h2 id={dialogTitleId}>{service.title}</h2>
            <p>{service.text}</p>
            <a className="button button-primary" href={`/contact?service=${encodeURIComponent(service.title)}`}>
              Parler de ce problème <Icon name="arrow" />
            </a>
          </div>
        </dialog>
      )}
    </>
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
            <ServiceDetailCard group={group} service={service} key={service.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
