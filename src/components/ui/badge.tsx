import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full border px-3 py-1 text-sm font-medium whitespace-nowrap select-none transition-[color,background-color,border-color,box-shadow,translate,scale,rotate] duration-300 ease-spring',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary/10 text-primary [--badge-glow:var(--primary)]',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground [--badge-glow:var(--muted-foreground)]',
        outline: 'border-border text-muted-foreground [--badge-glow:var(--primary)]',
      },
      interactive: {
        true: 'cursor-default hover:-translate-y-1 hover:scale-110 hover:border-transparent hover:bg-primary hover:text-primary-foreground hover:shadow-[0_10px_22px_-8px_var(--badge-glow)]',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      interactive: false,
    },
  },
);

type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, interactive, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, interactive }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
