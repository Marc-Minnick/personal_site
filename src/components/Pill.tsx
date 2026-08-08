interface PillProps {
  label: string;
  index: number;
  variant?: 'accent' | 'muted';
}

const TILT = ['hover:-rotate-2', 'hover:rotate-2', 'hover:-rotate-1', 'hover:rotate-1'];

export function Pill({ label, index, variant = 'accent' }: PillProps) {
  const tilt = TILT[index % TILT.length];

  const base =
    variant === 'accent'
      ? 'border-accent-border bg-accent-soft text-heading'
      : 'border-border bg-surface text-fg';

  return (
    <li
      className={`inline-flex cursor-default select-none rounded-full border px-3 py-1 text-sm transition-all duration-300 ease-spring hover:-translate-y-1 hover:scale-110 hover:border-accent hover:bg-accent hover:text-page hover:shadow-[0_10px_20px_-8px_var(--color-accent)] ${base} ${tilt}`}
    >
      {label}
    </li>
  );
}
