import { HeaderProps } from '@/src/layout/header/desktop/v2';
import { menuItemsProps } from '../menu';

export const headerData: HeaderProps = {
  contactInfo: {
    phone: '+1 (585) 282-6555',
    mail: 'eduard.avella@cancod.io',
    address: 'Bogota, Colombia',
  },
  ctaBtn: {
    href: '/contact',
    label: 'Get a Quote',
    openNewTab: false,
  },
  menuItems: menuItemsProps,
};
