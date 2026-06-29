import { clientReviews, humanCentricTestimonial } from '@/data/testimonials';
import { companyStats } from '@/src/lib/company';

export interface ReviewStat {
  value: string;
  suffix: string;
  label: string;
}

export const reviewsPageStats: ReviewStat[] = [
  {
    value: companyStats.averageRating.toFixed(2),
    suffix: '/5',
    label: 'average rating',
  },
  {
    value: String(companyStats.happyClients),
    suffix: '+',
    label: 'happy clients',
  },
  {
    value: String(companyStats.projectsDelivered),
    suffix: '+',
    label: 'projects delivered',
  },
  {
    value: String(companyStats.yearsFounded),
    suffix: '+',
    label: 'years founded',
  },
];

export const featuredReview = humanCentricTestimonial;

export const reviewsSummary = {
  averageRating: companyStats.averageRating,
  reviewCount: clientReviews.length,
  subtitle: `${clientReviews.length} verified client stories`,
};

export { clientReviews };
