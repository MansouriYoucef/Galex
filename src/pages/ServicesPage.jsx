import { Button, Icon, PageShell, ServiceDetails } from '../components/SiteChrome'
import { serviceGroups } from '../data/siteContent'

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Nos expertises</span>
          <h1>Une réponse pour chaque<br /><em>type de nuisible.</em></h1>
          <p>Parcourez nos services pour savoir ce que nous vérifions et comment une intervention peut être adaptée à votre bâtiment.</p>
        </div>
      </section>
      <section className="services-intro">
        <div className="container services-intro-inner">
          <span>01 — Le bon diagnostic</span>
          <p>Un problème parasitaire ne se règle pas toujours de la même façon. Nous prenons le temps de comprendre les indices, les lieux et vos priorités avant de vous orienter.</p>
          <a href="/contact" className="text-link">Décrire ma situation <Icon name="arrow" /></a>
        </div>
      </section>
      <nav className="service-jump-nav container" aria-label="Aller à un domaine d’intervention">
        {serviceGroups.map((group, index) => (
          <a href={`#${group.id}`} key={group.id}>
            <span>{String(index + 1).padStart(2, '0')}</span>{group.title}<Icon name="arrow" />
          </a>
        ))}
      </nav>
      <div className="service-categories">
        {serviceGroups.map((group) => <ServiceDetails group={group} key={group.id} />)}
      </div>
      <section className="contact-section compact-contact">
        <div className="container compact-contact-inner">
          <div><span className="eyebrow eyebrow-light">Besoin d’un avis ?</span><h2>Décrivons ensemble<br /><em>la bonne approche.</em></h2></div>
          <Button href="/contact">Demander une soumission <Icon name="arrow" /></Button>
        </div>
      </section>
    </PageShell>
  )
}
