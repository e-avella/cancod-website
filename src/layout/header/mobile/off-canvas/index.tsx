import { ScrollArea } from '@/src/components/ui/scroll-area';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from '@/src/components/ui/sheet';
import { cn } from '@/src/utils/shadcn';
import { FaEnvelope, FaPhone } from 'react-icons/fa6';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { CustomLink } from '@/src/components/custom-link';
import { X } from 'lucide-react';
import { HeaderProps } from '../../desktop/v1';
import { Navigation } from '../navigation';
import { BrandLogo } from '@/src/layout/brand-logo';
import { headerData } from '@/data/layout/header/v1';
import { companyContact } from '@/src/lib/company';

const mainTitleClasses = cn(
  'relative mb-6 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite'
);

const addressIconParentClasses = cn('flex-none self-start text-brand-green');
const addressItemClasses = cn('flex gap-4');
const textColor = cn(
  'text-ink transition-colors duration-300 hover:text-brand-green'
);

export function OffCanvas({ menuItems }: Pick<HeaderProps, 'menuItems'>) {
  const { contactInfo } = headerData;

  return (
    <Sheet>
      <SheetTrigger
        aria-label="Mobile menu"
        aria-controls="mobile-hamburger-menu"
        className="rounded-lg border border-rule p-2.5 text-ink"
      >
        <span className="block h-0.5 w-[18px] bg-ink" />
        <span className="my-[3px] block h-0.5 w-[18px] bg-ink" />
        <span className="block h-0.5 w-[18px] bg-ink" />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="z-444 !max-w-[300px] border-r border-rule bg-paper p-0"
      >
        <ScrollArea viewportClassName="h-[100vh]" scrollBarClassName="w-0">
          <div className="grid gap-8">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-paper/90 px-5 py-4 backdrop-blur-sm">
              <BrandLogo />
              <SheetClose className="rounded-sm text-ink transition-colors hover:text-brand-green focus:outline-none focus:ring-0">
                <X className="h-6 w-6" />
                <span className="sr-only">Close</span>
              </SheetClose>
            </div>

            <Navigation menuItems={menuItems} />

            <div className="px-5 pb-10">
              <h3 className={mainTitleClasses}>Contact</h3>
              <ul aria-label="addresses" className="grid gap-3">
                <li className={addressItemClasses}>
                  <span className={addressIconParentClasses}>
                    <FaPhone />
                  </span>
                  <a
                    href={`tel:${companyContact.phoneTel}`}
                    className={textColor}
                  >
                    {contactInfo.phone}
                  </a>
                </li>
                {contactInfo.mail && (
                  <li className={addressItemClasses}>
                    <span className={addressIconParentClasses}>
                      <FaEnvelope />
                    </span>
                    <a
                      href={`mailto:${contactInfo.mail}`}
                      className={textColor}
                    >
                      {contactInfo.mail}
                    </a>
                  </li>
                )}
                <li className={addressItemClasses}>
                  <span className={addressIconParentClasses}>
                    <FaMapMarkerAlt />
                  </span>
                  <address className={cn(textColor, 'not-italic')}>
                    {companyContact.fullAddress}
                  </address>
                </li>
              </ul>
              <CustomLink
                href="/contact"
                className="mt-8 inline-flex w-full items-center justify-center rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6]"
              >
                Book a consultation
              </CustomLink>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
