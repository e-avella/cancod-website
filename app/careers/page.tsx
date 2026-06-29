import { generalApplicationHref } from '@/data/careers';
import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { FinalCta } from '@/src/components/site/final-cta';
import { HeroSection } from '@/src/sections/hero/v3';
import {
  CareersHiringProcess,
  CareersPerks,
  CareersRoles,
  CareersWhy,
} from '@/src/sections/careers/site';

export const metadata = createPageMetadata({
  title: 'CanCod | Careers',
  description:
    'Join a remote-first Shopify development agency. Open roles in engineering, design, QA, and client success — build stores that real customers use every day.',
  path: '/careers',
});

export default function Page() {
  return (
    <>
      <MainHeader />
      <HeroSection
        title="Build Shopify with a team that ships."
        lede="We’re a remote-first Shopify development agency that values clean code, real ownership, and shipping work we’re proud of. If that sounds like you, let’s talk."
        currentPath="/careers"
        breadcrumbItems={[{ label: 'Home', href: '/' }, { label: 'Careers' }]}
      />
      <CareersWhy />
      <CareersRoles />
      <CareersPerks />
      <CareersHiringProcess />
      <FinalCta
        className="pt-[92px]"
        title="Don't see your role?"
        description="We're always glad to meet talented Shopify people. Send your CV and tell us what you do best."
        primaryLabel="Send your CV"
        primaryHref={generalApplicationHref}
        secondaryLabel="Meet the team"
        secondaryHref="/about#team"
        showEmail={false}
      />
      <HomeFooter />
    </>
  );
}
