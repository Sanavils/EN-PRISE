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
      'Emplacement à renseigner via VITE_LEGAL_EDITOR avant mise en production (raison sociale, forme juridique et immatriculation).',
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
      'Emplacement à renseigner via VITE_LEGAL_HOST avant mise en production (nom, adresse et contact de l’hébergeur).',
  },
];

export const confidentialiteData = {
  repere: 'Données personnelles · Pré-lancement',
  titre: 'Confidentialité',
  intro:
    'Ce site de pré-lancement présente la collection Prises / 01. Aucune boutique, aucun panier ni suivi publicitaire n’est actif à ce stade.',
  sections: [
    {
      titre: 'Collecte des données',
      texte:
        'Lorsque le service d’alerte de sortie est raccordé, l’adresse e-mail transmise sert uniquement à envoyer l’annonce de sortie de Prises / 01. Elle peut être retirée à tout moment.',
    },
    {
      titre: 'Messages studio',
      texte:
        'Lorsque le formulaire de contact est raccordé, l’adresse e-mail et le message transmis sont utilisés uniquement pour répondre à la demande adressée au studio.',
    },
    {
      titre: 'Cookies et mesure d’audience',
      texte:
        'Ce site n’installe aucun cookie publicitaire ni traceur tiers.',
    },
  ],
  responsableSlot: {
    label: 'Contact pour l’exercice des droits',
    value: siteConfig.legal.privacyContact ?? siteConfig.contactEmail,
    pendingNote:
      'Emplacement à renseigner via VITE_LEGAL_PRIVACY_CONTACT (ou VITE_CONTACT_EMAIL) avant mise en production.',
  },
};
