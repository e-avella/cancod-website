'use client';

import { BrandLogo } from '@/src/layout/brand-logo';

import { SiteWrap } from '@/src/components/site/site-wrap';

import { CustomLink } from '@/src/components/custom-link';

import { cn } from '@/src/utils/shadcn';

import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/project' },
  { label: 'Process', href: '/services' },
  { label: 'Team', href: '/about#team' },
];

const linkClasses =
  'relative inline-flex h-full items-center font-home-body text-sm font-medium text-graphite transition-colors hover:text-ink';

const activeLinkClasses =
  'text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-brand-green';

function isActive(href: string, pathname: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HomeHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/80 backdrop-blur-xl">
      <SiteWrap>
        <div className="flex h-[72px] items-stretch justify-between gap-6">
          <div className="flex items-center">
            <BrandLogo />
          </div>

          <nav
            className={cn(
              'font-home-body text-sm font-medium text-graphite md:self-stretch',
              open
                ? 'absolute left-0 right-0 top-[72px] flex flex-col gap-[18px] border-b border-rule bg-paper px-7 py-5'
                : 'hidden md:block'
            )}
            aria-label="Primary"
          >
            <ul
              className={cn(
                open
                  ? 'flex flex-col gap-[18px]'
                  : 'flex h-full items-stretch gap-[30px]'
              )}
            >
              {navLinks.map((link) => (
                <li
                  key={link.href}
                  className={cn(!open && 'flex h-full items-center')}
                >
                  <CustomLink
                    href={link.href}
                    aria-current={
                      isActive(link.href, pathname) ? 'page' : undefined
                    }
                    className={cn(
                      open ? 'transition-colors hover:text-ink' : linkClasses,
                      !open &&
                        isActive(link.href, pathname) &&
                        activeLinkClasses
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </CustomLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3.5">
            <CustomLink
              href="/project"
              className="hidden items-center rounded-[10px] border border-rule px-[22px] py-3.5 font-home-mono text-sm font-medium leading-none text-ink transition hover:-translate-y-0.5 hover:border-ink sm:inline-flex"
            >
              View work
            </CustomLink>

            <CustomLink
              href="/contact"
              className="inline-flex items-center rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium leading-none text-[#F4FAF6] transition hover:-translate-y-0.5 hover:border-brand-green-deep hover:bg-brand-green-deep"
            >
              Book a consultation
            </CustomLink>

            <button
              type="button"
              className="rounded-lg border border-rule p-2.5 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="block h-0.5 w-[18px] bg-ink" />

              <span className="my-[3px] block h-0.5 w-[18px] bg-ink" />

              <span className="block h-0.5 w-[18px] bg-ink" />
            </button>
          </div>
        </div>
      </SiteWrap>
    </header>
  );
}
