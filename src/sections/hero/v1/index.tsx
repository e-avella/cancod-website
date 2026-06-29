import { ImageProps, LinkProps } from '@/src/common-types';
import { Button } from '@/src/components/button';
import { Container } from '@/src/components/container';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import { heroData } from '@/data/hero/v1';
import { FaCheckCircle } from 'react-icons/fa';
import { Shapes } from './shapes';
import Image from 'next/image';

const secondaryButtonClasses = cn(
  'relative z-[2] inline-flex min-h-[3.5rem] items-center justify-center gap-3 rounded-full border-2 border-primary bg-transparent px-6 py-2 font-secondary text-base font-bold uppercase tracking-wide text-accent-900 transition-colors duration-300 hover:bg-primary hover:text-white dark:text-white md:min-h-[3.75rem] md:px-7 md:py-3'
);

export interface HeroProps {
  title: string;
  subtitle: string;
  primaryButton: LinkProps;
  secondaryButton: LinkProps;
  trustPoints: string[];
  image: Omit<ImageProps, 'width' | 'height'>;
}

/** This section is expected to be used at the top of a given page */
export function Hero() {
  const {
    title,
    subtitle,
    primaryButton,
    secondaryButton,
    trustPoints,
    image,
  } = heroData;

  return (
    <section className="relative overflow-hidden">
      <div className="relative flex min-h-[680px] flex-col justify-center py-24 md:min-h-[760px] lg:min-h-screen lg:py-[9.375rem]">
        <Shapes />

        <div className="absolute inset-0 -z-[2]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            fetchPriority="high"
            quality={80}
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        <div
          aria-hidden="true"
          className={cn(
            'absolute inset-0 -z-[1] bg-accent-700 bg-blend-luminosity',
            'before:absolute before:inset-0 before:bg-[#EDF8FE] before:opacity-80 dark:before:bg-accent-900',
            'after:absolute after:inset-0 after:[background:linear-gradient(180deg,rgba(255,255,255,0)_0%,#FFFFFF_100%)] dark:after:[background:linear-gradient(180deg,rgba(20,20,22,0.00)_0%,#141416_100%)]'
          )}
        />

        <Container>
          <div className="relative z-10 mx-auto max-w-[860px] text-center text-accent-900 dark:text-white lg:mt-[60px]">
            <div className="space-y-6 md:space-y-8">
              <h1 className="font-secondary text-2xl font-bold leading-[1.15] md:text-3xl lg:text-[2.75rem]">
                {title}
              </h1>
              <p className="mx-auto max-w-[720px] text-base leading-relaxed text-accent-800 dark:text-accent-100 md:text-lg">
                {subtitle}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild className="rounded-full">
                  <CustomLink
                    aria-label={primaryButton.label}
                    href={primaryButton.href}
                    openNewTab={primaryButton.openNewTab}
                  >
                    <span>{primaryButton.label}</span>
                    <svg
                      width={28}
                      height={9}
                      viewBox="0 0 28 9"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M27.7911 5.02543C27.9863 4.83016 27.9863 4.51358 27.7911 4.31832L24.6091 1.13634C24.4138 0.941077 24.0972 0.941077 23.902 1.13634C23.7067 1.3316 23.7067 1.64818 23.902 1.84345L26.7304 4.67187L23.902 7.5003C23.7067 7.69556 23.7067 8.01214 23.902 8.20741C24.0972 8.40267 24.4138 8.40267 24.6091 8.20741L27.7911 5.02543ZM0.4375 5.17188L27.4375 5.17187L27.4375 4.17187L0.4375 4.17188L0.4375 5.17188Z" />
                    </svg>
                  </CustomLink>
                </Button>
                <CustomLink
                  aria-label={secondaryButton.label}
                  href={secondaryButton.href}
                  openNewTab={secondaryButton.openNewTab}
                  className={secondaryButtonClasses}
                >
                  {secondaryButton.label}
                </CustomLink>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {trustPoints.length > 0 && (
        <Container>
          <ul className="relative z-10 -mt-6 grid gap-4 pb-12 md:grid-cols-3 md:gap-6 lg:pb-16">
            {trustPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-left">
                <FaCheckCircle
                  className="mt-0.5 shrink-0 text-lg text-primary"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-accent-800 dark:text-accent-100 md:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      )}
    </section>
  );
}
