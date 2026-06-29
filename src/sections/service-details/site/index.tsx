import { getPrimaryLiveLink, getProjectBySlug } from '@/data/projects';
import type { ShopifyService } from '@/data/services';
import { Eyebrow } from '@/src/components/eyebrow';
import { FinalCta } from '@/src/components/site/final-cta';
import { PageSection } from '@/src/components/site/page-section';
import { Prose } from '@/src/components/site/prose';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import { SideCard } from '@/src/components/site/side-card';
import { TechTags } from '@/src/components/site/tech-tags';
import { CustomLink } from '@/src/components/custom-link';
import { Reveal } from '@/src/sections/home/reveal';
import { WorkCards } from '@/src/components/site/work-cards';
import { cn } from '@/src/utils/shadcn';

interface Props {
  service: ShopifyService;
  serviceList: { label: string; href: string }[];
}

export function ServiceDetailSection({ service, serviceList }: Props) {
  const currentHref = `/services/${service.slug}`;

  return (
    <>
      <PageSection>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_320px]">
          <Reveal>
            <Prose>
              <h3>Service overview</h3>
              {service.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <h3>Common problems we solve</h3>
              <ul>
                {service.clientProblems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>What we deliver</h3>
              <ul>
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3>Technology</h3>
              <TechTags items={service.technologyStack} />
              <h3>Typical timeline</h3>
              <p>{service.typicalTimeline}</p>
            </Prose>
          </Reveal>

          <div className="grid gap-[18px]">
            <Reveal>
              <SideCard title="Services">
                <ul className="list-none">
                  {serviceList.map((item) => (
                    <li key={item.href} className="mb-0.5">
                      <CustomLink
                        href={item.href}
                        aria-current={
                          item.href === currentHref ? 'page' : undefined
                        }
                        className={cn(
                          'block rounded-lg px-3 py-2 text-sm text-ink transition hover:bg-paper-2',
                          item.href === currentHref &&
                            'bg-code-bg font-home-mono text-[13px] text-code-str'
                        )}
                      >
                        {item.label}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </SideCard>
            </Reveal>

            <Reveal>
              <SideCard title="Start a project" className="lg:static">
                <p className="mb-4 text-sm text-graphite">
                  Tell us about your store and goals. We&apos;ll recommend the
                  right scope.
                </p>
                <CustomLink
                  href="/contact"
                  className="flex w-full items-center justify-center rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6] transition hover:bg-brand-green-deep"
                >
                  Book a consultation
                </CustomLink>
              </SideCard>
            </Reveal>
          </div>
        </div>
      </PageSection>

      {service.relatedProjects.length > 0 && (
        <PageSection className="pt-0">
          <Reveal>
            <div className="max-w-[54ch]">
              <Eyebrow>Related work</Eyebrow>
              <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
                Related work
              </h2>
            </div>
          </Reveal>
          <div className={sectionHeadingContentGap}>
            <WorkCards
              projects={service.relatedProjects.map((p) => {
                const project = getProjectBySlug(p.slug);
                return {
                  slug: `/project/${p.slug}`,
                  title: p.title,
                  projectType: p.description,
                  technologies: project?.technologies ?? [],
                  result: '',
                  image: project?.cardImage ?? {
                    src: '',
                    alt: p.title,
                  },
                  liveSite: project
                    ? getPrimaryLiveLink(project.links)
                    : undefined,
                };
              })}
            />
          </div>
        </PageSection>
      )}

      <FinalCta
        title="Ready to start this service?"
        description="Tell us what you're building and we'll recommend scope and next steps."
        showEmail={false}
      />
    </>
  );
}
