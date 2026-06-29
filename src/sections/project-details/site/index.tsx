import type { Project } from '@/data/projects';
import { formatLiveSiteHostname, getPrimaryLiveLink } from '@/data/projects';
import { ClientQuote } from '@/src/components/site/client-quote';
import { FinalCta } from '@/src/components/site/final-cta';
import { LiveStoreLink } from '@/src/components/site/live-store-link';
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
  const liveSite = getPrimaryLiveLink(project.links);

  const metaItems: Array<{ label: string; value: string; href?: string }> = [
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
    ...(liveSite
      ? [
          {
            label: 'Live store',
            value: formatLiveSiteHostname(liveSite.href),
            href: liveSite.href,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageSection className="py-12 md:py-16">
        <Reveal>
          <div className="relative mb-10 h-[280px] overflow-hidden rounded-[14px] border border-rule bg-gradient-to-br from-paper-2 to-[#D7DACE] md:mb-12 md:h-[340px]">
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
          <div className="mb-14 grid overflow-hidden rounded-[14px] border border-rule sm:grid-cols-2 md:mb-16 lg:mb-20 lg:grid-cols-3 xl:grid-cols-5">
            {metaItems.map((item, index) => (
              <div
                key={item.label}
                className={`border-rule bg-paper px-6 py-7 md:px-7 md:py-8 ${
                  index < metaItems.length - 1
                    ? 'border-b sm:border-b-0 sm:border-r'
                    : ''
                } ${index === 1 ? 'sm:border-r-0 lg:border-r' : ''} ${
                  index < 2 ? 'sm:border-b lg:border-b-0' : ''
                } ${index === 3 ? 'lg:border-r-0 xl:border-r' : ''} ${
                  index < 4 ? 'xl:border-b-0' : ''
                }`}
              >
                <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                  {item.label}
                </div>
                {item.href ? (
                  <LiveStoreLink
                    href={item.href}
                    className="mt-3 text-[15px] font-bold leading-snug"
                  />
                ) : (
                  <div className="mt-3 font-home-heading text-base font-bold leading-snug text-ink md:text-[17px]">
                    {item.value}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <Reveal>
            <Prose className="[&_h3:first-child]:mt-0 [&_h3]:mt-12">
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
                    className="rounded-[14px] border border-rule bg-paper-2 px-5 py-[18px]"
                  >
                    <div className="font-home-mono text-xs text-brand-green">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="mt-2 text-sm leading-relaxed text-graphite">
                      {result}
                    </div>
                  </div>
                ))}
              </div>
            </SideCard>
          </Reveal>
        </div>
      </PageSection>

      {project.testimonial && (
        <PageSection className="border-t border-rule py-16 md:py-20">
          <Reveal>
            <ClientQuote
              testimonial={project.testimonial}
              className="max-w-[68ch] rounded-[14px] border border-l-[3px] border-rule border-l-brand-green bg-paper px-8 py-9 md:px-11 md:py-10"
            />
          </Reveal>
        </PageSection>
      )}

      {next && (
        <PageSection className="py-12 md:py-16">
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
