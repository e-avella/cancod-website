/**
 * Central Shopify services data – used for cards, list page, and detail pages.
 */

export interface ServiceRelatedProject {
  slug: string;
  title: string;
  description: string;
}

export interface ServiceCta {
  label: string;
  href: string;
}

export interface ShopifyService {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string[];
  clientProblems: string[];
  deliverables: string[];
  technologyStack: string[];
  typicalTimeline: string;
  relatedProjects: ServiceRelatedProject[];
  cta: ServiceCta;
}

const DEFAULT_CTA: ServiceCta = {
  label: 'Book a Shopify Consultation',
  href: '/contact',
};

const SHOPIFY_SERVICES: ShopifyService[] = [
  {
    slug: 'theme-development',
    title: 'Shopify Theme Development',
    shortDescription:
      'Custom Liquid and Dawn-based themes built for speed, mobile UX, SEO, and conversion.',
    overview: [
      'We design and build Shopify themes that reflect your brand and drive sales. From Dawn-based storefronts to fully custom Liquid themes, every layout is structured for performance, accessibility, and easy content management.',
      'Whether you are launching a new brand, replatforming to Shopify, or replacing an outdated theme, we deliver production-ready code, reusable sections, and documentation your team can work with after launch.',
    ],
    clientProblems: [
      'The current theme is slow on mobile and hurting conversion rates.',
      'Product and collection pages do not match the brand or merchandising strategy.',
      'Marketing teams cannot update landing pages without developer help.',
      'Core Web Vitals scores are poor and affecting SEO visibility.',
      'The theme breaks when new apps or Shopify features are added.',
    ],
    deliverables: [
      'Custom Liquid theme or Dawn-based build tailored to your brand guidelines.',
      'Online Store 2.0 sections, app blocks, and reusable templates for campaigns.',
      'Mobile-first product, collection, cart, and content page layouts.',
      'Performance optimization for images, scripts, and critical rendering path.',
      'SEO-ready structure: semantic markup, meta templates, and schema where applicable.',
      'Theme documentation and a handoff session for your internal team.',
      'Post-launch bug fixes and compatibility updates during the warranty period.',
    ],
    technologyStack: [
      'Liquid',
      'Dawn / Online Store 2.0',
      'JavaScript',
      'CSS / Tailwind (where applicable)',
      'Shopify CLI',
      'Theme Check',
      'Git / GitHub',
    ],
    typicalTimeline:
      'A custom theme from discovery to launch typically takes 6–10 weeks depending on page count, design complexity, and integration requirements. Smaller Dawn customizations or section builds can ship in 3–5 weeks.',
    relatedProjects: [
      {
        slug: 'humancentric',
        title: 'HUMANCENTRIC',
        description:
          'Custom Shopify Plus theme with checkout UX improvements and performance optimization.',
      },
      {
        slug: 'safishing',
        title: 'Safishing',
        description:
          'Theme integration for PDP bundles, subscription checkout, and mobile product pages.',
      },
      {
        slug: 'roquebrun',
        title: 'ROQUEBRUN TAN',
        description:
          'Storefront updates alongside marketplace and vendor integration work.',
      },
    ],
    cta: DEFAULT_CTA,
  },
  {
    slug: 'app-development',
    title: 'Shopify App Development',
    shortDescription:
      'Private apps, admin tools, checkout extensions, webhooks, and API integrations built around your business workflow.',
    overview: [
      'We build Shopify apps that solve operational problems—not generic boilerplate. From private apps that power a single brand to public apps prepared for the Shopify App Store, we use Shopify’s latest extension and API surfaces so your logic runs where it matters.',
      'Checkout customization is a core strength. We implement checkout UI extensions, Shopify Functions, web pixel extensions, and payment extensions alongside admin apps, webhook handlers, and backend services that keep your store connected to the rest of your business.',
    ],
    clientProblems: [
      'Checkout needs custom fields, validation, or upsells that the native flow cannot support.',
      'Operations teams manually sync orders, inventory, or customer data between systems.',
      'Discount, shipping, or payment rules are too complex for Shopify’s default settings.',
      'A third-party app almost works but creates friction, cost, or data gaps.',
      'You need a private app or extension without exposing logic to a public marketplace.',
    ],
    deliverables: [
      'Checkout UI extensions for custom fields, upsells, trust messaging, and post-purchase flows.',
      'Shopify Functions for cart, checkout, discount, delivery, and payment customization.',
      'Web pixel extensions for server-side and client-side analytics and conversion tracking.',
      'Payment extensions and custom payment app integrations where supported.',
      'Admin apps and embedded UI for inventory, orders, fulfillment, and internal workflows.',
      'Webhook listeners, background jobs, and retry logic for reliable event processing.',
      'Admin API and GraphQL integrations for products, customers, orders, and metafields.',
      'App hosting, environment setup, deployment pipeline, and security review.',
      'Documentation, monitoring setup, and App Store submission support for public apps.',
    ],
    technologyStack: [
      'Shopify CLI',
      'Remix / Node.js',
      'Checkout UI Extensions',
      'Shopify Functions (Rust / JavaScript)',
      'Web Pixels',
      'Payment Extensions',
      'Admin GraphQL API',
      'Webhooks',
      'Polaris',
      'PostgreSQL / Redis',
    ],
    typicalTimeline:
      'A focused checkout extension or admin tool typically ships in 4–8 weeks. Multi-surface apps with Functions, UI extensions, and backend sync usually take 8–14 weeks depending on scope, third-party APIs, and compliance requirements.',
    relatedProjects: [
      {
        slug: 'safishing',
        title: 'Safishing',
        description:
          'Subscription checkout integration, recurring order logic, and admin dashboard tooling.',
      },
      {
        slug: 'roquebrun',
        title: 'ROQUEBRUN TAN',
        description:
          'Marketplace and vendor order routing with multi-channel inventory synchronization.',
      },
      {
        slug: 'humancentric',
        title: 'HUMANCENTRIC',
        description:
          'Checkout UI extensions and custom storefront logic on Shopify Plus.',
      },
    ],
    cta: DEFAULT_CTA,
  },
  {
    slug: 'store-setup-migration',
    title: 'Store Setup & Migration',
    shortDescription:
      'Complete Shopify setup, product/catalog migration, redirects, launch QA, and post-launch support.',
    overview: [
      'Moving to Shopify—or rebuilding an existing store—should not disrupt sales or SEO. We handle store configuration, catalog migration, redirect mapping, and launch QA so you open on a stable, merchant-ready foundation.',
      'We work with new brands, businesses migrating from WooCommerce, Magento, BigCommerce, and custom platforms, and existing Shopify merchants replatforming or consolidating stores. You get a clear migration plan, trained staff, and post-launch support during the critical first weeks.',
    ],
    clientProblems: [
      'Product, customer, or order data must move from another platform without loss or duplication.',
      'SEO rankings and indexed URLs are at risk during a platform switch.',
      'The team lacks bandwidth to configure payments, shipping, taxes, and markets correctly.',
      'Launch deadlines are fixed and there is no room for last-minute technical surprises.',
      'Multiple sales channels or storefronts need to be unified under one Shopify setup.',
    ],
    deliverables: [
      'Shopify store configuration: payments, shipping zones, taxes, markets, and domains.',
      'Product and catalog migration including variants, metafields, collections, and media.',
      'Customer and order history migration where supported and required for continuity.',
      '301 redirect map and SEO preservation plan for legacy URLs.',
      'Theme selection or custom build, navigation structure, and essential page templates.',
      'App selection and configuration for reviews, search, email, and fulfillment.',
      'Pre-launch QA checklist: checkout, inventory, emails, analytics, and mobile testing.',
      'Soft launch support, go-live monitoring, and a post-launch fix window.',
      'Staff training and handoff documentation for day-to-day store management.',
    ],
    technologyStack: [
      'Shopify Admin',
      'Matrixify / CSV import tools',
      'Shopify Migration APIs',
      'Google Search Console',
      'Redirect tools',
      'Liquid / Theme setup',
      'Shopify Markets',
      'Shopify Flow',
    ],
    typicalTimeline:
      'New store setup without migration typically takes 3–6 weeks. Platform migrations range from 6–12 weeks depending on catalog size, data quality, custom integrations, and the number of markets or languages involved.',
    relatedProjects: [
      {
        slug: 'humancentric',
        title: 'HUMANCENTRIC',
        description:
          'Shopify Plus storefront build with markets, theme sections, and launch QA.',
      },
      {
        slug: 'safishing',
        title: 'Safishing',
        description:
          'Checkout and PDP rollout with subscription flows and pre-launch testing.',
      },
      {
        slug: 'roquebrun',
        title: 'ROQUEBRUN TAN',
        description:
          'Shopify store setup integrated with marketplace and vendor sync workflows.',
      },
    ],
    cta: DEFAULT_CTA,
  },
  {
    slug: 'custom-integrations',
    title: 'Custom Integrations',
    shortDescription:
      'Connect Shopify with ERP, CRM, fulfillment, inventory, analytics, and marketing platforms.',
    overview: [
      'Your Shopify store is one part of a larger operation. We design and build integrations that keep products, inventory, orders, and customer data synchronized between Shopify and your ERP, CRM, 3PL, and marketing stack.',
      'Integrations are built for reliability: idempotent webhook handling, error queues, logging, and alerting so failures are visible before they affect customers. Whether you need middleware, a private app, or an extension of an existing connector, we focus on maintainable architecture and clear ownership.',
    ],
    clientProblems: [
      'Inventory counts in Shopify do not match the warehouse or ERP system.',
      'Orders require manual re-entry into fulfillment, accounting, or CRM tools.',
      'Marketing platforms receive incomplete or stale product and customer data.',
      'Existing integration scripts break silently and cause fulfillment delays.',
      'Multiple vendors and sales channels need a single source of truth for stock and pricing.',
    ],
    deliverables: [
      'Integration architecture document mapping data flows, systems, and failure modes.',
      'Bidirectional or event-driven sync for products, inventory, orders, and customers.',
      'Webhook processors with retry logic, dead-letter queues, and admin alerting.',
      'ERP connectors for NetSuite, SAP, Microsoft Dynamics, and custom back-office systems.',
      'CRM and marketing feeds for Klaviyo, HubSpot, Salesforce, and ad platforms.',
      '3PL and fulfillment integrations for shipping labels, tracking, and returns.',
      'Middleware or serverless services for transformation, validation, and scheduling.',
      'Monitoring dashboards, runbooks, and documentation for your operations team.',
    ],
    technologyStack: [
      'Shopify Admin API',
      'GraphQL / REST',
      'Webhooks',
      'Node.js / Python',
      'AWS / GCP / Azure',
      'Message queues (SQS, Pub/Sub)',
      'PostgreSQL / Redis',
      'OAuth & API security',
    ],
    typicalTimeline:
      'A single-system integration (e.g., Shopify ↔ ERP for orders and inventory) typically takes 6–10 weeks including discovery, staging tests, and production rollout. Multi-system integrations with custom middleware may take 10–16 weeks.',
    relatedProjects: [
      {
        slug: 'roquebrun',
        title: 'ROQUEBRUN TAN',
        description:
          'Marketplace and vendor order routing with multi-channel inventory synchronization.',
      },
      {
        slug: 'safishing',
        title: 'Safishing',
        description:
          'Webhook processing and Admin API workflows for subscription and bundle logic.',
      },
      {
        slug: 'humancentric',
        title: 'HUMANCENTRIC',
        description:
          'Shopify Markets and checkout integrations for a multi-region storefront.',
      },
    ],
    cta: DEFAULT_CTA,
  },
  {
    slug: 'shopify-plus',
    title: 'Shopify Plus Development',
    shortDescription:
      'Checkout extensibility, Shopify Functions, B2B, international commerce, and scalable storefront architecture.',
    overview: [
      'Shopify Plus unlocks checkout extensibility, B2B commerce, multi-store management, and higher API limits—but only if your architecture is built to use them. We help enterprise and high-growth brands implement Plus features without sacrificing performance or maintainability.',
      'Shopify Functions are central to how we customize backend logic on Plus. Functions run server-side at checkout to control discounts, cart and checkout validation, delivery options, and payment customization—replacing legacy Script Editor approaches with a supported, scalable model. Combined with checkout UI extensions, headless storefronts, and B2B catalogs, we build Plus implementations that scale with your business.',
    ],
    clientProblems: [
      'Legacy checkout scripts are deprecated or too fragile to maintain.',
      'Complex discount, shipping, or payment rules cannot be handled with standard settings.',
      'B2B buyers need custom pricing, net terms, and catalog visibility that DTC setups lack.',
      'International expansion requires markets, duties, and localized checkout experiences.',
      'The brand wants a headless or hybrid storefront while keeping Shopify as the commerce engine.',
    ],
    deliverables: [
      'Shopify Functions for discount logic, cart transforms, checkout validation, delivery customization, and payment customization.',
      'Checkout UI extensions and post-purchase flows on Shopify’s extensible checkout.',
      'B2B storefront setup: company accounts, catalogs, price lists, and payment terms.',
      'Shopify Markets configuration for multi-currency, multi-language, and duties/taxes.',
      'Headless or hybrid storefronts using Hydrogen, Next.js, or custom front-ends with the Storefront API.',
      'Multi-store and expansion store architecture with shared inventory and reporting.',
      'Shopify Flow automations, Launchpad campaigns, and Plus-specific operational tooling.',
      'Performance, security, and compliance review for high-volume checkout traffic.',
      'Documentation and training for internal teams managing Plus features post-launch.',
    ],
    technologyStack: [
      'Shopify Plus',
      'Shopify Functions (Rust / JavaScript)',
      'Checkout Extensibility',
      'Checkout UI Extensions',
      'Storefront API',
      'Hydrogen / Remix',
      'B2B on Shopify',
      'Shopify Markets',
      'Shopify Flow',
      'Launchpad',
    ],
    typicalTimeline:
      'Checkout Functions and UI extension projects typically run 6–10 weeks. Full Plus launches with B2B, markets, and headless storefront components range from 10–20 weeks depending on integration depth and the number of regions or storefronts.',
    relatedProjects: [
      {
        slug: 'humancentric',
        title: 'HUMANCENTRIC',
        description:
          'Shopify Plus launch with custom theme, checkout extensions, and conversion-focused UX.',
      },
      {
        slug: 'safishing',
        title: 'Safishing',
        description:
          'Plus checkout customization for subscriptions and recurring order workflows.',
      },
      {
        slug: 'roquebrun',
        title: 'ROQUEBRUN TAN',
        description:
          'Multi-channel commerce architecture with Shopify as the central order hub.',
      },
    ],
    cta: DEFAULT_CTA,
  },
  {
    slug: 'ongoing-support',
    title: 'Ongoing Support',
    shortDescription:
      'Theme updates, bug fixes, CRO improvements, app maintenance, and monthly technical support.',
    overview: [
      'Launch is the beginning, not the end. We provide ongoing Shopify support so your theme, apps, and integrations stay updated, secure, and aligned with new platform features and your evolving business needs.',
      'Support engagements are structured for predictability: clear response times, monthly capacity, and a single team that already knows your stack. From emergency fixes to planned CRO improvements, you get reliable technical execution without hiring a full in-house team.',
    ],
    clientProblems: [
      'Shopify platform updates break theme sections, apps, or custom checkout logic.',
      'There is no dedicated developer when something fails during a sale or campaign.',
      'Small improvements pile up because the internal team lacks Shopify expertise or time.',
      'App subscriptions accumulate but nobody maintains or audits the integration layer.',
      'Conversion metrics plateau and no one is available to test and ship UX improvements.',
    ],
    deliverables: [
      'Monthly retainer with defined hours for bug fixes, updates, and small feature work.',
      'Theme maintenance: Shopify version compatibility, section fixes, and new OS 2.0 features.',
      'App and integration monitoring, dependency updates, and webhook health checks.',
      'CRO improvements: product page tests, cart UX tweaks, and checkout friction reduction.',
      'Performance audits and Core Web Vitals optimization on a recurring schedule.',
      'Priority response for production issues during business hours (SLA defined per plan).',
      'Monthly status report covering work completed, open items, and recommended next steps.',
      'Quarterly roadmap review to align technical work with marketing and sales goals.',
    ],
    technologyStack: [
      'Liquid / Theme code',
      'Shopify CLI',
      'Shopify Functions & Extensions',
      'Admin API / Webhooks',
      'Git / CI/CD',
      'Analytics & heatmaps',
      'Monitoring & alerting',
    ],
    typicalTimeline:
      'Support retainers start with a 1–2 week onboarding period to audit your stack and document known issues. Ongoing engagements run month-to-month or on an annual plan with a defined monthly hour allocation and response SLA.',
    relatedProjects: [
      {
        slug: 'humancentric',
        title: 'HUMANCENTRIC',
        description:
          'Continued theme, app, and checkout support after the Plus store launch.',
      },
      {
        slug: 'safishing',
        title: 'Safishing',
        description:
          'Ongoing subscription, bundle, and checkout maintenance after launch.',
      },
      {
        slug: 'roquebrun',
        title: 'ROQUEBRUN TAN',
        description:
          'Integration monitoring and sync health support across sales channels.',
      },
    ],
    cta: DEFAULT_CTA,
  },
];

export const SHOPIFY_SERVICE_SLUGS = SHOPIFY_SERVICES.map((s) => s.slug);

export function getShopifyServices(): ShopifyService[] {
  return SHOPIFY_SERVICES;
}

export function getShopifyServiceBySlug(
  slug: string
): ShopifyService | undefined {
  return SHOPIFY_SERVICES.find((s) => s.slug === slug);
}

export function getShopifyServiceLinks(): { label: string; href: string }[] {
  return SHOPIFY_SERVICES.map((s) => ({
    label: s.title,
    href: `/services/${s.slug}`,
  }));
}
