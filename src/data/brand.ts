export interface NavItem {
  label: string;
  to: string;
}

export const brand = {
  nom: 'EN PRISE',
  signature: 'Un objet, un geste.',
  descripteur: 'Figurines et objets du quotidien.',
  presentationCourte:
    'EN PRISE dessine des figurines à partir des objets qu’elles tiennent.',
  texteStudio:
    'Chez EN PRISE, le dessin commence à l’endroit où la main touche l’objet. Pour un anneau, il faut lever les deux bras. Pour un briquet, rapprocher un coude du corps. Ce déplacement suffit à changer la coupe d’une manche, le pli du pantalon, la place du regard. C’est ainsi que naît une pièce.',
};

export const navigation: NavItem[] = [
  { label: 'Collection', to: '/collection' },
  { label: 'Personnage', to: '/personnage' },
  { label: 'Journal', to: '/journal' },
  { label: 'Alerte de sortie', to: '/#alerte-sortie' },
];

export const footerLinks: NavItem[] = [
  { label: 'Contact', to: '/contact' },
  { label: 'Confidentialité', to: '/confidentialite' },
  { label: 'Mentions légales', to: '/mentions-legales' },
];

export const homeCopy = {
  hero: {
    repere: 'Prises / 01 · À venir',
    titre: 'Tout commence par les mains.',
    chapo:
      'Un anneau entre les doigts. Un briquet au creux des bras. Deux poses du garçon à la barrette ouvrent la première collection d’EN PRISE.',
    lienPrincipal: 'Voir les deux pièces',
    lienSecondaireActif: 'Me prévenir de la sortie',
    lienSecondaireAttente: 'Suivre le lancement',
  },
  personnageApercu: {
    repere: 'Personnage',
    titre: 'Le garçon à la barrette',
    legendePortrait: 'La barrette, côté tempe.',
    lien: 'Découvrir le personnage',
  },
  journalApercu: {
    repere: 'Journal',
    titre: 'Trouver la prise',
    texte:
      'Pour dessiner À l’épaule, on a d’abord dû sortir le briquet de sa poche.',
    lien: 'Lire la note',
  },
};

export const alerteCopy = {
  titre: 'La sortie de Prises / 01',
  invitation: 'Recevez un e-mail le jour de la sortie.',
  champLabel: 'Adresse e-mail',
  boutonActif: 'Me prévenir de la sortie',
  boutonEnvoi: 'Inscription en cours…',
  actionAttente: 'Suivre le lancement',
  confirmation: 'Vous recevrez l’annonce par e-mail.',
  erreurSaisie: 'Vérifiez votre adresse e-mail.',
  erreurEnvoi: 'L’inscription a échoué. Réessayez.',
  lienRetrait: 'Me désinscrire de l’alerte',
  apresRetrait: 'Vous êtes désinscrit de cette alerte.',
  erreurRetrait: 'Le retrait a échoué. Réessayez.',
  indisponible: 'L’alerte de sortie ouvrira prochainement.',
};

export const contactCopy = {
  titre: 'Écrire au studio',
  repere: 'Contact · EN PRISE',
  champEmail: 'Votre e-mail',
  champMessage: 'Votre message',
  bouton: 'Envoyer le message',
  boutonEnvoi: 'Envoi en cours…',
  confirmation: 'Votre message a été envoyé.',
  erreurEmail: 'Vérifiez votre adresse e-mail.',
  erreurMessage: 'Ajoutez un message avant d’envoyer.',
  erreurEnvoi: 'L’envoi a échoué. Réessayez dans un instant.',
  indisponible: 'Le canal de contact ouvrira prochainement.',
};

export const uiLabels = {
  allerAuContenu: 'Aller au contenu principal',
  menuOuvrir: 'Ouvrir le menu',
  menuFermer: 'Fermer le menu',
  galerieAgrandir: 'Agrandir la photo',
  galeriePrecedente: 'Vue précédente',
  galerieSuivante: 'Vue suivante',
  galerieFermer: 'Fermer la galerie',
  introuvableTitre: 'Cette page est introuvable.',
  introuvableAction: 'Revenir à la collection',
  introuvableAccueil: 'Retour à l’accueil',
};

export const seoDefaults = {
  accueilTitre: 'EN PRISE — Figurines et objets du quotidien',
  accueilDescription:
    'En suspens, porte-clés. À l’épaule, porte-briquet. Découvrez les deux figurines de Prises / 01, la première collection d’EN PRISE.',
  partageDescription: 'EN PRISE · Prises / 01',
  collectionTitre: 'Prises / 01 — Collection | EN PRISE',
  collectionDescription:
    'L’une se balance au trousseau. L’autre tient au creux des bras. Prises / 01 réunit En suspens et À l’épaule.',
  personnageTitre: 'Le garçon à la barrette — Personnage | EN PRISE',
  personnageDescription:
    'On le reconnaît de profil. Découvrez le garçon à la barrette et la démarche du studio EN PRISE.',
  journalTitre: 'Trouver la prise — Journal | EN PRISE',
  journalDescription:
    'Pour dessiner À l’épaule, on a d’abord dû sortir le briquet de sa poche. Note de dessin EN PRISE.',
  contactTitre: 'Contact | EN PRISE',
  contactDescription: 'Écrire au studio EN PRISE.',
  confidentialiteTitre: 'Confidentialité | EN PRISE',
  mentionsTitre: 'Mentions légales | EN PRISE',
  introuvableTitre: 'Page introuvable | EN PRISE',
};
