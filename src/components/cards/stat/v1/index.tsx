import { Counter } from '@/src/components/counter';

export interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
  counterSuffix: string;
}

export function StatCard({ icon, title, value, counterSuffix }: StatCardProps) {
  return (
    <div className="group relative min-h-[155px] overflow-hidden rounded-[14px] border border-rule bg-paper p-30px">
      <span className="absolute right-30px top-0 inline-grid h-16 w-16 place-items-center rounded-b-[10px] bg-brand-green text-[#F4FAF6]">
        <span className="text-[2.5rem] [transition:all_500ms_ease] group-hover:[transform:rotateY(180deg)] group-hover:[transition-delay:.1s]">
          {icon}
        </span>
      </span>
      <h3
        className="pr-20 font-home-heading text-xl font-bold leading-[1.25] text-ink md:text-2xl"
        aria-label={`${value}${counterSuffix} ${title}`}
      >
        <span aria-hidden="true">
          <Counter end={value} suffix={counterSuffix} />
        </span>
      </h3>
      <p className="mt-5px text-graphite">{title}</p>
    </div>
  );
}
