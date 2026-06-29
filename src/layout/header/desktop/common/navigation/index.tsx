'use client';

import { cn } from '@/src/utils/shadcn';
import { CustomLink } from '@/src/components/custom-link';
import { usePathname } from 'next/navigation';
import { HeaderProps } from '../../v1';
import { FaChevronDown } from 'react-icons/fa6';

const linkClasses =
  'relative inline-flex h-full items-center font-home-body text-sm font-medium text-graphite transition-colors duration-200 hover:text-ink';

const activeLinkClasses =
  'text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-brand-green';

function isActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navigation({ menuItems }: Pick<HeaderProps, 'menuItems'>) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="primary navigation"
      className="hidden self-stretch lg:block"
    >
      <ul className="flex h-full items-stretch gap-[30px]">
        {menuItems.map((menuItem, index) => (
          <li
            key={index}
            className="group/menu-item relative flex h-full items-center"
          >
            {'title' in menuItem ? (
              <>
                <span className={linkClasses}>
                  <span>{menuItem.title}</span>
                  <span className="ml-1.5 text-[10px]">
                    <FaChevronDown />
                  </span>
                </span>
                {menuItem.subMenuItems && menuItem.subMenuItems.length > 0 && (
                  <nav
                    aria-label="sumenu-items"
                    className={cn(
                      'absolute left-0 top-full z-40 w-[230px] origin-[0_0_0] scale-y-0 overflow-hidden rounded-[10px] border border-rule bg-paper pt-2 shadow-[0_18px_40px_-28px_rgba(20,24,15,0.5)] transition-transform duration-350 group-hover/menu-item:scale-y-100'
                    )}
                  >
                    <ul className="grid divide-y divide-rule">
                      {menuItem.subMenuItems.map((subMenuItem, subIndex) => (
                        <li key={subIndex} className="leading-none">
                          <CustomLink
                            href={subMenuItem.href}
                            openNewTab={subMenuItem.openNewTab}
                            className="flex min-h-[50px] items-center px-4 py-2 pr-6 font-home-body text-[15px] font-normal capitalize text-ink transition-colors duration-200 hover:bg-paper-2"
                          >
                            {subMenuItem.label}
                          </CustomLink>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </>
            ) : (
              <CustomLink
                href={menuItem.href}
                openNewTab={menuItem.openNewTab}
                aria-current={
                  isActive(menuItem.href, pathname) ? 'page' : undefined
                }
                className={cn(
                  linkClasses,
                  isActive(menuItem.href, pathname) && activeLinkClasses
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
