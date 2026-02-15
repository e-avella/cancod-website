import { FooterSectionProps } from '@/src/layout/footer/v2';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa6';

export const footerSectionData: FooterSectionProps = {
  socialLinks: [
    {
      icon: <FaFacebookF />,
      href: 'https://www.facebook.com/',
    },
    {
      icon: <FaLinkedinIn />,
      href: 'https://www.linkedin.com/',
    },
    {
      icon: <FaTwitter />,
      href: 'https://twitter.com/',
    },
    {
      icon: <FaInstagram />,
      href: 'https://www.instagram.com/',
    },
  ],
  columnOne: {
    title: 'Quick Links',
    links: [
      {
        label: 'Home',
        href: '/',
        openNewTab: false,
      },
      {
        label: 'About',
        href: '/about',
        openNewTab: false,
      },
      {
        label: 'Services',
        href: '/services',
        openNewTab: false,
      },
      {
        label: 'Projects',
        href: '/project',
        openNewTab: false,
      },
      {
        label: 'Contact',
        href: '/contact',
        openNewTab: false,
      },
    ],
  },
  columnTwo: {
    title: 'Shopify Services',
    links: [
      {
        label: 'Theme development',
        href: '/services/theme-development',
        openNewTab: false,
      },
      {
        label: 'App development',
        href: '/services/app-development',
        openNewTab: false,
      },
      {
        label: 'Store migration',
        href: '/services/store-setup-migration',
        openNewTab: false,
      },
      {
        label: 'Shopify Plus',
        href: '/services/shopify-plus',
        openNewTab: false,
      },
      {
        label: 'Integrations',
        href: '/services/custom-integrations',
        openNewTab: false,
      },
    ],
  },

  columnThree: {
    title: 'Recent Blog',
    blogs: [
      {
        image: {
          src: '/assets/images/blog/blog-sm-1.jpg',
          alt: 'Blog',
        },
        title: 'Blog post',
        date: 'January 11, 2024',
        slug: '/blog',
      },
      {
        image: {
          src: '/assets/images/blog/blog-sm-2.jpg',
          alt: 'Blog',
        },
        title: 'Blog post',
        date: 'January 11, 2024',
        slug: '/blog',
      },
    ],
  },
  columnFour: {
    title: 'Contact Us',
    phoneNumber: '+1 (555) 123-4567',
    mail: 'hello@techlab.dev',
    location: 'Your City, Your Country',
  },
  footerBottom: {
    copyrightText: '© Techlab 2025 | Shopify Development. All Rights Reserved.',
    links: [
      {
        label: 'Terms & Conditions',
        href: '/terms',
        openNewTab: false,
      },
      {
        label: 'Privacy Policy',
        href: '/privacy',
        openNewTab: false,
      },
      {
        label: 'Contact Us',
        href: '/contact',
        openNewTab: false,
      },
    ],
  },
};
