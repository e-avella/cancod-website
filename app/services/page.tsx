import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { HeroSection } from '@/src/sections/hero/v3';
import { PageSection } from '@/src/components/site/page-section';
import { ServiceCards } from '@/src/components/site/service-cards';
import { EngagementModels } from '@/src/sections/services/site/engagement-models';
import { HomeProcess } from '@/src/sections/home/process';
import { FinalCta } from '@/src/components/site/final-cta';

export const metadata = createPageMetadata({
  title: 'CanCod | Shopify Services',
  description:
    'Shopify theme development, app development, store migration, integrations, Shopify Plus, and ongoing support.',
  path: '/services',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="Shopify services, end to end."
        lede="Design, build, migrate, integrate, and maintain. Choose a single engagement or combine them into a roadmap — every deliverable ships production-ready and documented."
        currentPath="/services"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
      />
      <PageSection className="pb-0 pt-[92px]">
        <ServiceCards showHeader={false} />
      </PageSection>
      <EngagementModels />
      <HomeProcess />
      <FinalCta
        className="pt-[92px]"
        title="Tell us what you're building."
        description="We'll recommend the right service, scope, and next steps — usually within one business day."
        showEmail={false}
      />
      <HomeFooter />
    </>
  );
}
