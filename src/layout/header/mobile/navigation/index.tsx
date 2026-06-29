'use client';

import { cn } from '@/src/utils/shadcn';
import { CustomLink } from '@/src/components/custom-link';
import { usePathname } from 'next/navigation';
import { HeaderProps } from '../../desktop/v1';

function isActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

const menuItemClasses =
  'block border-b border-rule px-5 py-4 font-home-body text-base font-medium text-ink transition-colors hover:bg-paper-2 hover:text-brand-green';

export function Navigation({ menuItems }: Pick<HeaderProps, 'menuItems'>) {
  const pathname = usePathname();

  return (
    <nav aria-label="mobile navigation">
      <ul>
        {menuItems.map((menuItem, index) => (
          <li key={index}>
            {'title' in menuItem ? (
              <>
                <span className={cn(menuItemClasses, 'text-graphite')}>
                  {menuItem.title}
                </span>
                {menuItem.subMenuItems?.map((subMenuItem, subIndex) => (
                  <CustomLink
                    key={subIndex}
                    href={subMenuItem.href}
                    openNewTab={subMenuItem.openNewTab}
                    className={cn(menuItemClasses, 'pl-8 text-graphite')}
                  >
                    {subMenuItem.label}
                  </CustomLink>
                ))}
              </>
            ) : (
              <CustomLink
                href={menuItem.href}
                openNewTab={menuItem.openNewTab}
                aria-current={
                  isActive(menuItem.href, pathname) ? 'page' : undefined
                }
                className={cn(
                  menuItemClasses,
                  isActive(menuItem.href, pathname) && 'bg-paper-2 text-ink'
                )}
              >
                {menuItem.label}
              </CustomLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
