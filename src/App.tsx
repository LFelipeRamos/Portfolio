import githubData from './data/github.generated.json';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { About } from './sections/About';
import { Stack } from './sections/Stack';
import { GithubSignal } from './sections/GithubSignal';
import { ContactFooter } from './sections/ContactFooter';
import { useTheme } from './hooks/useTheme';
import type { GithubData } from './types/github';

const github = githubData as GithubData;

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="conteudo">
        <Hero github={github} />
        <Projects />
        <About />
        <Stack />
        <GithubSignal data={github} />
      </main>
      <ContactFooter />
    </div>
  );
}
