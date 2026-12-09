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
  code: string;
  nom: string;
  personnageChapitre: string;
  texte: string;
  statutLibelle: string;
  fonctionAccessible: string;
  notice: string;
  autrePieceSlug: PieceSlug;
  autrePieceCode: string;
  autrePieceNom: string;
  editionRoute: string;
  editionTitre: string;
  seoTitle: string;
  seoDescription: string;
  galerie: MediaItem[];
}

export interface EditionData {
  id: EditionId;
  chapitreNumero: string;
  labelCouverture: string;
  personnage: string;
  titre: string;
  extraitAccueil: string;
  paragraphesIntroduction: string[];
  route: string;
  statut: ReleaseState;
  statutLibelle: string;
  couvertureDesktop: MediaItem;
  couvertureMobile?: MediaItem;
  portraitRoute: string;
  portraitCta: string;
  carnetAnchor: string;
  carnetTitre: string;
  voisinLabel: string;
  voisinRoute: string;
  voisinTitre: string;
  inscriptionTitre: string;
  inscriptionConfirmation: string;
  seoTitle: string;
  seoDescription: string;
  pieces: PieceData[];
}

export const piecesChapitreI: PieceData[] = [
  {
    slug: 'en-suspens',
    editionId: 'les-heures-creuses',
    code: 'EP–001',
    nom: 'En suspens',
    personnageChapitre: 'Naël · Chapitre I',
    texte:
      'Retenu entre deux mouvements, Naël semble avoir trouvé un équilibre dans l’instant même où tout pourrait basculer. Une forme suspendue, presque immobile, qui laisse au temps la possibilité de reprendre son cours.',
    statutLibelle: 'Parution à venir',
    fonctionAccessible: 'Porte-clés',
    notice: 'Porte-clés · Chapitre I',
    autrePieceSlug: 'a-lepaule',
    autrePieceCode: 'EP–002',
    autrePieceNom: 'À l’épaule',
    editionRoute: '/editions/les-heures-creuses',
    editionTitre: 'Les heures creuses',
    seoTitle: 'EP–001 En suspens — Porte-clés Naël | EN PRISE',
    seoDescription:
      'EP–001 En suspens, porte-clés de l’édition Les heures creuses (Naël · Chapitre I). Parution à venir chez EN PRISE.',
    galerie: galeries['en-suspens'],
  },
  {
    slug: 'a-lepaule',
    editionId: 'les-heures-creuses',
    code: 'EP–002',
    nom: 'À l’épaule',
    personnageChapitre: 'Naël · Chapitre I',
    texte:
      'Le poids du silence, la proximité du métal. Naël se replie autour d’une présence familière, dans un geste qui tient autant du refuge que de l’attachement.',
    statutLibelle: 'Parution à venir',
    fonctionAccessible: 'Porte-briquet',
    notice: 'Porte-briquet · Chapitre I',
    autrePieceSlug: 'en-suspens',
    autrePieceCode: 'EP–001',
    autrePieceNom: 'En suspens',
    editionRoute: '/editions/les-heures-creuses',
    editionTitre: 'Les heures creuses',
    seoTitle: 'EP–002 À l’épaule — Porte-briquet Naël | EN PRISE',
    seoDescription:
      'EP–002 À l’épaule, porte-briquet de l’édition Les heures creuses (Naël · Chapitre I). Parution à venir chez EN PRISE.',
    galerie: galeries['a-lepaule'],
  },
];

export const piecesChapitreII: PieceData[] = [
  {
    slug: 'contretemps',
    editionId: 'la-quatrieme-vue',
    code: 'EP–003',
    nom: 'Contretemps',
    personnageChapitre: 'Inès · Chapitre II',
    texte:
      'Le monde poursuit son mouvement. Inès, elle, s’accorde quelques secondes de retrait. Une posture intime, comme une respiration à l’écart du rythme des autres.',
    statutLibelle: 'Parution à venir',
    fonctionAccessible: 'Porte-clés',
    notice: 'Porte-clés · Chapitre II',
    autrePieceSlug: 'bande-temoin',
    autrePieceCode: 'EP–004',
    autrePieceNom: 'Bande témoin',
    editionRoute: '/editions/la-quatrieme-vue',
    editionTitre: 'La quatrième vue',
    seoTitle: 'EP–003 Contretemps — Porte-clés Inès | EN PRISE',
    seoDescription:
      'EP–003 Contretemps, porte-clés de l’édition La quatrième vue (Inès · Chapitre II). Parution à venir chez EN PRISE.',
    galerie: galeries['contretemps'],
  },
  {
    slug: 'bande-temoin',
    editionId: 'la-quatrieme-vue',
    code: 'EP–004',
    nom: 'Bande témoin',
    personnageChapitre: 'Inès · Chapitre II',
    texte:
      'Quatre images pour un instant qui ne reviendra pas. Inès retient la dernière, celle où les yeux se ferment, où le visage cesse de se composer. Il reste alors quelque chose de plus sincère.',
    statutLibelle: 'Parution à venir',
    fonctionAccessible: 'Porte-photographie',
    notice: 'Porte-photographie · Chapitre II',
    autrePieceSlug: 'contretemps',
    autrePieceCode: 'EP–003',
    autrePieceNom: 'Contretemps',
    editionRoute: '/editions/la-quatrieme-vue',
    editionTitre: 'La quatrième vue',
    seoTitle: 'EP–004 Bande témoin — Porte-photographie Inès | EN PRISE',
    seoDescription:
      'EP–004 Bande témoin, porte-photographie de l’édition La quatrième vue (Inès · Chapitre II). Parution à venir chez EN PRISE.',
    galerie: galeries['bande-temoin'],
  },
];

export const editionChapitreI: EditionData = {
  id: 'les-heures-creuses',
  chapitreNumero: 'Chapitre I',
  labelCouverture: 'CHAPITRE I / NAËL',
  personnage: 'Naël',
  titre: 'Les heures creuses',
  extraitAccueil:
    'Il existe des heures où le monde semble appartenir à ceux qui ne sont pas encore partis.',
  paragraphesIntroduction: [
    'Avant que la ville ne s’éveille, Naël trouve refuge dans les espaces que les autres traversent sans s’arrêter.',
    'Entre deux étages, dans la lumière encore froide du matin, il demeure un instant de plus.',
    'Les heures creuses saisit cette parenthèse : le calme avant le mouvement, la solitude avant les retrouvailles.',
  ],
  route: '/editions/les-heures-creuses',
  statut: 'a-venir',
  statutLibelle: 'Parution à venir',
  couvertureDesktop: naelMedia.campagne,
  portraitRoute: '/personnage',
  portraitCta: 'Découvrir Naël',
  carnetAnchor: '/journal#le-palier',
  carnetTitre: 'Le palier',
  voisinLabel: 'Chapitre suivant',
  voisinRoute: '/editions/la-quatrieme-vue',
  voisinTitre: 'La quatrième vue',
  inscriptionTitre: 'Recevoir l’annonce de parution',
  inscriptionConfirmation:
    'Vous recevrez l’annonce de parution des Heures creuses par e-mail.',
  seoTitle: 'Naël — Les heures creuses | EN PRISE',
  seoDescription:
    'Chapitre I d’EN PRISE. Entre deux étages, dans la lumière encore froide du matin, découvrez EP–001 En suspens et EP–002 À l’épaule.',
  pieces: piecesChapitreI,
};

export const editionChapitreII: EditionData = {
  id: 'la-quatrieme-vue',
  chapitreNumero: 'Chapitre II',
  labelCouverture: 'CHAPITRE II / INÈS',
  personnage: 'Inès',
  titre: 'La quatrième vue',
  extraitAccueil:
    'De tous les instants que l’on cherche à retenir, certains échappent à l’image.',
  paragraphesIntroduction: [
    'Inès conserve ce que les autres oublient. Les images imparfaites, les instants perdus, les détails que le temps efface.',
    'Au quatrième éclair d’une cabine photographique, elle ferme les yeux. Ce portrait, le plus inattendu des quatre, sera celui qu’elle laissera à Naël.',
    'La quatrième vue raconte cette manière discrète de rester présent dans l’absence.',
  ],
  route: '/editions/la-quatrieme-vue',
  statut: 'a-venir',
  statutLibelle: 'Parution à venir',
  couvertureDesktop: inesMedia.campagne,
  couvertureMobile: inesMedia.couvertureMobile,
  portraitRoute: '/personnages/ines',
  portraitCta: 'Découvrir Inès',
  carnetAnchor: '/journal#dans-la-rainure',
  carnetTitre: 'Dans la rainure',
  voisinLabel: 'Chapitre précédent',
  voisinRoute: '/editions/les-heures-creuses',
  voisinTitre: 'Les heures creuses',
  inscriptionTitre: 'Recevoir l’annonce de parution',
  inscriptionConfirmation:
    'Vous recevrez l’annonce de parution de La quatrième vue par e-mail.',
  seoTitle: 'Inès — La quatrième vue | EN PRISE',
  seoDescription:
    'Chapitre II d’EN PRISE. Au quatrième éclair d’une cabine photographique, découvrez EP–003 Contretemps et EP–004 Bande témoin.',
  pieces: piecesChapitreII,
};

export const editions: EditionData[] = [editionChapitreI, editionChapitreII];

export const allPieces: PieceData[] = [
  ...piecesChapitreI,
  ...piecesChapitreII,
];

export const getPieceBySlug = (slug: string | undefined): PieceData | undefined =>
  allPieces.find((piece) => piece.slug === slug);

export const getEditionById = (id: EditionId): EditionData =>
  id === 'les-heures-creuses' ? editionChapitreI : editionChapitreII;
