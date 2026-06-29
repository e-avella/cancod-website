import type { ShopifyService } from '@/data/services';
import { absoluteUrl, siteConfig } from './site';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.locality,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.defaultDescription,
    publisher: {
      '@id': `${siteConfig.url}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  currentPath: string
) {
  const itemListElement = items.map((item, index) => {
    const isLast = index === items.length - 1;
    const itemUrl = isLast
      ? absoluteUrl(currentPath)
      : item.href
        ? absoluteUrl(item.href)
        : undefined;

    return {
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(itemUrl ? { item: itemUrl } : {}),
    };
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}

export function buildServiceSchema(service: ShopifyService, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.shortDescription,
    url: absoluteUrl(path),
    serviceType: service.title,
    provider: {
      '@id': `${siteConfig.url}/#organization`,
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
  };
}
