import { useState } from 'react'
import { Button, PageShell, SectionHeading } from '../components/SiteChrome'
import { faqs } from '../data/siteContent'

const categories = ['Toutes', ...new Set(faqs.map((faq) => faq.category))]

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState('Toutes')
  const [openQuestion, setOpenQuestion] = useState(0)
  const visibleFaqs = selectedCategory === 'Toutes'
    ? faqs
    : faqs.filter((faq) => faq.category === selectedCategory)

  const selectCategory = (category) => {
    setSelectedCategory(category)
    setOpenQuestion(0)
  }

  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Centre d’aide</span>
          <h1>Vos questions,<br /><em>nos réponses.</em></h1>
          <p>Les étapes d’une intervention, la préparation des lieux et la prévention : trouvez les informations utiles avant de nous contacter.</p>
        </div>
      </section>
      <section className="section faq-page-section">
        <div className="container">
          <div className="faq-page-intro">
            <SectionHeading
              eyebrow="Questions fréquentes"
              title={<>Des réponses<br /><em>en toute clarté.</em></>}
              description="Chaque situation est différente. Ces réponses donnent des repères généraux; les consignes précises dépendent du nuisible et de votre bâtiment."
            />
            <div className="faq-note"><span>Besoin d’une réponse personnalisée ?</span><p>Décrivez les signes observés et nous pourrons vous orienter vers la prochaine étape.</p><Button href="/contact">Poser une question</Button></div>
          </div>
          <div className="faq-content">
            <div className="faq-filters" aria-label="Filtrer les questions par thème">
              {categories.map((category) => (
                <button
                  type="button"
                  className={selectedCategory === category ? 'is-selected' : ''}
                  aria-pressed={selectedCategory === category}
                  key={category}
                  onClick={() => selectCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="faq-list">
              {visibleFaqs.map((faq, index) => {
                const isOpen = openQuestion === index
                const answerId = `faq-answer-${selectedCategory.replaceAll(' ', '-').toLowerCase()}-${index}`
                return (
                  <article className={`faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                    <button aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenQuestion(isOpen ? -1 : index)}>
                      <span><small>{faq.category}</small>{faq.question}</span><b>{isOpen ? '−' : '+'}</b>
                    </button>
                    {isOpen && <p id={answerId}>{faq.answer}</p>}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="contact-section compact-contact">
        <div className="container compact-contact-inner">
          <div><span className="eyebrow eyebrow-light">Encore une question ?</span><h2>On fait le point<br /><em>avec vous.</em></h2></div>
          <Button href="/contact">Nous écrire</Button>
        </div>
      </section>
    </PageShell>
  )
}
