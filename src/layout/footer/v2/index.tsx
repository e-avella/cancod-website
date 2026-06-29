import { footerSectionData } from '@/data/layout/footer/v2';
import { LinkProps, SectionProps } from '@/src/common-types';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import { BrandLogo } from 'src/layout/brand-logo';
import { ClassValue } from 'clsx';

export interface FooterSectionProps {
  socialLinks?: { icon: React.ReactNode; href: string }[];
  columnOne: {
    title: string;
    links: LinkProps[];
  };
  columnTwo: {
    title: string;
    links: LinkProps[];
  };
  columnThree?: {
    title: string;
    blogs: {
      slug: string;
      image: Omit<import('@/src/common-types').ImageProps, 'width' | 'height'>;
      date: string;
      title: string;
    }[];
  };
  columnFour: {
    title: string;
    location: string;
    mail: string;
    phoneNumber: string;
  };
  footerBottom: {
    copyrightText: string;
    links: LinkProps[];
  };
}

interface Props extends SectionProps {
  footerTopClassName?: ClassValue;
}

export function Footer({ className, footerTopClassName }: Props) {
  const { columnOne, columnTwo, columnFour, footerBottom } = footerSectionData;

  return (
    <footer className={cn('border-t border-rule px-7 pb-10 pt-14', className)}>
      <div className="mx-auto max-w-[1180px]">
        <div
          className={cn(
            'mb-10 flex items-center justify-between',
            footerTopClassName
          )}
        >
          <BrandLogo />
        </div>

        <div className="grid gap-10 border-y border-rule py-14 md:grid-cols-2 lg:grid-cols-3">
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              {columnOne.title}
            </h3>
            {columnOne.links?.length > 0 && (
              <nav aria-label="footer links navigation">
                <ul className="space-y-2.5">
                  {columnOne.links.map((link) => (
                    <li key={link.label}>
                      <CustomLink
                        href={link.href}
                        openNewTab={link.openNewTab}
                        className="text-[15px] text-ink transition hover:text-brand-green"
                      >
                        {link.label}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <div data-aos="fade-up" data-aos-delay="400">
            <h3 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              {columnTwo.title}
            </h3>
            {columnTwo.links?.length > 0 && (
              <nav aria-label="footer links navigation">
                <ul className="space-y-2.5">
                  {columnTwo.links.map((link) => (
                    <li key={link.label}>
                      <CustomLink
                        href={link.href}
                        openNewTab={link.openNewTab}
                        className="text-[15px] text-ink transition hover:text-brand-green"
                      >
                        {link.label}
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>

          <div data-aos="fade-up" data-aos-delay="600">
            <h3 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              {columnFour.title}
            </h3>
            <ul aria-label="addresses" className="space-y-2.5 text-sm text-graphite">
              <li>
                <a
                  href={`tel:${columnFour.phoneNumber.split(' ').join('')}`}
                  className="text-ink transition hover:text-brand-green"
                >
                  {columnFour.phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${columnFour.mail}`}
                  className="text-ink transition hover:text-brand-green"
                >
                  {columnFour.mail}
                </a>
              </li>
              <li>{columnFour.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
          <span className="font-home-mono text-[12.5px] text-graphite">
            {footerBottom.copyrightText}
          </span>
          {footerBottom.links?.length > 0 && (
            <nav aria-label="footer bottom navigation">
              <ul className="flex flex-wrap items-center gap-x-4 md:gap-x-7">
                {footerBottom.links.map((link) => (
                  <li key={link.label}>
                    <CustomLink
                      href={link.href}
                      openNewTab={link.openNewTab}
                      className="font-home-mono text-[12.5px] text-graphite transition hover:text-brand-green"
                    >
                      {link.label}
                    </CustomLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
