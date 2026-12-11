import { useEffect, useState } from 'react';
import { Link } from 'rasengan';
import ThemeToggle from '@/components/ThemeToggle';
import ResumeDownload from '@/components/ResumeDownload';

const SiteNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    const desktopQuery = window.matchMedia('(min-width: 801px)');
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleDesktopChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleDesktopChange);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Jean Petit BIKIM, Home" onClick={closeMenu}>
          <img className="brand-mark" src="/logo.svg" alt="" width="64" height="64" />
        </Link>

        <div className={isMenuOpen ? 'nav-links is-open' : 'nav-links'} id="main-menu">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <a href="/#skills" onClick={closeMenu}>Skills</a>
          <Link to="/projects" onClick={closeMenu}>Projects</Link>
          <Link to="/publications" onClick={closeMenu}>Publications</Link>
          <a className="nav-menu-contact" href="mailto:jean.petit@tib.eu" onClick={closeMenu}>Contact</a>
        </div>

        <div className="nav-actions">
          <ThemeToggle />
          <ResumeDownload className="nav-resume" label="CV" />
          <a className="nav-contact" href="mailto:jean.petit@tib.eu">Contact</a>
        </div>

        <button
          className={isMenuOpen ? 'nav-menu-toggle is-open' : 'nav-menu-toggle'}
          type="button"
          aria-controls="main-menu"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
          <span className="nav-menu-icon" aria-hidden="true"><span /><span /></span>
        </button>
      </nav>
    </header>
  );
};

export default SiteNav;
