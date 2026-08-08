import type { Profile } from '../types';

interface HeaderProps {
  profile: Profile;
}

export function Header({ profile }: HeaderProps) {
  return (
    <header className="border-b border-border px-6 py-16 text-center sm:px-10">
      <h1 className="text-4xl font-medium tracking-tight text-heading sm:text-5xl">
        {profile.name}
      </h1>
      <p className="mt-2 text-lg text-accent">{profile.title}</p>
      <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed">{profile.tagline}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
        <span>{profile.location}</span>
        <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
          {profile.email}
        </a>
        {profile.socials.map((social) => (
          <a
            key={social.url}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline"
          >
            {social.label}
          </a>
        ))}
      </div>
    </header>
  );
}
