'use client';

import { useStickyHeader } from '@/src/layout/header/utils/use-sticky-header';
import { cn } from '@/src/utils/shadcn';
import { FaArrowTurnUp } from 'react-icons/fa6';

export function ScrollToTopButton() {
  const isSticky = useStickyHeader(700);

  const isBrowser = () => typeof window !== 'undefined';
  function scrollToTop() {
    if (!isBrowser()) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button
      aria-label="Scroll to top"
      className={cn(
        'group fixed bottom-[-10%] right-7 z-444 grid h-12 w-12 place-items-center rounded-[10px] border border-brand-green bg-brand-green font-home-mono text-sm text-[#F4FAF6] [transition:1s_ease] hover:bg-brand-green-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green md:right-[50px]',
        isSticky ? '!bottom-8 opacity-100' : 'opacity-0'
      )}
      onClick={scrollToTop}
    >
      <FaArrowTurnUp />
    </button>
  );
}
