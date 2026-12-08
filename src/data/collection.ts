import { galeries, type MediaItem, type PieceSlug } from './media';

export type ReleaseState = 'a-venir' | 'date-fixee' | 'disponible';

export interface CollectionData {
  id: 'prises-01';
  numero: string;
  titre: string;
  repere: string;
  statut: ReleaseState;
  statutLibelle: string;
  introduction: string;
}

export interface PieceData {
  slug: PieceSlug;
  numero: string;
  repere: string;
  nom: string;
  fonction: string;
  iconKey: 'porte-cles' | 'porte-briquet';
  statut: ReleaseState;
  statutLibelle: string;
  texte: string;
  legendeDetail: string;
  autrePieceSlug: PieceSlug;
  autrePieceLabel: string;
  seoTitle: string;
  seoDescription: string;
  galerie: MediaItem[];
}

export const collectionPrises01: CollectionData = {
  id: 'prises-01',
  numero: '01',
  titre: 'Prises / 01',
  repere: 'Prises / 01 · À venir',
  statut: 'a-venir',
  statutLibelle: 'À venir',
  introduction:
    'L’une se balance au trousseau. L’autre tient au creux des bras.',
};

export const pieces: PieceData[] = [
  {
    slug: 'en-suspens',
    numero: '01',
    repere: '01 / Porte-clés',
    nom: 'En suspens',
    fonction: 'Porte-clés',
    iconKey: 'porte-cles',
    statut: collectionPrises01.statut,
    statutLibelle: collectionPrises01.statutLibelle,
    texte:
      'Ses mains se referment sur l’anneau. Les manches remontent, un genou se plie. Entre les clés, la figurine se balance au rythme du pas.',
    legendeDetail: 'Les doigts sur l’anneau.',
    autrePieceSlug: 'a-lepaule',
    autrePieceLabel: 'Voir À l’épaule',
    seoTitle: 'En suspens — Porte-clés figurine | EN PRISE',
    seoDescription:
      'En suspens, porte-clés figurine de Prises / 01. Ses mains se referment sur l’anneau. À venir chez EN PRISE.',
    galerie: galeries['en-suspens'],
  },
  {
    slug: 'a-lepaule',
    numero: '02',
    repere: '02 / Porte-briquet',
    nom: 'À l’épaule',
    fonction: 'Porte-briquet',
    iconKey: 'porte-briquet',
    statut: collectionPrises01.statut,
    statutLibelle: collectionPrises01.statutLibelle,
    texte:
      'Il ramène le briquet contre lui. Le genou en cale la base, la joue effleure le capot. De l’épaule à la basket, le corps se replie autour du métal.',
    legendeDetail: 'Le creux de la main.',
    autrePieceSlug: 'en-suspens',
    autrePieceLabel: 'Voir En suspens',
    seoTitle: 'À l’épaule — Figurine porte-briquet | EN PRISE',
    seoDescription:
      'À l’épaule, figurine porte-briquet de Prises / 01. Il ramène le briquet contre lui. À venir chez EN PRISE.',
    galerie: galeries['a-lepaule'],
  },
];

export const getPieceBySlug = (slug: string | undefined): PieceData | undefined =>
  pieces.find((piece) => piece.slug === slug);
