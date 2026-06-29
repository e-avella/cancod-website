/**
 * Central projects/portfolio data – used for cards (home, project list) and detail pages.
 */

import {
  humanCentricTestimonial,
  roquebrunTestimonial,
  safishingTestimonial,
  shamelessSnacksTestimonial,
} from '@/data/testimonials';

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  openNewTab?: boolean;
}

export interface ProjectCaseStudyOverview {
  client: string;
  industry: string;
  year: string;
  serviceCategory: string;
}

export interface ProjectCaseStudy {
  overview: ProjectCaseStudyOverview;
  challenge: string[];
  solution: string[];
  technicalWork: string[];
  results: string[];
  techStack: string[];
}

export interface ProjectTestimonial {
  quote: string;
  author: string;
  role: string;
  image: ProjectImage;
  linkedIn?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  projectType: string;
  cardResult: string;
  technologies: string[];
  cardImage: ProjectImage;
  caseStudy: ProjectCaseStudy;
  images: ProjectImage[];
  links: ProjectLink[];
  testimonial?: ProjectTestimonial;
}

const PROJECTS: Project[] = [
  {
    slug: 'humancentric',
    title: 'HUMANCENTRIC',
    shortDescription: 'Theme development & checkout UX',
    projectType: 'Shopify Theme Development & Checkout UX',
    cardResult:
      'Custom theme sections, checkout improvements, and performance optimization for a Shopify Plus storefront.',
    technologies: ['Shopify Plus', 'Liquid', 'Checkout UI Extensions', 'Dawn'],
    cardImage: {
      src: '/assets/images/project/1.webp',
      alt: 'HUMANCENTRIC Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'HUMANCENTRIC',
        industry: 'Premium home & office products (workspace accessories)',
        year: '2024',
        serviceCategory: 'Shopify Theme Development, Checkout UX, Performance',
      },
      challenge: [
        'HUMANCENTRIC sells premium workspace products—laptop stands, lighting, desk accessories, and bundles—not apparel. Their existing Shopify experience needed a storefront that matched their product positioning and supported a growing catalog across collections and markets.',
        'Checkout needed custom options for gift messaging and delivery preferences without pushing customers out of Shopify’s secure checkout flow. Mobile product pages and collection browsing also needed to feel fast and polished for a design-conscious audience.',
      ],
      solution: [
        'CanCod rebuilt the storefront on a Dawn-based Shopify Plus theme with custom Online Store 2.0 sections tailored to HUMANCENTRIC’s workspace collections, bundles, and merchandising patterns.',
        'We implemented checkout UI extensions for gift and delivery options, optimized theme assets for Core Web Vitals, and structured product and collection templates so the marketing team could launch campaigns without developer dependency.',
      ],
      technicalWork: [
        'Custom Liquid sections and templates for collections, bundles, and featured product grids',
        'Online Store 2.0 app blocks for reviews, sizing, and merchandising zones',
        'Checkout UI extensions for gift messaging and delivery options at checkout',
        'Image lazy-loading, script deferral, and asset optimization for mobile performance',
        'Semantic markup and accessible navigation for product and collection pages',
        'Shopify Markets setup support for US, UK, and Canada storefronts',
      ],
      results: [
        'Storefront accurately reflects HUMANCENTRIC’s workspace brand—not a generic fashion template',
        'Improved mobile product page layout and collection browsing for accessory-heavy catalogs',
        'Checkout extensions allow gift and delivery options without leaving Shopify checkout',
        'Faster page loads through theme performance optimization and leaner asset delivery',
        'Marketing team can update landing sections and collection layouts using theme sections',
      ],
      techStack: [
        'Shopify Plus',
        'Liquid',
        'Dawn',
        'Checkout UI Extensions',
        'JavaScript',
        'Online Store 2.0',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/1/image-1.webp',
        alt: 'HUMANCENTRIC homepage on Shopify',
      },
      {
        src: '/assets/images/project-details/1/image-2.webp',
        alt: 'HUMANCENTRIC product collection page',
      },
      {
        src: '/assets/images/project-details/1/image-3.webp',
        alt: 'HUMANCENTRIC product detail page',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://www.humancentric.com/',
        openNewTab: true,
      },
    ],
    testimonial: humanCentricTestimonial,
  },
  {
    slug: 'safishing',
    title: 'Safishing',
    shortDescription: 'Shopify development for PDP Bundle functionality',
    projectType: 'Shopify App Development & PDP Bundles',
    cardResult:
      'Product bundle functionality on product pages, subscription checkout flow, and merchant admin dashboard.',
    technologies: [
      'Shopify Plus',
      'Liquid',
      'Checkout Extensions',
      'Admin API',
    ],
    cardImage: {
      src: '/assets/images/project/2.webp',
      alt: 'Safishing Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'Safishing',
        industry: 'Outdoor & fishing gear e-commerce',
        year: '2024',
        serviceCategory:
          'Shopify App Development, Theme Development, Checkout UX',
      },
      challenge: [
        'Safishing needed bundle functionality directly on product detail pages so customers could purchase related items together without a clunky cart workflow.',
        'The merchant also required subscription and recurring order support at checkout, plus an admin-facing tool to manage plans, skips, and cancellations.',
      ],
      solution: [
        'CanCod built custom PDP bundle logic in Liquid and JavaScript, integrated subscription checkout via Shopify checkout extensions, and delivered a private admin app for subscription management.',
        'Theme updates ensured bundle UI matched Safishing’s brand and worked across mobile product pages.',
      ],
      technicalWork: [
        'Custom Liquid sections and JavaScript for PDP bundle selection and pricing display',
        'Checkout UI extension for subscription plan selection before payment',
        'Private admin app using Admin API for plan, skip, and cancellation management',
        'Webhook processing for subscription lifecycle events',
        'Theme integration for bundle components on mobile and desktop PDPs',
        'QA across checkout, cart, and admin workflows before launch',
      ],
      results: [
        'Customers can build and purchase product bundles directly from the product page',
        'Subscription options appear inside Shopify checkout without third-party checkout redirects',
        'Merchant team manages subscription plans from a dedicated admin dashboard',
        'Reduced reliance on manual bundle configuration through reusable PDP components',
        'Checkout and PDP flows tested across devices before go-live',
      ],
      techStack: [
        'Shopify Plus',
        'Liquid',
        'JavaScript',
        'Checkout UI Extensions',
        'Admin API',
        'Webhooks',
        'Node.js',
        'Polaris',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/2/image-1.webp',
        alt: 'Safishing product bundle on PDP',
      },
      {
        src: '/assets/images/project-details/2/image-2.webp',
        alt: 'Safishing checkout subscription flow',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://safishing.com/',
        openNewTab: true,
      },
    ],
    testimonial: safishingTestimonial,
  },
  {
    slug: 'roquebrun',
    title: 'ROQUEBRUN TAN',
    shortDescription: 'Multi-vendor and channel sync',
    projectType: 'Custom Integrations & Multi-vendor Sync',
    cardResult:
      'Marketplace and vendor integrations with bidirectional inventory and order routing.',
    technologies: [
      'Admin API',
      'Webhooks',
      'Marketplace Integration',
      'Order Routing',
    ],
    cardImage: {
      src: '/assets/images/project/7.webp',
      alt: 'ROQUEBRUN TAN Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'ROQUEBRUN TAN',
        industry: 'Tanning & beauty products e-commerce',
        year: '2025',
        serviceCategory: 'Custom Integrations, Multi-vendor Sync',
      },
      challenge: [
        'ROQUEBRUN TAN sells through their Shopify storefront while also listing on external marketplaces and working with vendor partners. Inventory and orders needed to flow between channels without overselling or manual reconciliation.',
        'Each vendor and channel had different data formats, requiring reliable mapping and error handling when sync failures occurred.',
      ],
      solution: [
        'CanCod designed middleware that connects Shopify to marketplace and vendor systems with bidirectional product, inventory, and order sync.',
        'Order routing rules send each line item to the correct fulfillment partner automatically.',
      ],
      technicalWork: [
        'Integration architecture mapping data flows between Shopify, marketplaces, and vendors',
        'Bidirectional product and inventory sync with conflict resolution rules',
        'Order routing logic based on vendor, SKU, and fulfillment location',
        'Webhook processors with retry queues and admin alerting on failures',
        'Admin API usage for product updates, order tags, and fulfillment status',
        'Logging and monitoring dashboard for sync health',
      ],
      results: [
        'Inventory levels stay aligned across Shopify and external sales channels',
        'Orders route automatically to the correct vendor or fulfillment center',
        'Reduced manual order splitting and spreadsheet-based reconciliation',
        'Sync failures surface through alerts instead of silent data drift',
        'Integration layer is extensible as new channels or vendors are added',
      ],
      techStack: [
        'Shopify Admin API',
        'GraphQL',
        'Webhooks',
        'Node.js',
        'Message queues',
        'REST APIs',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/7/image-3.webp',
        alt: 'ROQUEBRUN TAN storefront homepage',
      },
      {
        src: '/assets/images/project-details/7/image-1.webp',
        alt: 'ROQUEBRUN TAN product collection page',
      },
      {
        src: '/assets/images/project-details/7/image-2.webp',
        alt: 'ROQUEBRUN TAN product detail page',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://roquebrun-tan.com/',
        openNewTab: true,
      },
    ],
    testimonial: roquebrunTestimonial,
  },
  {
    slug: 'shameless-snacks',
    title: 'Shameless Snacks',
    shortDescription: 'Subscribe & Save subscription integration',
    projectType: 'Shopify Subscription Integration & Subscribe & Save',
    cardResult:
      'Subscribe & Save flow integrated across product pages, cart, checkout, and customer portal for a playful snack brand.',
    technologies: [
      'Shopify',
      'Liquid',
      'JavaScript',
      'Subscription Integration',
      'Customer Portal',
    ],
    cardImage: {
      src: '/assets/images/project/shameless-snacks.webp',
      alt: 'Shameless Snacks Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'Shameless Snacks',
        industry: 'Better-for-you snacks & low-sugar candy (CPG e-commerce)',
        year: '2025',
        serviceCategory:
          'Subscription Integration, Subscribe & Save UX, Custom Integrations',
      },
      challenge: [
        'Shameless Snacks sells low-sugar gummies and better-for-you candy alternatives, with multiple flavors, bundle options, and repeat-purchase potential across its product catalog. Their Shopify experience needed to make one-time purchases, bundles, and subscription buying feel simple for customers while supporting a fast-moving snack brand with frequent promotions and product launches.',
        'The main challenge was to integrate a smooth “Subscribe & Save” flow without making the product page, cart, or checkout experience feel complicated. Customers needed to clearly understand the subscription discount, delivery frequency, product quantity, and savings before adding items to cart. At the same time, the backend needed reliable subscription data handling so orders, customer subscriptions, and recurring billing could stay aligned with Shopify.',
      ],
      solution: [
        'CanCod implemented a Shopify subscription and “Subscribe & Save” integration tailored to Shameless Snacks’ product catalog and customer buying behavior.',
        'We connected the subscription experience into the Shopify storefront, product pages, cart flow, and customer account journey so shoppers could easily choose between one-time purchase and recurring delivery. The integration supported subscription-selling logic, product-level subscription options, discount messaging, and customer portal access for managing recurring orders.',
        'We also improved the subscription UI to match the playful Shameless Snacks brand, making the buying flow feel native to the storefront instead of like a third-party add-on. The implementation was structured to support future campaigns, bundle offers, flavor launches, and repeat-purchase promotions without requiring heavy developer involvement each time.',
      ],
      technicalWork: [
        'Subscribe & Save integration across product pages, cart, and checkout journey',
        'Product-level subscription options with one-time vs recurring purchase paths',
        'Subscription discount and savings messaging before add-to-cart and checkout',
        'Customer portal connection for managing recurring orders and subscriptions',
        'Subscription-selling logic aligned with Shopify order and billing data',
        'Custom Liquid and JavaScript UI matching Shameless Snacks brand styling',
        'Architecture supporting bundles, flavor-based products, and promotional campaigns',
      ],
      results: [
        'Subscribe & Save flow added directly into the Shopify shopping experience',
        'Customers can choose one-time purchase or recurring delivery from the product journey',
        'Subscription discount messaging is clearer before add-to-cart and checkout',
        'Customer subscription management is connected through a dedicated account/customer portal',
        'Improved repeat-purchase path for a snack brand with strong reorder potential',
        'Subscription logic supports bundles, flavor-based products, and promotional campaigns',
        'Storefront experience stays aligned with Shameless Snacks’ colorful, playful brand identity',
      ],
      techStack: [
        'Shopify',
        'Liquid',
        'JavaScript',
        'Shopify Cart API',
        'Subscription Integration',
        'Customer Portal',
        'Product Subscription Logic',
        'Subscribe & Save UX',
        'Custom Integrations',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/shameless-snacks/image-1.webp',
        alt: 'Shameless Snacks product collection',
      },
      {
        src: '/assets/images/project-details/shameless-snacks/image-2.webp',
        alt: 'Shameless Snacks gummy product detail',
      },
      {
        src: '/assets/images/project-details/shameless-snacks/image-3.webp',
        alt: 'Shameless Snacks flavor lineup',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://eatshameless.com/',
        openNewTab: true,
      },
    ],
    testimonial: shamelessSnacksTestimonial,
  },
];

export const PROJECT_SLUGS = PROJECTS.map((p) => p.slug);

export function getProjects(): Project[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getPrimaryLiveLink(
  links: ProjectLink[]
): ProjectLink | undefined {
  return (
    links.find((link) => link.label.toLowerCase().includes('live')) ?? links[0]
  );
}

export function formatLiveSiteHostname(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

/** For homepage overlay project cards */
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

/** For project listing page with detailed case study cards */
export function getProjectsForListCards(): Array<{
  slug: string;
  image: ProjectImage;
  title: string;
  projectType: string;
  result: string;
  technologies: string[];
  liveSite?: ProjectLink;
}> {
  return PROJECTS.map((p) => ({
    slug: `/project/${p.slug}`,
    image: p.cardImage,
    title: p.title,
    projectType: p.projectType,
    result: p.cardResult,
    technologies: p.technologies,
    liveSite: getPrimaryLiveLink(p.links),
  }));
}

/** Previous/next project for detail page */
export function getAdjacentProjects(slug: string): {
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index < 0) return { prev: null, next: null };
  const prev =
    index > 0
      ? {
          slug: `/project/${PROJECTS[index - 1].slug}`,
          title: PROJECTS[index - 1].title,
        }
      : null;
  const next =
    index < PROJECTS.length - 1 && index >= 0
      ? {
          slug: `/project/${PROJECTS[index + 1].slug}`,
          title: PROJECTS[index + 1].title,
        }
      : null;
  return { prev, next };
}
