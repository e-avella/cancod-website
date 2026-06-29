import { careerPerks } from '@/data/careers';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Eyebrow } from '@/src/sections/home/eyebrow';
import { Reveal } from '@/src/sections/home/reveal';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';

export function CareersPerks() {
  return (
    <section className="px-7 pb-[92px] pt-0">
      <SiteWrap>
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Perks &amp; benefits</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              How we take care of the team.
            </h2>
          </div>
        </Reveal>

        <div
          className={`${sectionHeadingContentGap} grid gap-[18px] md:grid-cols-2 xl:grid-cols-3`}
        >
          {careerPerks.map((perk) => (
            <Reveal key={perk.title}>
              <div className="rounded-[14px] border border-rule bg-paper p-6 sm:p-[26px_24px]">
                <div className="mb-3.5 font-home-mono text-xs text-brand-green">
                  {perk.number}
                </div>
                <h3 className="font-home-heading text-lg font-bold text-ink">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm text-graphite">{perk.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </SiteWrap>
    </section>
  );
}
