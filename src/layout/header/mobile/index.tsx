import { SiteWrap } from '@/src/components/site/site-wrap';
import { BrandLogo } from '../../brand-logo';
import { cn } from '@/src/utils/shadcn';
import { headerData } from '@/data/layout/header/v1';
import { OffCanvas } from './off-canvas';

export const headerWrapperClasses = cn(
  'fixed left-0 top-0 z-50 w-full border-b border-rule bg-paper/80 backdrop-blur-xl lg:hidden'
);

export function MobileHeader() {
  const { menuItems } = headerData;

  return (
    <div className="relative block lg:hidden">
      <div className="h-[72px]" aria-hidden="true" />

      <div className={headerWrapperClasses}>
        <SiteWrap>
          <div className="flex h-[72px] items-center justify-between gap-4">
            <BrandLogo />
            <OffCanvas menuItems={menuItems} />
          </div>
        </SiteWrap>
      </div>
    </div>
  );
}
