import {
  getAdjacentProjects,
  getProjectBySlug,
  PROJECT_SLUGS,
} from '@/data/projects';
import { Footer } from '@/src/layout/footer/v2';
import { MainHeader } from '@/src/layout/header';
import { HeroSection } from '@/src/sections/hero/v3';
import { ProjectDetailsSection } from '@/src/sections/project-details/v1';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Techlab | Project' };
  return {
    title: `Techlab | ${project.title}`,
    description: project.shortDescription,
  };
}

export async function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export default async function ProjectSlugPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <MainHeader version="1" />
      <HeroSection
        title={project.title}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Project', href: '/project' },
          { label: project.title },
        ]}
      />
      <ProjectDetailsSection project={project} prev={prev} next={next} />
      <Footer />
    </>
  );
}
