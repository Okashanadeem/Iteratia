'use client';

import useSWR from 'swr';
import { Project } from '@/types/project';
import { CreateProjectModal } from '@/components/projects/CreateProjectModal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Skeleton } from '@/components/ui/skeleton';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProjectsPage() {
  const { data, error, isLoading } = useSWR<{ projects: Project[] }>('/api/projects', fetcher);

  if (error) return <div className="text-destructive">Failed to load projects</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
        <CreateProjectModal />
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[200px] w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data?.projects?.map((project) => (
                <ProjectCard key={project.id} project={project} />
            ))}
            {data?.projects?.length === 0 && (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center text-muted-foreground border-2 border-dashed rounded-xl">
                    <p className="mb-4">No projects found.</p>
                    <CreateProjectModal />
                </div>
            )}
        </div>
      )}
    </div>
  );
}
