import { useState } from 'react'
import { serviceGroups, serviceOptions } from '../data/siteContent'
import { Icon } from './SiteChrome'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const requestedService = new URLSearchParams(window.location.search).get('service')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: serviceOptions.includes(requestedService) ? requestedService : '',
    message: '',
  })

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  return (
    <div className="contact-form-card">
      {submitted ? (
        <div className="success-message">
          <div className="success-icon"><Icon name="check" /></div>
          <h3>Merci pour votre demande</h3>
          <p>Le formulaire a été validé dans cette démonstration. Il reste à le relier à une adresse courriel ou à un service d’envoi pour transmettre les demandes.</p>
          <button className="text-link" onClick={() => setSubmitted(false)}>Revenir au formulaire</button>
        </div>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
          <div className="form-header">
            <span>Votre demande de soumission</span>
            <small>Parlez-nous de votre besoin</small>
          </div>
          <div className="form-row">
            <label>Votre nom<input required autoComplete="name" name="name" value={form.name} onChange={updateForm} placeholder="Prénom et nom" /></label>
            <label>Téléphone<input required type="tel" autoComplete="tel" name="phone" value={form.phone} onChange={updateForm} placeholder="Votre numéro de téléphone" /></label>
          </div>
          <label>Courriel<input required type="email" autoComplete="email" name="email" value={form.email} onChange={updateForm} placeholder="vous@exemple.com" /></label>
          <label>Je cherche de l’aide pour
            <select required name="service" value={form.service} onChange={updateForm}>
              <option value="">Choisir un service</option>
              {serviceGroups.map((group) => (
                <optgroup label={group.title} key={group.id}>
                  {group.services.map((service) => <option key={service.title}>{service.title}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <label>Parlez-nous de votre situation
            <textarea name="message" value={form.message} onChange={updateForm} placeholder="Quelques détails pour nous aider..." rows="4" />
          </label>
          <button className="button button-primary submit-button" type="submit">
            Envoyer ma demande de soumission <Icon name="arrow" />
          </button>
          <small className="form-privacy">Le formulaire de démonstration n’est pas encore relié à un service d’envoi.</small>
        </form>
      )}
    </div>
  )
}
