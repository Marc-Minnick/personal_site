import type { SkillGroup } from '@/types';
import { Section } from '@/components/Section';
import { Badge } from '@/components/ui/badge';

interface SkillsProps {
  skillGroups: SkillGroup[];
}

/** Alternating tilts make the hover feel hand-set rather than mechanical. */
const TILT = [
  'hover:-rotate-2',
  'hover:rotate-2',
  'hover:-rotate-1',
  'hover:rotate-1',
] as const;

export function Skills({ skillGroups }: SkillsProps) {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="mb-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill, index) => (
                <li key={skill}>
                  <Badge interactive className={TILT[index % TILT.length]}>
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
