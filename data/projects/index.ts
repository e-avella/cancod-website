/**
 * Central projects/portfolio data – used for cards (home, project list) and detail pages.
 * Add your own images and links to each project's `images` and `links` arrays.
 */

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  openNewTab?: boolean;
}

export interface ProjectOverview {
  subHeading: string;
  heading: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  cardImage: ProjectImage;
  /** Overview items (e.g. Client, Category, Date) – optional */
  overview?: ProjectOverview[];
  intro: string[];
  highlights: ProjectHighlight[];
  /** Add your project images here – shown in detail page gallery */
  images: ProjectImage[];
  /** Add your project links here (e.g. Live site, Case study) */
  links: ProjectLink[];
}

const PROJECTS: Project[] = [
  {
    slug: 'custom-fashion-store',
    title: 'Custom Fashion Store',
    shortDescription: 'Theme development & checkout UX',
    cardImage: {
      src: '/assets/images/project/1.png',
      alt: 'Custom Fashion Store',
    },
    overview: [
      { subHeading: 'Client', heading: 'Fashion Brand' },
      { subHeading: 'Category', heading: 'Theme, Checkout UX' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Custom Shopify theme and checkout experience for a fashion brand. We focused on speed, accessibility, and a checkout flow that reduced cart abandonment.',
      'The store launched on Shopify Plus with custom Liquid sections, app blocks for reviews and sizing, and a streamlined checkout extension for gift options.',
    ],
    highlights: [
      {
        title: 'Custom theme',
        description:
          'Dawn-based theme with bespoke sections and full control over product and collection pages.',
      },
      {
        title: 'Checkout UX',
        description:
          'Checkout UI extensions for gift messaging and delivery options without leaving checkout.',
      },
      {
        title: 'Performance',
        description:
          'Optimized images and scripts so the store scores highly on Core Web Vitals.',
      },
    ],
    images: [
      { src: '/assets/images/project-details/image-1.png', alt: 'Custom Fashion Store' },
      { src: '/assets/images/project-details/image-2.png', alt: 'Custom Fashion Store' },
      { src: '/assets/images/project-details/image-3.png', alt: 'Custom Fashion Store' },
    ],
    links: [
      { label: 'View live site', href: '#', openNewTab: true },
    ],
  },
  {
    slug: 'subscription-app',
    title: 'Subscription App',
    shortDescription: 'Shopify app for recurring orders',
    cardImage: {
      src: '/assets/images/project/2.png',
      alt: 'Subscription App',
    },
    overview: [
      { subHeading: 'Client', heading: 'DTC Brand' },
      { subHeading: 'Category', heading: 'App development' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Private Shopify app that powers subscription and recurring orders. Merchants can offer subscribe-and-save and manage recurring billing from the admin.',
      'The app uses the Admin API, webhooks, and a checkout extension so customers can choose a subscription at checkout.',
    ],
    highlights: [
      {
        title: 'Recurring orders',
        description:
          'Subscription plans, frequency, and billing handled inside Shopify.',
      },
      {
        title: 'Checkout integration',
        description:
          'Checkout UI extension so customers can pick a subscription before paying.',
      },
      {
        title: 'Admin dashboard',
        description:
          'Merchant-facing dashboard to manage plans, skip/delay, and cancellations.',
      },
    ],
    images: [
      { src: '/assets/images/project-details/image-1.png', alt: 'Subscription App' },
      { src: '/assets/images/project-details/image-2.png', alt: 'Subscription App' },
    ],
    links: [
      { label: 'App listing', href: '#', openNewTab: true },
    ],
  },
  {
    slug: 'b2b-shopify-plus',
    title: 'B2B Shopify Plus',
    shortDescription: 'Headless & custom catalog',
    cardImage: {
      src: '/assets/images/project/3.png',
      alt: 'B2B Shopify Plus',
    },
    overview: [
      { subHeading: 'Client', heading: 'B2B Wholesale' },
      { subHeading: 'Category', heading: 'Shopify Plus, Headless' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Shopify Plus storefront with headless front-end and custom B2B catalog and pricing. The brand needed separate experiences for retail and wholesale with the same backend.',
      'We built a custom storefront using the Storefront API and integrated with their ERP for net terms and custom pricing by customer segment.',
    ],
    highlights: [
      {
        title: 'Headless storefront',
        description:
          'Custom front-end with the Storefront API for full control over UX and performance.',
      },
      {
        title: 'B2B catalog',
        description:
          'Customer-specific pricing, net terms, and minimum order rules via Shopify Plus B2B and custom logic.',
      },
      {
        title: 'ERP sync',
        description:
          'Bidirectional sync for products, inventory, and orders with their existing ERP.',
      },
    ],
    images: [
      { src: '/assets/images/project-details/image-1.png', alt: 'B2B Shopify Plus' },
      { src: '/assets/images/project-details/image-3.png', alt: 'B2B Shopify Plus' },
    ],
    links: [
      { label: 'Case study', href: '#', openNewTab: false },
    ],
  },
  {
    slug: 'migration-redesign',
    title: 'Migration & Redesign',
    shortDescription: 'Platform move to Shopify',
    cardImage: {
      src: '/assets/images/project/4.png',
      alt: 'Migration & Redesign',
    },
    overview: [
      { subHeading: 'Client', heading: 'E‑commerce Brand' },
      { subHeading: 'Category', heading: 'Migration, Theme' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Full migration from a legacy platform to Shopify, including product and order data, redirects, and a new theme aligned with the brand’s refreshed identity.',
      'We handled the data migration, 301 redirects for SEO, and a custom theme so the store could launch on a single weekend with minimal downtime.',
    ],
    highlights: [
      {
        title: 'Data migration',
        description:
          'Products, variants, orders, and customers moved with mapping and validation.',
      },
      {
        title: 'SEO & redirects',
        description:
          'URL mapping and 301 redirects so existing links and search rankings were preserved.',
      },
      {
        title: 'New theme',
        description:
          'Custom theme designed and built for the new brand and conversion goals.',
      },
    ],
    images: [
      { src: '/assets/images/project-details/image-2.png', alt: 'Migration & Redesign' },
      { src: '/assets/images/project-details/image-3.png', alt: 'Migration & Redesign' },
    ],
    links: [
      { label: 'Live store', href: '#', openNewTab: true },
    ],
  },
  {
    slug: 'inventory-dashboard',
    title: 'Inventory Dashboard',
    shortDescription: 'Real-time stock and reporting',
    cardImage: { src: '/assets/images/project/5.png', alt: 'Inventory Dashboard' },
    overview: [
      { subHeading: 'Client', heading: 'Retailer' },
      { subHeading: 'Category', heading: 'App, Dashboard' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Private app for inventory and reporting. Merchants see real-time stock levels and low-stock alerts across locations.',
    ],
    highlights: [
      { title: 'Real-time sync', description: 'Stock levels and orders synced with Shopify and warehouses.' },
      { title: 'Reporting', description: 'Custom reports and exports for purchasing and forecasting.' },
    ],
    images: [
      { src: '/assets/images/project-details/image-1.png', alt: 'Inventory Dashboard' },
    ],
    links: [],
  },
  {
    slug: 'checkout-extensions',
    title: 'Checkout Extensions',
    shortDescription: 'Custom checkout UI & validation',
    cardImage: { src: '/assets/images/project/6.png', alt: 'Checkout Extensions' },
    overview: [
      { subHeading: 'Client', heading: 'Multi-brand' },
      { subHeading: 'Category', heading: 'Checkout, UX' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Checkout UI and validation extensions for multiple brands: gift options, delivery rules, and custom validation.',
    ],
    highlights: [
      { title: 'Checkout UI', description: 'Custom blocks for gift wrap, messages, and upsells.' },
      { title: 'Validation', description: 'Cart and checkout validation functions for business rules.' },
    ],
    images: [
      { src: '/assets/images/project-details/image-2.png', alt: 'Checkout Extensions' },
    ],
    links: [],
  },
  {
    slug: 'marketplace-integration',
    title: 'Marketplace Integration',
    shortDescription: 'Multi-vendor and channel sync',
    cardImage: { src: '/assets/images/project/7.png', alt: 'Marketplace Integration' },
    overview: [
      { subHeading: 'Client', heading: 'Marketplace' },
      { subHeading: 'Category', heading: 'Integration' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Integration connecting Shopify with a marketplace and external vendors. Products and orders flow both ways with mapping and error handling.',
    ],
    highlights: [
      { title: 'Channel sync', description: 'Listings and inventory synced with the marketplace.' },
      { title: 'Order routing', description: 'Orders routed to the right vendor and fulfillment.' },
    ],
    images: [
      { src: '/assets/images/project-details/image-3.png', alt: 'Marketplace Integration' },
    ],
    links: [],
  },
  {
    slug: 'theme-audit',
    title: 'Theme Audit & Optimization',
    shortDescription: 'Speed and conversion improvements',
    cardImage: { src: '/assets/images/project/8.png', alt: 'Theme Audit & Optimization' },
    overview: [
      { subHeading: 'Client', heading: 'E‑commerce Brand' },
      { subHeading: 'Category', heading: 'Theme, Performance' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Theme audit and optimization for an existing Shopify store. We improved Core Web Vitals, fixed accessibility issues, and refined key templates for conversion.',
    ],
    highlights: [
      { title: 'Performance', description: 'LCP, CLS, and FID improvements; lazy loading and asset optimization.' },
      { title: 'Conversion', description: 'Product and collection page tweaks to improve add-to-cart and checkout start.' },
    ],
    images: [
      { src: '/assets/images/project-details/image-1.png', alt: 'Theme Audit' },
    ],
    links: [],
  },
];

export const PROJECT_SLUGS = PROJECTS.map((p) => p.slug);

export function getProjects(): Project[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/** For project cards: slug, image, title, description */
export function getProjectsForCards(): Array<{
  slug: string;
  image: ProjectImage;
  title: string;
  description: string;
}> {
  return PROJECTS.map((p) => ({
    slug: `/project/${p.slug}`,
    image: p.cardImage,
    title: p.title,
    description: p.shortDescription,
  }));
}

/** Previous/next project for detail page */
export function getAdjacentProjects(slug: string): {
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index < 0)
    return { prev: null, next: null };
  const prev = index > 0
    ? { slug: `/project/${PROJECTS[index - 1].slug}`, title: PROJECTS[index - 1].title }
    : null;
  const next = index < PROJECTS.length - 1 && index >= 0
    ? { slug: `/project/${PROJECTS[index + 1].slug}`, title: PROJECTS[index + 1].title }
    : null;
  return { prev, next };
}
