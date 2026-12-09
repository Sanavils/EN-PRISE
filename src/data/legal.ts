import { siteConfig } from '../config/site';

export interface LegalSlot {
  label: string;
  value: string | null;
  pendingNote: string;
}

export const mentionsLegalesSlots: LegalSlot[] = [
  {
    label: 'Éditeur du site',
    value: siteConfig.legal.editor,
    pendingNote:
      'Emplacement à renseigner via VITE_LEGAL_EDITOR avant mise en production.',
  },
  {
    label: 'Adresse du siège',
    value: siteConfig.legal.address,
    pendingNote:
      'Emplacement à renseigner via VITE_LEGAL_ADDRESS avant mise en production.',
  },
  {
    label: 'Direction de la publication',
    value: siteConfig.legal.publicationDirector,
    pendingNote:
      'Emplacement à renseigner via VITE_LEGAL_PUBLICATION_DIRECTOR avant mise en production.',
  },
  {
    label: 'Hébergement',
    value: siteConfig.legal.host,
    pendingNote:
      'Emplacement à renseigner via VITE_LEGAL_HOST avant mise en production.',
  },
];

export const confidentialiteData = {
  titre: 'Confidentialité',
  intro:
    'Ce site présente le premier chapitre d’EN PRISE, Les heures creuses. Aucun panier, paiement ni suivi publicitaire n’est actif.',
  sections: [
    {
      titre: 'Annonce de parution',
      texte:
        'Lorsqu’un service d’inscription est connecté, l’adresse e-mail transmise sert uniquement à envoyer l’annonce de parution des Heures creuses. Elle peut être retirée à tout moment.',
    },
    {
      titre: 'Messages studio',
      texte:
        'Lorsqu’un canal de contact est connecté, les informations envoyées servent uniquement à répondre à votre message.',
    },
    {
      titre: 'Cookies',
      texte: 'Ce site n’installe aucun cookie publicitaire ni traceur tiers.',
    },
  ],
  responsableSlot: {
    label: 'Contact données personnelles',
    value: siteConfig.legal.privacyContact ?? siteConfig.contactEmail,
    pendingNote:
      'Emplacement à renseigner via VITE_LEGAL_PRIVACY_CONTACT avant mise en production.',
  },
};
