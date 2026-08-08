import { resumeData } from './data/resume';
import { Header } from './components/Header';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Footer } from './components/Footer';

function App() {
  const { profile, skillGroups, experience, projects, education } = resumeData;

  return (
    <div className="mx-auto flex min-h-svh max-w-4xl flex-col border-x border-border">
      <Header profile={profile} />
      <Skills skillGroups={skillGroups} />
      <Experience experience={experience} />
      <Projects projects={projects} />
      <Education education={education} />
      <Footer name={profile.name} />
    </div>
  );
}

export default App;
