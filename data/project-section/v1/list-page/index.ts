import { getProjectsForListCards } from '@/data/projects';
import { ProjectSectionProps } from '@/src/sections/project/v1';

export const projectSectionData: ProjectSectionProps = {
  sectionHeading: {
    subtitle: 'Case studies',
    title: 'Shopify Case Studies & E-commerce Projects',
    description:
      'Explore Shopify theme builds, app development, migrations, checkout UX improvements, integrations, and performance optimization projects delivered by CanCod.',
  },
  layout: 'detailed',
  isWave: false,
  works: getProjectsForListCards(),
};
