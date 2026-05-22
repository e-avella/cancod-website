import { HeaderProps } from '@/src/layout/header/desktop/v2';
import { menuItemsProps } from '../menu';

export const headerData: HeaderProps = {
  contactInfo: {
    phone: '(555) 123-4567',
    mail: 'hello@cancod.io',
    address: 'Bogota, Colombia',
  },
  ctaBtn: {
    href: '/contact',
    label: 'Get a Quote',
    openNewTab: false,
  },
  menuItems: menuItemsProps,
};
