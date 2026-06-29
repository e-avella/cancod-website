import { CustomLink } from '@/src/components/custom-link';

export function BrandLogo() {
  return (
    <CustomLink
      href="/"
      className="flex items-center gap-0.5 font-home-mono text-[19px] font-semibold tracking-[-0.01em] text-ink"
      aria-label="CanCod home"
    >
      Can<span className="text-brand-green">Cod</span>
      <span className="animate-cursor-blink text-brand-amber">_</span>
    </CustomLink>
  );
}
