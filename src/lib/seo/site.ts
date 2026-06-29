import { companyContact } from '../company';

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'CanCod',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cancod.io',
  locale: 'en_US',
  defaultTitle: 'CanCod | Shopify Full-Stack Development Agency',
  defaultDescription:
    'CanCod builds and scales Shopify stores, custom themes, apps, and integrations. Your full-stack Shopify development partner.',
  ogImage: '/assets/images/hero/hero-3.webp',
  logo: '/assets/images/brand/logo-dark.png',
  email: companyContact.email,
  phone: companyContact.phoneTel,
  address: {
    streetAddress: companyContact.address.street,
    locality: companyContact.address.city,
    postalCode: companyContact.address.postalCode,
    country: companyContact.address.country,
  },
  sameAs: [] as string[],
};

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}
