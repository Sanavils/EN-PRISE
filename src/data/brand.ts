export interface NavItem {
  label: string;
  to: string;
}

export const brand = {
  nom: 'EN PRISE',
  presentationCourte:
    'EN PRISE compose une collection de personnages en chapitres. Un matin sur le palier avec Naël. Quatre vues derrière un rideau avec Inès.',
  texteStudio:
    'Chaque chapitre part d’un lieu et de quelqu’un qui l’habite. Pour Naël, un palier entre deux étages. On retrouve le même visage d’une pièce à l’autre, comme deux photographies prises à quelques minutes d’intervalle.',
};

export const navigation: NavItem[] = [
  { label: 'Éditions', to: '/collection' },
  { label: 'Carnet', to: '/journal' },
];

export const mobileNavigation: NavItem[] = [
  { label: 'Éditions', to: '/collection' },
  { label: 'La quatrième vue', to: '/editions/la-quatrieme-vue' },
  { label: 'Carnet', to: '/journal' },
  { label: 'Portrait de Naël', to: '/personnage' },
  { label: 'Portrait d’Inès', to: '/personnages/ines' },
  { label: 'Contact', to: '/contact' },
];

export const footerLinks: NavItem[] = [
  { label: 'Contact', to: '/contact' },
  { label: 'Confidentialité', to: '/confidentialite' },
  { label: 'Mentions légales', to: '/mentions-legales' },
];

export const coverCopy = {
  legende: 'Naël, chapitre I',
  titre: 'Les heures creuses',
  lien: 'Voir l’édition',
};

export const coverInesCopy = {
  legende: 'Inès, chapitre II',
  titre: 'La quatrième vue',
  lien: 'Voir l’édition',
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
  indisponible: 'Le contact studio sera disponible à la parution.',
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
  portraitNaelLien: 'Portrait de Naël',
  portraitInesLien: 'Portrait d’Inès',
  introuvableTitre: 'Cette page est introuvable.',
  introuvableAction: 'Revenir à l’édition',
};

export const seoDefaults = {
  accueilTitre: 'EN PRISE — Naël, Les heures creuses',
  accueilDescription:
    'Naël sur le palier, à la première lumière. Découvrez Les heures creuses, le premier chapitre d’EN PRISE, et ses deux pièces de collection.',
  editionsIndexTitre: 'Éditions — Naël & Inès | EN PRISE',
  editionsIndexDescription:
    'Les deux premiers chapitres d’EN PRISE : Les heures creuses avec Naël et La quatrième vue avec Inès.',
  editionInesTitre: 'Inès — La quatrième vue | EN PRISE',
  editionInesDescription:
    'Dans une cabine photographique au bout de la galerie, Inès laisse une image à Naël. Découvrez Contretemps et Bande témoin, les deux pièces du chapitre II.',
  portraitNaelTitre: 'Naël — Portrait | EN PRISE',
  portraitNaelDescription:
    'Il connaît cet escalier par le bruit des pas. Portrait de Naël, premier chapitre d’EN PRISE.',
  portraitInesTitre: 'Inès — Portrait | EN PRISE',
  portraitInesDescription:
    'Elle garde les bandes entières jusqu’au retour. Portrait d’Inès, deuxième chapitre d’EN PRISE.',
  carnetTitre: 'Carnet — Le palier & Dans la rainure | EN PRISE',
  carnetDescription:
    'Deux notes du carnet EN PRISE : Le palier avec Naël et Dans la rainure avec Inès.',
  contactTitre: 'Contact | EN PRISE',
  contactDescription: 'Écrire au studio EN PRISE.',
  confidentialiteTitre: 'Confidentialité | EN PRISE',
  mentionsTitre: 'Mentions légales | EN PRISE',
  introuvableTitre: 'Page introuvable | EN PRISE',
};
