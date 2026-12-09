import { galeries, type MediaItem, type PieceSlug } from './media';

export type ReleaseState = 'a-venir' | 'date-fixee' | 'disponible';

export interface EditionData {
  id: 'les-heures-creuses';
  chapitre: string;
  titre: string;
  texteOuverture: string;
  statut: ReleaseState;
}

export interface PieceData {
  slug: PieceSlug;
  numero: string;
  reference: string;
  nom: string;
  legendeSerie: string;
  texte: string;
  fonctionAccessible: string;
  notice: string;
  autrePieceSlug: PieceSlug;
  autrePieceNom: string;
  seoTitle: string;
  seoDescription: string;
  galerie: MediaItem[];
}

export const editionChapitreI: EditionData = {
  id: 'les-heures-creuses',
  chapitre: 'Chapitre I',
  titre: 'Les heures creuses',
  texteOuverture:
    'Le jour entre dans la cage d’escalier. Naël est déjà sur le palier, la veste ouverte. Une clé tinte à l’étage du dessous. Il lève à peine les yeux.',
  statut: 'a-venir',
};

export const pieces: PieceData[] = [
  {
    slug: 'en-suspens',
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
    seoTitle: 'En suspens — Porte-clés Naël | EN PRISE',
    seoDescription:
      'En suspens — Naël, étude I. Porte-clés · Chapitre I · Parution à venir.',
    galerie: galeries['en-suspens'],
  },
  {
    slug: 'a-lepaule',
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
    seoTitle: 'À l’épaule — Porte-briquet Naël | EN PRISE',
    seoDescription:
      'À l’épaule — Naël, étude II. Porte-briquet · Chapitre I · Parution à venir.',
    galerie: galeries['a-lepaule'],
  },
];

export const getPieceBySlug = (slug: string | undefined): PieceData | undefined =>
  pieces.find((piece) => piece.slug === slug);
