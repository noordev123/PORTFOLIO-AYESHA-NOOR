import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { navLinks } from '../data/navLinks';
import { siteConfig } from '../data/siteConfig';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = navLinks.map((link) => link.id);

export function Navbar({ theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const handleNavClick = (id) => (event) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#home" className="navbar__brand" onClick={handleNavClick('home')}>
          {siteConfig.name}
        </a>

        <nav className="navbar__links navbar__links--desktop" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__link ${activeId === link.id ? 'navbar__link--active' : ''}`}
              onClick={handleNavClick(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href="#contact" className="btn btn--primary btn--sm navbar__cta" onClick={handleNavClick('contact')}>
            Let's Talk
          </a>
          <button
            type="button"
            className="navbar__menu-btn"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((prev) => !prev)}
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        className={`navbar__links navbar__links--mobile ${isMobileOpen ? 'navbar__links--mobile-open' : ''}`}
        aria-label="Mobile"
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`navbar__link ${activeId === link.id ? 'navbar__link--active' : ''}`}
            onClick={handleNavClick(link.id)}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="btn btn--primary btn--sm" onClick={handleNavClick('contact')}>
          Let's Talk
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
