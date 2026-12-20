import { Button, Icon, PageShell } from '../components/SiteChrome'
import { methodSteps, serviceGroups } from '../data/siteContent'

const commitments = [
  {
    title: 'Vous informer',
    text: 'Nous expliquons les observations, les options proposées et les consignes utiles dans des mots simples.',
  },
  {
    title: 'Tenir compte des lieux',
    text: 'Le type de bâtiment, les zones concernées et la présence d’occupants orientent les précautions à prévoir.',
  },
  {
    title: 'Penser à la prévention',
    text: 'Quand c’est pertinent, nous partageons des gestes et des pistes pour réduire les conditions favorables aux nuisibles.',
  },
]

export default function MethodPage() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Notre méthode</span>
          <h1>Comprendre.<br /><em>Agir. Prévenir.</em></h1>
          <p>Une démarche structurée et transparente, du premier échange jusqu’aux conseils de prévention.</p>
        </div>
      </section>

      <section className="method-intro">
        <div className="container method-intro-inner">
          <span>Une démarche, pas une solution toute faite.</span>
          <p>Chaque problème est différent. Notre méthode consiste à examiner les signes, à vous expliquer ce que nous constatons et à convenir avec vous des étapes adaptées.</p>
        </div>
      </section>

      <section className="section method-page-section">
        <div className="container method-page-grid">
          <div className="method-page-visual">
            <img src={serviceGroups[3].services[0].image?.src} alt="Inspection et prévention — Galex Gestion Parasitaire" loading="lazy" />
            <div className="method-page-caption">
              <span>Une démarche en quatre étapes</span>
              <strong>Chaque situation commence par une inspection.</strong>
            </div>
          </div>
          <div className="method-page-steps">
            {methodSteps.map((step, index) => (
              <article className="method-page-step" key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                  <small>{step.detail}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="method-commitments">
        <div className="container">
          <div className="method-commitments-heading">
            <span className="eyebrow">Ce que vous pouvez attendre</span>
            <h2>De la clarté à<br /><em>chaque étape.</em></h2>
          </div>
          <div className="method-commitment-grid">
            {commitments.map((item, index) => (
              <article className="method-commitment" key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="method-preparation">
        <div className="container method-preparation-inner">
          <div><span className="eyebrow">Avant notre échange</span><h2>Quelques détails<br /><em>nous aideront.</em></h2></div>
          <ul>
            <li>Les pièces ou zones où vous avez remarqué des signes.</li>
            <li>Depuis quand le problème est présent et à quelle fréquence.</li>
            <li>Le type de bâtiment et les interventions déjà tentées.</li>
            <li>La présence d’enfants, d’animaux ou de contraintes particulières.</li>
          </ul>
        </div>
      </section>

      <section className="contact-section compact-contact">
        <div className="container compact-contact-inner">
          <div><span className="eyebrow eyebrow-light">La prochaine étape</span><h2>Parlons de votre<br /><em>situation.</em></h2></div>
          <Button href="/contact">Décrire mon besoin <Icon name="arrow" /></Button>
        </div>
      </section>
    </PageShell>
  )
}
