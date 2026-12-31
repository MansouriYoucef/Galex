import mulotPhoto from '../assets/animaux/20.jpg'
import methodImage from '../assets/pdoduit/21.jfif'

export const methodIllustration = {
  src: methodImage,
  alt: 'Intervention contre les nuisibles — Galex Gestion Parasitaire',
}

const sortedPhotos = (photos, descriptions) => Object.entries(photos)
  .sort(([first], [second]) => first.localeCompare(second, 'fr', { numeric: true }))
  .map(([, src], index) => ({ src, alt: descriptions[index] }))

const animalPhotos = sortedPhotos(
  import.meta.glob('../assets/animaux/*.jfif', { eager: true, query: '?url', import: 'default' }),
  [
    'Souris près d’une boîte d’appât',
    'Raton laveur dans un jardin',
    'Marmotte dans l’herbe',
    'Moufette dans un jardin',
    'Rats et souris sur fond clair',
  ],
)
const insectPhotos = sortedPhotos(
  import.meta.glob('../assets/insect/*.jfif', { eager: true, query: '?url', import: 'default' }),
  [
    'Mouches sur fond clair',
    'Fourmis sur fond clair',
    'Araignée et centipède',
    'Punaise de lit sur un tissu',
    'Coquerelle sur fond clair',
  ],
)
const productPhotos = sortedPhotos(
  import.meta.glob('../assets/pdoduit/*.jfif', { eager: true, query: '?url', import: 'default' }),
  [
    'Traitement à la vapeur d’un matelas',
    'Boîte d’appât pour rongeurs',
    'Technicien appliquant un traitement contre les nuisibles',
    'Application d’un produit dans une cuisine',
    'Station d’appât contre les fourmis',
    'Produit de traitement contre les nuisibles',
  ],
)

const servicePhotos = {
  rongeurs: [animalPhotos[0], animalPhotos[4], { src: mulotPhoto, alt: 'Mulot dans son environnement' }, productPhotos[1]],
  insectes: [
    insectPhotos[1],
    insectPhotos[3],
    insectPhotos[4],
    productPhotos[2],
    insectPhotos[2],
    productPhotos[0],
    insectPhotos[0],
    productPhotos[3],
  ],
  'animaux-nuisibles': [animalPhotos[2], animalPhotos[1], animalPhotos[3]],
  'inspection-prevention': [productPhotos[5], productPhotos[4]],
}

export const serviceGroups = [
  {
    id: 'rongeurs',
    title: 'Rongeurs',
    intro: 'Repérer les signes, comprendre les points d’entrée et traiter les causes de l’intrusion.',
    tone: 'sage',
    services: [
      { title: 'Souris', text: 'Traces, bruits dans les murs ou emballages endommagés : une inspection aide à repérer les passages et les zones d’activité.' },
      { title: 'Rats', text: 'Les terriers, marques et dégâts permettent d’orienter l’intervention et de réduire les accès aux bâtiments.' },
      { title: 'Mulots', text: 'Les garages, sous-sols et espaces de rangement sont inspectés afin d’identifier les voies d’entrée et les abris.' },
      { title: 'Exclusion et points d’entrée', text: 'Après le repérage, les ouvertures et les conditions favorables sont examinées pour établir des mesures de prévention adaptées.' },
    ],
  },
  {
    id: 'insectes',
    title: 'Insectes',
    intro: 'Identifier l’espèce et l’étendue du problème avant de recommander une intervention.',
    tone: 'sand',
    services: [
      { title: 'Fourmis', text: 'Le trajet et la présence de nids sont évalués pour cibler les zones d’activité et limiter les nouvelles intrusions.' },
      { title: 'Punaises de lit', text: 'Les zones de repos et les cachettes possibles sont inspectées. Les consignes de préparation et de suivi sont expliquées clairement.' },
      { title: 'Coquerelles', text: 'Une inspection des zones chaudes, humides et difficiles d’accès permet de mieux comprendre leur présence.' },
      { title: 'Guêpes', text: 'L’emplacement du nid et son accessibilité sont évalués avant de déterminer la manière la plus appropriée d’intervenir.' },
      { title: 'Araignées', text: 'Leur présence est examinée avec les conditions qui les attirent, comme les ouvertures et la présence d’autres insectes.' },
      { title: 'Puces', text: 'Les zones de passage et de repos sont prises en compte afin de proposer une approche cohérente avec la situation observée.' },
      { title: 'Poissons d’argent', text: 'Les pièces humides et les endroits sombres sont vérifiés, avec des conseils pour réduire les conditions qui leur conviennent.' },
      { title: 'Insectes des denrées', text: 'Les aliments rangés et les espaces de stockage sont examinés pour trouver la source et prévenir une nouvelle infestation.' },
    ],
  },
  {
    id: 'animaux-nuisibles',
    title: 'Animaux nuisibles',
    intro: 'Évaluer les accès et les risques pour choisir une solution adaptée au bâtiment et à la situation.',
    tone: 'blue',
    services: [
      { title: 'Marmotte', text: 'Les terriers, traces et signes d’activité sont vérifiés afin de localiser sa présence et d’évaluer les accès au bâtiment.' },
      { title: 'Ratons laveurs', text: 'Les points d’entrée et les lieux de passage sont évalués avant d’établir les prochaines étapes de façon sécuritaire.' },
      { title: 'Animaux dans le bâtiment', text: 'Chaque situation est évaluée individuellement afin de tenir compte du bâtiment, de l’animal et des règles applicables.' },
    ],
  },
  {
    id: 'inspection-prevention',
    title: 'Inspection et prévention',
    intro: 'Réduire les conditions qui favorisent les nuisibles grâce à un regard attentif sur les lieux.',
    tone: 'sage',
    services: [
      { title: 'Inspection préventive', text: 'Un examen des zones vulnérables permet de repérer les signes d’activité et de prioriser les mesures utiles.' },
      { title: 'Conseils pour votre bâtiment', text: 'Des recommandations concrètes peuvent porter sur le rangement, l’humidité, les denrées et la fermeture des accès.' },
    ],
  },
].map((group) => {
  return {
    ...group,
    services: group.services.map((service, index) => ({
      ...service,
      image: servicePhotos[group.id][index],
    })),
  }
})

export const serviceOptions = serviceGroups.flatMap((group) =>
  group.services.map((service) => service.title),
)

export const faqs = [
  {
    category: 'Intervention',
    question: 'Comment se déroule une première intervention ?',
    answer: 'Nous faisons le point sur les signes observés, examinons les zones concernées et vous expliquons les options envisageables pour votre situation. Vous pouvez poser vos questions avant de décider de la suite.',
  },
  {
    category: 'Intervention',
    question: 'Comment savoir quel nuisible est présent ?',
    answer: 'Des bruits, des traces, des dégâts ou la présence d’insectes peuvent orienter l’identification, mais ces indices ne suffisent pas toujours. Une inspection permet de vérifier les signes et les zones touchées.',
  },
  {
    category: 'Intervention',
    question: 'Comment préparer mon domicile ?',
    answer: 'La préparation varie selon le nuisible et le type d’intervention. Une fois la situation évaluée, les consignes utiles vous sont précisées avant le rendez-vous.',
  },
  {
    category: 'Intervention',
    question: 'Dois-je quitter les lieux pendant le traitement ?',
    answer: 'Cela dépend de la méthode retenue et des lieux concernés. Les précautions à prendre pour les occupants et les animaux vous sont communiquées avant toute intervention.',
  },
  {
    category: 'Sécurité',
    question: 'Les produits utilisés sont-ils sécuritaires ?',
    answer: 'Les méthodes et précautions dépendent du nuisible et des lieux. Les consignes applicables vous sont expliquées avant toute intervention; n’utilisez pas de produit supplémentaire sans vérifier qu’il est compatible avec les recommandations reçues.',
  },
  {
    category: 'Sécurité',
    question: 'Que faire si j’ai des enfants ou des animaux ?',
    answer: 'Mentionnez leur présence lors de la prise de contact. Les consignes adaptées à l’intervention et à votre situation vous seront expliquées avant le traitement.',
  },
  {
    category: 'Prévention',
    question: 'Que se passe-t-il après l’inspection ?',
    answer: 'Les observations vous sont présentées avec les options envisageables et les mesures de prévention utiles. Vous pouvez alors décider des prochaines étapes en connaissance de cause.',
  },
  {
    category: 'Prévention',
    question: 'Comment éviter le retour des nuisibles ?',
    answer: 'Les mesures varient selon le nuisible. Le rangement des denrées, la réduction des sources d’humidité et la fermeture des points d’entrée peuvent contribuer à limiter les risques.',
  },
  {
    category: 'Général',
    question: 'Proposez-vous des services aux entreprises ?',
    answer: 'Les demandes résidentielles et commerciales peuvent être évaluées. Décrivez le type de bâtiment, les signes observés et vos contraintes dans le formulaire de contact.',
  },
  {
    category: 'Général',
    question: 'Comment obtenir une soumission ?',
    answer: 'Envoyez une demande en précisant le nuisible suspecté, le type de bâtiment et les signes observés. Les besoins et les prochaines étapes pourront être clarifiés avec vous.',
  },
  {
    category: 'Général',
    question: 'Dans quel secteur intervenez-vous ?',
    answer: 'Le secteur et les disponibilités sont à confirmer selon votre adresse. Indiquez votre ville ou votre code postal dans votre demande pour obtenir une réponse précise.',
  },
]

export const methodSteps = [
  {
    title: 'Faire le point',
    text: 'Nous échangeons sur les signes observés, le type de bâtiment et vos préoccupations. Ces informations nous aident à préparer une visite pertinente.',
    detail: 'Notez les pièces concernées, la date d’apparition des signes et les tentatives déjà effectuées. Une photo peut aider à préparer l’échange.',
  },
  {
    title: 'Inspecter les lieux',
    text: 'Nous examinons les zones concernées, les indices d’activité et les accès possibles pour mieux comprendre l’origine du problème.',
    detail: 'L’inspection porte sur les lieux signalés et les zones de passage ou d’entrée qui peuvent être pertinentes pour le nuisible concerné.',
  },
  {
    title: 'Expliquer les options',
    text: 'Nous vous présentons les observations et les options adaptées, avec les préparatifs ou précautions à prévoir.',
    detail: 'Vous savez ce qui a été observé, quelles sont les prochaines étapes proposées et quelles consignes suivre avant une intervention.',
  },
  {
    title: 'Intervenir et prévenir',
    text: 'Après votre accord, l’intervention est réalisée selon le plan convenu. Des conseils et un suivi sont proposés selon la situation.',
    detail: 'Les conseils de prévention tiennent compte des conditions constatées dans votre bâtiment et des points d’accès repérés.',
  },
]
