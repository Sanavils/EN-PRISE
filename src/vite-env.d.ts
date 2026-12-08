/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_ALERT_ENDPOINT?: string;
  readonly VITE_UNSUBSCRIBE_ENDPOINT?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_LEGAL_EDITOR?: string;
  readonly VITE_LEGAL_ADDRESS?: string;
  readonly VITE_LEGAL_PUBLICATION_DIRECTOR?: string;
  readonly VITE_LEGAL_HOST?: string;
  readonly VITE_LEGAL_PRIVACY_CONTACT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
