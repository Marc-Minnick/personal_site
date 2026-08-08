interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="mt-auto px-6 py-8 text-center text-xs text-fg sm:px-10">
      © {new Date().getFullYear()} {name}. Built with React, TypeScript, and Tailwind CSS.
    </footer>
  );
}
