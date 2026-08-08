import type { Experience as ExperienceEntry } from '../types';
import { Section } from './Section';

interface ExperienceProps {
  experience: ExperienceEntry[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" title="Experience">
      <div className="flex flex-col gap-8 text-left">
        {experience.map((entry) => (
          <article key={`${entry.company}-${entry.role}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-medium text-heading">
                {entry.role} · {entry.company}
              </h3>
              <span className="text-sm text-fg">
                {entry.startDate} – {entry.endDate} · {entry.location}
              </span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
