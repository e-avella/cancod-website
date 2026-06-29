import { createPageMetadata } from '@/src/lib/seo/metadata';
import { HomePage } from '@/src/sections/home';

export const metadata = createPageMetadata({
  title: 'CanCod — Shopify Development Partner',
  description:
    'CanCod builds, migrates, and maintains Shopify themes, apps, and integrations for brands that need engineering they can rely on.',
  path: '/',
});

export default function Page() {
  return <HomePage />;
}
