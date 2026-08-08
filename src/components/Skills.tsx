import type { SkillGroup } from '../types';
import { Section } from './Section';
import { Pill } from './Pill';

interface SkillsProps {
  skillGroups: SkillGroup[];
}

export function Skills({ skillGroups }: SkillsProps) {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-2 text-sm font-medium uppercase tracking-wide text-accent">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill, index) => (
                <Pill key={skill} label={skill} index={index} variant="accent" />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
