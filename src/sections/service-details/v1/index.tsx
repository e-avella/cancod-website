import type { ShopifyService } from '@/data/services';
import { Button } from '@/src/components/button';
import { Container } from '@/src/components/container';
import { CustomLink } from '@/src/components/custom-link';
import { TextInput } from '@/src/components/inputs/text-input';
import { cn } from '@/src/utils/shadcn';
import { FaCircleCheck } from 'react-icons/fa6';

export interface ServiceDetailsSectionProps {
  service: ShopifyService;
  serviceList: { label: string; href: string }[];
}

const sectionHeadingClasses = cn(
  'font-secondary text-xl font-bold text-accent-700 dark:text-white md:text-2xl'
);

function ServiceSection({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('grid gap-5', className)}>
      <h2 className={sectionHeadingClasses}>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className="mt-1 flex-none text-primary">
            <FaCircleCheck aria-hidden="true" />
          </span>
          <span className="text-accent-800 dark:text-body">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceDetailsSection({
  service,
  serviceList,
}: ServiceDetailsSectionProps) {
  return (
    <section className="section-padding-primary">
      <Container>
        <div className="grid items-start gap-10 md:grid-cols-[390px_1fr] 2xl:gap-[50px]">
          {/* Sidebar  */}
          <div className="grid gap-10 md:sticky md:top-[76px] lg:top-[133px] 2xl:gap-[60px]">
            <div className="grid gap-6 rounded-5 bg-accent-100 px-10 py-30px dark:bg-accent-700">
              <h3 className="h3 text-accent-700 dark:text-white">
                Our Services
              </h3>
              {serviceList && serviceList.length > 0 && (
                <ul className="grid gap-3" aria-label="service list">
                  {serviceList.map((item, index) => (
                    <li key={index}>
                      <CustomLink
                        href={item.href}
                        className={cn(
                          'flex items-center justify-between gap-4 transition-colors duration-300 hover:text-primary',
                          item.href === `/services/${service.slug}` &&
                            'font-bold text-primary'
                        )}
                      >
                        <span className="flex-1">{item.label}</span>
                        <svg
                          width={22}
                          height={7}
                          viewBox="0 0 22 7"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <line
                            x1="4.37114e-08"
                            y1="3.5"
                            x2={20}
                            y2="3.5"
                            stroke="currentColor"
                          />
                          <path
                            d="M19.5 1.68487L21.2965 3.5L19.5 5.31513L19.5 1.68487Z"
                            fill="white"
                            stroke="currentColor"
                          />
                        </svg>
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="bg-accent-100 p-10 dark:bg-accent-700">
              <h3 className="h3 text-accent-700 dark:text-white">
                Search Services
              </h3>
              <span className="mb-7 mt-6 block h-0.5 w-[45px] bg-primary"></span>
              <div className="flex items-center gap-4">
                <TextInput
                  name="search"
                  placeholder="Search..."
                  className="!min-h-[40px] !py-0"
                />
                <Button className={cn('!min-h-[40px]')}>
                  <span className="relative z-1">SEARCH</span>
                </Button>
              </div>
            </div>

            <div className="grid gap-30px">
              <div className="relative z-1 bg-accent-100 p-10 dark:bg-accent-700">
                <p>
                  CanCod delivered our Shopify theme on time and helped us
                  launch without a hitch. We’ve since hired them for app work
                  and ongoing support. Highly recommend.
                </p>
                <span className="absolute bottom-5 right-5 -z-1">
                  <svg
                    width="115"
                    height="82"
                    viewBox="0 0 115 82"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M98.6016 49.1471L99.6016 49.1471L99.6016 48.1471L98.6016 48.1471L98.6016 49.1471ZM33.237 49.1471L34.237 49.1471L34.237 48.1471L33.237 48.1471L33.237 49.1471ZM113.943 51.1898C113.943 67.7392 100.608 80.8294 84.3031 80.8294L84.3031 82.8294C101.702 82.8294 115.943 68.8546 115.943 51.1898L113.943 51.1898ZM84.3031 80.8294L82.2604 80.8294L82.2604 82.8294L84.3031 82.8294L84.3031 80.8294ZM82.2604 80.8294C78.2167 80.8294 75.0898 77.7025 75.0898 73.6589L73.0898 73.6589C73.0898 78.8071 77.1122 82.8294 82.2604 82.8294L82.2604 80.8294ZM75.0898 73.6589C75.0898 69.8501 78.2369 66.4883 82.2604 66.4883L82.2604 64.4883C77.092 64.4883 73.0898 68.7863 73.0898 73.6589L75.0898 73.6589ZM82.2604 66.4883L84.3031 66.4883L84.3031 64.4883L82.2604 64.4883L82.2604 66.4883ZM84.3031 66.4883C92.5037 66.4883 99.6016 59.6688 99.6016 51.1898L97.6016 51.1898C97.6016 58.5412 91.4223 64.4883 84.3031 64.4883L84.3031 66.4883ZM99.6016 51.1898L99.6016 49.1471L97.6016 49.1471L97.6016 51.1898L99.6016 51.1898ZM98.6016 48.1471L82.2604 48.1471L82.2604 50.1471L98.6016 50.1471L98.6016 48.1471ZM82.2604 48.1471C73.6208 48.1471 66.9193 41.4456 66.9193 32.806L64.9193 32.806C64.9193 42.5502 72.5162 50.1471 82.2604 50.1471L82.2604 48.1471ZM66.9193 32.806L66.9193 16.4648L64.9193 16.4648L64.9193 32.806L66.9193 32.806ZM66.9193 16.4648C66.9193 8.07034 73.631 1.1237 82.2604 1.1237L82.2604 -0.876302C72.5061 -0.876303 64.9193 6.98621 64.9193 16.4648L66.9193 16.4648ZM82.2604 1.1237L98.6016 1.1237L98.6016 -0.876299L82.2604 -0.876302L82.2604 1.1237ZM98.6016 1.1237C106.986 1.1237 113.943 8.08057 113.943 16.4649L115.943 16.4649C115.943 6.976 108.09 -0.876297 98.6016 -0.876299L98.6016 1.1237ZM113.943 16.4649L113.943 24.6354L115.943 24.6354L115.943 16.4649L113.943 16.4649ZM113.943 24.6354L113.943 32.806L115.943 32.806L115.943 24.6354L113.943 24.6354ZM113.943 32.806L113.943 51.1898L115.943 51.1898L115.943 32.806L113.943 32.806ZM48.5781 51.1898C48.5781 67.7392 35.2434 80.8294 18.9385 80.8294L18.9385 82.8294C36.3371 82.8294 50.5781 68.8546 50.5781 51.1898L48.5781 51.1898ZM18.9385 80.8294L16.8958 80.8294L16.8958 82.8294L18.9385 82.8294L18.9385 80.8294ZM16.8958 80.8294C12.8522 80.8294 9.72524 77.7025 9.72524 73.6589L7.72524 73.6589C7.72524 78.8071 11.7476 82.8294 16.8958 82.8294L16.8958 80.8294ZM9.72524 73.6589C9.72525 69.8501 12.8723 66.4883 16.8958 66.4883L16.8958 64.4883C11.7274 64.4883 7.72525 68.7863 7.72524 73.6589L9.72524 73.6589ZM16.8958 66.4883L18.9385 66.4883L18.9385 64.4883L16.8958 64.4883L16.8958 66.4883ZM18.9385 66.4883C27.1391 66.4883 34.237 59.6688 34.237 51.1898L32.237 51.1898C32.237 58.5412 26.0577 64.4883 18.9385 64.4883L18.9385 66.4883ZM34.237 51.1898L34.237 49.1471L32.237 49.1471L32.237 51.1898L34.237 51.1898ZM33.237 48.1471L16.8958 48.1471L16.8958 50.1471L33.237 50.1471L33.237 48.1471ZM16.8958 48.1471C8.25621 48.1471 1.55468 41.4456 1.55468 32.806L-0.445323 32.806C-0.445324 42.5502 7.15164 50.1471 16.8958 50.1471L16.8958 48.1471ZM1.55468 32.806L1.55468 16.4648L-0.44532 16.4648L-0.445323 32.806L1.55468 32.806ZM1.55468 16.4648C1.55468 8.07033 8.26638 1.12369 16.8958 1.12369L16.8958 -0.876313C7.14149 -0.876315 -0.445318 6.9862 -0.44532 16.4648L1.55468 16.4648ZM16.8958 1.12369L33.237 1.12369L33.237 -0.87631L16.8958 -0.876313L16.8958 1.12369ZM33.237 1.12369C41.6213 1.12369 48.5781 8.08056 48.5781 16.4648L50.5781 16.4648C50.5781 6.97599 42.7258 -0.876309 33.237 -0.87631L33.237 1.12369ZM48.5781 16.4648L48.5781 24.6354L50.5781 24.6354L50.5781 16.4648L48.5781 16.4648ZM48.5781 24.6354L48.5781 32.806L50.5781 32.806L50.5781 24.6354L48.5781 24.6354ZM48.5781 32.806L48.5781 51.1898L50.5781 51.1898L50.5781 32.806L48.5781 32.806Z"
                      className="fill-accent-700 opacity-20 dark:fill-white"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Main Content  */}
          <div className="grid gap-12">
            <ServiceSection title="Service overview">
              <div className="grid gap-4">
                {service.overview.map((paragraph, i) => (
                  <p key={i} className="text-accent-800 dark:text-body">
                    {paragraph}
                  </p>
                ))}
              </div>
            </ServiceSection>

            <ServiceSection title="Common client problems">
              <BulletList items={service.clientProblems} />
            </ServiceSection>

            <ServiceSection title="What we deliver">
              <BulletList items={service.deliverables} />
            </ServiceSection>

            <ServiceSection title="Technology stack">
              <ul className="flex flex-wrap gap-3">
                {service.technologyStack.map((tech, index) => (
                  <li
                    key={index}
                    className="rounded-5 border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-accent-800 dark:border-primary/40 dark:bg-primary/10 dark:text-white"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </ServiceSection>

            <ServiceSection title="Typical timeline">
              <p className="text-accent-800 dark:text-body">
                {service.typicalTimeline}
              </p>
            </ServiceSection>

            {service.relatedProjects.length > 0 && (
              <ServiceSection title="Related projects">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {service.relatedProjects.map((project, index) => (
                    <li key={index}>
                      <CustomLink
                        href={`/project/${project.slug}`}
                        className="group block h-full rounded-5 border border-accent-200/60 bg-accent-50/50 p-5 transition hover:border-primary/50 hover:bg-primary/5 dark:border-accent-600 dark:bg-accent-800/30 dark:hover:border-primary/50 dark:hover:bg-primary/10"
                      >
                        <h3 className="font-secondary text-md font-bold text-accent-700 transition-colors group-hover:text-primary dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm text-accent-800 dark:text-body">
                          {project.description}
                        </p>
                      </CustomLink>
                    </li>
                  ))}
                </ul>
              </ServiceSection>
            )}

            <div className="rounded-5 bg-accent-100 p-8 dark:bg-accent-700 md:p-10">
              <h2 className={sectionHeadingClasses}>
                Ready to get started?
              </h2>
              <p className="mt-4 max-w-xl text-accent-800 dark:text-body">
                Tell us about your store, timeline, and goals. We will recommend
                the right scope and next steps for your Shopify project.
              </p>
              <Button asChild className="mt-6 rounded-full">
                <CustomLink href={service.cta.href}>
                  <span>{service.cta.label}</span>
                  <svg
                    width={28}
                    height={9}
                    viewBox="0 0 28 9"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M27.7911 5.02543C27.9863 4.83016 27.9863 4.51358 27.7911 4.31832L24.6091 1.13634C24.4138 0.941077 24.0972 0.941077 23.902 1.13634C23.7067 1.3316 23.7067 1.64818 23.902 1.84345L26.7304 4.67187L23.902 7.5003C23.7067 7.69556 23.7067 8.01214 23.902 8.20741C24.0972 8.40267 24.4138 8.40267 24.6091 8.20741L27.7911 5.02543ZM0.4375 5.17188L27.4375 5.17187L27.4375 4.17187L0.4375 4.17188L0.4375 5.17188Z" />
                  </svg>
                </CustomLink>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
