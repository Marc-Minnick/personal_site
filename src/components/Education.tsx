import type { Education as EducationEntry } from '../types';
import { Section } from './Section';

interface EducationProps {
  education: EducationEntry[];
}

export function Education({ education }: EducationProps) {
  return (
    <Section id="education" title="Education">
      <div className="flex flex-col gap-4 text-left">
        {education.map((entry) => (
          <div
            key={`${entry.institution}-${entry.credential}`}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
          >
            <div>
              <h3 className="text-base font-medium text-heading">{entry.institution}</h3>
              <p className="text-sm">{entry.credential}</p>
            </div>
            <span className="text-sm text-fg">
              {entry.startDate} – {entry.endDate}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
