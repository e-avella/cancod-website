import { companyStats } from '@/src/lib/company';

export const statisticsSectionData = {
  statistics: [
    {
      value: companyStats.averageRating,
      counterSuffix: '/5',
      title: 'Average Rating',
    },
    {
      value: companyStats.happyClients,
      counterSuffix: '+',
      title: 'Happy Clients',
    },
    {
      value: companyStats.projectsDelivered,
      counterSuffix: '+',
      title: 'Projects Delivered',
    },
    {
      value: companyStats.yearsFounded,
      counterSuffix: '+',
      title: 'Years Founded',
    },
  ],
};
