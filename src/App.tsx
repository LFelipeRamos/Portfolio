import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { About } from './sections/About';
import { Stack } from './sections/Stack';
import { ContactFooter } from './sections/ContactFooter';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = ['projetos', 'experiencia', 'stack', 'contato'] as const;

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="folio-outer">
      <div className="folio-sheet">
        <Header theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />
        <main id="conteudo">
          <Hero />
          <Projects />
          <About />
          <Stack />
        </main>
        <ContactFooter />
      </div>
    </div>
  );
}
