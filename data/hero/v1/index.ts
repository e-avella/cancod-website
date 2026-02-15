import { HeroProps } from '@/src/sections/hero/v1';

export const heroData: HeroProps = {
  items: [
    {
      image: {
        src: '/assets/images/hero/hero-1.jpg',
        alt: 'Shopify development',
      },
      title: 'Shopify Stores That Scale',
      button: {
        label: 'Get Started',
        href: '/contact',
      },
    },
    {
      image: {
        src: '/assets/images/hero/hero-11.jpeg',
        alt: 'Shopify development',
      },
      title: 'Custom Themes & Apps Built for You',
      button: {
        label: 'Our Services',
        href: '/services',
      },
    },
    {
      image: {
        src: '/assets/images/hero/hero-12.jpeg',
        alt: 'Shopify development',
      },
      title: 'Full-Stack Shopify Development',
      button: {
        label: 'Contact Us',
        href: '/contact',
      },
    },
  ],
};
