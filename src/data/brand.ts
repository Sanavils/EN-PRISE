export interface NavItem {
  label: string;
  to: string;
}

export const brand = {
  nom: 'EN PRISE',
  signature: 'Ce qui demeure.',
  presentationParagraphes: [
    'EN PRISE explore ce que les gestes ordinaires laissent derrière eux. Des personnages, des instants suspendus, des fragments d’existence auxquels la matière donne une présence.',
    'Chaque édition prolonge une histoire.',
  ],
  manifesteParagraphes: [
    'Certains instants passent sans que l’on y prête attention. Une attente, une rencontre, un regard que l’on retient.',
    'EN PRISE leur donne une forme.',
    'À travers une succession de personnages et d’éditions, le studio compose un monde où les objets deviennent les témoins silencieux de nos existences.',
    'Chaque pièce appartient à un récit qui dépasse sa propre forme.',
  ],
};

export const navigation: NavItem[] = [
  { label: 'Éditions', to: '/collection' },
  { label: 'Carnet', to: '/journal' },
];

export const mobileNavigationGroups: {
  label: string;
  items: NavItem[];
}[] = [
  {
    label: 'Éditions',
    items: [
      { label: 'Toutes les éditions', to: '/collection' },
      { label: 'Les heures creuses — Naël', to: '/editions/les-heures-creuses' },
      { label: 'La quatrième vue — Inès', to: '/editions/la-quatrieme-vue' },
    ],
  },
  {
    label: 'Personnages & Carnet',
    items: [
      { label: 'Découvrir Naël', to: '/personnage' },
      { label: 'Découvrir Inès', to: '/personnages/ines' },
      { label: 'Carnet', to: '/journal' },
      { label: 'Contact', to: '/contact' },
    ],
  },
];

export const footerLinks: NavItem[] = [
  { label: 'Contact', to: '/contact' },
  { label: 'Confidentialité', to: '/confidentialite' },
  { label: 'Mentions légales', to: '/mentions-legales' },
];

export const homeCopy = {
  hero: {
    label: 'EN PRISE',
    titre: 'Ce qui demeure.',
    cta: 'Découvrir les éditions',
  },
  editionsSection: {
    label: 'Éditions',
    lienIndex: 'Découvrir les éditions',
  },
  carnetSection: {
    label: 'CARNET',
    titre: 'Les traces du passage.',
    texte:
      'Des lieux, des visages et les fragments d’une histoire encore en mouvement.',
    cta: 'Explorer le carnet',
  },
};

export const collectionIndexCopy = {
  titre: 'Éditions',
  introduction:
    'Une collection de personnages, pensée en chapitres. Chaque édition révèle un fragment de leur histoire à travers une série de pièces.',
};

export const inscriptionCopy = {
  champLabel: 'Adresse e-mail',
  bouton: 'M’inscrire',
  boutonEnvoi: 'Envoi…',
  erreurSaisie: 'Vérifiez votre adresse e-mail.',
  erreurEnvoi: 'L’inscription a échoué. Réessayez.',
  desinscription: 'Me désinscrire',
  desinscriptionConfirmee: 'Votre inscription a été retirée.',
};

export const contactCopy = {
  titre: 'Écrire au studio',
  champEmail: 'Votre e-mail',
  champMessage: 'Votre message',
  bouton: 'Envoyer',
  boutonEnvoi: 'Envoi…',
  confirmation: 'Votre message a été envoyé.',
  erreurEmail: 'Vérifiez votre adresse e-mail.',
  erreurMessage: 'Ajoutez un message avant d’envoyer.',
  erreurEnvoi: 'L’envoi a échoué. Réessayez.',
  indisponible: 'Les correspondances avec le studio ouvriront prochainement.',
};

export const uiLabels = {
  allerAuContenu: 'Aller au contenu principal',
  menuOuvrir: 'Ouvrir le menu',
  menuFermer: 'Fermer le menu',
  galeriePrecedente: 'Vue précédente',
  galerieSuivante: 'Vue suivante',
  galerieAgrandir: 'Agrandir la photo',
  galerieFermer: 'Fermer',
  noticeTitre: 'Notice',
  statutParution: 'Parution à venir',
  decouvrirEditions: 'Découvrir les éditions',
  decouvrirEdition: 'Découvrir l’édition',
  decouvrirPieces: 'Découvrir les pièces',
  decouvrirNael: 'Découvrir Naël',
  decouvrirInes: 'Découvrir Inès',
  explorerCarnet: 'Explorer le carnet',
  lireNote: 'Lire la note',
  introuvableTitre: 'Cette page est introuvable.',
  introuvableAction: 'Découvrir les éditions',
};

export const seoDefaults = {
  accueilTitre: 'EN PRISE — Ce qui demeure.',
  accueilDescription:
    'EN PRISE compose un univers de personnages et de pièces de collection. Découvrez Naël, Inès et les histoires qui prennent forme au fil des éditions.',
  editionsIndexTitre: 'Éditions — EN PRISE',
  editionsIndexDescription:
    'Une collection de personnages, pensée en chapitres. Découvrez Les heures creuses avec Naël et La quatrième vue avec Inès.',
  editionNaelTitre: 'Naël — Les heures creuses | EN PRISE',
  editionNaelDescription:
    'Chapitre I d’EN PRISE. Entre deux étages, dans la lumière encore froide du matin, découvrez EP–001 En suspens et EP–002 À l’épaule.',
  editionInesTitre: 'Inès — La quatrième vue | EN PRISE',
  editionInesDescription:
    'Chapitre II d’EN PRISE. Au quatrième éclair d’une cabine photographique, découvrez EP–003 Contretemps et EP–004 Bande témoin.',
  portraitNaelTitre: 'Naël — Personnage | EN PRISE',
  portraitNaelDescription:
    'Naël observe davantage qu’il ne parle. Découvrez le premier personnage d’EN PRISE et son édition Les heures creuses.',
  portraitInesTitre: 'Inès — Personnage | EN PRISE',
  portraitInesDescription:
    'Inès prête attention aux choses qui disparaissent. Découvrez le deuxième personnage d’EN PRISE et son édition La quatrième vue.',
  carnetTitre: 'Carnet — EN PRISE',
  carnetDescription:
    'Fragments d’un monde en construction : Le palier, Dans la rainure et Présences. Les archives visuelles et narratives d’EN PRISE.',
  contactTitre: 'Contact — EN PRISE',
  contactDescription: 'Écrire au studio EN PRISE.',
  confidentialiteTitre: 'Confidentialité — EN PRISE',
  mentionsTitre: 'Mentions légales — EN PRISE',
  introuvableTitre: 'Page introuvable — EN PRISE',
};
