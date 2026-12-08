export interface NavItem {
  label: string;
  to: string;
}

export const brand = {
  nom: 'EN PRISE',
  signature: 'Un objet, un geste.',
  descripteur: 'Figurines et objets du quotidien.',
  presentationCourte:
    'EN PRISE dessine des figurines à partir d’un geste. Le garçon à la barrette change de pose selon l’objet qu’il tient.',
  texteDeMarque:
    'Sur un trousseau, il attrape l’anneau à deux mains et replie une jambe. Sur une table, il s’assoit, cale un briquet contre son épaule et y pose la joue. Chez EN PRISE, on commence par regarder où vont les mains. Le dessin des manches, le poids du baggy et l’inclinaison de la tête viennent ensuite. D’une pièce à l’autre, cherchez le petit rectangle argenté dans sa frange. C’est lui.',
  positionnement:
    'EN PRISE s’adresse aux personnes qui portent un petit objet sur elles autant pour sa forme que pour son usage. Sa particularité tient à la sculpture : chaque nouvel objet demande de redessiner la posture du même personnage.',
};

export const navigation: NavItem[] = [
  { label: 'Collection', to: '/collection' },
  { label: 'Le personnage', to: '/personnage' },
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
    texte:
      'Un porte-clés suspendu à deux mains. Un porte-briquet calé contre l’épaule. Voici les deux premières poses du garçon à la barrette.',
    actionPrincipale: 'Découvrir les deux pièces',
    actionSecondaireActive: 'Me prévenir de la sortie',
    actionSecondaireAttente: 'Suivre le lancement',
  },
  personnage: {
    titre: 'Le garçon à la barrette',
    texte:
      'Il regarde de côté. Sa veste s’arrête à la taille, son pantalon tombe sur ses baskets. Dans sa frange, un rectangle d’argent accroche la lumière.',
    action: 'Rencontrer le personnage',
  },
  journal: {
    repere: 'Note de dessin · 01',
    titre: 'Trouver la prise',
    texte:
      'Le premier dessin faisait tenir le briquet dans sa poche. Il a fallu changer sa pose pour donner au briquet sa juste place.',
    action: 'Lire la note de dessin',
  },
};

export const alerteCopy = {
  titre: 'Au moment du drop.',
  texte: 'Laissez votre e-mail pour recevoir l’annonce de sortie de Prises / 01.',
  champLabel: 'Votre adresse e-mail',
  boutonActif: 'Me prévenir de la sortie',
  boutonEnvoi: 'Envoi en cours…',
  actionAttente: 'Suivre le lancement',
  precision: 'Cette alerte concerne la sortie de la collection 01.',
  confirmation:
    'C’est noté. Vous recevrez l’annonce de sortie de Prises / 01 par e-mail.',
  erreurSaisie: 'Vérifiez votre adresse e-mail.',
  erreurEnvoi: 'L’inscription a échoué. Réessayez dans un instant.',
  lienRetrait: 'Ne plus recevoir cette alerte',
  apresRetrait: 'Votre inscription à l’alerte de sortie a été retirée.',
  erreurRetrait: 'Le retrait n’a pas pu aboutir. Réessayez dans un instant.',
  indisponible: 'L’alerte de sortie ouvrira prochainement.',
};

export const contactCopy = {
  titre: 'Contact',
  repere: 'Studio EN PRISE',
  accroche: 'Une question sur le personnage ou sur le drop ?',
  champEmail: 'Votre e-mail',
  champMessage: 'Votre message',
  bouton: 'Envoyer',
  boutonEnvoi: 'Envoi en cours…',
  confirmation: 'Votre message a bien été envoyé.',
  erreurEmail: 'Vérifiez votre adresse e-mail.',
  erreurMessage: 'Ajoutez un message avant d’envoyer.',
  erreurEnvoi: 'L’envoi a échoué. Réessayez dans un instant.',
  indisponible: 'Le canal de contact ouvrira prochainement.',
  indisponibleDetail:
    'Aucun formulaire actif ni adresse publique n’est raccordé avant l’ouverture du studio. Ce canal sera activé dès le raccordement du service.',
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
  introuvableAction: 'Retrouver la collection',
  introuvableAccueil: 'Retour à l’accueil',
};

export const seoDefaults = {
  accueilTitre: 'EN PRISE — Figurines et objets du quotidien',
  accueilDescription:
    'Découvrez Prises / 01, la première collection d’EN PRISE. Deux figurines streetwear, un porte-clés et un porte-briquet. Inscrivez-vous à l’alerte de sortie.',
  partageDescription: 'Prises / 01 — Il s’accroche à vos objets.',
  collectionTitre: 'Prises / 01 — Collection | EN PRISE',
  collectionDescription:
    'Prises / 01 rassemble deux pièces : En suspens (porte-clés) et À l’épaule (porte-briquet). Drop à venir.',
  personnageTitre: 'Le personnage — Le garçon à la barrette | EN PRISE',
  personnageDescription:
    'Découvrez le garçon à la barrette : silhouette, visage stylisé, frange noire entaillée, barrette chromée et gestes de la collection Prises / 01.',
  journalTitre: 'Trouver la prise — Journal | EN PRISE',
  journalDescription:
    'Note de dessin d’EN PRISE sur la genèse de la pose À l’épaule et le placement du briquet dans la silhouette.',
  contactTitre: 'Contact | EN PRISE',
  contactDescription:
    'Contacter le studio EN PRISE à propos du personnage ou de la sortie de Prises / 01.',
  confidentialiteTitre: 'Confidentialité | EN PRISE',
  mentionsTitre: 'Mentions légales | EN PRISE',
  introuvableTitre: 'Page introuvable | EN PRISE',
};
