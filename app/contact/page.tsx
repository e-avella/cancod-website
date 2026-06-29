import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { HeroSection } from '@/src/sections/hero/v3';
import { ContactPageSection } from '@/src/sections/contact/site';

export const metadata = createPageMetadata({
  title: 'CanCod | Book a Shopify Technical Consultation',
  description:
    "Tell us about your Shopify store, app, migration, or integration needs. We'll review your project and reply with a technical recommendation.",
  path: '/contact',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="Book a Shopify technical consultation."
        lede="Tell us about your store, app, migration, or integration needs. We'll review your project and reply with a technical recommendation — usually within one business day."
        currentPath="/contact"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />
      <ContactPageSection />
      <HomeFooter />
    </>
  );
}
