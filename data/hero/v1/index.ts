import { HeroProps } from '@/src/sections/hero/v1';

export const heroData: HeroProps = {
  title: 'Shopify Development Partner for Growing E-commerce Brands',
  subtitle:
    'CanCod builds, migrates, and optimizes Shopify stores, custom apps, checkout experiences, and integrations for brands that need reliable technical execution.',
  primaryButton: {
    label: 'Book a Shopify Consultation',
    href: '/contact',
  },
  secondaryButton: {
    label: 'View Our Work',
    href: '/project',
  },
  trustPoints: [
    'Shopify theme, app, and integration specialists',
    'Experience with Shopify Plus and custom checkout solutions',
    'Clear communication, reliable delivery, and ongoing support',
  ],
  image: {
    src: '/assets/images/hero/hero-1.webp',
    alt: 'CanCod Shopify development agency',
  },
};
