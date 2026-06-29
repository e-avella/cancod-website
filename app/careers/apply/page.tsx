import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { HeroSection } from '@/src/sections/hero/v3';
import { ApplyPageSection } from '@/src/sections/careers/site/apply-section';

export const metadata = createPageMetadata({
  title: 'CanCod | Apply',
  description:
    'Apply to join CanCod. Tell us about yourself and the role you’re after — we read every application and reply either way.',
  path: '/careers/apply',
});

export default function Page() {
  return (
    <>
      <MainHeader />
      <HeroSection
        title="Apply to join CanCod."
        lede="Tell us about yourself and the role you’re after. We read every application and reply either way — usually within a week."
        currentPath="/careers/apply"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Careers', href: '/careers' },
          { label: 'Apply' },
        ]}
      />
      <ApplyPageSection />
      <HomeFooter />
    </>
  );
}
