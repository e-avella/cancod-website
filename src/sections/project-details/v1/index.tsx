import type { Project, ProjectImage, ProjectLink } from '@/data/projects';
import { Container } from '@/src/components/container';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import Image from 'next/image';
import { FaCheckCircle } from 'react-icons/fa';
import {
  FaArrowLeftLong,
  FaArrowRightLong,
  FaArrowUpRightFromSquare,
  FaRegFolderOpen,
} from 'react-icons/fa6';

const imageClasses = cn('rounded-5 object-cover object-top');

const sectionHeadingClasses = cn(
  'mb-6 font-secondary text-xl font-bold text-accent-800 dark:text-white md:text-2xl'
);

interface ProjectDetailsSectionProps {
  project: Project;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

function OverviewBlock({
  subHeading,
  heading,
}: {
  subHeading: string;
  heading: string;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-accent-200/30 py-5 last:border-0 dark:border-accent-600/30">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
        <FaRegFolderOpen className="text-sm" />
      </span>
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-accent-500 dark:text-accent-400">
          {subHeading}
        </p>
        <p className="mt-1 font-secondary text-base font-semibold text-accent-800 dark:text-white">
          {heading}
        </p>
      </div>
    </div>
  );
}

function CaseStudySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className={sectionHeadingClasses}>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="mt-1 shrink-0 text-primary">
            <FaCheckCircle aria-hidden="true" />
          </span>
          <span className="leading-relaxed text-accent-700 dark:text-body">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function GalleryImage({ src, alt }: ProjectImage) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-5 shadow-md">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        loading="lazy"
        className={imageClasses}
      />
    </div>
  );
}

export function ProjectDetailsSection({
  project,
  prev,
  next,
}: ProjectDetailsSectionProps) {
  const { caseStudy } = project;
  const { overview } = caseStudy;
  const featuredImage = project.images[0];
  const galleryImages = project.images.slice(1);
  const hasLinks = project.links.length > 0;

  const overviewItems = [
    { subHeading: 'Client', heading: overview.client },
    { subHeading: 'Industry', heading: overview.industry },
    { subHeading: 'Year', heading: overview.year },
    { subHeading: 'Service category', heading: overview.serviceCategory },
  ];

  return (
    <section className="section-padding-primary">
      <Container>
        {featuredImage && (
          <div className="relative mb-10 aspect-[21/9] w-full overflow-hidden rounded-5 md:mb-12">
            <Image
              src={featuredImage.src}
              alt={featuredImage.alt}
              fill
              priority
              sizes="100vw"
              className={imageClasses}
            />
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-[340px_1fr] lg:gap-12 xl:gap-16">
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-5 border border-accent-200/50 bg-accent-50/50 px-6 py-6 dark:border-accent-600/50 dark:bg-accent-800/30">
              <h3 className="mb-4 font-secondary text-lg font-bold text-accent-800 dark:text-white">
                Project overview
              </h3>
              <div className="space-y-0">
                {overviewItems.map((item, index) => (
                  <OverviewBlock
                    key={index}
                    subHeading={item.subHeading}
                    heading={item.heading}
                  />
                ))}
              </div>
            </div>

            {hasLinks && (
              <div className="rounded-5 border border-accent-200/50 bg-accent-50/50 px-6 py-6 dark:border-accent-600/50 dark:bg-accent-800/30">
                <h3 className="mb-4 font-secondary text-lg font-bold text-accent-800 dark:text-white">
                  Live link
                </h3>
                <ul className="space-y-3">
                  {project.links.map((link: ProjectLink, i: number) => (
                    <li key={i}>
                      <CustomLink
                        href={link.href}
                        openNewTab={link.openNewTab}
                        className="flex items-center gap-2 rounded-5 border border-primary/30 bg-primary/5 px-4 py-3 text-sm font-medium text-primary transition hover:border-primary hover:bg-primary hover:text-white"
                      >
                        {link.label}
                        {link.openNewTab && (
                          <FaArrowUpRightFromSquare className="h-3.5 w-3.5 shrink-0" />
                        )}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          <div className="min-w-0">
            <CaseStudySection title="The Challenge">
              <div className="space-y-4 text-accent-700 dark:text-body">
                {caseStudy.challenge.map((paragraph, i) => (
                  <p key={i} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </CaseStudySection>

            <CaseStudySection title="Our Solution">
              <div className="space-y-4 text-accent-700 dark:text-body">
                {caseStudy.solution.map((paragraph, i) => (
                  <p key={i} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </CaseStudySection>

            <CaseStudySection title="Technical Work">
              <BulletList items={caseStudy.technicalWork} />
            </CaseStudySection>

            <CaseStudySection title="Result">
              <BulletList items={caseStudy.results} />
            </CaseStudySection>

            <CaseStudySection title="Tech Stack">
              <ul className="flex flex-wrap gap-3">
                {caseStudy.techStack.map((tech, index) => (
                  <li
                    key={index}
                    className="rounded-5 border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-accent-800 dark:border-primary/40 dark:bg-primary/10 dark:text-white"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            {galleryImages.length > 0 && (
              <CaseStudySection title="Screenshots / Gallery">
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {galleryImages.map((img, i) => (
                    <GalleryImage key={i} src={img.src} alt={img.alt} />
                  ))}
                </div>
              </CaseStudySection>
            )}
          </div>
        </div>

        {(prev || next) && (
          <nav
            className="mt-14 flex flex-col gap-6 border-t border-accent-200 pt-10 dark:border-accent-600 sm:flex-row sm:items-center sm:justify-between"
            aria-label="Other projects"
          >
            {prev ? (
              <CustomLink
                href={prev.slug}
                className="group flex max-w-[280px] items-center gap-4 rounded-5 border border-accent-200/60 bg-accent-50/50 px-5 py-4 transition hover:border-primary/50 hover:bg-primary/5 dark:border-accent-600 dark:bg-accent-800/30 dark:hover:border-primary/50 dark:hover:bg-primary/10"
              >
                <span className="shrink-0 text-accent-500 transition group-hover:text-primary">
                  <FaArrowLeftLong className="text-lg" />
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-accent-500 dark:text-accent-400">
                    Previous
                  </span>
                  <span className="mt-1 block truncate font-medium text-accent-800 dark:text-white">
                    {prev.title}
                  </span>
                </div>
              </CustomLink>
            ) : (
              <div />
            )}
            {next ? (
              <CustomLink
                href={next.slug}
                className="group flex max-w-[280px] items-center gap-4 rounded-5 border border-accent-200/60 bg-accent-50/50 px-5 py-4 text-right transition hover:border-primary/50 hover:bg-primary/5 dark:border-accent-600 dark:bg-accent-800/30 dark:hover:border-primary/50 dark:hover:bg-primary/10 sm:ml-auto"
              >
                <div className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-accent-500 dark:text-accent-400">
                    Next
                  </span>
                  <span className="mt-1 block truncate font-medium text-accent-800 dark:text-white">
                    {next.title}
                  </span>
                </div>
                <span className="shrink-0 text-accent-500 transition group-hover:text-primary">
                  <FaArrowRightLong className="text-lg" />
                </span>
              </CustomLink>
            ) : (
              <div />
            )}
          </nav>
        )}
      </Container>
    </section>
  );
}
