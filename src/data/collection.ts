import {
  galeries,
  inesMedia,
  naelMedia,
  type MediaItem,
  type PieceSlug,
} from './media';

export type ReleaseState = 'a-venir' | 'date-fixee' | 'disponible';
export type EditionId = 'les-heures-creuses' | 'la-quatrieme-vue';

export interface PieceData {
  slug: PieceSlug;
  editionId: EditionId;
  numero: string;
  reference: string;
  nom: string;
  legendeSerie: string;
  texte: string;
  fonctionAccessible: string;
  notice: string;
  autrePieceSlug: PieceSlug;
  autrePieceNom: string;
  editionRoute: string;
  editionTitre: string;
  seoTitle: string;
  seoDescription: string;
  galerie: MediaItem[];
}

export interface EditionData {
  id: EditionId;
  chapitre: string;
  personnage: string;
  legendeCouverture: string;
  titre: string;
  route: string;
  portraitRoute: string;
  portraitLabel: string;
  paragraphesOuverture: string[];
  statut: ReleaseState;
  couvertureDesktop: MediaItem;
  couvertureMobile?: MediaItem;
  inscriptionTitre: string;
  inscriptionConfirmation: string;
  pieces: PieceData[];
}

export const piecesChapitreI: PieceData[] = [
  {
    slug: 'en-suspens',
    editionId: 'les-heures-creuses',
    numero: '01',
    reference: '01 / En suspens',
    nom: 'En suspens',
    legendeSerie: 'Naël, étude I',
    texte:
      'En bas, une porte se referme. La clé oscille encore. Naël a gardé un genou levé, comme si le sol pouvait attendre.',
    fonctionAccessible: 'Porte-clés',
    notice: 'Porte-clés · Chapitre I · Parution à venir',
    autrePieceSlug: 'a-lepaule',
    autrePieceNom: 'À l’épaule',
    editionRoute: '/collection',
    editionTitre: 'Les heures creuses',
    seoTitle: 'En suspens — Porte-clés Naël | EN PRISE',
    seoDescription:
      'En suspens — Naël, étude I. Porte-clés · Chapitre I · Parution à venir.',
    galerie: galeries['en-suspens'],
  },
  {
    slug: 'a-lepaule',
    editionId: 'les-heures-creuses',
    numero: '02',
    reference: '02 / À l’épaule',
    nom: 'À l’épaule',
    legendeSerie: 'Naël, étude II',
    texte:
      'Assis sur la marche, il laisse retomber la tête. Le métal contre sa joue a gardé la fraîcheur de la nuit.',
    fonctionAccessible: 'Porte-briquet',
    notice: 'Porte-briquet · Chapitre I · Parution à venir',
    autrePieceSlug: 'en-suspens',
    autrePieceNom: 'En suspens',
    editionRoute: '/collection',
    editionTitre: 'Les heures creuses',
    seoTitle: 'À l’épaule — Porte-briquet Naël | EN PRISE',
    seoDescription:
      'À l’épaule — Naël, étude II. Porte-briquet · Chapitre I · Parution à venir.',
    galerie: galeries['a-lepaule'],
  },
];

export const piecesChapitreII: PieceData[] = [
  {
    slug: 'contretemps',
    editionId: 'la-quatrieme-vue',
    numero: '03',
    reference: '03 / Contretemps',
    nom: 'Contretemps',
    legendeSerie: '03 / Inès, étude I',
    texte:
      'Le flash s’est éteint. Derrière le rideau, la machine travaille encore. Inès ramène les genoux contre elle. Pendant quelques secondes, elle a la cabine pour elle seule.',
    fonctionAccessible: 'Porte-clés',
    notice: 'Porte-clés · Chapitre II · Parution à venir',
    autrePieceSlug: 'bande-temoin',
    autrePieceNom: 'Bande témoin',
    editionRoute: '/editions/la-quatrieme-vue',
    editionTitre: 'La quatrième vue',
    seoTitle: 'Contretemps — Porte-clés Inès | EN PRISE',
    seoDescription:
      'Contretemps — 03 / Inès, étude I. Porte-clés · Chapitre II · Parution à venir.',
    galerie: galeries['contretemps'],
  },
  {
    slug: 'bande-temoin',
    editionId: 'la-quatrieme-vue',
    numero: '04',
    reference: '04 / Bande témoin',
    nom: 'Bande témoin',
    legendeSerie: '04 / Inès, étude II',
    texte:
      'Quatre visages sèchent sur le banc. Sur le dernier, ses paupières ont devancé le flash. Inès pose un doigt sur la marge. Celle-là ira sur le palier.',
    fonctionAccessible: 'Porte-photographie',
    notice: 'Porte-photographie · Chapitre II · Parution à venir',
    autrePieceSlug: 'contretemps',
    autrePieceNom: 'Contretemps',
    editionRoute: '/editions/la-quatrieme-vue',
    editionTitre: 'La quatrième vue',
    seoTitle: 'Bande témoin — Porte-photographie Inès | EN PRISE',
    seoDescription:
      'Bande témoin — 04 / Inès, étude II. Porte-photographie · Chapitre II · Parution à venir.',
    galerie: galeries['bande-temoin'],
  },
];

export const editionChapitreI: EditionData = {
  id: 'les-heures-creuses',
  chapitre: 'Chapitre I',
  personnage: 'Naël',
  legendeCouverture: 'Naël, chapitre I',
  titre: 'Les heures creuses',
  route: '/collection',
  portraitRoute: '/personnage',
  portraitLabel: 'Portrait de Naël',
  paragraphesOuverture: [
    'Le jour entre dans la cage d’escalier. Naël est déjà sur le palier, la veste ouverte. Une clé tinte à l’étage du dessous. Il lève à peine les yeux.',
  ],
  statut: 'a-venir',
  couvertureDesktop: naelMedia.campagne,
  inscriptionTitre: 'Recevoir l’annonce de parution',
  inscriptionConfirmation: 'Vous recevrez l’annonce par e-mail.',
  pieces: piecesChapitreI,
};

export const editionChapitreII: EditionData = {
  id: 'la-quatrieme-vue',
  chapitre: 'Chapitre II',
  personnage: 'Inès',
  legendeCouverture: 'Inès, chapitre II',
  titre: 'La quatrième vue',
  route: '/editions/la-quatrieme-vue',
  portraitRoute: '/personnages/ines',
  portraitLabel: 'Portrait d’Inès',
  paragraphesOuverture: [
    'C’était la clé d’Inès que Naël avait entendue, un étage plus bas. Sur le palier, ils ont une habitude : glisser une photo dans la rainure de la rampe pour celui qui rentre après l’autre. Ce matin, c’est à elle de jouer.',
    'La cabine est au bout de la galerie. Trois fois, Inès regarde l’objectif. Au quatrième éclair, elle ferme les yeux. Elle sait déjà quelle image elle laissera à Naël.',
  ],
  statut: 'a-venir',
  couvertureDesktop: inesMedia.campagne,
  couvertureMobile: inesMedia.couvertureMobile,
  inscriptionTitre: 'Recevoir l’annonce du chapitre II',
  inscriptionConfirmation:
    'Vous recevrez la date de parution de La quatrième vue.',
  pieces: piecesChapitreII,
};

export const editions: EditionData[] = [editionChapitreI, editionChapitreII];

export const allPieces: PieceData[] = [
  ...piecesChapitreI,
  ...piecesChapitreII,
];

export const getPieceBySlug = (slug: string | undefined): PieceData | undefined =>
  allPieces.find((piece) => piece.slug === slug);
