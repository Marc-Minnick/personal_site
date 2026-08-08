import type { Project } from '@/types';
import { Section } from '@/components/Section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.name}
            className="gap-3 transition-[box-shadow,translate,border-color] duration-300 ease-spring hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_16px_32px_-20px_var(--primary)]"
          >
            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <ul className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Badge variant="secondary" className="px-2.5 py-0.5 text-xs">
                      {tag}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>

            {(project.url ?? project.repoUrl) && (
              <CardFooter className="gap-1">
                {project.url && (
                  <Button asChild variant="link" size="sm" className="px-0">
                    <a href={project.url} target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                  </Button>
                )}
                {project.url && project.repoUrl && (
                  <span aria-hidden className="px-2 text-muted-foreground">
                    ·
                  </span>
                )}
                {project.repoUrl && (
                  <Button asChild variant="link" size="sm" className="px-0">
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      Source ↗
                    </a>
                  </Button>
                )}
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
