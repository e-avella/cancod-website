import {
  careersPrinciples,
  getRoleApplyHref,
  openRoles,
} from '@/data/careers';
import { CustomLink } from '@/src/components/custom-link';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { Eyebrow } from '@/src/sections/home/eyebrow';
import { Reveal } from '@/src/sections/home/reveal';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';

export function CareersWhy() {
  return (
    <section className="px-7 pb-0 pt-[92px]">
      <SiteWrap>
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Why CanCod</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              A small team with real impact.
            </h2>
            <p className="mt-4 text-lg text-graphite">
              No layers of bureaucracy. You’ll own meaningful work on stores
              that real customers use every day.
            </p>
          </div>
        </Reveal>

        <div
          className={`${sectionHeadingContentGap} grid gap-[18px] md:grid-cols-2 xl:grid-cols-3`}
        >
          {careersPrinciples.map((item) => (
            <Reveal key={item.title}>
              <div className="rounded-[14px] border border-rule bg-paper p-6 sm:p-[26px_24px]">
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
      </SiteWrap>
    </section>
  );
}

export function CareersRoles() {
  return (
    <section className="px-7 py-[92px]">
      <SiteWrap>
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Open roles</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              Where you could fit in.
            </h2>
          </div>
        </Reveal>

        <div className={sectionHeadingContentGap}>
          <div className="overflow-hidden rounded-[14px] border border-rule">
            {openRoles.map((role, index) => (
              <Reveal key={role.id}>
                <div
                  className={`flex flex-col gap-4 bg-paper p-6 transition hover:bg-paper-2 sm:flex-row sm:items-center sm:gap-6 sm:p-[26px_28px] ${
                    index < openRoles.length - 1 ? 'border-b border-rule' : ''
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 font-home-mono text-xs text-brand-green">
                      {role.fileLabel}
                    </div>
                    <h3 className="font-home-heading text-[21px] font-bold leading-[1.1] tracking-[-0.01em] text-ink">
                      {role.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-graphite">
                      {role.description}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-rule bg-paper px-[11px] py-1 font-home-mono text-[11.5px] text-graphite"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="shrink-0 sm:self-center">
                    <CustomLink
                      href={getRoleApplyHref(role)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-rule px-[22px] py-3.5 font-home-mono text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-ink sm:w-auto"
                    >
                      Apply
                      <span aria-hidden="true">↗</span>
                    </CustomLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </SiteWrap>
    </section>
  );
}
