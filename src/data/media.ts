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

/**
 * Médias synchronisés avec brief/galeries.json et public/assets/.
 */
export const galeries: Record<PieceSlug, MediaItem[]> = {
  'en-suspens': [
    {
      id: 'en-suspens-face',
      src: `${import.meta.env.BASE_URL}assets/en-suspens/face.webp`,
      width: 585,
      height: 808,
      legende: 'Vue de face',
      alt: 'Le garçon se suspend au grand anneau, une clé à côté de lui.',
    },
    {
      id: 'en-suspens-dos',
      src: `${import.meta.env.BASE_URL}assets/en-suspens/dos.webp`,
      width: 1014,
      height: 1550,
      legende: 'Trois quarts dos',
      alt: 'La vue arrière révèle la veste courte et la jambe repliée sous le porte-clés.',
    },
    {
      id: 'en-suspens-prise',
      src: `${import.meta.env.BASE_URL}assets/en-suspens/prise.webp`,
      width: 380,
      height: 382,
      legende: 'Les doigts sur l’anneau.',
      alt: 'Détail des deux mains accrochées à l’anneau au-dessus de la frange.',
      isMacro: true,
    },
  ],
  'a-lepaule': [
    {
      id: 'a-lepaule-face',
      src: `${import.meta.env.BASE_URL}assets/a-lepaule/face.webp`,
      width: 887,
      height: 887,
      legende: 'Vue de face',
      alt: 'Assis au sol, le personnage serre le briquet argenté en diagonale contre son épaule.',
    },
    {
      id: 'a-lepaule-profil',
      src: `${import.meta.env.BASE_URL}assets/a-lepaule/profil.webp`,
      width: 887,
      height: 887,
      legende: 'Vue de profil',
      alt: 'De côté, la joue repose contre le capot et les mains entourent le briquet.',
    },
    {
      id: 'a-lepaule-prise',
      src: `${import.meta.env.BASE_URL}assets/a-lepaule/prise.webp`,
      width: 349,
      height: 372,
      legende: 'Le creux de la main.',
      alt: 'Détail du briquet en métal brossé entre les mains et le genou relevé.',
      isMacro: true,
    },
  ],
  contretemps: [
    {
      id: 'contretemps-face',
      src: `${import.meta.env.BASE_URL}assets/contretemps/face.webp`,
      width: 626,
      height: 626,
      legende: 'Vue de face',
      alt: 'Inès assise, les bras autour des genoux, à côté de son anneau de porte-clés.',
    },
    {
      id: 'contretemps-dos',
      src: `${import.meta.env.BASE_URL}assets/contretemps/dos.webp`,
      width: 626,
      height: 626,
      legende: 'Vue de dos',
      alt: 'La chaîne rejoint le dos de la veste à surpiqûres rouille.',
    },
  ],
  'bande-temoin': [
    {
      id: 'bande-temoin-face',
      src: `${import.meta.env.BASE_URL}assets/bande-temoin/face.webp`,
      width: 626,
      height: 626,
      legende: 'Trois quarts',
      alt: 'Inès assise sur un banc noir, une bande de quatre portraits à ses côtés.',
    },
    {
      id: 'bande-temoin-profil',
      src: `${import.meta.env.BASE_URL}assets/bande-temoin/profil.webp`,
      width: 626,
      height: 626,
      legende: 'Vue de profil',
      alt: 'La bande photographique se glisse dans la rainure du banc derrière la main d’Inès.',
    },
  ],
};

export const naelMedia: Record<'campagne' | 'silhouette' | 'barrette', MediaItem> = {
  campagne: {
    id: 'nael-campagne',
    src: `${import.meta.env.BASE_URL}assets/personnage/campagne.webp`,
    width: 1536,
    height: 1024,
    legende: 'Naël, à la première lumière.',
    alt: 'Naël sur le palier d’un escalier en béton, la veste noire ouverte et la main portée à sa barrette chromée, dans une lumière matinale oblique.',
  },
  silhouette: {
    id: 'nael-silhouette',
    src: `${import.meta.env.BASE_URL}assets/personnage/silhouette.webp`,
    width: 950,
    height: 1024,
    legende: 'Naël',
    alt: 'Naël en pied, main gauche portée à sa barrette chromée, veste courte noire, baggy graphite et chaussures à bouts argentés.',
  },
  barrette: {
    id: 'nael-barrette',
    src: `${import.meta.env.BASE_URL}assets/personnage/barrette.webp`,
    width: 296,
    height: 278,
    legende: 'Naël, à la première lumière.',
    alt: 'Gros plan sur le visage de Naël, sa frange entaillée, sa barrette rectangulaire chromée et sa main au bord de la tempe.',
    isMacro: true,
  },
};

export const inesMedia: Record<
  'campagne' | 'couvertureMobile' | 'silhouette',
  MediaItem
> = {
  campagne: {
    id: 'ines-campagne',
    src: `${import.meta.env.BASE_URL}assets/ines/campagne.webp`,
    width: 1536,
    height: 1024,
    legende: 'Inès, chapitre II.',
    alt: 'Inès dans une cabine photographique devant un rideau bordeaux, tenant par la marge une bande de quatre portraits en noir et blanc.',
  },
  couvertureMobile: {
    id: 'ines-couverture-mobile',
    src: `${import.meta.env.BASE_URL}assets/ines/couverture-mobile.webp`,
    width: 819,
    height: 1024,
    legende: 'Inès, chapitre II.',
    alt: 'Inès devant le rideau bordeaux de la cabine photo, sa barrette argentée dans les cheveux et la bande de quatre portraits entre les doigts.',
  },
  silhouette: {
    id: 'ines-silhouette',
    src: `${import.meta.env.BASE_URL}assets/ines/silhouette.webp`,
    width: 576,
    height: 1024,
    legende: 'Inès',
    alt: 'Inès en pied, main portée à sa barrette chromée, veste courte et pantalon large à surpiqûres rouille, bottes à bouts argentés.',
  },
};

export const homeCoverVideo = {
  src: `${import.meta.env.BASE_URL}assets/personnage/couverture.mp4`,
  poster: `${import.meta.env.BASE_URL}assets/carnet/duo.jpg`,
  ariaLabel:
    'Naël et Inès dans un passage en béton sous un néon, la bande photographique à la main.',
};

export const carnetDuoMedia: MediaItem = {
  id: 'carnet-duo',
  src: `${import.meta.env.BASE_URL}assets/carnet/duo.jpg`,
  width: 768,
  height: 1024,
  legende: 'Le palier — Naël et Inès.',
  alt: 'Naël assis et Inès debout dans un passage en béton sous un néon, tenant la bande de quatre photographies.',
};

export const shareImage = {
  src: `${import.meta.env.BASE_URL}assets/partage.jpg`,
  width: 1200,
  height: 630,
  alt: 'EN PRISE — Naël, Les heures creuses.',
};
