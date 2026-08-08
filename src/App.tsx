import { resumeData } from '@/data/resume';
import { Header } from '@/components/Header';
import { Skills } from '@/components/Skills';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { Education } from '@/components/Education';
import { Footer } from '@/components/Footer';
import { Separator } from '@/components/ui/separator';

function App() {
  const { profile, skillGroups, experience, projects, education } = resumeData;

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col border-border/70 bg-card/40 shadow-[0_0_80px_-40px_var(--primary)] backdrop-blur-[2px] sm:border-x">
      <Header profile={profile} />
      <Separator className="bg-border/60" />
      <Skills skillGroups={skillGroups} />
      <Separator className="bg-border/60" />
      <Experience experience={experience} />
      <Separator className="bg-border/60" />
      <Projects projects={projects} />
      <Separator className="bg-border/60" />
      <Education education={education} />
      <Footer name={profile.name} />
    </main>
  );
}

export default App;
