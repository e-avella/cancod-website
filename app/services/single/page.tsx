import { redirect } from 'next/navigation';

/**
 * Legacy route: redirect to first Shopify service (theme-development).
 * Each service now has its own page at /services/[slug].
 */
export default function LegacyServiceSinglePage() {
  redirect('/services/theme-development');
}
