import type { Profile } from '@/types';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  profile: Profile;
}

function initialsOf(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function Header({ profile }: HeaderProps) {
  return (
    <header className="px-6 pt-16 pb-14 text-center sm:px-10">
      <div
        aria-hidden
        className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary/12 font-serif text-xl font-semibold text-primary ring-1 ring-primary/20"
      >
        {initialsOf(profile.name)}
      </div>

      <h1 className="font-serif text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
        {profile.name}
      </h1>

      <p className="mt-3 text-lg text-primary">{profile.title}</p>

      <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground">
        {profile.tagline}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
        <Button asChild variant="default" size="sm" className="rounded-full">
          <a href={`mailto:${profile.email}`}>Get in touch</a>
        </Button>
        {profile.socials.map((social) => (
          <Button
            key={social.url}
            asChild
            variant="ghost"
            size="sm"
            className="rounded-full"
          >
            <a href={social.url} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          </Button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">{profile.location}</p>
    </header>
  );
}
