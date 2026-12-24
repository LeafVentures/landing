declare module "virtual:grok-og-identity" {
  export const grokOgIdentity: {
    site: {
      title?: string;
      description?: string;
      type?: string;
      card?: string;
      image?: string;
      banner?: string;
      color?: string;
      siteName?: string;
      locale?: string;
      localeByPrefix?: Record<string, string>;
      canonicalOrigin?: string;
      twitterTitle?: string;
      twitterDescription?: boolean;
      twitterImage?: boolean;
      imageAlt?: string;
    };
  };
}
