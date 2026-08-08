import type { PropsWithChildren } from 'react';

import { cn } from '@/lib/utils';

interface SectionProps {
  title: string;
  id: string;
  className?: string;
}

export function Section({
  title,
  id,
  className,
  children,
}: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className={cn('px-6 py-14 sm:px-10', className)}>
      <div className="mb-7 flex items-center gap-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        {/* A short rule that fades out reads softer than a full-width divider. */}
        <span
          aria-hidden
          className="h-px flex-1 bg-gradient-to-r from-border to-transparent"
        />
      </div>
      {children}
    </section>
  );
}
