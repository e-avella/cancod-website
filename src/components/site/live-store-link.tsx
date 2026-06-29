import { formatLiveSiteHostname } from '@/data/projects';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';

export function LiveStoreLink({
  href,
  className,
  prefix,
}: {
  href: string;
  className?: string;
  prefix?: string;
}) {
  const hostname = formatLiveSiteHostname(href);

  return (
    <CustomLink
      href={href}
      openNewTab
      className={cn(
        'inline-flex items-center gap-1.5 font-home-mono text-[13px] text-brand-green transition hover:text-brand-green-deep',
        className
      )}
    >
      {prefix}
      {hostname}
      <span aria-hidden="true">↗</span>
    </CustomLink>
  );
}
