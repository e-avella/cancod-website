import { HeaderProps } from '@/src/layout/header/desktop/v1';
import { companyContact } from '@/src/lib/company';
import { menuItemsProps } from '../menu';

export const headerData: HeaderProps = {
  menuItems: menuItemsProps,
  contactInfo: {
    title: 'Ready to build or scale your Shopify store?',
    phone: companyContact.phone,
    mail: companyContact.email,
  },
};
