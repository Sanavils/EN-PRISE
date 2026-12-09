export interface MediaItem {
  id: string;
  src: string;
  width: number;
  height: number;
  legende: string;
  alt: string;
  isMacro?: boolean;
}

export type PieceSlug =
  | 'en-suspens'
  | 'a-lepaule'
  | 'contretemps'
  | 'bande-temoin';

const asset = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

/**
 * Médias synchronisés avec brief/galeries.json et public/assets/.
 * Tous les chemins sont résolus via import.meta.env.BASE_URL (compatible GitHub Pages).
 */
export const galeries: Record<PieceSlug, MediaItem[]> = {
  'en-suspens': [
    {
      id: 'en-suspens-face',
      src: asset('assets/en-suspens/face.webp'),
      width: 585,
      height: 808,
      legende: 'Vue de face',
      alt: 'Naël suspendu à l’anneau d’un porte-clés, les deux mains en appui et un genou replié, une clé à ses côtés.',
    },
    {
      id: 'en-suspens-dos',
      src: asset('assets/en-suspens/dos.webp'),
      width: 1014,
      height: 1550,
      legende: 'Trois quarts dos',
      alt: 'Vue arrière d’En suspens montrant la veste courte, la coupe du baggy et la jambe repliée sous l’anneau.',
    },
    {
      id: 'en-suspens-prise',
      src: asset('assets/en-suspens/prise.webp'),
      width: 380,
      height: 382,
      legende: 'Les doigts sur l’anneau.',
      alt: 'Gros plan sur les deux mains de Naël accrochées à l’anneau chromé au-dessus de sa frange.',
      isMacro: true,
    },
  ],
  'a-lepaule': [
    {
      id: 'a-lepaule-face',
      src: asset('assets/a-lepaule/face.webp'),
      width: 887,
      height: 887,
      legende: 'Vue de face',
      alt: 'Naël assis, serrant un briquet argenté en diagonale contre son épaule et sa joue.',
    },
    {
      id: 'a-lepaule-profil',
      src: asset('assets/a-lepaule/profil.webp'),
      width: 887,
      height: 887,
      legende: 'Vue de profil',
      alt: 'De profil, la joue de Naël repose contre le capot du briquet tandis que ses mains l’entourent.',
    },
    {
      id: 'a-lepaule-prise',
      src: asset('assets/a-lepaule/prise.webp'),
      width: 349,
      height: 372,
      legende: 'Le creux de la main.',
      alt: 'Gros plan sur le briquet en métal brossé calé entre les mains et le genou relevé de Naël.',
      isMacro: true,
    },
  ],
  contretemps: [
    {
      id: 'contretemps-face',
      src: asset('assets/contretemps/face.webp'),
      width: 626,
      height: 626,
      legende: 'Vue de face',
      alt: 'Inès assise, les bras autour des genoux, reliée par une chaîne à son anneau de porte-clés.',
    },
    {
      id: 'contretemps-dos',
      src: asset('assets/contretemps/dos.webp'),
      width: 626,
      height: 626,
      legende: 'Vue de dos',
      alt: 'Vue arrière de Contretemps où la chaîne rejoint le dos de la veste à surpiqûres rouille.',
    },
  ],
  'bande-temoin': [
    {
      id: 'bande-temoin-face',
      src: asset('assets/bande-temoin/face.webp'),
      width: 626,
      height: 626,
      legende: 'Trois quarts',
      alt: 'Inès assise sur un banc noir porte-photographie, une bande de quatre portraits glissée à ses côtés.',
    },
    {
      id: 'bande-temoin-profil',
      src: asset('assets/bande-temoin/profil.webp'),
      width: 626,
      height: 626,
      legende: 'Vue de profil',
      alt: 'Vue de profil montrant la bande photographique insérée dans la rainure du banc derrière la main d’Inès.',
    },
  ],
};

export const naelMedia: Record<'campagne' | 'silhouette' | 'barrette', MediaItem> = {
  campagne: {
    id: 'nael-campagne',
    src: asset('assets/personnage/campagne.webp'),
    width: 1536,
    height: 1024,
    legende: 'Naël, sur le palier.',
    alt: 'Naël sur le palier d’un escalier en béton, la veste noire ouverte et la main portée à sa barrette chromée, dans la lumière matinale.',
  },
  silhouette: {
    id: 'nael-silhouette',
    src: asset('assets/personnage/silhouette.webp'),
    width: 950,
    height: 1024,
    legende: 'Naël',
    alt: 'Portrait en pied de Naël, main portée à sa barrette chromée, veste courte noire, pantalon large graphite et chaussures à bouts argentés.',
  },
  barrette: {
    id: 'nael-barrette',
    src: asset('assets/personnage/barrette.webp'),
    width: 296,
    height: 278,
    legende: 'Détail, barrette et tempe.',
    alt: 'Gros plan sur le visage de Naël, sa frange entaillée, sa barrette rectangulaire chromée et sa main levée.',
    isMacro: true,
  },
};

export const inesMedia: Record<
  'campagne' | 'couvertureMobile' | 'silhouette',
  MediaItem
> = {
  campagne: {
    id: 'ines-campagne',
    src: asset('assets/ines/campagne.webp'),
    width: 1536,
    height: 1024,
    legende: 'Inès, dans la cabine.',
    alt: 'Inès devant un rideau bordeaux de cabine photographique, tenant par la marge une bande de quatre portraits.',
  },
  couvertureMobile: {
    id: 'ines-couverture-mobile',
    src: asset('assets/ines/couverture-mobile.webp'),
    width: 819,
    height: 1024,
    legende: 'Inès, quatrième vue.',
    alt: 'Cadrage rapproché d’Inès devant le rideau bordeaux, sa barrette argentée dans les cheveux et la bande de quatre portraits entre les doigts.',
  },
  silhouette: {
    id: 'ines-silhouette',
    src: asset('assets/ines/silhouette.webp'),
    width: 576,
    height: 1024,
    legende: 'Inès',
    alt: 'Portrait en pied d’Inès, main portée à sa barrette chromée, veste courte et pantalon large à surpiqûres rouille, bottes à bouts argentés.',
  },
};

export const homeCoverVideo = {
  src: asset('assets/personnage/couverture.mp4'),
  poster: asset('assets/carnet/duo.jpg'),
  ariaLabel:
    'Mise en scène de Naël et Inès dans un passage urbain en béton sous un éclairage fluorescent.',
};

export const carnetDuoMedia: MediaItem = {
  id: 'carnet-duo',
  src: asset('assets/carnet/duo.jpg'),
  width: 768,
  height: 1024,
  legende: 'Le passage — Naël et Inès.',
  alt: 'Naël assis et Inès debout dans un passage urbain au mur rouge, tenant une bande de quatre photographies.',
};

export interface PresencesPlate {
  id: string;
  media: MediaItem;
  layout: 'feature' | 'portrait' | 'detail';
  legende: string;
}

/**
 * Galerie de l'entrée 03 « Présences ».
 * Utilise uniquement les fichiers présents dans public/assets/.
 * Les photographies solo additionnelles (ex. Naël / architecture brutaliste, Inès / végétal & minéral)
 * peuvent être ajoutées directement ici dès leur dépôt dans public/assets/carnet/.
 */
export const presencesGallery: PresencesPlate[] = [
  {
    id: 'presences-passage',
    media: carnetDuoMedia,
    layout: 'feature',
    legende: 'Le passage au mur rouge — Naël et Inès.',
  },
  {
    id: 'presences-cabine',
    media: inesMedia.couvertureMobile,
    layout: 'portrait',
    legende: 'Inès — le bord blanc de la bande.',
  },
  {
    id: 'presences-tempe',
    media: naelMedia.barrette,
    layout: 'detail',
    legende: 'Naël — le chrome au bord de la tempe.',
  },
];

export const shareImage = {
  src: asset('assets/carnet/duo.jpg'),
  width: 768,
  height: 1024,
  alt: 'EN PRISE — Naël et Inès, Ce qui demeure.',
};
