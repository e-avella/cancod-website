'use client';

import { LinkProps } from '@/src/common-types';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { CustomLink } from '@/src/components/custom-link';
import { BrandLogo } from '../../../brand-logo';
import { Navigation } from '../common/navigation';
import { headerData } from 'data/layout/header/v1';

interface SubMenu {
  title: string;
  subMenuItems: LinkProps[];
}

export interface HeaderProps {
  contactInfo: {
    title: string;
    phone: string;
    mail?: string;
  };
  menuItems: (LinkProps | SubMenu)[];
}

export function Header() {
  const { menuItems } = headerData;

  return (
    <header className="sticky top-0 z-50 hidden border-b border-rule bg-paper/80 backdrop-blur-xl lg:block">
      <SiteWrap>
        <div className="flex h-[72px] items-stretch justify-between gap-6">
          <div className="flex flex-none items-center">
            <BrandLogo />
          </div>

          {menuItems && menuItems.length > 0 && (
            <Navigation menuItems={menuItems} />
          )}

          <div className="hidden flex-none items-center gap-3.5 xl:flex">
            <CustomLink
              href="/project"
              className="inline-flex items-center rounded-[10px] border border-rule px-[22px] py-3.5 font-home-mono text-sm font-medium leading-none text-ink transition hover:-translate-y-0.5 hover:border-ink"
            >
              View work
            </CustomLink>
            <CustomLink
              href="/contact"
              className="inline-flex items-center rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium leading-none text-[#F4FAF6] transition hover:-translate-y-0.5 hover:border-brand-green-deep hover:bg-brand-green-deep"
            >
              Book a consultation
            </CustomLink>
          </div>
        </div>
      </SiteWrap>
    </header>
  );
}
