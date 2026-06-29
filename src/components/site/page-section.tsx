import { SiteWrap } from '@/src/components/site/site-wrap';
import { cn } from '@/src/utils/shadcn';

export function PageSection({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('py-[92px]', className)}>
      <SiteWrap>{children}</SiteWrap>
    </section>
  );
}
