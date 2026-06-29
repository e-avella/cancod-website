import { SectionHeadingProps } from './interface';
import { Eyebrow } from '@/src/components/eyebrow';
import { cn } from '@/src/utils/shadcn';

export function SectionHeading({
  subtitle,
  title,
  description,
  alignment = 'start',
  hasBottomSpacing = false,
  className,
}: SectionHeadingProps) {
  const wrapperClasses = cn(
    alignment === 'start' && 'text-left',
    alignment === 'center' && 'text-center',
    alignment === 'end' && 'text-right',
    { 'mb-10 md:mb-[3.75rem]': hasBottomSpacing },
    className
  );

  return (
    <div className={wrapperClasses}>
      {subtitle && <Eyebrow className="mb-4">{subtitle}</Eyebrow>}
      <h2 className="font-home-heading text-[clamp(24px,3vw,36px)] font-bold leading-[1.04] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 whitespace-pre-line text-lg text-graphite">
          {description}
        </p>
      )}
    </div>
  );
}
