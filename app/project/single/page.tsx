import { getProjects } from '@/data/projects';
import { redirect } from 'next/navigation';

export default function Page() {
  const projects = getProjects();
  const first = projects[0];
  if (first) redirect(`/project/${first.slug}`);
  redirect('/project');
}
