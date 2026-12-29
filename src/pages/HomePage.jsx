import { useState } from 'react'
import logo from '../assets/Logo.png'
import ContactForm from '../components/ContactForm'
import { Button, FeaturedService, Icon, PageShell, SectionHeading } from '../components/SiteChrome'
import { faqs, methodSteps, serviceGroups } from '../data/siteContent'

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <PageShell home>
      <section className="hero" id="accueil">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light"><span className="spark">✦</span> Votre partenaire en gestion parasitaire</span>
            <h1>Un environnement<br />sain, <em>en confiance.</em></h1>
            <p className="hero-text">Des solutions professionnelles contre les nuisibles, pensées pour votre espace, votre quotidien et votre tranquillité d’esprit.</p>
            <div className="hero-actions">
              <Button href="#contact">Parler à un expert <Icon name="arrow" /></Button>
              <a className="text-link light-link" href="/methode">Découvrir notre méthode <Icon name="arrow" /></a>
            </div>
            <div className="trust-row">
              <span className="trust-emblem"><Icon name="check" /></span>
              <div><strong>Une approche précise</strong><small>Écoute, inspection et suivi</small></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo">
              <img src={serviceGroups[0].services[0].image?.src} alt={serviceGroups[0].services[0].image?.alt ?? 'Gestion parasitaire Galex'} />
            </div>
            <div className="floating-card">
              <span className="floating-icon"><Icon name="shield" /></span>
              <div><strong>Solutions<br />sur mesure</strong><small>Adaptées à votre situation</small></div>
              <span className="floating-check"><Icon name="check" /></span>
            </div>
            <div className="leaf-stamp">Soin<br /><b>+</b> précision</div>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>Nos domaines d’intervention</span>
          <div className="partner-names"><b>Rongeurs</b><b>Insectes</b><b>Animaux nuisibles</b><b>Prévention</b></div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <SectionHeading
            eyebrow="Nos domaines d’intervention"
            title={<>Une réponse adaptée<br /><em>à chaque nuisible.</em></>}
            description="Rongeurs, insectes ou animaux indésirables : nous commençons par comprendre ce qui se passe chez vous avant de vous proposer une approche claire."
          />
          <div className="services-grid">
            {serviceGroups.map((group) => <FeaturedService group={group} key={group.id} />)}
          </div>
          <div className="service-note"><span className="note-line" /><span>Résidentiel & commercial · inspection · prévention</span><span className="note-line" /></div>
        </div>
      </section>

      <section className="section method-section" id="methode">
        <div className="container method-grid">
          <div className="method-image-wrap">
            <div className="method-image"><img src={serviceGroups[3].services[0].image?.src} alt="Inspection et prévention — Galex Gestion Parasitaire" loading="lazy" /></div>
            <div className="experience-card"><strong>04</strong><span>étapes claires<br />pour avancer</span></div>
          </div>
          <div className="method-copy">
            <SectionHeading
              eyebrow="Notre méthode"
              title={<>Comprendre.<br /><em>Agir. Prévenir.</em></>}
              description="Une démarche transparente, du premier échange jusqu’aux conseils de prévention. Vous savez ce qui a été observé et quelles options sont proposées."
            />
            <div className="steps">
              {methodSteps.slice(0, 3).map((step, index) => (
                <div className="step" key={step.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </div>
              ))}
            </div>
            <Button href="/methode" variant="outline">Découvrir les étapes <Icon name="arrow" /></Button>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <SectionHeading
              eyebrow="Questions fréquentes"
              title={<>Des réponses<br /><em>sans détour.</em></>}
              description="Préparation, sécurité, inspection : retrouvez les réponses aux questions les plus courantes."
            />
            <a className="text-link faq-more-link" href="/faq">Consulter toute la FAQ <Icon name="arrow" /></a>
          </div>
          <div className="faq-list">
            {faqs.slice(0, 4).map((faq, index) => (
              <div className={`faq-item ${openFaq === index ? 'is-open' : ''}`} key={faq.question}>
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>{faq.question}</span><b>{openFaq === index ? '−' : '+'}</b>
                </button>
                {openFaq === index && <p>{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="eyebrow eyebrow-light">Estimation et soumission</span>
            <h2>Parlons de votre situation,<br /><em>sans engagement.</em></h2>
            <p>Indiquez le problème, la surface et vos coordonnées pour préparer votre demande de soumission.</p>
            <div className="contact-details">
              <div><span className="detail-icon"><Icon name="shield" /></span><span><small>Une approche ciblée</small><strong>Selon votre situation</strong></span></div>
              <div><span className="detail-icon"><Icon name="check" /></span><span><small>Un accompagnement clair</small><strong>De l’inspection au suivi</strong></span></div>
            </div>
            <a className="contact-phone" href="tel:+15149724387">
              <span>Appelez-nous</span>
              <strong>514 972 4387</strong>
            </a>
            <img className="contact-section-logo" src={logo} alt="Galex Gestion parasitaire" />
          </div>
          <ContactForm estimation />
        </div>
      </section>
    </PageShell>
  )
}
