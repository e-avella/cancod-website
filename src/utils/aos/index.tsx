'use client';

import { useEffect } from 'react';

export function AOSInit() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    let cancelled = false;

    const initAos = async () => {
      if (cancelled) return;

      await import('aos/dist/aos.css');
      const { default: AOS } = await import('aos');

      if (cancelled) return;

      AOS.init({
        duration: 600,
        offset: 40,
        once: true,
        disable: window.innerWidth < 768 ? 'phone' : false,
      });
    };

    const scheduleInit = () => {
      void initAos();
    };

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(scheduleInit);
    } else {
      timeoutId = setTimeout(scheduleInit, 200);
    }

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return null;
}
