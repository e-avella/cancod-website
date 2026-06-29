import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { FinalCta } from '@/src/components/site/final-cta';
import {
  FeaturedReview,
  ReviewsGrid,
  ReviewsHero,
  ReviewsStats,
} from '@/src/sections/reviews/site';

export const metadata = createPageMetadata({
  title: 'CanCod | Client Reviews',
  description:
    'Honest feedback from Shopify brands we build for — theme work, custom apps, migrations, and ongoing support.',
  path: '/reviews',
});

export default function Page() {
  return (
    <>
      <MainHeader />
      <ReviewsHero />
      <ReviewsStats />
      <FeaturedReview />
      <ReviewsGrid />
      <FinalCta
        title="Want to be the next success story?"
        description="Tell us about your store and goals. We'll recommend a scope and next steps."
        secondaryLabel="See our work"
        secondaryHref="/project"
        showEmail={false}
      />
      <HomeFooter />
    </>
  );
}
