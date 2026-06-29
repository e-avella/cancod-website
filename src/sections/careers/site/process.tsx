import { hiringSteps } from '@/data/careers';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Eyebrow } from '@/src/sections/home/eyebrow';
import { Reveal } from '@/src/sections/home/reveal';

export function CareersHiringProcess() {
  return (
    <section className="bg-code-bg px-7 py-[92px] text-[#E4E7D9]">
      <SiteWrap>
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow variant="dark">Hiring process</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-[#F2F4EA]">
              What to expect when you apply.
            </h2>
            <p className="mt-4 text-lg text-[#A7AC99]">
              Clear, respectful, and fast. You’ll always know where you stand.
            </p>
          </div>
        </Reveal>

        <div
          className={`${sectionHeadingContentGap} grid border-t border-code-rule sm:grid-cols-2 xl:grid-cols-5`}
        >
          {hiringSteps.map((step, index) => (
            <Reveal key={step.title}>
              <div
                className={`px-[22px] py-7 ${
                  index < hiringSteps.length - 1
                    ? 'border-b border-code-rule sm:border-b-0 sm:border-r'
                    : ''
                }`}
              >
                <div className="mb-4 font-home-mono text-xs text-code-str">
                  {step.number}
                </div>
                <h3 className="font-home-heading text-lg font-bold text-[#F2F4EA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#A7AC99]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </SiteWrap>
    </section>
  );
}
