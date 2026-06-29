import { SiteWrap } from '@/src/components/site/site-wrap';
import { JsonLd } from '@/src/components/seo/json-ld';
import { StarRating } from '@/src/components/site/star-rating';
import { buildBreadcrumbSchema } from '@/src/lib/seo/schema';
import { reviewsSummary } from '@/data/reviews';
import { CustomLink } from '@/src/components/custom-link';

export function ReviewsHero() {
  const breadcrumbItems = [{ label: 'Home', href: '/' }, { label: 'Reviews' }];
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems, '/reviews');

  return (
    <section className="relative border-b border-rule bg-paper-2 py-[52px] pb-11">
      <JsonLd data={breadcrumbSchema} />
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
            <li>
              <CustomLink
                href="/"
                className="transition-colors hover:text-brand-green"
              >
                Home
              </CustomLink>
            </li>
            <li className="opacity-50" aria-hidden="true">
              /
            </li>
            <li className="text-ink" aria-current="page">
              Reviews
            </li>
          </ol>
        </nav>

        <h1 className="font-home-heading text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
          What clients say about working with CanCod.
        </h1>
        <p className="mt-4 max-w-[56ch] text-lg text-graphite">
          Honest feedback from the brands we build for — across theme work,
          custom apps, migrations, and ongoing support.
        </p>

        <div className="relative mt-5 flex flex-wrap items-center gap-4">
          <span className="font-home-heading text-[44px] font-extrabold leading-none tracking-[-0.03em] text-ink">
            {reviewsSummary.averageRating.toFixed(2)}
          </span>
          <StarRating
            rating={reviewsSummary.averageRating}
            className="text-[22px]"
          />
          <span className="font-home-mono text-[13px] text-graphite">
            {'// '}
            {reviewsSummary.subtitle}
          </span>
        </div>
      </SiteWrap>
    </section>
  );
}
