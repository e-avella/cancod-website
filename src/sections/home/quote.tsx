import { Reveal } from './reveal';

export function HomeQuote() {
  return (
    <section className="px-7 pb-[92px] pt-0">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <blockquote className="max-w-[60ch] rounded-[14px] border border-l-[3px] border-rule border-l-brand-green bg-paper px-11 py-10">
            <p className="font-home-heading text-[26px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">
              &ldquo;CanCod delivered our theme on time and helped us launch
              without a hitch. We&apos;ve since hired them for app work and
              ongoing support.&rdquo;
            </p>
            <footer className="mt-[22px] flex items-center gap-2.5 font-home-mono text-[13px] text-graphite">
              <span
                className="h-[34px] w-[34px] rounded-lg border border-rule bg-paper-2"
                aria-hidden="true"
              />
              Client testimonial — add verified attribution when available
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
