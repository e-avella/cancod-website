import { homeProjects } from '@/data/home-page';
import { CustomLink } from '@/src/components/custom-link';
import { sectionHeadingContentGap } from '@/src/components/site/section-intro';
import Image from 'next/image';
import { Eyebrow } from './eyebrow';
import { Reveal } from './reveal';

export function HomeWork() {
  return (
    <section className="px-7 pb-[92px] pt-0" id="work">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <div className="max-w-[54ch]">
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="mt-4 font-home-heading text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
              Shopify stores &amp; apps we&apos;ve shipped.
            </h2>
            <p className="mt-4 text-lg text-graphite">
              A problem, the build, and what changed — drawn from our live
              client portfolio.
            </p>
          </div>
        </Reveal>

        <div
          className={`${sectionHeadingContentGap} grid gap-5 md:grid-cols-2`}
        >
          {homeProjects.map((project) => (
            <Reveal key={project.slug}>
              <CustomLink
                href={project.slug}
                className="group block overflow-hidden rounded-[14px] border border-rule bg-paper transition hover:-translate-y-1 hover:shadow-[0_22px_48px_-30px_rgba(20,24,15,0.5)]"
              >
                <div className="relative h-[184px] overflow-hidden border-b border-rule bg-gradient-to-br from-paper-2 to-[#D9DCD1]">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        'linear-gradient(var(--tw-rule, #D7D9CF) 1px, transparent 1px), linear-gradient(90deg, var(--tw-rule, #D7D9CF) 1px, transparent 1px)',
                      backgroundSize: '30px 30px',
                    }}
                    aria-hidden="true"
                  />
                </div>
                <div className="p-6">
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
                  <h3 className="font-home-heading text-[22px] font-bold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-graphite">
                    {project.projectType}
                  </p>
                  <div className="mt-4 border-t border-rule pt-4 font-home-mono text-[13px] text-ink">
                    Result →{' '}
                    <span className="text-brand-green">{project.result}</span>
                  </div>
                </div>
              </CustomLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
