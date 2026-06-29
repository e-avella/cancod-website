import { MainHeader } from '@/src/layout/header';
import { HomeCapabilityStrip } from './capability-strip';
import { HomeFinalCta } from './final-cta';
import { HomeFooter } from './footer';
import { HomeHero } from './hero';
import { HomeProcess } from './process';
import { HomeQuote } from './quote';
import { HomeServices } from './services';
import { HomeStats } from './stats';
import { HomeTeam } from './team';
import { HomeWork } from './work';

export function HomePage() {
  return (
    <>
      <MainHeader />
      <HomeHero />
      <HomeCapabilityStrip />
      <HomeStats />
      <HomeServices />
      <HomeWork />
      <HomeProcess />
      <HomeTeam />
      <HomeQuote />
      <HomeFinalCta />
      <HomeFooter />
    </>
  );
}
