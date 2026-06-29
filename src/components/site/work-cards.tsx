import type { ProjectLink } from '@/data/projects';
import { getProjectsForListCards } from '@/data/projects';
import { CustomLink } from '@/src/components/custom-link';
import { LiveStoreLink } from '@/src/components/site/live-store-link';
import Image from 'next/image';
import { Reveal } from '@/src/sections/home/reveal';

interface WorkCardProject {
  slug: string;
  title: string;
  projectType: string;
  technologies: string[];
  result: string;
  image: { src: string; alt: string };
  liveSite?: ProjectLink;
}

export function WorkCards({
  projects,
  showCta = false,
}: {
  projects?: WorkCardProject[];
  showCta?: boolean;
}) {
  const items = projects ?? getProjectsForListCards();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((project) => (
        <Reveal key={project.slug}>
          <article className="group overflow-hidden rounded-[14px] border border-rule bg-paper transition hover:-translate-y-1 hover:shadow-[0_22px_48px_-30px_rgba(20,24,15,0.5)]">
            <CustomLink href={project.slug} className="block">
              <div className="relative h-[184px] overflow-hidden border-b border-rule bg-gradient-to-br from-paper-2 to-[#D9DCD1]">
                {project.image.src ? (
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center font-home-heading text-[34px] font-extrabold tracking-[-0.02em] text-[#C2C6B8]">
                    {project.title}
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(#D7D9CF 1px, transparent 1px), linear-gradient(90deg, #D7D9CF 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                  }}
                  aria-hidden="true"
                />
              </div>
              <div className="p-6">
                {project.technologies.length > 0 && (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-paper-2 px-2.5 py-1 font-home-mono text-[11px] text-graphite"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <h3 className="font-home-heading text-[22px] font-bold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-[15px] text-graphite">
                  {project.projectType}
                </p>
                {project.result && (
                  <div className="mt-4 border-t border-rule pt-4 font-home-mono text-[13px] text-ink">
                    Result →{' '}
                    <span className="text-brand-green">{project.result}</span>
                  </div>
                )}
              </div>
            </CustomLink>

            {project.liveSite && (
              <div className="border-t border-rule px-6 py-4">
                <LiveStoreLink
                  href={project.liveSite.href}
                  prefix="Live store: "
                />
              </div>
            )}
          </article>
        </Reveal>
      ))}

      {showCta && (
        <Reveal>
          <CustomLink
            href="/contact"
            className="group block overflow-hidden rounded-[14px] border border-rule bg-paper transition hover:-translate-y-1 hover:border-ink"
          >
            <div className="relative flex h-[184px] items-center justify-center border-b border-rule bg-gradient-to-br from-paper-2 to-[#D9DCD1]">
              <span className="font-home-heading text-[34px] font-extrabold text-[#C2C6B8]">
                Your brand
              </span>
            </div>
            <div className="p-6">
              <span className="rounded-full bg-paper-2 px-2.5 py-1 font-home-mono text-[11px] text-graphite">
                Next
              </span>
              <h3 className="mt-3 font-home-heading text-[22px] font-bold text-ink">
                Your project here
              </h3>
              <p className="mt-2 text-[15px] text-graphite">
                Tell us what you&apos;re building and become the next case
                study.
              </p>
              <div className="mt-4 border-t border-rule pt-4 font-home-mono text-[13px] text-ink">
                Result →{' '}
                <span className="text-brand-green">let&apos;s talk</span>
              </div>
            </div>
          </CustomLink>
        </Reveal>
      )}
    </div>
  );
}
