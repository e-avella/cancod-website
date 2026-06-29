import { homeTestimonials } from '@/data/testimonials';
import { ClientQuote } from '@/src/components/site/client-quote';
import { Reveal } from './reveal';

export function HomeQuote() {
  return (
    <section className="px-7 pb-[92px] pt-0">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-6 lg:grid-cols-2">
          {homeTestimonials.map((testimonial) => (
            <Reveal key={testimonial.author}>
              <ClientQuote
                testimonial={testimonial}
                className="h-full rounded-[14px] border border-l-[3px] border-rule border-l-brand-green bg-paper px-8 py-9 md:px-9 md:py-10"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
