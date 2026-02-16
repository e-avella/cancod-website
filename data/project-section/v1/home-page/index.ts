import { getProjectsForCards } from '@/data/projects';
import { ProjectSectionProps } from '@/src/sections/project/v1';

const allWorks = getProjectsForCards();

export const projectSectionData: ProjectSectionProps = {
  sectionHeading: {
    subtitle: 'Our work',
    title: "Shopify Stores & Apps We've Built",
  },
  isWave: true,
  works: allWorks.slice(0, 4),
};
