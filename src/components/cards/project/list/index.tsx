import { ImageProps } from '@/src/common-types';
import { Button } from '@/src/components/button';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import Image from 'next/image';

export interface ProjectListCardProps {
  slug: string;
  image: Omit<ImageProps, 'width' | 'height'>;
  title: string;
  projectType: string;
  result: string;
  technologies: string[];
}

export function ProjectListCard({
  slug,
  image,
  title,
  projectType,
  result,
  technologies,
}: ProjectListCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-5 bg-white shadow-3 transition-transform duration-350 hover:[transform:translateY(-.5rem)] dark:bg-accent-700 dark:shadow-none">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-secondary text-lg font-bold text-accent-900 dark:text-white md:text-xl">
          {title}
        </h3>
        <p className="mt-2 text-sm font-semibold text-primary dark:text-primary-light">
          {projectType}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-accent-800 dark:text-body">
          {result}
        </p>
        {technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <li
                key={index}
                className="rounded-5 border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-accent-800 dark:border-primary/30 dark:bg-primary/10 dark:text-white"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
        <Button
          asChild
          className={cn(
            'mt-6 w-full rounded-5 border border-current bg-transparent text-accent-900 hover:border-primary hover:bg-transparent hover:text-primary dark:border-accent-900 dark:bg-accent-900 dark:text-white dark:hover:text-primary',
            'before:hidden after:hidden',
            '!min-h-[3rem] text-sm'
          )}
        >
          <CustomLink href={slug} aria-label={`View case study for ${title}`}>
            View case study
          </CustomLink>
        </Button>
      </div>
    </article>
  );
}
