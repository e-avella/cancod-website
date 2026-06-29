import { SectionHeading } from '@/src/components/section-heading';
import { SectionHeadingWithoutStylingProps } from '@/src/components/section-heading/interface';
import {
  ProjectCard,
  PortfolioCardProps,
} from '@/src/components/cards/project/v1';
import {
  ProjectListCard,
  ProjectListCardProps,
} from '@/src/components/cards/project/list';
import { getStaggeredDelay } from '@/src/utils/set-staggered-delay';
import { cn } from '@/src/utils/shadcn';

export interface ProjectSectionProps {
  sectionHeading: SectionHeadingWithoutStylingProps;
  works: PortfolioCardProps[] | ProjectListCardProps[];
  isWave?: boolean;
  layout?: 'overlay' | 'detailed';
}

export function ProjectSection({
  sectionHeading,
  works,
  isWave = false,
  layout = 'overlay',
}: ProjectSectionProps) {
  const isDetailed = layout === 'detailed';

  return (
    <section className="section-padding-primary overflow-hidden">
      <div className="mx-auto max-w-[1762px] px-4">
        <div
          className={cn(
            'mx-auto',
            isDetailed ? 'max-w-[860px]' : 'max-w-[630px]'
          )}
        >
          <div data-aos="fade-up" data-aos-delay="100">
            <SectionHeading
              {...sectionHeading}
              alignment="center"
              hasBottomSpacing
            />
          </div>
        </div>
        {works && works.length > 0 && (
          <div
            className={cn(
              'mx-auto grid gap-6 sm:gap-8',
              isDetailed
                ? 'max-w-7xl md:grid-cols-2 xl:grid-cols-3'
                : 'max-w-7xl md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            )}
          >
            {works.map((work, index) => (
              <div
                key={index}
                data-aos={
                  isWave
                    ? getStaggeredDelay(['fade-down', 'fade-up'], index)
                    : 'fade-up'
                }
                data-aos-delay={getStaggeredDelay([200, 350, 500, 650], index)}
                className={cn(
                  isWave
                    ? getStaggeredDelay(['lg:mt-[70px]', 'mt-0'], index)
                    : '',
                  isDetailed && 'h-full'
                )}
              >
                {isDetailed ? (
                  <ProjectListCard {...(work as ProjectListCardProps)} />
                ) : (
                  <ProjectCard {...(work as PortfolioCardProps)} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
