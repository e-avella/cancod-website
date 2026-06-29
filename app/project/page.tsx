import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { HeroSection } from '@/src/sections/hero/v3';
import { PageSection } from '@/src/components/site/page-section';
import { WorkCards } from '@/src/components/site/work-cards';
import { FinalCta } from '@/src/components/site/final-cta';

export const metadata = createPageMetadata({
  title: 'CanCod | Projects',
  description:
    'Shopify case studies and e-commerce projects: theme builds, app development, migrations, checkout UX, integrations, and performance optimization.',
  path: '/project',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="Shopify stores & apps we've shipped."
        lede="A selection of recent work. Each case study covers the problem, what we built, and the result."
        currentPath="/project"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Projects' },
        ]}
      />
      <PageSection className="pt-[92px]">
        <WorkCards showCta />
      </PageSection>
      <FinalCta
        title="Ready to become our next case study?"
        description="Tell us what you're building and we'll recommend scope and next steps."
        showEmail={false}
      />
      <HomeFooter />
    </>
  );
}
