export interface NavItem {
  label: string;
  to: string;
}

export const brand = {
  nom: 'EN PRISE',
  presentationCourte:
    'EN PRISE compose une collection de personnages en chapitres. Naël ouvre le premier.',
  texteStudio:
    'Chaque chapitre part d’un lieu et de quelqu’un qui l’habite. Pour Naël, un palier entre deux étages. On retrouve le même visage d’une pièce à l’autre, comme deux photographies prises à quelques minutes d’intervalle.',
};

export const navigation: NavItem[] = [
  { label: 'Éditions', to: '/collection' },
  { label: 'Carnet', to: '/journal' },
];

export const mobileNavigation: NavItem[] = [
  { label: 'Éditions', to: '/collection' },
  { label: 'Carnet', to: '/journal' },
  { label: 'Portrait de Naël', to: '/personnage' },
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

export const inscriptionCopy = {
  titre: 'Recevoir l’annonce de parution',
  champLabel: 'Adresse e-mail',
  bouton: 'M’inscrire',
  boutonEnvoi: 'Envoi…',
  confirmation: 'Vous recevrez l’annonce par e-mail.',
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
  portraitLien: 'Portrait de Naël',
  introuvableTitre: 'Cette page est introuvable.',
  introuvableAction: 'Revenir à l’édition',
};

export const seoDefaults = {
  accueilTitre: 'EN PRISE — Naël, Les heures creuses',
  accueilDescription:
    'Naël sur le palier, à la première lumière. Découvrez Les heures creuses, le premier chapitre d’EN PRISE, et ses deux pièces de collection.',
  editionTitre: 'Les heures creuses — Éditions | EN PRISE',
  editionDescription:
    'Le jour entre dans la cage d’escalier. Naël est déjà sur le palier, la veste ouverte. Découvrez En suspens et À l’épaule.',
  portraitTitre: 'Naël — Portrait | EN PRISE',
  portraitDescription:
    'Il connaît cet escalier par le bruit des pas. Portrait de Naël, premier chapitre d’EN PRISE.',
  carnetTitre: 'Le palier — Carnet | EN PRISE',
  carnetDescription:
    'À cette heure, l’escalier prend la lumière de côté. Note du carnet EN PRISE autour de Naël.',
  contactTitre: 'Contact | EN PRISE',
  contactDescription: 'Écrire au studio EN PRISE.',
  confidentialiteTitre: 'Confidentialité | EN PRISE',
  mentionsTitre: 'Mentions légales | EN PRISE',
  introuvableTitre: 'Page introuvable | EN PRISE',
};
