import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { HeroSection } from '@/src/sections/hero/v3';
import { AboutIntro, AboutPrinciples } from '@/src/sections/about/site';
import { AboutTeam } from '@/src/sections/about/site/team';
import { HomeStats } from '@/src/sections/home/stats';
import { FinalCta } from '@/src/components/site/final-cta';

export const metadata = createPageMetadata({
  title: 'CanCod | About — Shopify Development Agency',
  description:
    'A Shopify team that writes the code and owns the outcome. Custom themes, apps, migrations, and integrations from Bogotá, remote-first.',
  path: '/about',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title={
          <>
            A Shopify team that writes the code{' '}
            <span className="text-brand-green">and</span> owns the outcome.
          </>
        }
        lede="We build, migrate, and optimize Shopify stores and apps. From custom themes to headless and Plus projects, we focus on commerce that converts and scales — and on being a partner you can reach."
        currentPath="/about"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
      />
      <AboutIntro />
      <AboutPrinciples />
      <HomeStats />
      <AboutTeam />
      <FinalCta
        title="Let's talk about your store."
        description="Tell us where you are and where you're headed. We'll recommend a scope and next steps."
        secondaryLabel="See our work"
        secondaryHref="/project"
        showEmail={false}
      />
      <HomeFooter />
    </>
  );
}
