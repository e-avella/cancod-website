import { CustomLink } from '@/src/components/custom-link';
import { Eyebrow } from './eyebrow';
import { CodePanel } from './code-panel';

export function HomeHero() {
  return (
    <section className="relative px-7 pb-[72px] pt-[84px]">
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,#000_0%,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(var(--tw-rule, #D7D9CF) 1px, transparent 1px), linear-gradient(90deg, var(--tw-rule, #D7D9CF) 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-[1] mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-[54px]">
        <div>
          <Eyebrow>Shopify development agency</Eyebrow>
          <h1 className="mt-[22px] font-home-heading text-[clamp(38px,5vw,62px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
            We ship Shopify stores that{' '}
            <span className="text-brand-green">load fast and convert</span>.
          </h1>
          <p className="mt-[22px] max-w-[30em] text-[19px] text-graphite">
            CanCod builds, migrates, and maintains Shopify themes, apps, and
            integrations for brands that need engineering they can rely on — not
            just a pretty mockup.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <CustomLink
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6] transition hover:-translate-y-0.5 hover:bg-brand-green-deep"
            >
              Book a consultation
              <span aria-hidden="true">↗</span>
            </CustomLink>
            <CustomLink
              href="/project"
              className="inline-flex items-center rounded-[10px] border border-rule px-[22px] py-3.5 font-home-mono text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-ink"
            >
              See case studies
            </CustomLink>
          </div>
          <div className="mt-[34px] flex flex-wrap gap-[26px]">
            <div className="flex flex-col gap-0.5">
              <span className="font-home-mono text-[13px] text-graphite">
                Plus &amp; headless
              </span>
              <span className="font-home-mono text-[13px] font-semibold text-ink">
                Checkout extensibility
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-home-mono text-[13px] text-graphite">
                Avg. reply
              </span>
              <span className="font-home-mono text-[13px] font-semibold text-ink">
                &lt; 1 business day
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-home-mono text-[13px] text-graphite">
                Based in
              </span>
              <span className="font-home-mono text-[13px] font-semibold text-ink">
                Bogotá, remote-first
              </span>
            </div>
          </div>
        </div>

        <CodePanel />
      </div>
    </section>
  );
}
