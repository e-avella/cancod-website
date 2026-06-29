import { homeStats } from '@/data/home-page';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { Eyebrow } from './eyebrow';
import { Reveal } from './reveal';

export function HomeStats() {
  return (
    <section className="px-7 py-[92px]">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Track record</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              Proof, not promises.
            </h2>
          </div>
        </Reveal>

        <div className={sectionHeadingContentGap}>
          <Reveal>
            <div className="grid overflow-hidden rounded-[14px] border border-rule sm:grid-cols-2 xl:grid-cols-4">
              {homeStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`border-rule bg-paper p-7 sm:p-[34px_28px] ${
                    index < homeStats.length - 1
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
        </div>
      </div>
    </section>
  );
}
