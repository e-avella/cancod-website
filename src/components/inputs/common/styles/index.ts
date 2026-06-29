import { cn } from '@/src/utils/shadcn';

export function inputFieldCommonClassesGenerator({
  className,
}: {
  className?: string;
}): string {
  return cn(
    'flex min-h-[3.5rem] w-full items-center rounded-[10px] border border-rule bg-paper px-4 py-2 text-ink placeholder:text-graphite md:min-h-[3.75rem] md:px-5',
    'transition-all duration-300 focus:border-ink focus:ring-0 focus-visible:outline-0 focus-visible:ring-0 focus-visible:ring-offset-0',
    className
  );
}
