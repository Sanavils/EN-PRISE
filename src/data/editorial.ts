import { brand } from './brand';
import { personnageMedia } from './media';

export const portraitData = {
  titre: 'Naël',
  texte:
    'Il connaît cet escalier par le bruit des pas. Ceux du matin vont vite. Les siens s’arrêtent sur le palier, là où le jour découpe un rectangle sur le mur. Il y reste jusqu’à ce que la lumière ait passé sa manche.',
  presentationCourte: brand.presentationCourte,
  texteStudio: brand.texteStudio,
  media: personnageMedia,
};

export const carnetData = {
  titre: 'Le palier',
  note: 'À cette heure, l’escalier prend la lumière de côté. Le grain du mur apparaît en premier. Puis un pli dans la veste. Le chrome ne tient la lumière qu’un instant, au bord de la tempe. C’est là que commence le portrait.',
  legendePhoto: 'Naël, à la première lumière.',
  photoPrincipale: personnageMedia.campagne,
  detailTempe: personnageMedia.barrette,
};
