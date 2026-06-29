import { homeProcessSteps } from '@/data/home-page';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { cn } from '@/src/utils/shadcn';
import { Eyebrow } from './eyebrow';
import { Reveal } from './reveal';

export function HomeProcess({ className }: { className?: string }) {
  return (
    <section
      className={cn('bg-code-bg px-7 py-[92px] text-[#E4E7D9]', className)}
      id="process"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow variant="dark">How we work</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-[#F2F4EA]">
              A delivery process you can follow in real time.
            </h2>
            <p className="mt-4 text-lg text-[#A7AC99]">
              No black boxes. You see scope, progress, and QA at every stage.
            </p>
          </div>
        </Reveal>

        <div
          className={cn(
            sectionHeadingContentGap,
            'grid border-t border-code-rule sm:grid-cols-2 xl:grid-cols-5'
          )}
        >
          {homeProcessSteps.map((step, index) => (
            <Reveal key={step.title}>
              <div
                className={`px-[22px] py-7 ${
                  index < homeProcessSteps.length - 1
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
      </div>
    </section>
  );
}
