import type { SelectOption } from '@/src/components/inputs/select-input';
import { companyContact } from '@/src/lib/company';

export interface ContactSectionData {
  sectionHeading: {
    subtitle: string;
    title: string;
    description: string;
  };
  contactInfo: {
    sectionHeading: {
      title: string;
      description: string;
    };
    location: string;
    mail: string;
    phone: string;
  };
  bookingLink: {
    text: string;
    linkLabel: string;
    href: string;
  };
  formOptions: {
    projectTypes: SelectOption[];
    budgetRanges: SelectOption[];
    timelines: SelectOption[];
  };
}

export const contactSectionData: ContactSectionData = {
  sectionHeading: {
    subtitle: 'Get started',
    title: 'Share your project details',
    description:
      'Tell us about your Shopify store, app, migration, or integration needs. We’ll review your project and recommend the best technical approach.',
  },
  contactInfo: {
    sectionHeading: {
      title: 'Talk to our team',
      description:
        'Share your project details and we’ll respond with a technical recommendation and next steps—usually within one business day.',
    },
    location: companyContact.fullAddress,
    mail: companyContact.email,
    phone: companyContact.phone,
  },
  bookingLink: {
    text: 'Prefer to schedule directly?',
    linkLabel: 'Book a consultation call',
    href:
      process.env.NEXT_PUBLIC_CALENDLY_URL ||
      'https://calendly.com/eduard-avella-cancod',
  },
  formOptions: {
    projectTypes: [
      { value: 'theme-development', label: 'Theme development' },
      { value: 'custom-app', label: 'Custom app development' },
      { value: 'platform-migration', label: 'Platform migration' },
      { value: 'integrations', label: 'Integrations & ERP sync' },
      { value: 'shopify-plus', label: 'Shopify Plus' },
      { value: 'performance-cro', label: 'Performance & CRO' },
      { value: 'ongoing-support', label: 'Ongoing support' },
      { value: 'other', label: 'Other' },
    ],
    budgetRanges: [
      { value: 'under-10k', label: 'Under $10,000' },
      { value: '10k-25k', label: '$10,000 – $25,000' },
      { value: '25k-50k', label: '$25,000 – $50,000' },
      { value: '50k-100k', label: '$50,000 – $100,000' },
      { value: '100k-plus', label: '$100,000+' },
      { value: 'not-sure', label: 'Not sure yet' },
    ],
    timelines: [
      { value: 'asap', label: 'ASAP' },
      { value: '1-2-months', label: '1–2 months' },
      { value: '3-6-months', label: '3–6 months' },
      { value: '6-plus-months', label: '6+ months' },
      { value: 'exploring', label: 'Exploring options' },
    ],
  },
};
