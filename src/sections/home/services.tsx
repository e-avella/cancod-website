import { homeServices } from '@/data/home-page';
import { CustomLink } from '@/src/components/custom-link';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { Eyebrow } from './eyebrow';
import { Reveal } from './reveal';

export function HomeServices() {
  return (
    <section className="px-7 pb-[92px] pt-0" id="services">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>What we build</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              Six ways we plug into your Shopify roadmap.
            </h2>
            <p className="mt-4 text-lg text-graphite">
              Pick one engagement or combine them. Every build ships with
              documentation and a handoff your team can actually maintain.
            </p>
          </div>
        </Reveal>

        <div
          className={`${sectionHeadingContentGap} grid gap-[18px] md:grid-cols-2 xl:grid-cols-3`}
        >
          {homeServices.map((service) => (
            <Reveal key={service.href}>
              <CustomLink
                href={service.href}
                className="group flex min-h-[212px] flex-col rounded-[14px] border border-rule bg-paper p-6 transition hover:-translate-y-1 hover:border-ink hover:shadow-[0_18px_40px_-28px_rgba(20,24,15,0.5)]"
              >
                <div className="mb-[18px] font-home-mono text-xs text-brand-green">
                  {service.filename}
                </div>
                <h3 className="font-home-heading text-[21px] font-bold leading-[1.1] text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[15px] text-graphite">
                  {service.description}
                </p>
                <span className="mt-[18px] inline-flex items-center gap-1.5 font-home-mono text-[13px] text-ink">
                  Read more
                  <span className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </span>
              </CustomLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
