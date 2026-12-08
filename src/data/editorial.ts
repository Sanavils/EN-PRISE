import { brand } from './brand';
import { galeries, personnageMedia } from './media';

export const personnagePageData = {
  repere: 'Personnage · EN PRISE',
  titre: 'Le garçon à la barrette',
  texte:
    'On le reconnaît de profil. Une mèche tombe sur son front, un rectangle chromé retient l’autre. Il a le regard de côté et les pieds presque engloutis dans son baggy. Debout, il porte la main à sa tempe. C’est son geste à lui.',
  legendePortrait: 'La barrette, côté tempe.',
  lienCollection: 'Voir la collection',
  studio: {
    repere: 'Le studio',
    presentationCourte: brand.presentationCourte,
    texteDeMarque: brand.texteStudio,
    signature: brand.signature,
  },
  media: personnageMedia,
};

export const journalPageData = {
  repere: 'Journal · Note de dessin',
  titre: 'Trouver la prise',
  paragraphes: [
    'Dans le premier dessin, le briquet glissait dans la poche du baggy. On en voyait à peine le capot. On l’a redressé à côté du garçon. Cette fois, la silhouette disparaissait derrière lui.',
    'On a repris le dessin avec le personnage assis. Le genou relevé a donné un appui au briquet. La main s’est refermée un peu plus haut. Il restait à incliner la tête, juste assez pour que la joue touche le métal.',
    'C’est de profil qu’on a trouvé le nom de la pièce.',
  ],
  lienFin: 'Voir À l’épaule',
  planches: [
    {
      media: galeries['a-lepaule'][0],
      legende: 'De face, le regard.',
    },
    {
      media: galeries['a-lepaule'][1],
      legende: 'De profil, la joue contre le capot.',
    },
  ],
};
