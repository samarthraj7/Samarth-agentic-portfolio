import { useEffect, useState } from 'react';
import { Backdrop, ScrollProgress, TextMarquee } from './components/editorial';
import ChatWidget from './components/ChatWidget';
import TopBar from './sections/TopBar';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Projects from './sections/Projects';
import Research from './sections/Research';
import Life from './sections/Life';
import Contact from './sections/Contact';
import { MARQUEE_LINES } from './data/profile';
import './styles/theme.css';
import './styles/sections.css';

const THEME_KEY = 'sr_theme';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'light');
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <>
      <Backdrop />
      <ScrollProgress />
      <TopBar theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />

      <main className="shell">
        <Hero onAskAssistant={() => setChatOpen(true)} />
        <About />

        <div style={{ paddingTop: 'var(--space-section)' }}>
          <hr className="hairline strong" />
          <TextMarquee items={MARQUEE_LINES} tone="ember" duration={38} />
          <hr className="hairline strong" />
        </div>

        <Work />
        <Projects />
        <Research />
        <Life />
        <Contact onAskAssistant={() => setChatOpen(true)} />
      </main>

      <ChatWidget open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}
