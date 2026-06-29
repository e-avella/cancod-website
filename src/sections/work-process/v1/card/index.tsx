import { Button } from '@/src/components/button';
import { CustomLink } from '@/src/components/custom-link';
import { cn } from '@/src/utils/shadcn';

export interface WorkprocessCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  count: string;
}

export function WorkprocessCard({
  icon,
  title,
  description,
  count,
  link,
}: WorkprocessCardProps) {
  return (
    <article className="group/process relative flex h-full w-full flex-col whitespace-normal rounded-5 bg-white p-6 shadow-3 transition-transform duration-350 hover:[transform:translateY(-.5rem)] dark:bg-accent-700 dark:shadow-none lg:p-10">
      <div className="flex min-h-[5.5rem] items-start gap-5 md:min-h-[6.5rem]">
        <span className="flex-none text-[2.5rem] transition-all duration-300 group-hover/process:scale-90 group-hover/process:text-primary md:text-[4rem]">
          {icon}
        </span>
        <h3 className="h3 text-accent-900 dark:text-white">{title}</h3>
      </div>
      <p className="mt-6 flex-1 text-accent-800 dark:text-body">{description}</p>
      <div className="mt-7 shrink-0">
        <Button
          asChild
          className={cn(
            'rounded-5 border border-current bg-transparent text-accent-900 hover:border-primary hover:bg-transparent hover:text-primary dark:border-accent-900 dark:bg-accent-900 dark:text-white dark:hover:text-primary group-hover/process:border-primary group-hover/process:dark:bg-transparent',
            'before:hidden after:hidden',
            '!min-h-fit gap-2.5 !p-0 uppercase'
          )}
        >
          <CustomLink
            href={link}
            aria-label={`${title} - read more`}
          >
            <span className='pl-3 py-2'>Read More</span>
            <span className="relative top-[-2px] text-sm/[1] text-primary mr-3">
              <svg
                width="1em"
                height="1em"
                viewBox="0 0 12 12"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M11.8125 5.75C11.8125 6.24219 11.4023 6.65234 10.9375 6.65234H7V10.5898C7 11.0547 6.58984 11.4375 6.125 11.4375C5.63281 11.4375 5.25 11.0547 5.25 10.5898V6.65234H1.3125C0.820312 6.65234 0.4375 6.24219 0.4375 5.75C0.4375 5.28516 0.820312 4.90234 1.3125 4.90234H5.25V0.964844C5.25 0.472656 5.63281 0.0625 6.125 0.0625C6.58984 0.0625 7 0.472656 7 0.964844V4.90234H10.9375C11.4023 4.875 11.8125 5.28516 11.8125 5.75Z" />
              </svg>
            </span>
          </CustomLink>
        </Button>
      </div>
      <span className="absolute -bottom-5 right-5 z-1 text-[68px] font-bold text-primary/10 dark:text-white/10">
        {count}
      </span>
      {/* Bottom line animation */}
      <span className="invisible absolute bottom-0 left-0 h-[2px] w-full scale-x-[30%] bg-primary opacity-0 transition-all duration-400 group-hover/process:visible group-hover/process:scale-x-100 group-hover/process:opacity-100"></span>
    </article>
  );
}
