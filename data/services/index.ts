/**
 * Central Shopify services data – used for cards, list page, and detail pages.
 */

export interface ServiceDetailHighlight {
  title: string;
  description: string;
}

export interface ShopifyService {
  slug: string;
  title: string;
  shortDescription: string;
  intro: string[];
  highlights: ServiceDetailHighlight[];
}

const SHOPIFY_SERVICES: ShopifyService[] = [
  {
    slug: 'theme-development',
    title: 'Shopify Theme Development',
    shortDescription:
      'Custom Liquid themes and Dawn-based storefronts. Responsive, fast, and tailored to your brand and conversion goals.',
    intro: [
      'We build custom Shopify themes that put your brand first and convert. From Dawn-based storefronts to fully custom Liquid themes, we focus on performance, accessibility, and a checkout experience that drives sales.',
      'Whether you need a new theme from scratch, a clone of your current design on Shopify, or ongoing theme updates, we deliver clean code and clear documentation so your team can manage content with confidence.',
    ],
    highlights: [
      {
        title: 'Custom Liquid & Dawn',
        description:
          'Themes built on Shopify’s best practices: semantic Liquid, Online Store 2.0 sections, and app blocks so you can extend without breaking the design.',
      },
      {
        title: 'Conversion-focused UX',
        description:
          'Layouts and components designed for clarity, trust, and checkout readiness. We optimize for mobile and core web vitals so your store stays fast.',
      },
      {
        title: 'Ongoing support',
        description:
          'Post-launch updates, new sections, and compatibility with new Shopify features. We keep your theme maintainable and up to date.',
      },
    ],
  },
  {
    slug: 'app-development',
    title: 'Shopify App Development',
    shortDescription:
      'Private and public apps: checkout extensions, admin apps, and API integrations. Built for Shopify’s ecosystem.',
    intro: [
      'We build Shopify apps that solve real merchant and operational problems. From private apps that power your own brand to public apps listed in the Shopify App Store, we use the latest APIs, extensions, and security practices.',
      'Our work includes checkout UI and validation extensions, admin apps for inventory and orders, and backend integrations with your existing systems. We handle hosting, updates, and compliance so you can focus on growth.',
    ],
    highlights: [
      {
        title: 'Checkout & storefront extensions',
        description:
          'Checkout UI and validation extensions, theme app extensions, and subscription or custom logic that runs where it matters—at checkout.',
      },
      {
        title: 'Admin & backend apps',
        description:
          'Apps that extend the Shopify admin, sync with ERPs or warehouses, and automate workflows using the Admin API and webhooks.',
      },
      {
        title: 'App Store readiness',
        description:
          'For public apps: review-ready code, Partner Dashboard setup, and documentation so you can list and scale with confidence.',
      },
    ],
  },
  {
    slug: 'store-setup-migration',
    title: 'Store Setup & Migration',
    shortDescription:
      'New store build-out, platform migration to Shopify, and launch support. We handle the technical heavy lifting.',
    intro: [
      'Getting onto Shopify—or rebuilding an existing store—doesn’t have to be chaotic. We handle setup, data migration, and launch so you can open for business on a solid foundation.',
      'We work with new brands, established businesses moving from WooCommerce or other platforms, and brands upgrading to Shopify Plus. You get a clean store, trained staff, and a clear handoff.',
    ],
    highlights: [
      {
        title: 'New store build-out',
        description:
          'Store setup, theme selection or custom build, basic automation, and payment and shipping configuration so you’re ready to sell.',
      },
      {
        title: 'Platform migration',
        description:
          'Product, order, and customer data moved safely from your current platform. Redirects, 301s, and SEO preserved where possible.',
      },
      {
        title: 'Launch support',
        description:
          'Pre-launch checks, soft launch options, and post-go-live monitoring so you can fix issues quickly and keep selling.',
      },
    ],
  },
  {
    slug: 'custom-integrations',
    title: 'Custom Integrations',
    shortDescription:
      'Connect your Shopify store to ERPs, CRMs, fulfillment, and marketing tools. Reliable sync and automation.',
    intro: [
      'Your store doesn’t run in isolation. We design and build integrations that connect Shopify to your ERP, CRM, fulfillment providers, and marketing platforms so data flows correctly and operations stay in sync.',
      'We use Shopify’s APIs, webhooks, and approved app patterns so integrations are maintainable and compliant. Whether it’s custom middleware or extending an existing app, we focus on reliability and clear error handling.',
    ],
    highlights: [
      {
        title: 'ERP & inventory sync',
        description:
          'Bidirectional sync for products, inventory, and orders so your back office and storefront stay aligned.',
      },
      {
        title: 'Fulfillment & shipping',
        description:
          'Connections to 3PLs, custom shipping logic, and label generation so orders move from sale to delivery smoothly.',
      },
      {
        title: 'Marketing & CRM',
        description:
          'Feeds and webhooks for email, ads, and CRM so you can segment, retarget, and report with accurate data.',
      },
    ],
  },
  {
    slug: 'shopify-plus',
    title: 'Shopify Plus',
    shortDescription:
      'Enterprise storefronts, headless builds, and custom checkout. Scale and flexibility on Plus.',
    intro: [
      'Shopify Plus gives you more control over checkout, scripts, and multi-store setups. We help you use it: custom storefronts, headless builds, and integrations that match your scale and compliance needs.',
      'We work with brands and agencies on launch, replatforms, and ongoing development. From theme and app work to Flow and Launchpad, we keep your Plus store fast, secure, and ready to grow.',
    ],
    highlights: [
      {
        title: 'Custom checkout & scripts',
        description:
          'Checkout.liquid and Script Editor used for custom logic, offers, and compliance without leaving Shopify’s secure environment.',
      },
      {
        title: 'Headless & custom storefronts',
        description:
          'Storefront API–driven storefronts and PWAs so you can use your preferred front-end stack while keeping Shopify as the commerce engine.',
      },
      {
        title: 'Multi-store & markets',
        description:
          'Setup and automation for multiple stores, markets, and locales so international and B2B expansion stays manageable.',
      },
    ],
  },
  {
    slug: 'ongoing-support',
    title: 'Ongoing Support & Maintenance',
    shortDescription:
      'Theme and app updates, bug fixes, and small feature work. A steady partner for your Shopify stack.',
    intro: [
      'Launch is just the start. We offer ongoing support so your theme, apps, and integrations stay updated, secure, and aligned with new Shopify features and your changing needs.',
      'Support can include theme and app updates, bug fixes, performance checks, and small feature work. We work in clear sprints or on retainer so you have predictable capacity and no surprise scope.',
    ],
    highlights: [
      {
        title: 'Theme & app updates',
        description:
          'Compatibility with new Shopify versions, dependency updates, and small UX or feature improvements.',
      },
      {
        title: 'Bug fixes & monitoring',
        description:
          'Quick triage and fixes for store and checkout issues, plus optional monitoring and alerting so problems are caught early.',
      },
      {
        title: 'Documentation & handoff',
        description:
          'Clear docs and handoff so your team can manage content and basic changes; we stay available for the technical work.',
      },
    ],
  },
];

export const SHOPIFY_SERVICE_SLUGS = SHOPIFY_SERVICES.map((s) => s.slug);

export function getShopifyServices(): ShopifyService[] {
  return SHOPIFY_SERVICES;
}

export function getShopifyServiceBySlug(slug: string): ShopifyService | undefined {
  return SHOPIFY_SERVICES.find((s) => s.slug === slug);
}

export function getShopifyServiceLinks(): { label: string; href: string }[] {
  return SHOPIFY_SERVICES.map((s) => ({
    label: s.title,
    href: `/services/${s.slug}`,
  }));
}
