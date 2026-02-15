import { HeaderProps } from '@/src/layout/header/desktop/v2';
import { menuItemsProps } from '../menu';

export const headerData: HeaderProps = {
  contactInfo: {
    phone: '(555) 123-4567',
    mail: 'hello@techlab.dev',
    address: 'Your City, Your Country',
  },
  ctaBtn: {
    href: '/contact',
    label: 'Get a Quote',
    openNewTab: false,
  },
  menuItems: menuItemsProps,
};
