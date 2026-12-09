import { brand } from './brand';
import {
  carnetDuoMedia,
  inesMedia,
  naelMedia,
  presencesGallery,
} from './media';

export const portraitNaelData = {
  label: 'CHAPITRE I / PERSONNAGE',
  titre: 'Naël',
  paragraphes: [
    'Naël observe davantage qu’il ne parle. Il connaît les lieux par leurs silences, les visages par leurs absences. Il préfère les passages aux destinations, les premières lumières aux journées déjà commencées.',
    'Il ne cherche pas à retenir le monde. Seulement quelques instants de plus.',
  ],
  lienEdition: {
    label: 'Découvrir Les heures creuses',
    to: '/editions/les-heures-creuses',
  },
  lienSecondaire: {
    label: 'Découvrir Inès',
    to: '/personnages/ines',
  },
  colophonParagraphes: brand.presentationParagraphes,
  media: naelMedia,
};

export const portraitInesData = {
  label: 'CHAPITRE II / PERSONNAGE',
  titre: 'Inès',
  paragraphes: [
    'Inès prête attention aux choses qui disparaissent. Elle recueille les fragments, les images imparfaites et les souvenirs auxquels personne n’a pensé donner un nom.',
    'Là où Naël laisse le temps passer, Inès en conserve une trace.',
  ],
  lienEdition: {
    label: 'Découvrir La quatrième vue',
    to: '/editions/la-quatrieme-vue',
  },
  lienSecondaire: {
    label: 'Découvrir Naël',
    to: '/personnage',
  },
  colophonParagraphes: brand.presentationParagraphes,
  media: inesMedia,
};

export const carnetHeader = {
  titre: 'Carnet',
  introduction: 'Fragments d’un monde en construction.',
};

export const carnetEntries = {
  palier: {
    id: 'le-palier',
    numero: '01',
    meta: 'ENTRÉE 01 · CHAPITRE I',
    titre: 'Le palier',
    paragraphes: [
      'Il y a des endroits où personne ne reste vraiment. Des escaliers, des couloirs, des passages entre deux destinations.',
      'Naël a fait de l’un d’eux son refuge. Il y observe la lumière changer, écoute les pas s’éloigner et attend sans réellement savoir quoi.',
      'Parfois, une photographie l’attend à son retour.',
    ],
    photo: naelMedia.campagne,
    legendePhoto: 'Naël, entre deux étages.',
    liens: [
      { label: 'Découvrir l’édition', to: '/editions/les-heures-creuses' },
      { label: 'Découvrir Naël', to: '/personnage' },
    ],
  },
  rainure: {
    id: 'dans-la-rainure',
    numero: '02',
    meta: 'ENTRÉE 02 · CHAPITRE II',
    titre: 'Dans la rainure',
    paragraphes: [
      'Inès a laissé une image sur le palier. La quatrième d’une série, celle où ses paupières ont devancé le flash.',
      'Lorsque Naël la découvre, la lumière a déjà quitté l’escalier. Il retourne la photographie. Aucun mot.',
      'Il la garde pourtant.',
    ],
    photo: inesMedia.campagne,
    legendePhoto: 'Inès, quatrième vue.',
    liens: [
      { label: 'Découvrir l’édition', to: '/editions/la-quatrieme-vue' },
      { label: 'Découvrir Inès', to: '/personnages/ines' },
    ],
  },
  presences: {
    id: 'presences',
    numero: '03',
    meta: 'ENTRÉE 03 · ARCHIVES VISUELLES',
    titre: 'Présences',
    paragraphes: [
      'La ville continue. Les corps se croisent, les silhouettes disparaissent, les lieux se transforment.',
      'Eux demeurent.',
    ],
    noteContexte: 'Mises en scène photographiques de l’univers EN PRISE.',
    galerie: presencesGallery,
    visuelAccueil: carnetDuoMedia,
    liens: [{ label: 'Découvrir les éditions', to: '/collection' }],
  },
};
