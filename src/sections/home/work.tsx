import { homeProjects } from '@/data/home-page';
import { WorkCards } from '@/src/components/site/work-cards';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { Eyebrow } from './eyebrow';
import { Reveal } from './reveal';

export function HomeWork() {
  return (
    <section className="px-7 pb-[92px] pt-0" id="work">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              Shopify stores &amp; apps we&apos;ve shipped.
            </h2>
            <p className="mt-4 text-lg text-graphite">
              A problem, the build, and what changed — drawn from our live
              client portfolio.
            </p>
          </div>
        </Reveal>

        <div className={sectionHeadingContentGap}>
          <WorkCards projects={homeProjects} />
        </div>
      </div>
    </section>
  );
}
