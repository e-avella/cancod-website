import {
  getAdjacentProjects,
  getProjectBySlug,
  PROJECT_SLUGS,
} from '@/data/projects';
import { createPageMetadata } from '@/src/lib/seo/metadata';
import { MainHeader } from '@/src/layout/header';
import { HomeFooter } from '@/src/sections/home/footer';
import { HeroSection } from '@/src/sections/hero/v3';
import { ProjectDetailSection } from '@/src/sections/project-details/site';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'CanCod | Project' };

  return createPageMetadata({
    title: `CanCod | ${project.title}`,
    description: project.cardResult,
    path: `/project/${slug}`,
  });
}

export async function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export default async function ProjectSlugPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(slug);
  const currentPath = `/project/${slug}`;

  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title={project.title}
        lede={project.cardResult}
        currentPath={currentPath}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Projects', href: '/project' },
          { label: project.title },
        ]}
      />
      <ProjectDetailSection project={project} next={next} />
      <HomeFooter />
    </>
  );
}
