import { PageShell } from '../components/SiteChrome'

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Vie privée</span>
          <h1>Confidentialité<br /><em>et cookies.</em></h1>
          <p>Comment Galex Gestion Parasitaire utilise les renseignements transmis par le formulaire du site.</p>
        </div>
      </section>
      <section className="privacy-section">
        <article className="privacy-content">
          <p className="privacy-updated">Dernière mise à jour : 31 décembre 2026</p>

          <h2>Responsable des renseignements</h2>
          <p>
            Galex Gestion Parasitaire est responsable des renseignements recueillis par ce site.
            Pour toute question ou demande concernant vos renseignements, contactez-nous à
            {' '}<a href="mailto:Galextermination@gmail.com">Galextermination@gmail.com</a> ou au
            {' '}<a href="tel:+15149724387">+1 514 972 4387</a>.
            Adresse : 3737, rue Crémazie Est, Montréal (QC) H1Z 2K4.
          </p>

          <h2>Renseignements recueillis et utilisation</h2>
          <p>
            Lorsque vous envoyez une demande de soumission, nous recueillons votre nom, votre numéro de
            téléphone, votre adresse courriel, le service demandé et les détails que vous choisissez
            d’ajouter. Nous utilisons ces renseignements pour recevoir, évaluer et traiter votre
            demande, puis communiquer avec vous à son sujet.
          </p>

          <h2>Accès aux renseignements</h2>
          <p>
            Les demandes sont enregistrées dans Supabase. Des renseignements nécessaires au
            traitement de la demande sont transmis à nos fournisseurs de services : Vercel pour
            l’hébergement du site, Resend pour les avis par courriel et Twilio pour les avis par
            SMS. L’avis par SMS contient le nom associé à la demande et le service demandé.
            Ces fournisseurs traitent les données selon leurs services et leurs propres politiques.
          </p>
          <p>
            Le site charge aussi des polices depuis Google Fonts. Cette requête peut transmettre à
            Google des données techniques, comme l’adresse IP et des informations sur le navigateur,
            afin de fournir les polices.
          </p>

          <h2>Durée de conservation</h2>
          <p>
            La demande enregistrée dans Supabase est supprimée automatiquement 12 mois après son
            envoi. Les copies d’avis qui se trouvent dans les boîtes de réception ou les historiques
            des services de messagerie ne sont pas supprimées par cette purge automatique et doivent
            être gérées séparément.
          </p>

          <h2>Cookies et mesure d’audience</h2>
          <p>
            À la date de cette mise à jour, le site n’utilise pas de cookies publicitaires ni
            d’outils de mesure d’audience. La police Google Fonts est une ressource externe et non
            un outil de suivi ajouté au site. Aucun consentement aux cookies non essentiels n’est
            donc demandé et l’accès au site n’est pas conditionné à une acceptation.
          </p>
          <p>
            Si nous ajoutons plus tard des outils qui nécessitent un consentement, nous mettrons
            à jour cette page et proposerons un choix avant leur activation.
          </p>

          <h2>Demandes concernant vos renseignements</h2>
          <p>
            Selon les lois applicables, vous pouvez demander l’accès à vos renseignements, leur
            rectification ou leur suppression. Écrivez-nous à
            {' '}<a href="mailto:Galextermination@gmail.com">Galextermination@gmail.com</a> en
            précisant votre demande. Vous pouvez également communiquer avec la Commission d’accès à
            l’information du Québec.
          </p>

          <p className="privacy-note">
            Cette page décrit les pratiques actuellement configurées sur le site. Elle ne remplace
            pas un avis juridique; l’entreprise doit vérifier qu’elle correspond à ses pratiques
            réelles et aux exigences qui lui sont applicables.
          </p>
        </article>
      </section>
    </PageShell>
  )
}
