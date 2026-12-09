import { brand } from './brand';
import { carnetDuoMedia, inesMedia, naelMedia } from './media';

export const portraitNaelData = {
  legende: 'Naël, chapitre I',
  titre: 'Naël',
  texte:
    'Il connaît cet escalier par le bruit des pas. Ceux du matin vont vite. Les siens s’arrêtent sur le palier, là où le jour découpe un rectangle sur le mur. Il y reste jusqu’à ce que la lumière ait passé sa manche.',
  presentationCourte: brand.presentationCourte,
  texteStudio: brand.texteStudio,
  media: naelMedia,
};

export const portraitInesData = {
  legende: 'Inès, chapitre II',
  titre: 'Inès',
  texte:
    'Elle garde les bandes entières jusqu’au retour. Dans la rue, elle les tient par le bord blanc pour épargner les visages. Chez elle, dans la poche intérieure de sa veste, il ne reste souvent que trois vues.',
  presentationCourte: brand.presentationCourte,
  texteStudio: brand.texteStudio,
  media: inesMedia,
};

export const carnetNotes = {
  palier: {
    id: 'le-palier',
    chapitre: 'Chapitre I · Naël',
    titre: 'Le palier',
    note: 'À cette heure, l’escalier prend la lumière de côté. Le grain du mur apparaît en premier. Puis un pli dans la veste. Le chrome ne tient la lumière qu’un instant, au bord de la tempe. C’est là que commence le portrait.',
    legendePhoto: 'Naël, à la première lumière.',
    photoPrincipale: naelMedia.campagne,
    detailTempe: naelMedia.barrette,
    visuelAccueil: carnetDuoMedia,
  },
  rainure: {
    id: 'dans-la-rainure',
    chapitre: 'Chapitre II · Inès',
    titre: 'Dans la rainure',
    note: 'Lorsque Naël rentre, le soleil a quitté l’escalier. Un carré de papier dépasse de la rampe. Il reconnaît d’abord la pointe argentée dans les cheveux, puis les paupières closes. Il retourne la photo. Inès a laissé le dos blanc. Il la glisse dans la poche de sa veste. Demain, ce sera son tour.',
    legendePhoto: 'Inès, chapitre II.',
    photoPrincipale: inesMedia.campagne,
    lienRetour: 'Revoir le palier',
  },
};
