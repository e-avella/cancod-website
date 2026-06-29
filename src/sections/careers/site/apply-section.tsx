import { applyNextSteps } from '@/data/careers';
import { companyContact } from '@/src/lib/company';
import { CustomLink } from '@/src/components/custom-link';
import { PageSection } from '@/src/components/site/page-section';
import { Reveal } from '@/src/sections/home/reveal';
import { Suspense } from 'react';
import { ApplyForm } from './apply-form';

function ApplySidebar() {
  return (
    <>
      <div className="rounded-[14px] border border-rule bg-paper p-7">
        <h2 className="mb-[18px] font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
          What happens next
        </h2>
        <ol className="list-none">
          {applyNextSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative pb-[18px] pl-[38px] last:pb-0"
            >
              <span
                className="absolute left-0 top-[-2px] flex h-[26px] w-[26px] items-center justify-center rounded-[7px] border border-rule bg-paper-2 font-home-mono text-xs text-brand-green"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="font-home-heading text-[15px] font-bold text-ink">
                {step.title}
              </div>
              <div className="mt-0.5 text-[13px] text-graphite">
                {step.description}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-[18px] rounded-[14px] border border-rule bg-paper p-7">
        <div className="border-b border-rule py-4 first:pt-0">
          <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
            Questions?
          </div>
          <div className="mt-1.5 text-base text-ink">
            <a
              href={`mailto:${companyContact.email}`}
              className="transition hover:text-brand-green"
            >
              {companyContact.email}
            </a>
          </div>
        </div>
        <div className="py-4">
          <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
            Browse roles
          </div>
          <div className="mt-1.5 text-base text-ink">
            <CustomLink
              href="/careers"
              className="transition hover:text-brand-green"
            >
              All open positions ↗
            </CustomLink>
          </div>
        </div>
      </div>
    </>
  );
}

export function ApplyPageSection() {
  return (
    <PageSection>
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_360px]">
        <Reveal>
          <div className="rounded-[14px] border border-rule bg-paper p-6 md:p-9">
            <Suspense fallback={null}>
              <ApplyForm />
            </Suspense>
          </div>
        </Reveal>

        <Reveal>
          <ApplySidebar />
        </Reveal>
      </div>
    </PageSection>
  );
}
