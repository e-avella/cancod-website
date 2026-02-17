import type { ShopifyService } from '@/data/services';
import { blurDataUrl } from '@/src/common-types';
import { Button } from '@/src/components/button';
import { Container } from '@/src/components/container';
import { CustomLink } from '@/src/components/custom-link';
import { TextInput } from '@/src/components/inputs/text-input';
import { cn } from '@/src/utils/shadcn';
import Image from 'next/image';
import { FaCircleCheck, FaPhone } from 'react-icons/fa6';

export interface ServiceDetailsSectionProps {
  service: ShopifyService;
  serviceList: { label: string; href: string }[];
}

const CONTACT_PHONE = '(555) 123-4567';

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
            {/* Service list  */}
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
                        className="flex items-center justify-between gap-4 transition-colors duration-300 hover:text-primary"
                      >
                        <span className="flex-1">{item.label}</span>
                        <svg
                          width={22}
                          height={7}
                          viewBox="0 0 22 7"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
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

            {/* CTA box  */}
            {/* <div
              className={cn(
                'relative grid  min-h-[410px] place-items-center overflow-hidden rounded-5 bg-accent-100 p-10 dark:bg-accent-700',
                'after:absolute after:inset-0 after:z-1 after:bg-accent-700/95',
                'before:absolute before:inset-0 before:z-[2] before:[background:linear-gradient(180deg,rgba(0,176,112,0)_0%,rgba(0,176,112,0.22)_100%)]'
              )}
            >
              <Image
                src="/assets/images/project-details/sidebar-phone-number-box-bg.jpg"
                alt="Contact our team"
                fill
                placeholder="blur"
                blurDataURL={blurDataUrl}
              />
              <div className="relative z-10 text-center text-white">
                <span className="inline-grid h-[68px] w-[68px] place-items-center rounded-full bg-primary text-lg/[1] text-white">
                  <FaPhone />
                </span>
                <p className="mb-1 mt-6">Need help? Contact our Shopify experts</p>
                <a
                  className="font-secondary text-md font-bold  transition-colors duration-300"
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}
                >
                  {CONTACT_PHONE}
                </a>
              </div>
            </div> */}

            {/* Search box  */}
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

            {/* Testimonial    */}
            <div className="grid gap-30px">
              <div className="relative z-1 bg-accent-100 p-10 dark:bg-accent-700">
                <p>
                  Techlab delivered our Shopify theme on time and helped us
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
                  >
                    <path
                      d="M98.6016 49.1471L99.6016 49.1471L99.6016 48.1471L98.6016 48.1471L98.6016 49.1471ZM33.237 49.1471L34.237 49.1471L34.237 48.1471L33.237 48.1471L33.237 49.1471ZM113.943 51.1898C113.943 67.7392 100.608 80.8294 84.3031 80.8294L84.3031 82.8294C101.702 82.8294 115.943 68.8546 115.943 51.1898L113.943 51.1898ZM84.3031 80.8294L82.2604 80.8294L82.2604 82.8294L84.3031 82.8294L84.3031 80.8294ZM82.2604 80.8294C78.2167 80.8294 75.0898 77.7025 75.0898 73.6589L73.0898 73.6589C73.0898 78.8071 77.1122 82.8294 82.2604 82.8294L82.2604 80.8294ZM75.0898 73.6589C75.0898 69.8501 78.2369 66.4883 82.2604 66.4883L82.2604 64.4883C77.092 64.4883 73.0898 68.7863 73.0898 73.6589L75.0898 73.6589ZM82.2604 66.4883L84.3031 66.4883L84.3031 64.4883L82.2604 64.4883L82.2604 66.4883ZM84.3031 66.4883C92.5037 66.4883 99.6016 59.6688 99.6016 51.1898L97.6016 51.1898C97.6016 58.5412 91.4223 64.4883 84.3031 64.4883L84.3031 66.4883ZM99.6016 51.1898L99.6016 49.1471L97.6016 49.1471L97.6016 51.1898L99.6016 51.1898ZM98.6016 48.1471L82.2604 48.1471L82.2604 50.1471L98.6016 50.1471L98.6016 48.1471ZM82.2604 48.1471C73.6208 48.1471 66.9193 41.4456 66.9193 32.806L64.9193 32.806C64.9193 42.5502 72.5162 50.1471 82.2604 50.1471L82.2604 48.1471ZM66.9193 32.806L66.9193 16.4648L64.9193 16.4648L64.9193 32.806L66.9193 32.806ZM66.9193 16.4648C66.9193 8.07034 73.631 1.1237 82.2604 1.1237L82.2604 -0.876302C72.5061 -0.876303 64.9193 6.98621 64.9193 16.4648L66.9193 16.4648ZM82.2604 1.1237L98.6016 1.1237L98.6016 -0.876299L82.2604 -0.876302L82.2604 1.1237ZM98.6016 1.1237C106.986 1.1237 113.943 8.08057 113.943 16.4649L115.943 16.4649C115.943 6.976 108.09 -0.876297 98.6016 -0.876299L98.6016 1.1237ZM113.943 16.4649L113.943 24.6354L115.943 24.6354L115.943 16.4649L113.943 16.4649ZM113.943 24.6354L113.943 32.806L115.943 32.806L115.943 24.6354L113.943 24.6354ZM113.943 32.806L113.943 51.1898L115.943 51.1898L115.943 32.806L113.943 32.806ZM48.5781 51.1898C48.5781 67.7392 35.2434 80.8294 18.9385 80.8294L18.9385 82.8294C36.3371 82.8294 50.5781 68.8546 50.5781 51.1898L48.5781 51.1898ZM18.9385 80.8294L16.8958 80.8294L16.8958 82.8294L18.9385 82.8294L18.9385 80.8294ZM16.8958 80.8294C12.8522 80.8294 9.72524 77.7025 9.72524 73.6589L7.72524 73.6589C7.72524 78.8071 11.7476 82.8294 16.8958 82.8294L16.8958 80.8294ZM9.72524 73.6589C9.72525 69.8501 12.8723 66.4883 16.8958 66.4883L16.8958 64.4883C11.7274 64.4883 7.72525 68.7863 7.72524 73.6589L9.72524 73.6589ZM16.8958 66.4883L18.9385 66.4883L18.9385 64.4883L16.8958 64.4883L16.8958 66.4883ZM18.9385 66.4883C27.1391 66.4883 34.237 59.6688 34.237 51.1898L32.237 51.1898C32.237 58.5412 26.0577 64.4883 18.9385 64.4883L18.9385 66.4883ZM34.237 51.1898L34.237 49.1471L32.237 49.1471L32.237 51.1898L34.237 51.1898ZM33.237 48.1471L16.8958 48.1471L16.8958 50.1471L33.237 50.1471L33.237 48.1471ZM16.8958 48.1471C8.25621 48.1471 1.55468 41.4456 1.55468 32.806L-0.445323 32.806C-0.445324 42.5502 7.15164 50.1471 16.8958 50.1471L16.8958 48.1471ZM1.55468 32.806L1.55468 16.4648L-0.44532 16.4648L-0.445323 32.806L1.55468 32.806ZM1.55468 16.4648C1.55468 8.07033 8.26638 1.12369 16.8958 1.12369L16.8958 -0.876313C7.14149 -0.876315 -0.445318 6.9862 -0.44532 16.4648L1.55468 16.4648ZM16.8958 1.12369L33.237 1.12369L33.237 -0.87631L16.8958 -0.876313L16.8958 1.12369ZM33.237 1.12369C41.6213 1.12369 48.5781 8.08056 48.5781 16.4648L50.5781 16.4648C50.5781 6.97599 42.7258 -0.876309 33.237 -0.87631L33.237 1.12369ZM48.5781 16.4648L48.5781 24.6354L50.5781 24.6354L50.5781 16.4648L48.5781 16.4648ZM48.5781 24.6354L48.5781 32.806L50.5781 32.806L50.5781 24.6354L48.5781 24.6354ZM48.5781 32.806L48.5781 51.1898L50.5781 51.1898L50.5781 32.806L48.5781 32.806Z"
                      className="fill-accent-700 opacity-20 dark:fill-white"
                    />
                  </svg>
                </span>
              </div>
              {/* <div className="flex items-center gap-5">
                <Image
                  src="/assets/images/service-details/person-3.png"
                  width={66}
                  height={66}
                  alt="Client"
                  className="flex-none"
                />
                <div>
                  <h3 className="h3 text-accent-700 dark:text-white">
                    Shopify merchant
                  </h3>
                  <p>E‑commerce Director</p>
                </div>
              </div> */}
            </div>
          </div>

          {/* Main Content  */}
          <div className="grid gap-6">
            {/* <div className="relative mb-5 overflow-hidden rounded-5">
              <Image
                src="/assets/images/service-details/main-image-1.png"
                alt={service.title}
                width={850}
                height={512}
              />
              <span className="absolute left-30px top-30px rounded-[0_8px_30px_8px] bg-white p-2.5 text-primary">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 40 40"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M27.0842 31.1C27.7477 31.641 28.1975 32.3058 28.307 33.1793C28.4015 33.938 28.1931 34.7033 27.7269 35.3093C27.2608 35.9153 26.5745 36.313 25.817 36.4163C25.2995 36.4684 24.779 36.4854 24.2591 36.4671C23.9541 36.4671 23.8211 36.5271 23.7546 36.8712C23.5856 37.7488 23.1171 38.5405 22.4293 39.1111C21.7415 39.6817 20.8769 39.9959 19.9832 40C19.0823 39.9969 18.2107 39.6798 17.5185 39.1032C16.8263 38.5266 16.3568 37.7267 16.1909 36.8413C16.1361 36.5518 16.0396 36.4606 15.7593 36.4684C15.2882 36.4886 14.8164 36.4808 14.3462 36.4449C13.0751 36.3237 12.1847 35.6562 11.7832 34.4425C11.3817 33.2288 11.7141 32.1716 12.6475 31.302C12.7062 31.246 12.7675 31.1951 12.8274 31.1391C12.8379 31.1264 12.8459 31.1118 12.8509 31.0961C10.8042 29.4495 11.4078 26.4212 13.9786 25.7172C14.0007 24.1528 13.4571 22.797 12.465 21.6094C11.7337 20.7386 10.9306 19.9212 10.2618 19.0021C4.95599 11.729 9.51225 1.22942 18.4462 0.0991535C20.0469 -0.108218 21.673 0.0104482 23.2267 0.447982C24.7804 0.885516 26.2294 1.63287 27.4867 2.64509C28.744 3.65731 29.7834 4.91347 30.5425 6.33793C31.3016 7.76239 31.7647 9.32571 31.9038 10.9338C32.2153 14.3859 31.1646 17.4064 28.8949 20.015C28.2979 20.7007 27.6838 21.376 27.1285 22.1009C26.3711 23.0825 26.0295 24.2284 25.9852 25.4604C25.9886 25.5317 26.0089 25.6011 26.0445 25.663C26.0801 25.7249 26.1299 25.7775 26.1899 25.8163C28.6733 26.9296 29.0631 29.1393 27.0842 31.1Z" />
                </svg>
              </span>
            </div> */}

            {service.intro.map((paragraph, i) => (
              <p key={i} className="text-accent-800 dark:text-body">
                {paragraph}
              </p>
            ))}

            <div className="my-10 grid items-center gap-8 md:grid-cols-2">
              <Image
                src="/assets/images/service-details/image-2.png"
                alt={`${service.title} – how we work`}
                width={640}
                height={426}
                className="rounded-5"
              />
              <div className="grid gap-4">
                {service.highlights.slice(0, 2).map((h, i) => (
                  <div key={i} className="grid gap-3">
                    <div className="flex items-center gap-4">
                      <span className="flex-none text-base/[1] text-primary">
                        <FaCircleCheck />
                      </span>
                      <h3 className="flex-1 text-md font-bold text-accent-700 dark:text-white">
                        {h.title}
                      </h3>
                    </div>
                    <p className="text-accent-800 dark:text-body">
                      {h.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {service.highlights.length > 2 && (
              <div className="mt-2.5 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_260px]">
                <div className="grid items-baseline gap-6 lg:gap-9">
                  {service.highlights.slice(2).map((h, i) => (
                    <div key={i}>
                      <h3 className="text-md font-bold text-accent-700 dark:text-white">
                        {h.title}
                      </h3>
                      <p className="mt-2 text-accent-800 dark:text-body">
                        {h.description}
                      </p>
                    </div>
                  ))}
                </div>
                <Image
                  src="/assets/images/service-details/image-3.png"
                  alt=""
                  width={640}
                  height={870}
                  className="rounded-5 max-lg:max-h-[400px] max-lg:w-full max-lg:object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
