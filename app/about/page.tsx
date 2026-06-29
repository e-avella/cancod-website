import { createPageMetadata } from '@/src/lib/seo/metadata';
import { Footer } from '@/src/layout/footer/v2';
import { MainHeader } from '@/src/layout/header';
import { AboutSection } from '@/src/sections/about/v1';
import { CtaSection } from '@/src/sections/cta/v1';
import { HeroSection } from '@/src/sections/hero/v3';
import { StatisticsSection } from '@/src/sections/statistics/v1';
import { WorkprocessSection } from '@/src/sections/work-process/v1';

export const metadata = createPageMetadata({
  title: 'CanCod | About',
  description:
    'Meet CanCod — your Shopify full-stack development partner for stores, themes, apps, and integrations.',
  path: '/about',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="About Us"
        currentPath="/about"
        breadcrumbItems={[
          {
            label: 'Home',
            href: '/',
          },
          {
            label: 'About',
          },
        ]}
      />
      <AboutSection />
      <CtaSection />
      <StatisticsSection />
      <WorkprocessSection />
      <Footer />
    </>
  );
}
