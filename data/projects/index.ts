/**
 * Central projects/portfolio data – used for cards (home, project list) and detail pages.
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
  },
  {
    slug: 'kremmester',
    title: 'Krem Mester',
    shortDescription: 'Shopify theme for kremmester store',
    projectType: 'Shopify Plus & B2B Storefront Development',
    cardResult:
      'B2B catalog, headless storefront components, and ERP sync for wholesale and DTC operations.',
    technologies: [
      'Shopify Plus',
      'Storefront API',
      'B2B on Shopify',
      'ERP Integration',
    ],
    cardImage: {
      src: '/assets/images/project/3.webp',
      alt: 'Krem Mester Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'Krem Mester',
        industry: 'Skincare & body care e-commerce (Hungary)',
        year: '2024',
        serviceCategory: 'Shopify Plus, B2B, Integrations, Theme Development',
      },
      challenge: [
        'Krem Mester operates a large skincare and body care catalog with functional creams, sun care, hair care, and gift sets. They needed a Shopify Plus storefront that could serve both direct consumers and B2B buyers with different pricing and catalog rules.',
        'Product and inventory data had to stay synchronized with their back-office ERP, and the storefront needed to handle a high SKU count with clear category navigation in Hungarian.',
      ],
      solution: [
        'CanCod delivered a Shopify Plus storefront with B2B catalog capabilities, custom Liquid theme work, and ERP integration for products, inventory, and orders.',
        'Where needed, Storefront API components were used to support flexible merchandising and performance-sensitive catalog browsing.',
      ],
      technicalWork: [
        'Custom Liquid theme with category-driven navigation for creams, sun care, hair care, and bundles',
        'Shopify Plus B2B setup with company accounts, price lists, and catalog visibility rules',
        'Bidirectional ERP sync for products, inventory levels, and order export',
        'Storefront API integration for selected high-traffic catalog views',
        'Performance tuning for image-heavy product grids and mobile browsing',
        'Webhook handlers with retry logic for order and inventory events',
      ],
      results: [
        'Single Shopify storefront serves both DTC shoppers and B2B buyers with separate catalog rules',
        'Inventory and product data stay aligned between Shopify and the ERP back office',
        'Reduced manual order re-entry through automated order sync',
        'Improved category discovery for a large SKU catalog on mobile and desktop',
        'Scalable architecture ready for new product lines and seasonal campaigns',
      ],
      techStack: [
        'Shopify Plus',
        'Liquid',
        'Storefront API',
        'B2B on Shopify',
        'Admin API',
        'Webhooks',
        'Node.js',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/3/image-1.webp',
        alt: 'Krem Mester homepage on Shopify',
      },
      {
        src: '/assets/images/project-details/3/image-2.webp',
        alt: 'Krem Mester product category page',
      },
      {
        src: '/assets/images/project-details/3/image-3.webp',
        alt: 'Krem Mester product detail page',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://kremmester.hu/',
        openNewTab: true,
      },
    ],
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
  },
  {
    slug: 'indeecollection',
    title: 'Indee Collection',
    shortDescription: 'Platform move to Shopify',
    projectType: 'Platform Migration & Theme Development',
    cardResult:
      'Complete platform migration to Shopify with SEO-preserving redirects and a new conversion-ready theme.',
    technologies: ['Shopify', 'Liquid', 'Data Migration', '301 Redirects'],
    cardImage: {
      src: '/assets/images/project/4.webp',
      alt: 'Indee Collection Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'Indee Collection',
        industry: 'Women’s & girls’ ready-to-wear fashion',
        year: '2025',
        serviceCategory: 'Platform Migration, Theme Development, SEO',
      },
      challenge: [
        'Indee Collection needed to move from their previous e-commerce platform to Shopify without losing organic search visibility or disrupting seasonal collection launches.',
        'The brand required a new theme that reflected their ready-to-wear positioning—knitwear, denim, tops, and outlet collections—with strong mobile merchandising for lookbook-style campaigns.',
      ],
      solution: [
        'CanCod managed the full migration: product and catalog mapping, customer data transfer where applicable, 301 redirect planning, and a custom Shopify theme built for Indee’s collection structure.',
        'Launch was coordinated to minimize downtime during a high-traffic collection period.',
      ],
      technicalWork: [
        'Product, variant, collection, and media migration with validation scripts',
        '301 redirect map from legacy URLs to Shopify routes',
        'Custom Liquid theme with collection templates for seasonal and outlet merchandising',
        'Markets and currency configuration for Benelux and international shipping',
        'Pre-launch QA across checkout, payments, and mobile collection pages',
        'Post-launch monitoring for broken links and catalog sync issues',
      ],
      results: [
        'Store relaunched on Shopify with preserved URL structure for core collection and product pages',
        'Organic traffic protected through redirect mapping and SEO-safe migration practices',
        'New theme supports seasonal campaigns, outlet collections, and mobile-first browsing',
        'Reduced platform maintenance overhead by consolidating on Shopify admin workflows',
        'Faster collection page updates for marketing launches without developer bottlenecks',
      ],
      techStack: [
        'Shopify',
        'Liquid',
        'Matrixify / CSV import',
        '301 Redirects',
        'Shopify Markets',
        'JavaScript',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/4/image-1.webp',
        alt: 'Indee Collection homepage on Shopify',
      },
      {
        src: '/assets/images/project-details/4/image-2.webp',
        alt: 'Indee Collection product collection page',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://indeecollection.com/',
        openNewTab: true,
      },
    ],
  },
  {
    slug: 'shopsante',
    title: 'Shopsante',
    shortDescription: 'Real-time stock and reporting',
    projectType: 'Shopify App Development & Inventory Integration',
    cardResult:
      'Private inventory management app with reporting and real-time stock workflows for purchasing teams.',
    technologies: ['Admin API', 'Node.js', 'Webhooks', 'Polaris'],
    cardImage: {
      src: '/assets/images/project/5.webp',
      alt: 'Shopsante Shopify admin app',
    },
    caseStudy: {
      overview: {
        client: 'Shopsante',
        industry: 'Health & wellness retail (Canada)',
        year: '2025',
        serviceCategory: 'Shopify App Development, Inventory Integration',
      },
      challenge: [
        'Shopsante’s purchasing and operations teams needed real-time visibility into inventory levels and custom reporting that Shopify’s default admin views could not provide.',
        'Stock updates from multiple workflows had to stay accurate without manual spreadsheet reconciliation.',
      ],
      solution: [
        'CanCod built a private Shopify app with an embedded admin interface for inventory management, stock alerts, and exportable purchasing reports.',
        'Webhooks and Admin API sync keep inventory data current as orders and adjustments occur.',
      ],
      technicalWork: [
        'Private app scaffold with OAuth, hosting, and deployment pipeline',
        'Embedded admin UI with Polaris for inventory views and filters',
        'Admin API integration for products, variants, and inventory levels',
        'Webhook listeners for order create, fulfillment, and inventory adjustment events',
        'Custom reporting exports for purchasing and forecasting workflows',
        'Error logging and retry queues for failed sync operations',
      ],
      results: [
        'Operations team views live inventory from a single admin dashboard inside Shopify',
        'Custom reports replace manual spreadsheet exports for purchasing decisions',
        'Webhook-driven updates reduce lag between sales and stock visibility',
        'Fewer out-of-stock surprises through alert thresholds on key SKUs',
        'Maintainable app architecture for future reporting and workflow extensions',
      ],
      techStack: [
        'Shopify Admin API',
        'GraphQL',
        'Webhooks',
        'Node.js',
        'React',
        'Polaris',
        'PostgreSQL',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/5/image-1.webp',
        alt: 'Shopsante inventory dashboard in Shopify admin',
      },
      {
        src: '/assets/images/project-details/5/image-2.webp',
        alt: 'Shopsante inventory reporting view',
      },
      {
        src: '/assets/images/project-details/5/image-3.webp',
        alt: 'Shopsante stock management interface',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://shopsante.ca/',
        openNewTab: true,
      },
    ],
  },
  {
    slug: 'bio-barat',
    title: 'Bio-Barát',
    shortDescription: 'Custom theme development for Bio-Barát',
    projectType: 'Shopify Theme Development & Discount Logic',
    cardResult:
      'Custom theme build and advanced discount rules for a growing specialty food retail brand.',
    technologies: [
      'Liquid',
      'Shopify Functions',
      'Theme Customization',
      'Online Store 2.0',
    ],
    cardImage: {
      src: '/assets/images/project/6.webp',
      alt: 'Bio-Barát Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'Bio-Barát',
        industry: 'Organic & specialty food retail (Hungary)',
        year: '2025',
        serviceCategory: 'Theme Development, Discount Logic, Shopify Functions',
      },
      challenge: [
        'Bio-Barát grew from a local health food shop into a nationwide online retailer with a large catalog spanning foods, supplements, beauty, and aromatherapy. Their theme needed to support complex category navigation and frequent promotional campaigns.',
        'Standard Shopify discount settings could not handle the combination of automatic rules, product-specific offers, and customer eligibility logic the merchant required.',
      ],
      solution: [
        'CanCod delivered a custom Shopify theme aligned with Bio-Barát’s catalog structure and implemented advanced discount logic using Shopify Functions and theme-level offer display.',
        'Product, cart, and collection pages now surface applicable promotions clearly so customers understand savings before checkout.',
      ],
      technicalWork: [
        'Custom Liquid theme with category templates for foods, supplements, beauty, and recipes',
        'Shopify Functions for cart and checkout discount logic with custom eligibility rules',
        'Theme updates to display active promotions on product, collection, and cart pages',
        'Online Store 2.0 sections for featured products, campaigns, and seasonal collections',
        'Performance optimization for image-heavy catalog pages',
        'Documentation for the merchant team on managing promotions and theme sections',
      ],
      results: [
        'Storefront supports a large multi-category catalog without cluttered navigation',
        'Automatic and code-based discounts apply correctly at cart and checkout',
        'Customers see relevant offers on product pages before reaching checkout',
        'Marketing team can launch seasonal campaigns using reusable theme sections',
        'Discount logic is maintainable through Shopify Functions instead of fragile scripts',
      ],
      techStack: [
        'Shopify',
        'Liquid',
        'Shopify Functions',
        'JavaScript',
        'Online Store 2.0',
        'Admin API',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/6/image-2.webp',
        alt: 'Bio-Barát homepage on Shopify',
      },
      {
        src: '/assets/images/project-details/6/image-1.webp',
        alt: 'Bio-Barát product category page',
      },
      {
        src: '/assets/images/project-details/6/image-3.webp',
        alt: 'Bio-Barát product detail with promotion display',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://bio-barat.hu/',
        openNewTab: true,
      },
    ],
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
  },
  {
    slug: 'snuzone',
    title: 'SNUZONE',
    shortDescription: 'Speed improvements and conversion rate optimization',
    projectType: 'Performance Optimization & CRO',
    cardResult:
      'Core Web Vitals improvements and conversion-focused updates across product and collection pages.',
    technologies: ['Liquid', 'Theme Optimization', 'Analytics', 'CRO'],
    cardImage: {
      src: '/assets/images/project/8.webp',
      alt: 'SNUZONE Shopify storefront',
    },
    caseStudy: {
      overview: {
        client: 'SNUZONE',
        industry: 'Tanning products e-commerce',
        year: '2025',
        serviceCategory: 'Performance Optimization, CRO, Theme Updates',
      },
      challenge: [
        'SNUZONE’s Shopify theme was loading slowly on mobile, with heavy images and render-blocking assets hurting Core Web Vitals scores and product page engagement.',
        'Product and collection layouts were not optimized for add-to-cart flow, and analytics tracking did not give the team clear insight into where shoppers dropped off.',
      ],
      solution: [
        'CanCod audited the theme for performance bottlenecks, implemented lazy loading and asset optimization, and refined product and collection templates for conversion.',
        'Analytics event tracking was improved so the team could measure add-to-cart and checkout start rates after each change.',
      ],
      technicalWork: [
        'Core Web Vitals audit: LCP, CLS, and INP analysis across key templates',
        'Image lazy-loading, responsive srcsets, and compression for product galleries',
        'JavaScript deferral and removal of unused theme scripts',
        'Product and collection page layout updates to improve add-to-cart visibility',
        'Cart drawer and mobile UX refinements',
        'Enhanced analytics tracking for product views, add-to-cart, and checkout starts',
      ],
      results: [
        'Measurable improvement in Largest Contentful Paint on mobile product pages after asset optimization',
        'Reduced layout shift on collection grids through reserved image dimensions',
        'Clearer add-to-cart paths on mobile product templates',
        'Analytics events give the team visibility into funnel drop-off points',
        'Theme codebase is leaner and easier to maintain for future CRO iterations',
      ],
      techStack: [
        'Shopify',
        'Liquid',
        'JavaScript',
        'Google Analytics / GTM',
        'Theme Check',
        'Core Web Vitals',
      ],
    },
    images: [
      {
        src: '/assets/images/project-details/8/image-1.webp',
        alt: 'SNUZONE homepage after performance optimization',
      },
      {
        src: '/assets/images/project-details/8/image-2.webp',
        alt: 'SNUZONE mobile product page',
      },
      {
        src: '/assets/images/project-details/8/image-3.webp',
        alt: 'SNUZONE collection page layout',
      },
    ],
    links: [
      {
        label: 'View live site',
        href: 'https://snuzone.com/',
        openNewTab: true,
      },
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
}> {
  return PROJECTS.map((p) => ({
    slug: `/project/${p.slug}`,
    image: p.cardImage,
    title: p.title,
    projectType: p.projectType,
    result: p.cardResult,
    technologies: p.technologies,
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
