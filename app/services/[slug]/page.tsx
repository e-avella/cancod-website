import {
  getShopifyServiceBySlug,
  getShopifyServiceLinks,
  SHOPIFY_SERVICE_SLUGS,
} from '@/data/services';
import { Footer } from '@/src/layout/footer/v1';
import { MainHeader } from '@/src/layout/header';
import { HeroSection } from '@/src/sections/hero/v3';
import { ServiceDetailsSection } from '@/src/sections/service-details/v1';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SHOPIFY_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getShopifyServiceBySlug(slug);
  if (!service) return { title: 'Techlab | Service' };
  return {
    title: `Techlab | ${service.title}`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getShopifyServiceBySlug(slug);
  const serviceList = getShopifyServiceLinks();

  if (!service) notFound();

  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title={service.title}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]}
      />
      <ServiceDetailsSection service={service} serviceList={serviceList} />
      <Footer />
    </>
  );
}
