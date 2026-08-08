import { Separator } from '@/components/ui/separator';

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="mt-auto px-6 pb-10 sm:px-10">
      <Separator className="mb-6" />
      <p className="text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {name} · Built with React, TypeScript, and Tailwind
        CSS
      </p>
    </footer>
  );
}
