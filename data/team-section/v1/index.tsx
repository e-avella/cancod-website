import { TeamSectionProps } from '@/src/sections/team/v1';
import { FaLinkedinIn } from 'react-icons/fa6';

export const teamSectionData: TeamSectionProps = {
  sectionHeading: {
    subtitle: 'Our team',
    title: 'Shopify Experts Who Build With You',
  },
  cards: [
    {
      slug: '#',
      name: 'Lucas',
      about: 'Lead Shopify Developer',
      description:
        'Specializes in custom theme development, Liquid templating, and performance optimization for high-traffic stores.',
      socials: [
        { href: 'https://www.linkedin.com/', icon: <FaLinkedinIn /> },
      ],
    },
    {
      slug: '#',
      name: 'Jordan Taylor',
      about: 'Solutions Architect',
      description:
        'Designs scalable Shopify Plus solutions, headless architectures, and integrations with third-party systems.',
      socials: [
        { href: 'https://www.linkedin.com/', icon: <FaLinkedinIn /> },
      ],
    },
    {
      slug: '#',
      name: 'Sam Rivera',
      about: 'Head of Project Delivery',
      description:
        'Manages complex Shopify migrations, multi-store rollouts, and ensures on-time delivery of enterprise projects.',
      socials: [
        { href: 'https://www.linkedin.com/', icon: <FaLinkedinIn /> },
      ],
    },
    {
      slug: '#',
      name: 'Morgan Lee',
      about: 'Senior Shopify Developer',
      description:
        'Expert in app development, checkout extensions, and custom functionality using Shopify APIs and webhooks.',
      socials: [
        { href: 'https://www.linkedin.com/', icon: <FaLinkedinIn /> },
      ],
    },
    {
      slug: '#',
      name: 'Howard Johnson',
      about: 'QA Engineer',
      description:
        'Ensures quality across themes, apps, and integrations through automated testing and cross-browser compatibility checks.',
      socials: [
        { href: 'https://www.linkedin.com/', icon: <FaLinkedinIn /> },
      ],
    },
  ],
};
