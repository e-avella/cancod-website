import { getProjectsForListCards } from '@/data/projects';
import { serviceSectionData } from '@/data/service-section/v1/home-page';
import { statisticsSectionData } from '@/data/statistics-section/v1';
import { teamSectionData } from '@/data/team-section/v1';

const serviceFilenames: Record<string, string> = {
  '/services/theme-development': 'theme-development.liquid',
  '/services/app-development': 'app-development.js',
  '/services/store-setup-migration': 'store-migration.sh',
  '/services/custom-integrations': 'integrations.json',
  '/services/shopify-plus': 'shopify-plus.config',
  '/services/ongoing-support': 'ongoing-support.md',
};

export const homeCapabilityChips = [
  'Liquid',
  'Online Store 2.0',
  'Shopify Functions',
  'Hydrogen / headless',
  'Checkout extensions',
  'REST & GraphQL API',
  'Shopify CLI',
];

const serviceTitles: Record<string, string> = {
  '/services/theme-development': 'Theme development',
  '/services/app-development': 'App development',
  '/services/store-setup-migration': 'Store setup & migration',
  '/services/custom-integrations': 'Custom integrations',
  '/services/shopify-plus': 'Shopify Plus',
  '/services/ongoing-support': 'Ongoing support',
};

export const homeServices = serviceSectionData.services.map((service) => ({
  filename:
    serviceFilenames[service.slug] ??
    `${service.slug.split('/').pop()}.liquid`,
  title: serviceTitles[service.slug] ?? service.title,
  description: service.description,
  href: service.slug,
}));

export const homeStats = statisticsSectionData.statistics.map((stat) => ({
  value: stat.value,
  suffix: stat.counterSuffix,
  label: stat.title.toLowerCase(),
}));

export const homeProjects = getProjectsForListCards().slice(0, 4);

export const homeProcessSteps = [
  {
    number: '01 / scope',
    title: 'Discovery',
    description:
      'We map goals, constraints, and technical scope before a line of code.',
  },
  {
    number: '02 / build',
    title: 'Development',
    description:
      'Production-ready code in reusable sections, reviewed on Git.',
  },
  {
    number: '03 / test',
    title: 'QA',
    description:
      'Cross-browser, device, and checkout testing before anything ships.',
  },
  {
    number: '04 / ship',
    title: 'Launch',
    description:
      'Coordinated cutover with redirects, monitoring, and a rollback plan.',
  },
  {
    number: '05 / keep',
    title: 'Support',
    description:
      'Documentation, handoff, and an optional monthly retainer.',
  },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export const homeTeam = teamSectionData.cards.slice(0, 4).map((member) => ({
  initials: getInitials(member.name),
  name: member.name,
  role: member.about,
  description: member.description ?? '',
}));
