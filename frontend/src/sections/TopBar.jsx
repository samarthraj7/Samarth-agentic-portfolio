import { Logo } from '../components/editorial';
import { LINKS, NAV, PROFILE } from '../data/profile';

export default function TopBar({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <a href="#top" className="topbar-mark" aria-label={PROFILE.name}>
          <Logo size={30} />
        </a>

        <nav className="topbar-nav">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="t-meta">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-right">
          <button
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <a className="btn small ghost" href={LINKS.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </div>
    </header>
  );
}
