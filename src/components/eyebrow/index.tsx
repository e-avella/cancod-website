import { cn } from '@/src/utils/shadcn';

export function Eyebrow({
  children,
  variant = 'light',
  className,
}: {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[9px] font-home-mono text-xs font-medium uppercase tracking-[0.12em]',
        variant === 'light' ? 'text-brand-green' : 'text-code-str',
        className
      )}
    >
      <span
        className={cn(
          'inline-block h-px w-[22px]',
          variant === 'light' ? 'bg-brand-green' : 'bg-code-str'
        )}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
