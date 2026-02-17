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
    slug: 'humancentric',
    title: 'HUMANCENTRIC',
    shortDescription: 'Theme development & checkout UX',
    cardImage: {
      src: '/assets/images/project/1.png',
      alt: 'HUMANCENTRIC Store',
    },
    overview: [
      { subHeading: 'Client', heading: 'HUMANCENTRIC' },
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
      { src: '/assets/images/project-details/1/image-1.png', alt: 'Custom Fashion Store' },
      { src: '/assets/images/project-details/1/image-2.png', alt: 'Custom Fashion Store' },
      { src: '/assets/images/project-details/1/image-3.png', alt: 'Custom Fashion Store' },
    ],
    links: [
      { label: 'View live site', href: 'https://www.humancentric.com/', openNewTab: true },
    ],
  },
  {
    slug: 'kremmester',
    title: 'Krem Mester',
    shortDescription: 'Shopify theme for kremmester store',
    cardImage: {
      src: '/assets/images/project/3.png',
      alt: 'Krem Mester',
    },
    overview: [
      { subHeading: 'Client', heading: 'Krem Mester' },
      { subHeading: 'Category', heading: 'Theme development' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Shopify theme for kremmester store. We focused on speed, accessibility, and a checkout flow that reduced cart abandonment.',
      'The store launched on Shopify Plus with custom Liquid sections, app blocks for reviews and sizing, and a streamlined checkout extension for gift options.',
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
      { src: '/assets/images/project-details/3/image-1.png', alt: 'B2B Shopify Plus' },
      { src: '/assets/images/project-details/3/image-2.png', alt: 'B2B Shopify Plus' },
      { src: '/assets/images/project-details/3/image-3.png', alt: 'B2B Shopify Plus' },
    ],
    links: [
      { label: 'View live site', href: 'https://kremmester.hu/', openNewTab: true },
    ],
  },
  {
    slug: 'safishing',
    title: 'Safishing',
    shortDescription: 'Shopify development for PDP Bundle functionality',
    cardImage: {
      src: '/assets/images/project/2.png',
      alt: 'Safishing',
    },
    overview: [
      { subHeading: 'Client', heading: 'Safishing' },
      { subHeading: 'Category', heading: 'Theme development' },
      { subHeading: 'Date', heading: '2024' },
    ],
    intro: [
      'Shopify development for PDP Bundle functionality. We focused on adding a new product type to the store and adding a new functionality to the product page.',
      'The development was done on Shopify Plus with custom Liquid sections, app blocks for reviews and sizing, and a streamlined checkout extension for gift options.',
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
      { src: '/assets/images/project-details/2/image-1.png', alt: 'Subscription App' },
      { src: '/assets/images/project-details/2/image-2.png', alt: 'Subscription App' },
    ],
    links: [
      { label: 'App listing', href: 'https://safishing.com/', openNewTab: true },
    ],
  },
  {
    slug: 'indeecollection',
    title: 'Indee Collection',
    shortDescription: 'Platform move to Shopify',
    cardImage: {
      src: '/assets/images/project/4.png',
      alt: 'Indee Collection',
    },
    overview: [
      { subHeading: 'Client', heading: 'E‑commerce Brand' },
      { subHeading: 'Category', heading: 'Migration, Theme' },
      { subHeading: 'Date', heading: '2025' },
    ],
    intro: [
      'Platform move to Shopify. We handled the data migration, 301 redirects for SEO, and a custom theme so the store could launch on a single weekend with minimal downtime.',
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
      { src: '/assets/images/project-details/4/image-1.png', alt: 'Migration & Redesign' },
      { src: '/assets/images/project-details/4/image-2.png', alt: 'Migration & Redesign' },
    ],
    links: [
      { label: 'View live site', href: 'https://indeecollection.com/', openNewTab: true },
    ],
  },
  {
    slug: 'shopsante',
    title: 'Shopsante',
    shortDescription: 'Real-time stock and reporting',
    cardImage: { src: '/assets/images/project/5.png', alt: 'Shopsante' },
    overview: [
      { subHeading: 'Client', heading: 'Shopsante' },
      { subHeading: 'Category', heading: 'App, Dashboard' },
      { subHeading: 'Date', heading: '2025' },
    ],
    intro: [
      'Private app for inventory and reporting. We built a custom app for inventory and reporting so the store could launch on a single weekend with minimal downtime.',
    ],
    highlights: [
      { title: 'Inventory management', description: 'Inventory management system for Shopify.' },
      { title: 'Reporting', description: 'Custom reports and exports for purchasing and forecasting.' },
    ],
    images: [
      { src: '/assets/images/project-details/5/image-1.png', alt: 'Shopsante' },
      { src: '/assets/images/project-details/5/image-2.png', alt: 'Shopsante' },
      { src: '/assets/images/project-details/5/image-3.png', alt: 'Shopsante' },
    ],
    links: [
      { label: 'View live site', href: 'https://shopsante.ca/', openNewTab: true },
    ],
  },
  {
    slug: 'bio-barat',
    title: 'Bio-Barát',
    shortDescription: 'Custom theme development for Bio-Barát',
    cardImage: { src: '/assets/images/project/6.png', alt: 'Bio-Barát' },
    overview: [
      { subHeading: 'Client', heading: 'Bio-Barát' },
      { subHeading: 'Category', heading: 'Theme development' },
      { subHeading: 'Date', heading: '2025' },
    ],
    intro: [
      'Bio-Barát began when the founder’s family, unable to find the right ingredients for the paleo diet in Hungary, decided to create what was missing. Starting from a small corner in a family shop, they built a trusted source for quality, healthy foods. As demand grew, Bio-Barát continued to introduce innovative products and expanded to stores nationwide, always focused on offering real solutions, expert support, and authentic, trustworthy service.',
    ],
    highlights: [
      { title: 'Theme development', description: 'Custom theme development for the brand.' },
      { 
        title: 'Discount logic', 
        description: 'Implemented advanced discount logic allowing admins to define automatic and code-based discounts with custom rules (e.g., minimum cart amount, product-specific offers, customer eligibility). The logic dynamically applies relevant discounts at checkout and provides real-time display of applicable offers on product and cart pages.' 
      },
    ],
    images: [
      { src: '/assets/images/project-details/6/image-2.png', alt: 'Bio-Barát' },
      { src: '/assets/images/project-details/6/image-1.png', alt: 'Bio-Barát' },
      { src: '/assets/images/project-details/6/image-3.png', alt: 'Bio-Barát' },
    ],
    links: [
      { label: 'View live site', href: 'https://bio-barat.hu/', openNewTab: true },
    ],
  },
  {
    slug: 'roquebrun',
    title: 'ROQUEBRUN TAN',
    shortDescription: 'Multi-vendor and channel sync',
    cardImage: { src: '/assets/images/project/7.png', alt: 'ROQUEBRUN TAN' },
    overview: [
      { subHeading: 'Client', heading: 'ROQUEBRUN TAN' },
      { subHeading: 'Category', heading: 'Integration' },
      { subHeading: 'Date', heading: '2025' },
    ],
    intro: [
      'ROQUEBRUN TAN is a brand that sells tanning products. We integrated the store with Shopify and a marketplace and external vendors. Products and orders flow both ways with mapping and error handling.',
    ],
    highlights: [
      { title: 'Channel sync', description: 'Listings and inventory synced with the marketplace and external vendors.' },
      { title: 'Order routing', description: 'Orders routed to the right vendor and fulfillment center.' },
    ],
    images: [
      { src: '/assets/images/project-details/7/image-3.png', alt: 'ROQUEBRUN TAN' },
      { src: '/assets/images/project-details/7/image-1.png', alt: 'ROQUEBRUN TAN' },
      { src: '/assets/images/project-details/7/image-2.png', alt: 'ROQUEBRUN TAN' },
    ],
    links: [
      { label: 'View live site', href: 'https://roquebrun-tan.com/', openNewTab: true },
    ],
  },
  {
    slug: 'snuzone',
    title: 'SNUZONE',
    shortDescription: 'Speed improvements and conversion rate optimization',
    cardImage: { src: '/assets/images/project/8.png', alt: 'Theme Audit & Optimization' },
    overview: [
      { subHeading: 'Client', heading: 'SNUZONE' },
      { subHeading: 'Category', heading: 'Performance, Conversion Rate Optimization' },
      { subHeading: 'Date', heading: '2025' },
    ],
    intro: [
      'SNUZONE is a brand that sells tanning products. We improved the speed of the store and the conversion rate of the store.',
    ],
    highlights: [
      { title: 'Performance', description: 'LCP, CLS, and FID improvements; lazy loading and asset optimization.' },
      { title: 'Conversion Rate Optimization', description: 'Product and collection page tweaks to improve add-to-cart and checkout start.' },
    ],
    images: [
      { src: '/assets/images/project-details/8/image-1.png', alt: 'SNUZONE' },
      { src: '/assets/images/project-details/8/image-2.png', alt: 'SNUZONE' },
      { src: '/assets/images/project-details/8/image-3.png', alt: 'SNUZONE' },
    ],
    links: [
      { label: 'View live site', href: 'https://snuzone.com/', openNewTab: true },
    ],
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
