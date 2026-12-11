import { Link } from 'rasengan';
import ThemeToggle from '@/components/ThemeToggle';
import ResumeDownload from '@/components/ResumeDownload';

const SiteNav = () => (
  <header className="site-header">
    <nav className="site-nav" aria-label="Main navigation">
      <Link className="brand" to="/" aria-label="Jean Petit BIKIM, Home">
        <img className="brand-mark" src="/logo.svg" alt="" width="64" height="64" />
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="/#skills">Skills</a>
        <Link to="/projects">Projects</Link>
        <Link to="/publications">Publications</Link>
      </div>

      <div className="nav-actions">
        <ThemeToggle />
        <ResumeDownload className="nav-resume" label="CV" />
        <a className="nav-contact" href="mailto:jean.petit@tib.eu">Contact</a>
      </div>
    </nav>
  </header>
);

export default SiteNav;
