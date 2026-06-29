import { serviceSectionData } from '@/data/service-section/v1/service-list-page';
import { createPageMetadata } from '@/src/lib/seo/metadata';
import { Footer } from '@/src/layout/footer/v2';
import { MainHeader } from '@/src/layout/header';
import { HeroSection } from '@/src/sections/hero/v3';
import { ServiceSection } from '@/src/sections/service/v1';

export const metadata = createPageMetadata({
  title: 'CanCod | Services',
  description:
    'Shopify theme development, app development, store migration, integrations, Shopify Plus, and ongoing support.',
  path: '/services',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="Services"
        currentPath="/services"
        breadcrumbItems={[
          {
            label: 'Home',
            href: '/',
          },
          {
            label: 'Services',
          },
        ]}
      />
      <ServiceSection {...serviceSectionData} />
      <Footer />
    </>
  );
}
