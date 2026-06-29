import { reviewsPageStats } from '@/data/reviews';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Reveal } from '@/src/sections/home/reveal';

export function ReviewsStats() {
  return (
    <section className="px-7 pb-0 pt-[92px]">
      <SiteWrap>
        <Reveal>
          <div className="grid overflow-hidden rounded-[14px] border border-rule sm:grid-cols-2 xl:grid-cols-4">
            {reviewsPageStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`border-rule bg-paper p-7 sm:p-[34px_28px] ${
                  index < reviewsPageStats.length - 1
                    ? 'border-b sm:border-b-0 sm:border-r'
                    : ''
                } ${index === 1 ? 'sm:border-r-0 xl:border-r' : ''} ${
                  index < 2 ? 'sm:border-b xl:border-b-0' : ''
                }`}
              >
                <div className="font-home-heading text-[46px] font-extrabold leading-none tracking-[-0.03em] text-ink">
                  {stat.value}
                  <span className="text-brand-green">{stat.suffix}</span>
                </div>
                <div className="mt-3 font-home-mono text-[12.5px] tracking-[0.03em] text-graphite">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </SiteWrap>
    </section>
  );
}
