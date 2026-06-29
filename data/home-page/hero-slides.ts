export interface HeroSlideMeta {
  label: string;
  value: string;
}

export interface HeroSlide {
  id: string;
  ariaLabel: string;
  eyebrow: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  lede: string;
  meta: HeroSlideMeta[];
  codeVariant: 'theme' | 'checkout' | 'functions' | 'integrations' | 'terminal';
}

export const homeHeroSlides: HeroSlide[] = [
  {
    id: 'theme',
    ariaLabel: '1 of 5: Theme development',
    eyebrow: 'Shopify development agency',
    titleBefore: 'We ship Shopify stores that ',
    titleHighlight: 'load fast and convert',
    titleAfter: '.',
    lede: 'CanCod builds, migrates, and maintains Shopify themes, apps, and integrations for brands that need engineering they can rely on.',
    meta: [
      { label: 'Plus & headless', value: 'Checkout extensibility' },
      { label: 'Avg. reply', value: '< 1 business day' },
      { label: 'Based in', value: 'Bogotá, remote-first' },
    ],
    codeVariant: 'theme',
  },
  {
    id: 'checkout',
    ariaLabel: '2 of 5: Apps and checkout',
    eyebrow: 'Custom app development',
    titleBefore: 'Custom apps and checkout, built on ',
    titleHighlight: "Shopify's own tools",
    titleAfter: '.',
    lede: 'Private apps, admin tools, and checkout UI extensions that extend your store with native components — no third-party bloat.',
    meta: [
      { label: 'Built with', value: 'Checkout UI extensions' },
      { label: 'Distribution', value: 'Custom & public apps' },
      { label: 'Stack', value: 'React + Remix' },
    ],
    codeVariant: 'checkout',
  },
  {
    id: 'functions',
    ariaLabel: '3 of 5: Shopify Plus',
    eyebrow: 'Shopify Plus',
    titleBefore: 'Bundles, discounts, and logic with ',
    titleHighlight: 'Shopify Functions',
    titleAfter: '.',
    lede: 'Server-side commerce logic that runs in milliseconds — custom discounts, cart transforms, and validation built for Plus.',
    meta: [
      { label: 'Runs in', value: '< 5ms server-side' },
      { label: 'Covers', value: 'Discounts & cart transforms' },
      { label: 'For', value: 'B2B & international' },
    ],
    codeVariant: 'functions',
  },
  {
    id: 'integrations',
    ariaLabel: '4 of 5: Custom integrations',
    eyebrow: 'Custom integrations',
    titleBefore: 'Connect Shopify to the systems ',
    titleHighlight: 'you already run',
    titleAfter: '.',
    lede: 'Real-time sync with your ERP, CRM, fulfillment, and inventory — webhooks and APIs that keep your data in one place.',
    meta: [
      { label: 'Triggers', value: 'Webhooks & GraphQL' },
      { label: 'Connects', value: 'ERP, CRM, 3PL' },
      { label: 'Sync', value: 'Real-time' },
    ],
    codeVariant: 'integrations',
  },
  {
    id: 'migration',
    ariaLabel: '5 of 5: Migration and launch',
    eyebrow: 'Migration & launch',
    titleBefore: 'Migrate to Shopify ',
    titleHighlight: 'without losing rankings',
    titleAfter: '.',
    lede: 'Full replatforming with catalog migration, SEO-safe redirects, and a tested launch — a clean cutover with no downtime.',
    meta: [
      { label: 'Redirects', value: '301, SEO-safe' },
      { label: 'Downtime', value: 'Zero' },
      { label: 'Launch', value: 'Tested & monitored' },
    ],
    codeVariant: 'terminal',
  },
];
