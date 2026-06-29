import { homeCapabilityChips } from '@/data/home-page';

export function HomeCapabilityStrip() {
  return (
    <div className="border-y border-rule bg-paper-2">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-3.5 px-7 py-[18px]">
        <span className="font-home-mono text-xs uppercase tracking-[0.1em] text-graphite">
          Stack
        </span>
        {homeCapabilityChips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-rule bg-paper px-3 py-1.5 font-home-mono text-[13px] text-ink"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
