import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import RevealOnScroll from './components/RevealOnScroll';
import ViewerSurveyModal from './components/ViewerSurveyModal';
import SurveyStatsModal from './components/SurveyStatsModal';

const THEME_STORAGE_KEY = 'khansa_portfolio_theme';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    return 'light';
  }
  return 'light';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage may be unavailable in private browsing modes.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ViewerSurveyModal />
      <SurveyStatsModal />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <RevealOnScroll>
          <About />
        </RevealOnScroll>
        <RevealOnScroll>
          <Experience />
        </RevealOnScroll>
        <RevealOnScroll>
          <Projects />
        </RevealOnScroll>
        <RevealOnScroll>
          <Skills />
        </RevealOnScroll>
        <RevealOnScroll>
          <Education />
        </RevealOnScroll>
        <RevealOnScroll>
          <Contact />
        </RevealOnScroll>
      </main>

      <footer
        style={{
          textAlign: 'center',
          padding: '32px 5%',
          borderTop: '1px solid var(--border-subtle)',
          color: 'var(--text-secondary)',
          fontSize: '0.95rem',
        }}
      >
        <p>© 2027 Khansa Tsabita Maghfirah</p>
      </footer>
    </div>
  );
}

export default App;
