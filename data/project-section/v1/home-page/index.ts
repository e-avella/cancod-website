import { ProjectSectionProps } from '@/src/sections/project/v1';

export const projectSectionData: ProjectSectionProps = {
  sectionHeading: {
    subtitle: 'Our work',
    title: 'Shopify Stores & Apps We’ve Built',
  },
  isWave: true,
  works: [
    {
      slug: '/project/single',
      image: {
        src: '/assets/images/project/1.png',
        alt: 'Shopify store project',
      },
      title: 'Custom Fashion Store',
      description: 'Theme development & checkout UX',
    },
    {
      slug: '/project/single',
      image: {
        src: '/assets/images/project/2.png',
        alt: 'Shopify store project',
      },
      title: 'Subscription App',
      description: 'Shopify app for recurring orders',
    },
    {
      slug: '/project/single',
      image: {
        src: '/assets/images/project/3.png',
        alt: 'Shopify store project',
      },
      title: 'B2B Shopify Plus',
      description: 'Headless & custom catalog',
    },
    {
      slug: '/project/single',
      image: {
        src: '/assets/images/project/4.png',
        alt: 'Shopify store project',
      },
      title: 'Migration & Redesign',
      description: 'Platform move to Shopify',
    },
  ],
};
