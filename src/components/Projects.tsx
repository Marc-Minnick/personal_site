import type { Project } from '../types';
import { Section } from './Section';
import { Pill } from './Pill';

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-lg border border-border p-5 text-left"
          >
            <h3 className="text-lg font-medium text-heading">{project.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag, index) => (
                <Pill key={tag} label={tag} index={index} variant="muted" />
              ))}
            </ul>
            <div className="mt-4 flex gap-4 text-sm">
              {project.url && (
                <a href={project.url} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                  Live
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">
                  Source
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
