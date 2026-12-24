import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Beyond Code', href: '#extracurriculars' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Track active section reliably on scroll & hash navigation
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace('#', ''));

    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.32;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      // If scrolled to the very bottom, highlight the last section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('hashchange', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('hashchange', updateActiveSection);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-50 bg-[#FEFDFD]/95 dark:bg-black/95 backdrop-blur-md border-b border-[#BA2F2F] dark:border-neutral-800 transition-colors">
        <div className="section-container">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Anchor Brand Logo */}
            <a
              href="#"
              onClick={scrollToTop}
              className="flex-shrink-0 flex items-center gap-2.5 sm:gap-3 transition-opacity hover:opacity-85 group mr-2 lg:mr-6"
              aria-label="Sarthak Choudhari"
            >
              <img
                src="/assets/logo-light.png"
                alt="Logo"
                className="block dark:hidden h-8 sm:h-10 w-auto object-contain flex-shrink-0"
              />
              <img
                src="/assets/logo-dark.png"
                alt="Logo"
                className="hidden dark:block h-8 sm:h-10 w-auto object-contain flex-shrink-0"
              />
              <span className="whitespace-nowrap text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#040101] dark:text-white group-hover:text-[#BA2F2F] transition-colors">
                SARTHAK CHOUDHARI
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-3.5 2xl:gap-6 flex-shrink-0">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveSection(sectionId)}
                    className={`whitespace-nowrap text-[10px] 2xl:text-xs uppercase tracking-[0.12em] 2xl:tracking-[0.18em] font-medium transition-colors ${isActive
                        ? 'text-[#BA2F2F] dark:text-white font-semibold underline underline-offset-8 decoration-2 decoration-[#BA2F2F] dark:decoration-white'
                        : 'text-[#040101]/70 hover:text-[#BA2F2F] dark:text-neutral-400 dark:hover:text-white'
                      }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-[#BA2F2F] dark:border-neutral-700 text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-[#FEFDFD] dark:hover:bg-white dark:hover:text-black transition-all"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="xl:hidden flex items-center justify-center w-9 h-9 border border-[#BA2F2F] dark:border-neutral-700 text-[#BA2F2F] dark:text-white transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-[#FEFDFD] dark:bg-black border-b border-[#BA2F2F] dark:border-neutral-800 p-4 sm:p-8 shadow-2xl">
            <div className="flex flex-col gap-3 sm:gap-5">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-xs sm:text-sm uppercase tracking-[0.22em] sm:tracking-[0.28em] py-1.5 sm:py-2 border-b border-[#BA2F2F]/20 dark:border-neutral-900 ${isActive
                        ? 'text-[#BA2F2F] dark:text-white font-semibold'
                        : 'text-[#040101]/70 dark:text-neutral-400'
                      }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-2">
                <button
                  onClick={() => {
                    toggleTheme();
                    setMobileOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-[#BA2F2F] dark:border-white text-xs uppercase tracking-[0.2em] font-semibold text-[#BA2F2F] dark:text-white hover:bg-[#BA2F2F] hover:text-[#FEFDFD] dark:hover:bg-white dark:hover:text-black transition-all"
                >
                  {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                  Toggle {theme === 'dark' ? 'Light' : 'Dark'} Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
