import { isAlertServiceConfigured, isContactServiceConfigured, siteConfig } from '../config/site';

export interface LegalSlot {
  label: string;
  value: string | null;
  pendingNote: string;
}

export const mentionsLegalesSlots: LegalSlot[] = [
  {
    label: 'Éditeur',
    value: siteConfig.legal.editor,
    pendingNote: 'À renseigner avant l’ouverture commerciale.',
  },
  {
    label: 'Adresse',
    value: siteConfig.legal.address,
    pendingNote: 'À renseigner avant l’ouverture commerciale.',
  },
  {
    label: 'Direction de la publication',
    value: siteConfig.legal.publicationDirector,
    pendingNote: 'À renseigner avant l’ouverture commerciale.',
  },
  {
    label: 'Hébergement',
    value: siteConfig.legal.host,
    pendingNote: 'À renseigner avant l’ouverture commerciale.',
  },
];

export const getConfidentialiteData = () => {
  const alertActive = isAlertServiceConfigured();
  const contactActive = isContactServiceConfigured();

  return {
    titre: 'Confidentialité',
    intro:
      'Ce site présente l’univers EN PRISE et ses éditions à paraître. Aucune boutique en ligne, aucun paiement ni suivi publicitaire n’est actif.',
    sections: [
      {
        titre: 'Annonces de parution',
        texte: alertActive
          ? 'L’adresse e-mail transmise via l’inscription sur une édition sert uniquement à envoyer l’annonce de parution correspondante. Vous pouvez demander son retrait à tout moment.'
          : 'Aucun formulaire d’inscription n’est actuellement activé sur le site. Aucune adresse e-mail n’est collectée à ce stade.',
      },
      {
        titre: 'Correspondances studio',
        texte: contactActive
          ? 'Les informations transmises lors d’une prise de contact sont utilisées uniquement pour répondre à votre message.'
          : 'Aucun formulaire de contact n’est actuellement activé. Aucune donnée personnelle n’est transmise depuis cette page.',
      },
      {
        titre: 'Cookies et traceurs',
        texte:
          'Ce site ne dépose aucun cookie publicitaire et n’utilise aucun outil tiers de suivi comportemental.',
      },
    ],
    responsableSlot: {
      label: 'Contact données personnelles',
      value: siteConfig.legal.privacyContact ?? siteConfig.contactEmail,
      pendingNote: 'À renseigner avant l’ouverture commerciale.',
    },
  };
};
