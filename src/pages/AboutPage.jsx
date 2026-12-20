import { Button, PageShell, SectionHeading } from '../components/SiteChrome'
import { serviceGroups } from '../data/siteContent'

const values = [
  { title: 'Écoute', text: 'Comprendre vos préoccupations, les signes observés et les contraintes propres à votre espace.' },
  { title: 'Transparence', text: 'Présenter clairement les observations, les options envisageables et les précautions à prévoir.' },
  { title: 'Prévention', text: 'Partager des conseils pratiques pour aider à réduire les risques de nouvelle intrusion.' },
]

export default function AboutPage() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">À propos de Galex</span>
          <h1>Le souci du détail,<br /><em>la confiance en plus.</em></h1>
          <p>Une approche professionnelle, humaine et transparente pour vous aider à retrouver un espace serein.</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-grid">
          <div className="about-image">
            <img src={serviceGroups[3].services[1].image?.src} alt="Conseils et prévention — Galex Gestion Parasitaire" loading="lazy" />
            <span>Le détail fait la différence.</span>
          </div>
          <div className="about-copy">
            <SectionHeading
              eyebrow="Notre engagement"
              title={<>Du concret,<br /><em>en toute clarté.</em></>}
              description="Chaque bâtiment et chaque infestation sont différents. Galex met l’accent sur une démarche compréhensible : examiner la situation, expliquer les options et vous accompagner dans les prochaines étapes."
            />
            <div className="about-values">
              {values.map((value, index) => (
                <article key={value.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="quote-section">
        <div className="container quote-inner">
          <span className="quote-mark">“</span>
          <blockquote>La confiance se construit avec des explications claires et un travail soigné.</blockquote>
          <div className="quote-author"><span className="author-avatar">G</span><span><strong>Galex Gestion Parasitaire</strong><small>Une approche attentive, à chaque étape</small></span></div>
        </div>
      </section>
      <section className="contact-section compact-contact">
        <div className="container compact-contact-inner">
          <div><span className="eyebrow eyebrow-light">Un problème à éclaircir ?</span><h2>Faisons le point<br /><em>ensemble.</em></h2></div>
          <Button href="/contact">Nous contacter</Button>
        </div>
      </section>
    </PageShell>
  )
}
