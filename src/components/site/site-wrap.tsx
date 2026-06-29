import { cn } from '@/src/utils/shadcn';

/** Shared horizontal shell — matches design `.wrap` (1180px max, 28px padding). */
export function SiteWrap({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mx-auto w-full max-w-[1180px] px-7', className)}>
      {children}
    </div>
  );
}
