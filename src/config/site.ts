const readEnv = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export interface SiteConfig {
  siteUrl: string | null;
  alertEndpoint: string | null;
  unsubscribeEndpoint: string | null;
  contactEndpoint: string | null;
  contactEmail: string | null;
  legal: {
    editor: string | null;
    address: string | null;
    publicationDirector: string | null;
    host: string | null;
    privacyContact: string | null;
  };
}

export const siteConfig: SiteConfig = {
  siteUrl: readEnv(import.meta.env.VITE_SITE_URL),
  alertEndpoint: readEnv(import.meta.env.VITE_ALERT_ENDPOINT),
  unsubscribeEndpoint: readEnv(import.meta.env.VITE_UNSUBSCRIBE_ENDPOINT),
  contactEndpoint: readEnv(import.meta.env.VITE_CONTACT_ENDPOINT),
  contactEmail: readEnv(import.meta.env.VITE_CONTACT_EMAIL),
  legal: {
    editor: readEnv(import.meta.env.VITE_LEGAL_EDITOR),
    address: readEnv(import.meta.env.VITE_LEGAL_ADDRESS),
    publicationDirector: readEnv(import.meta.env.VITE_LEGAL_PUBLICATION_DIRECTOR),
    host: readEnv(import.meta.env.VITE_LEGAL_HOST),
    privacyContact: readEnv(import.meta.env.VITE_LEGAL_PRIVACY_CONTACT),
  },
};

export const isAlertServiceConfigured = (): boolean => Boolean(siteConfig.alertEndpoint);

export const isContactServiceConfigured = (): boolean =>
  Boolean(siteConfig.contactEndpoint || siteConfig.contactEmail);
