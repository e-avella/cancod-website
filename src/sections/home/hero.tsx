'use client';

import { homeHeroSlides } from '@/data/home-page/hero-slides';
import { SiteWrap } from '@/src/components/site/site-wrap';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Eyebrow } from './eyebrow';
import { HeroCodePanel } from './hero-code-panel';

const AUTOPLAY_DELAY = 6000;

export function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [carouselHeight, setCarouselHeight] = useState<number | undefined>();
  const carouselRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slideCount = homeHeroSlides.length;

  const sizeCarousel = useCallback(() => {
    const heights = slideRefs.current.map((slide) => slide?.offsetHeight ?? 0);
    const max = Math.max(...heights, 0);
    if (max > 0) setCarouselHeight(max);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + slideCount) % slideCount);
    },
    [slideCount]
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    if (playing && !reducedMotion) {
      timerRef.current = setInterval(() => {
        setActiveIndex((current) => (current + 1) % slideCount);
      }, AUTOPLAY_DELAY);
    }
  }, [clearTimer, playing, reducedMotion, slideCount]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const prefersReduced = media.matches;
      setReducedMotion(prefersReduced);
      if (prefersReduced) setPlaying(false);
    };
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer, clearTimer]);

  useEffect(() => {
    sizeCarousel();
    const timeout = window.setTimeout(sizeCarousel, 300);
    window.addEventListener('resize', sizeCarousel);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('resize', sizeCarousel);
    };
  }, [sizeCarousel, activeIndex]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        next();
        startTimer();
      }
      if (event.key === 'ArrowLeft') {
        prev();
        startTimer();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [next, prev, startTimer]);

  const handleManualNav = (index: number) => {
    goTo(index);
    startTimer();
  };

  return (
    <section className="relative overflow-hidden pb-14 pt-[72px] md:pb-[56px]">
      <div
        className="pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,#000_0%,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(#D7D9CF 1px, transparent 1px), linear-gradient(90deg, #D7D9CF 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
        aria-hidden="true"
      />

      <SiteWrap>
        <div
          ref={carouselRef}
          className="relative z-[1]"
          style={carouselHeight ? { height: carouselHeight } : undefined}
          aria-roledescription="carousel"
          aria-label="What CanCod builds"
          onMouseEnter={clearTimer}
          onMouseLeave={startTimer}
          onFocusCapture={clearTimer}
          onBlurCapture={(event) => {
            if (!carouselRef.current?.contains(event.relatedTarget as Node)) {
              startTimer();
            }
          }}
        >
          {homeHeroSlides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={slide.id}
                ref={(element) => {
                  slideRefs.current[index] = element;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={slide.ariaLabel}
                aria-hidden={!isActive}
                className={cn(
                  'absolute inset-x-0 top-0 flex items-center transition-[opacity,transform,visibility] duration-500 ease-in-out motion-reduce:transition-none',
                  isActive
                    ? 'visible translate-y-0 opacity-100'
                    : 'pointer-events-none invisible translate-y-2.5 opacity-0'
                )}
              >
                <div className="grid w-full items-center gap-[34px] lg:grid-cols-[1.05fr_1fr] lg:gap-[54px]">
                  <div>
                    <Eyebrow>{slide.eyebrow}</Eyebrow>
                    <h1 className="mt-[22px] font-home-heading text-[clamp(36px,4.6vw,58px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
                      {slide.titleBefore}
                      <span className="text-brand-green">
                        {slide.titleHighlight}
                      </span>
                      {slide.titleAfter}
                    </h1>
                    <p className="mt-[22px] max-w-[31em] text-[19px] text-graphite md:text-[19px]">
                      {slide.lede}
                    </p>
                    <div className="mt-[30px] flex flex-wrap gap-3.5">
                      <CustomLink
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6] transition hover:-translate-y-0.5 hover:bg-brand-green-deep"
                      >
                        Book a consultation
                        <span
                          className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </CustomLink>
                      <CustomLink
                        href="/project"
                        className="inline-flex items-center rounded-[10px] border border-rule px-[22px] py-3.5 font-home-mono text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:border-ink"
                      >
                        See case studies
                      </CustomLink>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-[26px]">
                      {slide.meta.map((item) => (
                        <div key={item.label} className="flex flex-col gap-0.5">
                          <span className="font-home-mono text-[13px] text-graphite">
                            {item.label}
                          </span>
                          <span className="font-home-mono text-[13px] font-semibold text-ink">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <HeroCodePanel variant={slide.codeVariant} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-[2] mt-9 flex items-center gap-[18px]">
          <button
            type="button"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-rule bg-paper text-ink transition hover:-translate-y-0.5 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            aria-label="Previous slide"
            onClick={() => {
              prev();
              startTimer();
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-rule bg-paper text-ink transition hover:-translate-y-0.5 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
            aria-label="Next slide"
            onClick={() => {
              next();
              startTimer();
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Choose slide"
          >
            {homeHeroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-label={`Slide ${index + 1}`}
                aria-selected={index === activeIndex}
                className={cn(
                  'h-[9px] rounded-full border-none bg-rule p-0 transition-[width,background-color] duration-300 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green',
                  index === activeIndex
                    ? 'w-[30px] rounded-[5px] bg-brand-green'
                    : 'w-[9px]'
                )}
                onClick={() => handleManualNav(index)}
              />
            ))}
          </div>

          <div className="ml-auto hidden items-center gap-2.5 font-home-mono text-[12.5px] text-graphite sm:flex">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 bg-transparent transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              aria-label={playing ? 'Pause autoplay' : 'Resume autoplay'}
              onClick={() => setPlaying((value) => !value)}
            >
              <span aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
              <span>{playing ? 'auto' : 'paused'}</span>
            </button>
          </div>
        </div>
      </SiteWrap>
    </section>
  );
}
