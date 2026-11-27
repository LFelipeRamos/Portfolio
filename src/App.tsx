import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { About } from './sections/About';
import { Stack } from './sections/Stack';
import { ContactFooter } from './sections/ContactFooter';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Stack />
      </main>
      <ContactFooter />
    </div>
  );
}
