import { createRoot } from 'react-dom/client';
import { ThemeToggle } from './components/ThemeToggle';

createRoot(document.getElementById('theme-control')!).render(<ThemeToggle />);
