import type { Education as EducationEntry } from '@/types';
import { Section } from '@/components/Section';

interface EducationProps {
  education: EducationEntry[];
}

export function Education({ education }: EducationProps) {
  return (
    <Section id="education" title="Education">
      <div className="flex flex-col gap-4">
        {education.map((entry) => (
          <div
            key={`${entry.institution}-${entry.credential}`}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
          >
            <div>
              <h3 className="font-serif text-base font-semibold text-foreground">
                {entry.institution}
              </h3>
              <p className="text-sm text-muted-foreground">{entry.credential}</p>
            </div>
            <span className="text-sm text-muted-foreground tabular-nums">
              {entry.startDate} – {entry.endDate}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
