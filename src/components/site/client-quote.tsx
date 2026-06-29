import { CustomLink } from '@/src/components/custom-link';
import type { ClientTestimonial } from '@/data/testimonials';
import Image from 'next/image';

export function ClientQuote({
  testimonial,
  className,
}: {
  testimonial: ClientTestimonial;
  className?: string;
}) {
  return (
    <blockquote
      className={
        className ??
        'max-w-[60ch] rounded-[14px] border border-l-[3px] border-rule border-l-brand-green bg-paper px-11 py-10'
      }
    >
      <p className="font-home-heading text-[clamp(20px,2.2vw,26px)] font-semibold leading-[1.3] tracking-[-0.01em] text-ink">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <footer className="mt-[22px] flex items-center gap-3">
        <Image
          src={testimonial.image.src}
          alt={testimonial.image.alt}
          width={48}
          height={48}
          className="h-12 w-12 rounded-lg border border-rule object-cover object-top grayscale"
        />
        <div className="font-home-mono text-[13px] text-graphite">
          <div className="font-semibold text-ink">{testimonial.author}</div>
          <div className="mt-0.5">{testimonial.role}</div>
          {testimonial.linkedIn && (
            <CustomLink
              href={testimonial.linkedIn}
              openNewTab
              className="mt-1.5 inline-block text-brand-green transition hover:text-brand-green-deep"
            >
              LinkedIn ↗
            </CustomLink>
          )}
        </div>
      </footer>
    </blockquote>
  );
}
