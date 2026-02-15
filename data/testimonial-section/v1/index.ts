import { TestimonialSectionProps } from '@/src/sections/testimonial/v1';

export const testimonialSectionData: TestimonialSectionProps = {
  sectionHeading: {
    subtitle: 'What clients say',
    title: 'Trusted by Brands Building on Shopify',
  },
  cards: [
    {
      person: {
        image: {
          src: '/assets/images/testimonial/person-1.jpg',
          alt: 'Jane Cooper',
        },
        name: 'Jane Cooper',
        about: 'E‑commerce Director',
      },
      speech:
        'Techlab built our Shopify Plus store and custom checkout app. Launch was smooth and sales grew from day one.',
      rating: 5,
    },
    {
      person: {
        image: {
          src: '/assets/images/testimonial/person-2.jpg',
          alt: 'Robert Fox',
        },
        name: 'Robert Fox',
        about: 'Founder, DTC Brand',
      },
      speech:
        'We migrated from WooCommerce to Shopify with their team. Theme and integrations were done on time and on budget.',
      rating: 5,
    },
    {
      person: {
        image: {
          src: '/assets/images/testimonial/person-11.jpeg',
          alt: 'April Cabrera',
        },
        name: 'April Cabrera',
        about: 'Head of Digital',
      },
      speech:
        'Their Shopify app solved our subscription flow. Clean code, great docs, and they still help with updates.',
      rating: 5,
    },
    {
      person: {
        image: {
          src: '/assets/images/testimonial/person-12.jpeg',
          alt: 'Kevin Martin',
        },
        name: 'Kevin Martin',
        about: 'Operations Manager',
      },
      speech:
        'From theme customization to API integrations, Techlab delivered. Our store runs faster and converts better.',
      rating: 5,
    },
    {
      person: {
        image: {
          src: '/assets/images/testimonial/person-13.jpeg',
          alt: 'Jada Christian',
        },
        name: 'Jada Christian',
        about: 'Brand Owner',
      },
      speech:
        'We needed a custom Shopify theme that felt unique. They nailed the design and made it easy for us to manage.',
      rating: 5,
    },
    {
      person: {
        image: {
          src: '/assets/images/testimonial/person-14.jpeg',
          alt: 'Kevin Deen',
        },
        name: 'Kevin Deen',
        about: 'E‑commerce Lead',
      },
      speech:
        'Professional, responsive, and really know Shopify. We’ve hired them for multiple projects and will again.',
      rating: 5,
    },
  ],
};
