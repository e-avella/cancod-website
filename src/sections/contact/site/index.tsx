import { contactSectionData } from '@/data/contact-section/v2';
import { companyContact } from '@/src/lib/company';
import { PageSection } from '@/src/components/site/page-section';
import { CustomLink } from '@/src/components/custom-link';
import { Reveal } from '@/src/sections/home/reveal';
import { ContactForm } from './form';

export function ContactPageSection() {
  const { bookingLink, contactInfo } = contactSectionData;
  const isCalendlyLink = bookingLink.href.includes('calendly.com');

  return (
    <PageSection>
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_360px]">
        <Reveal>
          <div className="rounded-[14px] border border-rule bg-paper p-9 md:p-9">
            <ContactForm />
          </div>
        </Reveal>

        <Reveal>
          <div className="rounded-[14px] border border-rule bg-paper p-7">
            <div className="border-b border-rule py-4 first:pt-0">
              <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                Prefer to schedule directly?
              </div>
              <div className="mt-1.5 text-base text-ink">
                <CustomLink
                  href={bookingLink.href}
                  openNewTab={isCalendlyLink}
                  className="transition hover:text-brand-green"
                >
                  Book a call on Calendly ↗
                </CustomLink>
              </div>
            </div>
            <div className="border-b border-rule py-4">
              <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                Email
              </div>
              <div className="mt-1.5 text-base text-ink">
                <a
                  href={`mailto:${contactInfo.mail}`}
                  className="transition hover:text-brand-green"
                >
                  {contactInfo.mail}
                </a>
              </div>
            </div>
            <div className="border-b border-rule py-4">
              <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                Phone
              </div>
              <div className="mt-1.5 text-base text-ink">
                <a
                  href={`tel:${companyContact.phoneTel}`}
                  className="transition hover:text-brand-green"
                >
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            <div className="py-4">
              <div className="font-home-mono text-[11.5px] uppercase tracking-[0.08em] text-graphite">
                Location
              </div>
              <div className="mt-1.5 text-base text-ink">
                {contactInfo.location}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </PageSection>
  );
}
