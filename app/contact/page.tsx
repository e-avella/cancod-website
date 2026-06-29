import { createPageMetadata } from '@/src/lib/seo/metadata';
import { Footer } from '@/src/layout/footer/v2';
import { MainHeader } from '@/src/layout/header';
import { ContactSection } from '@/src/sections/contact/v2';
import { HeroSection } from '@/src/sections/hero/v3';

export const metadata = createPageMetadata({
  title: 'CanCod | Book a Shopify Technical Consultation',
  description:
    'Tell us about your Shopify store, app, migration, or integration needs. We’ll review your project and recommend the best technical approach.',
  path: '/contact',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="Book a Shopify Technical Consultation"
        currentPath="/contact"
        breadcrumbItems={[
          {
            label: 'Home',
            href: '/',
          },
          {
            label: 'Contact',
          },
        ]}
      />
      <ContactSection />
      <Footer />
    </>
  );
}
