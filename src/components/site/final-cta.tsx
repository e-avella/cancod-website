import { CustomLink } from '@/src/components/custom-link';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Reveal } from '@/src/sections/home/reveal';
import { cn } from '@/src/utils/shadcn';

interface FinalCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  showEmail?: boolean;
  className?: string;
}

export function FinalCta({
  title = 'Ready to build or scale your Shopify store?',
  description = "Tell us about your store, timeline, and goals. We'll reply with a technical recommendation and next steps.",
  primaryLabel = 'Book a consultation',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
  showEmail = true,
  className,
}: FinalCtaProps) {
  return (
    <section className={cn('pb-[92px] pt-0', className)}>
      <SiteWrap>
        <Reveal>
          <div className="relative grid items-center gap-10 overflow-hidden rounded-[20px] bg-code-bg p-9 md:grid-cols-[1.3fr_1fr] md:p-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_80%_at_85%_50%,#000,transparent_70%)]"
              style={{
                backgroundImage:
                  'linear-gradient(#2C3023 1px, transparent 1px), linear-gradient(90deg, #2C3023 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="font-home-heading text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.04] tracking-[-0.02em] text-[#F4F6EC]">
                {title}
              </h2>
              <p className="mt-3.5 max-w-[34ch] text-[17px] text-[#A7AC99]">
                {description}
              </p>
            </div>
            <div className="relative flex flex-col gap-3.5">
              <CustomLink
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-code-str bg-code-str px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#16180F] transition hover:-translate-y-0.5 hover:bg-[#BBD68C]"
              >
                {primaryLabel}
                <span aria-hidden="true">↗</span>
              </CustomLink>
              {secondaryLabel && secondaryHref && (
                <CustomLink
                  href={secondaryHref}
                  className="inline-flex items-center justify-center rounded-[10px] border border-code-rule px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#E4E7D9] transition hover:-translate-y-0.5 hover:border-[#E4E7D9]"
                >
                  {secondaryLabel}
                </CustomLink>
              )}
              {showEmail && (
                <CustomLink
                  href="mailto:eduard.avella@cancod.io"
                  className="inline-flex items-center justify-center rounded-[10px] border border-code-rule px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#E4E7D9] transition hover:-translate-y-0.5 hover:border-[#E4E7D9]"
                >
                  Email the team
                </CustomLink>
              )}
              <span className="mt-1.5 font-home-mono text-[12.5px] text-code-dim">
                {'// usually a reply within one business day'}
              </span>
            </div>
          </div>
        </Reveal>
      </SiteWrap>
    </section>
  );
}
