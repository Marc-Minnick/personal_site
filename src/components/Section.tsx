import type { PropsWithChildren } from 'react';

interface SectionProps {
  title: string;
  id: string;
}

export function Section({ title, id, children }: PropsWithChildren<SectionProps>) {
  return (
    <section id={id} className="border-b border-border px-6 py-12 sm:px-10">
      <h2 className="mb-6 text-2xl font-medium text-heading">{title}</h2>
      {children}
    </section>
  );
}
