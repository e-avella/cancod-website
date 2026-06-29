import { cn } from '@/src/utils/shadcn';

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        '[&_h3:first-child]:mt-0 [&_h3]:mb-3.5 [&_h3]:mt-9 [&_h3]:font-home-heading [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-ink',
        '[&_p]:mb-3.5 [&_p]:text-graphite',
        '[&_ul]:my-2 [&_ul]:list-none',
        '[&_li]:relative [&_li]:mb-2.5 [&_li]:pl-[26px] [&_li]:text-graphite',
        '[&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:font-home-mono [&_li]:before:text-brand-green [&_li]:before:content-["→"]',
        className
      )}
    >
      {children}
    </div>
  );
}
