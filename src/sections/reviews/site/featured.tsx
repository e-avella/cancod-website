import { featuredReview } from '@/data/reviews';
import { ClientQuote } from '@/src/components/site/client-quote';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Eyebrow } from '@/src/sections/home/eyebrow';
import { Reveal } from '@/src/sections/home/reveal';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';

export function FeaturedReview() {
  return (
    <section className="px-7 pb-0 pt-[92px]">
      <SiteWrap>
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>In their words</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              A recent project, start to finish.
            </h2>
          </div>
        </Reveal>

        <div className={sectionHeadingContentGap}>
          <Reveal>
            <ClientQuote
              testimonial={featuredReview}
              className="max-w-none rounded-[14px] border border-l-[3px] border-rule border-l-brand-green bg-paper px-11 py-10"
            />
          </Reveal>
        </div>
      </SiteWrap>
    </section>
  );
}
