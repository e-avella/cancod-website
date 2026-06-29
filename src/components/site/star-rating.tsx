import { cn } from '@/src/utils/shadcn';

export function StarRating({
  rating = 5,
  className,
}: {
  rating?: number;
  className?: string;
}) {
  return (
    <span
      className={cn('tracking-[2px] text-[#D8A657]', className)}
      aria-label={`Rated ${rating} out of 5`}
    >
      {'★'.repeat(5)}
    </span>
  );
}
