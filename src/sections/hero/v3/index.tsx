import { CustomLink } from '@/src/components/custom-link';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { JsonLd } from '@/src/components/seo/json-ld';
import { buildBreadcrumbSchema } from '@/src/lib/seo/schema';
import React from 'react';

interface BreadcrumbItem {
  href?: string;
  label: string;
}

export interface HeroSectionProps {
  title: React.ReactNode;
  lede?: string;
  breadcrumbItems: BreadcrumbItem[];
  currentPath?: string;
}

export function HeroSection({
  title,
  lede,
  breadcrumbItems,
  currentPath,
}: HeroSectionProps) {
  const breadcrumbSchema =
    breadcrumbItems.length > 0 && currentPath
      ? buildBreadcrumbSchema(breadcrumbItems, currentPath)
      : null;

  return (
    <section className="relative border-b border-rule bg-paper-2 py-[52px] pb-11">
      {breadcrumbSchema && <JsonLd data={breadcrumbSchema} />}
      <div
        className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,#000_0%,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(#D7D9CF 1px, transparent 1px), linear-gradient(90deg, #D7D9CF 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
        aria-hidden="true"
      />

      <SiteWrap className="relative z-[1]">
        <nav aria-label="breadcrumb">
          <ol className="mb-[18px] flex flex-wrap items-center gap-2 font-home-mono text-[12.5px] text-graphite">
            {breadcrumbItems.map((item, index) => (
              <React.Fragment key={index}>
                {item.href ? (
                  <>
                    <li>
                      <CustomLink
                        href={item.href}
                        className="transition-colors hover:text-brand-green"
                      >
                        {item.label}
                      </CustomLink>
                    </li>
                    <li className="opacity-50" aria-hidden="true">
                      /
                    </li>
                  </>
                ) : (
                  <li className="text-ink" aria-current="page">
                    {item.label}
                  </li>
                )}
              </React.Fragment>
            ))}
          </ol>
        </nav>

        <h1 className="font-home-heading text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
          {title}
        </h1>
        {lede && (
          <p className="mt-4 max-w-[56ch] text-lg text-graphite">{lede}</p>
        )}
      </SiteWrap>
    </section>
  );
}
