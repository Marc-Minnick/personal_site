import type { Experience as ExperienceEntry } from '@/types';
import { Section } from '@/components/Section';

interface ExperienceProps {
  experience: ExperienceEntry[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <Section id="experience" title="Experience">
      {/* Timeline rail: a warm hairline with a dot per role. */}
      <ol className="relative flex flex-col gap-9 border-l border-border/70 pl-7">
        {experience.map((entry) => (
          <li key={`${entry.company}-${entry.role}`} className="relative">
            <span
              aria-hidden
              className="absolute top-2 -left-[33px] size-2.5 rounded-full bg-primary ring-4 ring-background"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-lg font-semibold text-foreground">
                {entry.role}
                <span className="text-muted-foreground"> · {entry.company}</span>
              </h3>
              <span className="text-sm text-muted-foreground tabular-nums">
                {entry.startDate} – {entry.endDate}
              </span>
            </div>

            <p className="mt-0.5 text-sm text-muted-foreground">{entry.location}</p>

            <ul className="mt-3 space-y-1.5">
              {entry.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-primary/40"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
