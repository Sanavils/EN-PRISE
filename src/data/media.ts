export interface MediaItem {
  id: string;
  src: string;
  width: number;
  height: number;
  legende: string;
  alt: string;
  isMacro?: boolean;
}

export type PieceSlug = 'en-suspens' | 'a-lepaule';

/**
 * Médias synchronisés avec brief/galeries.json et public/assets/.
 * Aucun import ni référence vers prive/.
 */
export const galeries: Record<PieceSlug, MediaItem[]> = {
  'en-suspens': [
    {
      id: 'en-suspens-face',
      src: '/assets/en-suspens/face.webp',
      width: 585,
      height: 808,
      legende: 'Vue de face',
      alt: 'Le garçon se suspend au grand anneau, une clé à côté de lui.',
    },
    {
      id: 'en-suspens-dos',
      src: '/assets/en-suspens/dos.webp',
      width: 1014,
      height: 1550,
      legende: 'Trois quarts dos',
      alt: 'La vue arrière révèle la veste courte et la jambe repliée sous le porte-clés.',
    },
    {
      id: 'en-suspens-prise',
      src: '/assets/en-suspens/prise.webp',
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
      src: '/assets/a-lepaule/face.webp',
      width: 887,
      height: 887,
      legende: 'Vue de face',
      alt: 'Assis au sol, le personnage serre le briquet argenté en diagonale contre son épaule.',
    },
    {
      id: 'a-lepaule-profil',
      src: '/assets/a-lepaule/profil.webp',
      width: 887,
      height: 887,
      legende: 'Vue de profil',
      alt: 'De côté, la joue repose contre le capot et les mains entourent le briquet.',
    },
    {
      id: 'a-lepaule-prise',
      src: '/assets/a-lepaule/prise.webp',
      width: 349,
      height: 372,
      legende: 'Le creux de la main.',
      alt: 'Détail du briquet en métal brossé entre les mains et le genou relevé.',
      isMacro: true,
    },
  ],
};

export const personnageMedia: Record<'silhouette' | 'identite' | 'barrette', MediaItem> = {
  silhouette: {
    id: 'personnage-silhouette',
    src: '/assets/personnage/silhouette.webp',
    width: 950,
    height: 1024,
    legende: 'Le garçon à la barrette — silhouette',
    alt: 'Le garçon à la barrette en pied, main gauche portée à sa barrette chromée, veste courte noire, baggy graphite et chaussures à bouts argentés.',
  },
  identite: {
    id: 'personnage-identite',
    src: '/assets/personnage/identite.webp',
    width: 1536,
    height: 1024,
    legende: 'Portrait et emblème',
    alt: 'Planche d’identité d’EN PRISE présentant le garçon à la barrette en pied face à son emblème graphique blanc sur fond noir.',
  },
  barrette: {
    id: 'personnage-barrette',
    src: '/assets/personnage/barrette.webp',
    width: 296,
    height: 278,
    legende: 'La barrette, côté tempe.',
    alt: 'Gros plan sur le visage du garçon à la barrette, sa frange entaillée, sa barrette rectangulaire argentée et sa main qui la saisit.',
    isMacro: true,
  },
};

export const shareImage = {
  src: '/assets/partage.jpg',
  width: 1200,
  height: 630,
  alt: 'EN PRISE — Prises / 01, le garçon à la barrette.',
};
