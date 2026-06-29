import { projectSectionData } from '@/data/project-section/v1/list-page';
import { createPageMetadata } from '@/src/lib/seo/metadata';
import { Footer } from '@/src/layout/footer/v2';
import { MainHeader } from '@/src/layout/header';
import { HeroSection } from '@/src/sections/hero/v3';
import { ProjectSection } from '@/src/sections/project/v1';

export const metadata = createPageMetadata({
  title: 'CanCod | Projects',
  description:
    'Shopify case studies and e-commerce projects: theme builds, app development, migrations, checkout UX, integrations, and performance optimization.',
  path: '/project',
});

export default function Page() {
  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title="Projects"
        currentPath="/project"
        breadcrumbItems={[
          {
            label: 'Home',
            href: '/',
          },
          {
            label: 'Projects',
          },
        ]}
      />
      <ProjectSection {...projectSectionData} />
      <Footer />
    </>
  );
}
