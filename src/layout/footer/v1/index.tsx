import { footerSectionData } from '@/data/layout/footer/v1';
import { LinkProps, SectionProps } from '@/src/common-types';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import { BrandLogo } from 'src/layout/brand-logo';

export interface FooterSectionProps {
  about: {
    description: string;
    socialLinks: { icon: React.ReactNode; href: string }[];
  };
  columnOne: {
    title: string;
    links: LinkProps[];
  };
  columnTwo: {
    title: string;
    location: string;
    mails: string[];
    phoneNumbers: string[];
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
  footerBottom: {
    copyrightText: string;
    links: LinkProps[];
  };
}

export function Footer({ className }: SectionProps) {
  const { about, columnOne, columnTwo, footerBottom } = footerSectionData;

  return (
    <footer className={cn('border-t border-rule px-7 pb-10 pt-14', className)}>
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          <div data-aos="fade-up" data-aos-delay="200">
            <BrandLogo />
            <p className="mt-4 max-w-[34ch] text-[15px] text-graphite">
              {about.description}
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="400">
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

          <div data-aos="fade-up" data-aos-delay="600">
            <h3 className="mb-4 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
              {columnTwo.title}
            </h3>
            <ul aria-label="addresses" className="space-y-2.5 text-sm text-graphite">
              <li>{columnTwo.location}</li>
              {columnTwo.mails?.map((mail) => (
                <li key={mail}>
                  <a
                    href={`mailto:${mail}`}
                    className="text-ink transition hover:text-brand-green"
                  >
                    {mail}
                  </a>
                </li>
              ))}
              {columnTwo.phoneNumbers?.map((phoneNumber) => (
                <li key={phoneNumber}>
                  <a
                    href={`tel:${phoneNumber.split(' ').join('')}`}
                    className="text-ink transition hover:text-brand-green"
                  >
                    {phoneNumber}
                  </a>
                </li>
              ))}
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
