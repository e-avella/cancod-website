import { FaLinkedinIn } from 'react-icons/fa6';
import { ImageProps } from '@/src/common-types';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import Image from 'next/image';
import { ClassValue } from 'clsx';

interface Social {
  icon: React.ReactNode;
  href: string;
}

export interface TeamCardProps {
  slug: string;
  image?: Omit<ImageProps, 'width' | 'height'>;
  name: string;
  about: string;
  description?: string;
  linkedIn?: string;
  socials: Social[];
  contentWrapperClassName?: ClassValue;
}

export function TeamCard({
  slug: _slug,
  image,
  name,
  about,
  description,
  linkedIn,
  socials: _socials,
  contentWrapperClassName,
}: TeamCardProps) {
  const hasImage = image?.src;

  return (
    <div className="group">
      {hasImage && (
        <div
          className={cn(
            'relative z-1 overflow-hidden rounded-5',
            'after:pointer-events-none after:absolute after:left-0 after:top-0 after:z-1 after:h-0 after:w-full after:bg-white/30 after:opacity-100',
            'group-hover:transition-all group-hover:after:h-full group-hover:after:opacity-0 group-hover:after:duration-400 group-hover:after:ease-linear'
          )}
        >
          <Image
            src={image.src}
            alt={image.alt || `${name}, ${about} at CanCod`}
            width={640}
            height={712}
            sizes="
              (min-width:768px) 50vw, 
              (min-width:1024px) 33vw,
              100vw
            "
            className="object-cover transition-transform duration-500 [transform:scale(1.05)] group-hover:[transform:scale(1)]"
          />
        </div>
      )}
      <div
        className={cn(
          hasImage
            ? 'mt-[-70px] rounded-5 bg-white p-5 pr-[50px] pt-[93PX] text-center shadow-lg dark:bg-accent-900'
            : 'rounded-5 bg-white p-6 text-center shadow-md transition-shadow hover:shadow-lg dark:bg-accent-900',
          contentWrapperClassName
        )}
      >
        <h3 className="h3 mb-2">
          <span className="text-accent-900 dark:text-white">{name}</span>
        </h3>
        <p className="mb-3 font-semibold text-primary dark:text-primary-light">
          {about}
        </p>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-accent-600 dark:text-body/80">
            {description}
          </p>
        )}
        {linkedIn && (
          <div className="mt-4">
            <CustomLink
              href={linkedIn}
              openNewTab
              aria-label={`${name} on LinkedIn`}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-light dark:text-primary-light dark:hover:text-primary"
            >
              <FaLinkedinIn aria-hidden="true" />
              <span>LinkedIn</span>
            </CustomLink>
          </div>
        )}
      </div>
    </div>
  );
}
