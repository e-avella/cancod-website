import { FooterSectionProps } from '@/src/layout/footer/v1';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa6';

export const footerSectionData: FooterSectionProps = {
  about: {
    description:
      'We build and scale Shopify stores, custom themes, and apps. Your full-stack Shopify development partner. Connect with us and let\'s make your vision a reality.',
    socialLinks: [
      {
        icon: <FaFacebookF />,
        href: 'https://www.facebook.com/',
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
  },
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
    title: 'Contact Us',
    location: 'Your City, Your Country',
    mails: ['hello@techlab.dev'],
    phoneNumbers: ['+1 (555) 123-4567'],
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
