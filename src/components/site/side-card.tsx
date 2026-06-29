import { cn } from '@/src/utils/shadcn';

export function SideCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-[14px] border border-rule bg-paper p-[22px] lg:sticky lg:top-24',
        className
      )}
    >
      <h4 className="mb-3.5 font-home-mono text-xs font-medium uppercase tracking-[0.1em] text-graphite">
        {title}
      </h4>
      {children}
    </div>
  );
}
