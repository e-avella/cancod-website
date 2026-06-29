import { Eyebrow } from '@/src/components/eyebrow';
import { companyFoundedYear } from '@/src/lib/company';
import { PageSection } from '@/src/components/site/page-section';
import { Prose } from '@/src/components/site/prose';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { SideCard } from '@/src/components/site/side-card';
import { CustomLink } from '@/src/components/custom-link';
import { Reveal } from '@/src/sections/home/reveal';

const principles = [
  {
    number: '// 01',
    title: 'Performance is a feature',
    description:
      'Core Web Vitals and mobile speed are scoped from day one, not patched after launch.',
  },
  {
    number: '// 02',
    title: 'Maintainable by your team',
    description:
      "Reusable sections, clean Liquid, and docs so marketing isn't blocked on a developer.",
  },
  {
    number: '// 03',
    title: 'No surprises',
    description:
      'Fixed scope, visible progress, and honest timelines. If something slips, you hear it early.',
  },
];

export function AboutIntro() {
  return (
    <PageSection>
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_320px]">
        <Reveal>
          <Prose>
            <h3>Who we are</h3>
            <p>
              CanCod is a full-stack Shopify development agency. We started as
              developers who were tired of handoffs that fell apart after
              launch, so we built a team that stays through scope, build, QA,
              launch, and support.
            </p>
            <p>
              Most of our work is custom theme and app development for growing
              brands, plus replatforming and the integrations that connect
              Shopify to the rest of a business. We write production code,
              document it, and hand it to your team in a state they can
              maintain.
            </p>
            <h3>How we operate</h3>
            <ul>
              <li>
                One point of contact, clear scope, and weekly progress you can
                see.
              </li>
              <li>
                Every build reviewed on Git, tested across devices and the full
                checkout flow.
              </li>
              <li>
                Documentation and a handoff session, not a zip file and silence.
              </li>
              <li>
                Remote-first across time zones, anchored in Bogotá, Colombia.
              </li>
            </ul>
          </Prose>
        </Reveal>

        <Reveal>
          <SideCard title="At a glance">
            <div className="divide-y divide-rule">
              <div className="py-3.5">
                <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                  Founded
                </div>
                <div className="mt-2 font-home-heading text-lg font-bold text-ink">
                  {companyFoundedYear}
                </div>
              </div>
              <div className="py-3.5">
                <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                  Focus
                </div>
                <div className="mt-2 font-home-heading text-lg font-bold text-ink">
                  Shopify &amp; Plus
                </div>
              </div>
              <div className="py-3.5">
                <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                  Model
                </div>
                <div className="mt-2 font-home-heading text-lg font-bold text-ink">
                  Remote-first
                </div>
              </div>
            </div>
            <CustomLink
              href="/contact"
              className="mt-[18px] flex w-full items-center justify-center rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6] transition hover:bg-brand-green-deep"
            >
              Work with us
            </CustomLink>
          </SideCard>
        </Reveal>
      </div>
    </PageSection>
  );
}

export function AboutPrinciples() {
  return (
    <PageSection className="pt-0">
      <Reveal>
        <div className="max-w-[54ch]">
          <Eyebrow>What we believe</Eyebrow>
          <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
            Principles that show up in the code.
          </h2>
        </div>
      </Reveal>

      <div
        className={`${sectionHeadingContentGap} grid gap-[18px] md:grid-cols-2 xl:grid-cols-3`}
      >
        {principles.map((item) => (
          <Reveal key={item.title}>
            <div className="rounded-[14px] border border-rule bg-paper p-6">
              <div className="mb-3.5 font-home-mono text-xs text-brand-green">
                {item.number}
              </div>
              <h3 className="font-home-heading text-[19px] font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[15px] text-graphite">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </PageSection>
  );
}
