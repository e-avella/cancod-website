import { clientReviews } from '@/data/reviews';
import { ReviewCard } from '@/src/components/site/review-card';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Eyebrow } from '@/src/sections/home/eyebrow';
import { Reveal } from '@/src/sections/home/reveal';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';

export function ReviewsGrid() {
  return (
    <section className="px-7 py-[92px]">
      <SiteWrap>
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Client reviews</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              Trusted by Shopify brands.
            </h2>
          </div>
        </Reveal>

        <div className={sectionHeadingContentGap}>
          <div className="grid gap-[18px] md:grid-cols-2 xl:grid-cols-3">
            {clientReviews.map((review) => (
              <Reveal key={review.author}>
                <ReviewCard review={review} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-7 font-home-mono text-[11px] text-brand-green">
              {
                '// all reviews are from verified clients we\u2019ve worked with directly'
              }
            </p>
          </Reveal>
        </div>
      </SiteWrap>
    </section>
  );
}
