import { Eyebrow } from '@/src/components/eyebrow';
import { PageSection } from '@/src/components/site/page-section';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { Reveal } from '@/src/sections/home/reveal';
import { cn } from '@/src/utils/shadcn';

const models = [
  {
    label: '// fixed scope',
    title: 'Project',
    subtitle: 'One defined build, one timeline.',
    featured: false,
    items: [
      'New theme, app, or migration',
      'Fixed scope and milestones',
      'Documentation & handoff',
      'Warranty period after launch',
    ],
  },
  {
    label: '// most popular',
    title: 'Retainer',
    subtitle: 'A dedicated team, every month.',
    featured: true,
    items: [
      'Ongoing dev & CRO work',
      'Priority bug fixes',
      'Monthly roadmap planning',
      'Predictable monthly cost',
    ],
  },
  {
    label: '// focused sprint',
    title: 'Sprint',
    subtitle: 'A short, intensive push.',
    featured: false,
    items: [
      'Performance or CRO sprint',
      '2–4 week engagement',
      'Audit, fixes, measurement',
      'Clear before/after metrics',
    ],
  },
];

export function EngagementModels() {
  return (
    <PageSection>
      <Reveal>
        <div className="max-w-[54ch]">
          <Eyebrow>Engagement models</Eyebrow>
          <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
            Ways to work with us.
          </h2>
          <p className="mt-4 text-lg text-graphite">
            Not sure which fits? Start a consultation and we&apos;ll recommend
            the right shape for your project.
          </p>
        </div>
      </Reveal>

      <div
        className={`${sectionHeadingContentGap} grid gap-[18px] md:grid-cols-2 xl:grid-cols-3`}
      >
        {models.map((model) => (
          <Reveal key={model.title}>
            <div
              className={cn(
                'rounded-[14px] border p-7',
                model.featured
                  ? 'border-code-rule bg-code-bg'
                  : 'border-rule bg-paper'
              )}
            >
              <div
                className={cn(
                  'font-home-mono text-xs tracking-[0.05em]',
                  model.featured ? 'text-code-str' : 'text-brand-green'
                )}
              >
                {model.label}
              </div>
              <h3
                className={cn(
                  'mt-2.5 font-home-heading text-[22px] font-bold',
                  model.featured ? 'text-[#F2F4EA]' : 'text-ink'
                )}
              >
                {model.title}
              </h3>
              <p
                className={cn(
                  'mt-1.5 font-home-heading text-[15px] font-bold',
                  model.featured ? 'text-[#F2F4EA]' : 'text-ink'
                )}
              >
                {model.subtitle}
              </p>
              <ul className="mt-4 list-none">
                {model.items.map((item) => (
                  <li
                    key={item}
                    className={cn(
                      'relative mb-2 pl-[22px] text-sm',
                      model.featured ? 'text-[#A7AC99]' : 'text-graphite'
                    )}
                  >
                    <span
                      className={cn(
                        'absolute left-0 font-home-mono',
                        model.featured ? 'text-code-str' : 'text-brand-green'
                      )}
                    >
                      +
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </PageSection>
  );
}
