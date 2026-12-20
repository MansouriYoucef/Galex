import ContactForm from '../components/ContactForm'
import { Icon, PageShell, SectionHeading } from '../components/SiteChrome'

const requestDetails = [
  { title: 'Le lieu concerné', text: 'Maison, appartement, commerce ou autre bâtiment.' },
  { title: 'Les signes observés', text: 'Traces, bruits, dégâts ou présence d’insectes.' },
  { title: 'Vos contraintes', text: 'Disponibilités, occupants ou précautions particulières.' },
]

export default function ContactPage() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Demande de soumission</span>
          <h1>Parlons de votre<br /><em>situation.</em></h1>
          <p>Décrivez-nous ce qui vous préoccupe. Quelques détails nous aideront à mieux comprendre votre demande.</p>
        </div>
      </section>
      <section className="contact-page-section">
        <div className="container contact-grid">
          <div className="contact-copy">
            <SectionHeading
              eyebrow="Un espace serein"
              title={<>Ça commence<br /><em>par un échange.</em></>}
              description="Une demande claire nous permet de mieux cerner le problème et les informations utiles pour vous orienter."
            />
            <div className="contact-details">
              <div><span className="detail-icon"><Icon name="shield" /></span><span><small>Notre approche</small><strong>Une situation à la fois</strong></span></div>
              <div><span className="detail-icon"><Icon name="check" /></span><span><small>Les prochaines étapes</small><strong>Claires et expliquées</strong></span></div>
            </div>
            <div className="request-details">
              <h3>Pour nous aider à comprendre</h3>
              {requestDetails.map((detail, index) => (
                <article key={detail.title}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{detail.title}</strong><p>{detail.text}</p></div></article>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  )
}
