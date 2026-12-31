import { useState } from 'react'
import { serviceGroups, serviceOptions } from '../data/siteContent'
import { Icon } from './SiteChrome'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [notificationWarning, setNotificationWarning] = useState(false)
  const [privacyNoticeAcknowledged, setPrivacyNoticeAcknowledged] = useState(false)
  const requestedService = new URLSearchParams(window.location.search).get('service')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: serviceOptions.includes(requestedService) ? requestedService : '',
    message: '',
  })
  const [website, setWebsite] = useState('')

  const updateForm = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const submitForm = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, website, privacyNoticeAcknowledged }),
      })
      let result
      try {
        result = await response.json()
      } catch (error) {
        console.error('Submission API returned a non-JSON response.', {
          status: response.status,
          error: error instanceof Error ? error.message : String(error),
        })
        setSubmitError('Le serveur a répondu de façon inattendue. Réessaie plus tard.')
        return
      }

      if (!response.ok || !result.ok) {
        console.error('Submission API rejected the request.', {
          status: response.status,
          error: result.error,
        })
        setSubmitError(result.error || 'La demande n’a pas pu être envoyée. Réessaie.')
        return
      }

      setNotificationWarning(
        result.notifications?.email !== 'sent' || result.notifications?.sms !== 'sent',
      )
      if (result.notifications?.email !== 'sent' || result.notifications?.sms !== 'sent') {
        console.warn('Submission was saved, but a notification failed.', result.notifications)
      }
      setPrivacyNoticeAcknowledged(false)
      setSubmitted(true)
    } catch (error) {
      console.error('Could not reach the submission API.', {
        error: error instanceof Error ? error.message : String(error),
      })
      setSubmitError('Une erreur de connexion est survenue. Vérifie ta connexion et réessaie.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-form-card">
      {submitted ? (
        <div className="success-message">
          <div className="success-icon"><Icon name="check" /></div>
          <h3>Merci pour votre demande</h3>
          <p>
            {notificationWarning
              ? 'Votre demande a été enregistrée, mais une alerte automatique n’a pas pu être confirmée. Pour un suivi immédiat, appelez-nous directement.'
              : 'Votre demande a bien été transmise. Notre équipe vous contactera dès que possible.'}
          </p>
          <button className="text-link" onClick={() => setSubmitted(false)}>Revenir au formulaire</button>
        </div>
      ) : (
        <form onSubmit={submitForm}>
          <label className="sr-only" aria-hidden="true">
            Ne pas remplir ce champ
            <input
              tabIndex="-1"
              autoComplete="off"
              name="website"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </label>
          <div className="form-header">
            <span>Votre demande de soumission</span>
            <small>Parlez-nous de votre besoin</small>
          </div>
          <div className="form-row">
            <label>Votre nom<input required maxLength={120} autoComplete="name" name="name" value={form.name} onChange={updateForm} placeholder="Prénom et nom" /></label>
            <label>Téléphone<input required maxLength={40} type="tel" autoComplete="tel" name="phone" value={form.phone} onChange={updateForm} placeholder="Votre numéro de téléphone" /></label>
          </div>
          <label>Courriel<input required maxLength={254} type="email" autoComplete="email" name="email" value={form.email} onChange={updateForm} placeholder="vous@exemple.com" /></label>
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
            <textarea maxLength={3000} name="message" value={form.message} onChange={updateForm} placeholder="Quelques détails pour nous aider..." rows="4" />
          </label>
          <label className="privacy-ack">
            <input
              required
              type="checkbox"
              checked={privacyNoticeAcknowledged}
              onChange={(event) => setPrivacyNoticeAcknowledged(event.target.checked)}
            />
            <span>
              J’ai lu l’<a href="/confidentialite" target="_blank" rel="noreferrer">avis de confidentialité</a> concernant l’utilisation de mes renseignements pour traiter ma demande.
            </span>
          </label>
          <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Envoi en cours…' : 'Envoyer ma demande de soumission'}
            {!isSubmitting && <Icon name="arrow" />}
          </button>
          {submitError ? (
            <p className="form-error" role="alert">{submitError}</p>
          ) : (
            <small className="form-privacy">Vos informations sont utilisées uniquement pour donner suite à cette demande.</small>
          )}
        </form>
      )}
    </div>
  )
}
