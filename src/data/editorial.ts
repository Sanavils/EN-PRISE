import { galeries, personnageMedia } from './media';

export const personnagePageData = {
  repere: 'Le personnage · EN PRISE',
  titre: 'Le garçon à la barrette',
  sousTitre:
    'EN PRISE dessine des figurines à partir d’un geste. Le garçon à la barrette change de pose selon l’objet qu’il tient.',
  texteDeMarque:
    'Sur un trousseau, il attrape l’anneau à deux mains et replie une jambe. Sur une table, il s’assoit, cale un briquet contre son épaule et y pose la joue. Chez EN PRISE, on commence par regarder où vont les mains. Le dessin des manches, le poids du baggy et l’inclinaison de la tête viennent ensuite. D’une pièce à l’autre, cherchez le petit rectangle argenté dans sa frange. C’est lui.',
  descriptionCourte:
    'Il regarde de côté. Sa veste s’arrête à la taille, son pantalon tombe sur ses baskets. Dans sa frange, un rectangle d’argent accroche la lumière.',
  reperes: [
    {
      index: '01',
      titre: 'La silhouette',
      texte:
        'Veste courte structurée, baggy graphite ample et chaussures à bouts argentés. Une posture droite avant la prise en main d’un objet.',
    },
    {
      index: '02',
      titre: 'Le visage et la barrette',
      texte:
        'Visage humain stylisé au teint hâlé doré, frange noire entaillée et barrette rectangulaire chromée : le signe fixe qui traverse chaque pièce.',
    },
    {
      index: '03',
      titre: 'Le geste de la main',
      texte:
        'Un doigt sur la barrette, les deux mains à l’anneau ou les paumes refermées sur le briquet. Le contact dicte la sculpture.',
    },
  ],
  media: personnageMedia,
};

export const journalPageData = {
  repere: 'Note de dessin · 01',
  titre: 'Trouver la prise',
  chapeau:
    'Le premier dessin faisait tenir le briquet dans sa poche. Il a fallu changer sa pose pour donner au briquet sa juste place.',
  noteComplete:
    'Dans le premier dessin, le briquet disparaissait dans la poche du baggy. Dans le suivant, il dépassait largement la tête du personnage. On a repris le dessin assis. Un genou relevé, une main en dessous, la joue contre le capot. Cette fois, le briquet entre dans la silhouette et le regard reste visible. C’est cette pose qui a donné son nom à la pièce : À l’épaule.',
  planches: [
    {
      media: galeries['a-lepaule'][0],
      observation: 'De face, on voit le regard.',
    },
    {
      media: galeries['a-lepaule'][1],
      observation: 'De profil, on comprend comment il tient le briquet.',
    },
  ],
};
