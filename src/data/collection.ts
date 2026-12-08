import { galeries, type MediaItem, type PieceSlug } from './media';

export type ReleaseState = 'drop-a-venir' | 'date-fixee' | 'ouvert';

export interface CollectionData {
  id: 'prises-01';
  numero: string;
  titre: string;
  repere: string;
  statut: ReleaseState;
  statutLibelle: string;
  accrocheCampagne: string;
  intro: string;
}

export interface PieceData {
  slug: PieceSlug;
  numero: string;
  codeReference: string;
  nom: string;
  fonction: string;
  iconKey: 'porte-cles' | 'porte-briquet';
  statut: ReleaseState;
  statutLibelle: string;
  accroche: string;
  description: string;
  actionCarte: string;
  autrePieceSlug: PieceSlug;
  autrePieceLabel: string;
  seoTitle: string;
  seoDescription: string;
  reperesDetails: string[];
  galerie: MediaItem[];
}

export const collectionPrises01: CollectionData = {
  id: 'prises-01',
  numero: '01',
  titre: 'Prises / 01',
  repere: 'Collection 01 · Drop à venir',
  statut: 'drop-a-venir',
  statutLibelle: 'Drop à venir',
  accrocheCampagne: 'Il s’accroche à vos objets.',
  intro:
    'Deux objets ont donné naissance à la première collection : un anneau qu’on emporte et un briquet qu’on pose. À chacun sa posture.',
};

export const pieces: PieceData[] = [
  {
    slug: 'en-suspens',
    numero: '01',
    codeReference: 'PIÈCE 01',
    nom: 'En suspens',
    fonction: 'Porte-clés',
    iconKey: 'porte-cles',
    statut: collectionPrises01.statut,
    statutLibelle: collectionPrises01.statutLibelle,
    accroche: 'Les deux mains à l’anneau, un genou dans le vide.',
    description:
      'Il lève les bras, sa veste remonte et une basket quitte le sol. La courbe de l’anneau dessine le haut de la silhouette. À côté d’une clé, on comprend d’un regard la taille du personnage.',
    actionCarte: 'Voir En suspens',
    autrePieceSlug: 'a-lepaule',
    autrePieceLabel: 'Voir aussi À l’épaule',
    seoTitle: 'En suspens — Porte-clés figurine | EN PRISE',
    seoDescription:
      'En suspens, porte-clés figurine de la collection Prises / 01 d’EN PRISE. Les deux mains à l’anneau, un genou dans le vide.',
    reperesDetails: [
      'Les mains sur l’anneau',
      'Le pli du baggy',
      'La barrette de profil',
    ],
    galerie: galeries['en-suspens'],
  },
  {
    slug: 'a-lepaule',
    numero: '02',
    codeReference: 'PIÈCE 02',
    nom: 'À l’épaule',
    fonction: 'Porte-briquet',
    iconKey: 'porte-briquet',
    statut: collectionPrises01.statut,
    statutLibelle: collectionPrises01.statutLibelle,
    accroche: 'Une joue contre le métal, un genou replié.',
    description:
      'Assis au sol, il ramène le briquet en diagonale contre son épaule. Une main le soutient, l’autre se referme dessus. De profil, on voit le petit espace entre la barrette et le capot argenté.',
    actionCarte: 'Voir À l’épaule',
    autrePieceSlug: 'en-suspens',
    autrePieceLabel: 'Revoir En suspens',
    seoTitle: 'À l’épaule — Figurine porte-briquet | EN PRISE',
    seoDescription:
      'À l’épaule, figurine porte-briquet de la collection Prises / 01 d’EN PRISE. Une joue contre le métal, un genou replié.',
    reperesDetails: [
      'La prise en diagonale',
      'Le point d’appui',
      'Vue de profil',
    ],
    galerie: galeries['a-lepaule'],
  },
];

export const getPieceBySlug = (slug: string | undefined): PieceData | undefined =>
  pieces.find((piece) => piece.slug === slug);
