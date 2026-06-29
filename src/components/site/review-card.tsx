import { CustomLink } from '@/src/components/custom-link';
import type { ClientTestimonial } from '@/data/testimonials';
import Image from 'next/image';
import { StarRating } from './star-rating';

export function ReviewCard({ review }: { review: ClientTestimonial }) {
  return (
    <article className="flex flex-col rounded-[14px] border border-rule bg-paper p-6 sm:p-[26px_24px]">
      <div className="mb-4 flex items-center gap-2.5">
        <StarRating rating={review.rating ?? 5} className="text-[15px]" />
        {review.source && (
          <span className="ml-auto font-home-mono text-[11px] text-graphite">
            {'// '}
            {review.source}
          </span>
        )}
      </div>

      {review.tag && (
        <span className="mb-3.5 self-start rounded-full bg-paper-2 px-[9px] py-1 font-home-mono text-[11px] text-graphite">
          {review.tag}
        </span>
      )}

      <p className="flex-1 text-[15.5px] leading-[1.55] text-ink">
        &ldquo;{review.quote}&rdquo;
      </p>

      <footer className="mt-5 flex items-center gap-3 border-t border-rule pt-[18px]">
        <Image
          src={review.image.src}
          alt={review.image.alt}
          width={40}
          height={40}
          className="h-10 w-10 rounded-[9px] border border-dashed border-rule object-cover object-top"
        />
        <div>
          <div className="font-home-heading text-[15px] font-bold text-ink">
            {review.author}
          </div>
          <div className="mt-0.5 font-home-mono text-xs text-graphite">
            {review.role}
          </div>
          {review.linkedIn && (
            <CustomLink
              href={review.linkedIn}
              openNewTab
              className="mt-1 inline-block font-home-mono text-[11px] text-brand-green transition hover:text-brand-green-deep"
            >
              LinkedIn ↗
            </CustomLink>
          )}
        </div>
      </footer>
    </article>
  );
}
