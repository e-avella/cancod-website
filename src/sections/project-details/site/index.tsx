import type { Project } from '@/data/projects';
import { FinalCta } from '@/src/components/site/final-cta';
import { PageSection } from '@/src/components/site/page-section';
import { Prose } from '@/src/components/site/prose';
import { SideCard } from '@/src/components/site/side-card';
import { TechTags } from '@/src/components/site/tech-tags';
import { CustomLink } from '@/src/components/custom-link';
import { Reveal } from '@/src/sections/home/reveal';
import Image from 'next/image';

interface Props {
  project: Project;
  next: { slug: string; title: string } | null;
}

export function ProjectDetailSection({ project, next }: Props) {
  const { caseStudy, cardImage } = project;
  const { overview } = caseStudy;

  const metaItems = [
    { label: 'Client', value: overview.client },
    {
      label: 'Services',
      value:
        overview.serviceCategory.split(',')[0]?.trim() ??
        overview.serviceCategory,
    },
    {
      label: 'Platform',
      value: project.technologies.includes('Shopify Plus')
        ? 'Shopify Plus'
        : 'Shopify',
    },
    { label: 'Year', value: overview.year },
  ];

  return (
    <>
      <PageSection className="pb-10">
        <Reveal>
          <div className="relative mb-10 h-[340px] overflow-hidden rounded-[14px] border border-rule bg-gradient-to-br from-paper-2 to-[#D7DACE]">
            <Image
              src={cardImage.src}
              alt={cardImage.alt}
              fill
              sizes="100vw"
              className="object-cover object-top"
              priority
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  'linear-gradient(#D7D9CF 1px, transparent 1px), linear-gradient(90deg, #D7D9CF 1px, transparent 1px)',
                backgroundSize: '34px 34px',
              }}
              aria-hidden="true"
            />
          </div>
        </Reveal>

        <Reveal>
          <div className="grid overflow-hidden rounded-[14px] border border-rule sm:grid-cols-2 xl:grid-cols-4">
            {metaItems.map((item, index) => (
              <div
                key={item.label}
                className={`border-rule bg-paper p-6 ${
                  index < metaItems.length - 1
                    ? 'border-b sm:border-b-0 sm:border-r'
                    : ''
                } ${index === 1 ? 'sm:border-r-0 xl:border-r' : ''} ${
                  index < 2 ? 'sm:border-b xl:border-b-0' : ''
                }`}
              >
                <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                  {item.label}
                </div>
                <div className="mt-2 font-home-heading text-lg font-bold text-ink">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </PageSection>

      <PageSection className="pt-10">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_320px]">
          <Reveal>
            <Prose>
              <h3>The challenge</h3>
              {caseStudy.challenge.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <h3>What we built</h3>
              <ul>
                {caseStudy.solution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>The result</h3>
              {caseStudy.results.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <h3>Technology</h3>
              <TechTags items={caseStudy.techStack} />
            </Prose>
          </Reveal>

          <Reveal>
            <SideCard title="Results">
              <div className="grid gap-3">
                {caseStudy.results.slice(0, 3).map((result, index) => (
                  <div
                    key={index}
                    className="rounded-[14px] border border-rule bg-paper px-5 py-[18px]"
                  >
                    <div className="font-home-heading text-[30px] font-extrabold tracking-[-0.03em] text-brand-green">
                      —
                    </div>
                    <div className="mt-2 font-home-mono text-[13px] text-graphite">
                      {result.slice(0, 60)}
                    </div>
                  </div>
                ))}
              </div>
            </SideCard>
          </Reveal>
        </div>
      </PageSection>

      {next && (
        <PageSection className="pt-0">
          <Reveal>
            <CustomLink
              href={next.slug}
              className="flex items-center justify-between rounded-[14px] border border-rule bg-paper px-8 py-7 transition hover:border-ink"
            >
              <div>
                <div className="font-home-mono text-xs text-graphite">
                  {'// next project'}
                </div>
                <h3 className="mt-1.5 font-home-heading text-2xl font-bold text-ink">
                  {next.title} →
                </h3>
              </div>
              <span className="hidden rounded-[10px] border border-rule px-[22px] py-3.5 font-home-mono text-sm text-ink sm:inline-flex">
                All projects
              </span>
            </CustomLink>
          </Reveal>
        </PageSection>
      )}

      <FinalCta
        title="Have a similar project?"
        description="Tell us your goals and we'll recommend a scope and timeline."
        showEmail={false}
      />
    </>
  );
}
