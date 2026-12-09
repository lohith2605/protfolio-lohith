import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Palette } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../context/ThemeContext';
import { scrollToSection } from '../utils/scroll';
import { DURATION_REDUCED_FADE, EASE_PREMIUM, useAppReducedMotion } from '../utils/motion';

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(sectionIds, 160);
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useAppReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToSection(href, 80);
  };

  const nextPaletteLabel =
    theme === 'gold' ? 'Switch to Midnight Blue theme' : 'Switch to Black & Gold theme';

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : scaleX,
          background:
            'linear-gradient(90deg, var(--accent-secondary), var(--accent))',
        }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 pointer-events-none"
        aria-hidden="true"
      />

      <motion.header
        initial={prefersReducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.45,
          ease: EASE_PREMIUM,
        }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--bg)]/85 backdrop-blur-xl border-b border-[var(--border)] py-3 shadow-glass'
            : 'bg-transparent border-b border-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between gap-3" aria-label="Main Navigation">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group inline-flex items-center gap-2.5 rounded-lg px-1 py-0.5 flex-shrink-0"
            >
              <span className="w-8 h-8 rounded-lg glass-card border-[var(--border-accent)] flex items-center justify-center font-display text-xs font-bold tracking-wider text-[var(--accent)] group-hover:shadow-glow transition-shadow">
                {personalInfo.initials}
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-[var(--text)]">
                {personalInfo.name}
                <span className="text-[var(--accent)]">.</span>
              </span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1 rounded-full glass-card px-1.5 py-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`group relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-colors ${
                      isActive
                        ? 'text-[var(--accent-contrast)] font-semibold'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.15 }
                            : {
                                type: 'spring',
                                stiffness: 380,
                                damping: 32,
                              }
                        }
                        className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-glow -z-10 gold-metallic-pill"
                      />
                    )}
                    <span>{link.name}</span>
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 right-3.5 bottom-1 h-[1.5px] rounded-full bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Desktop Actions: Theme Toggle */}
            <div className="hidden lg:flex items-center gap-2.5">
              <motion.button
                type="button"
                onClick={toggleTheme}
                aria-label={nextPaletteLabel}
                title={nextPaletteLabel}
                whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl glass-card text-xs font-medium text-[var(--text)] hover:border-[var(--border-accent)] hover:shadow-glow transition-all"
              >
                <Palette className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span className="font-mono">
                  {theme === 'gold' ? 'Gold' : 'Blue'}
                </span>
              </motion.button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={nextPaletteLabel}
                title={nextPaletteLabel}
                className="p-2 rounded-xl glass-card text-[var(--accent)] hover:border-[var(--border-accent)] transition-colors"
              >
                <Palette className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                className="p-2 rounded-xl glass-card text-[var(--text)] hover:border-[var(--border-accent)] transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            <motion.aside
              key="drawer-panel"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation Drawer"
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(82vw,320px)] bg-[var(--surface)] border-l border-[var(--border)] p-6 flex flex-col justify-between lg:hidden shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-5 border-b border-[var(--border)]">
                  <span className="font-display text-lg font-bold text-[var(--text)]">
                    {personalInfo.name}
                    <span className="text-[var(--accent)]">.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 rounded-lg glass-card text-[var(--muted)] hover:text-[var(--text)]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  {navLinks.map((link, idx) => {
                    const isActive = activeSection === link.id;
                    return (
                      <motion.a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: idx * 0.04,
                          duration: prefersReducedMotion ? DURATION_REDUCED_FADE : 0.25,
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold shadow-glow gold-metallic-pill'
                            : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--card)]'
                        }`}
                      >
                        <span>{link.name}</span>
                        <span className="font-mono text-[11px] opacity-80">
                          0{idx + 1}
                        </span>
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl glass-card text-xs font-medium text-[var(--text)]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Palette className="w-4 h-4 text-[var(--accent)]" />
                    <span>Theme Palette</span>
                  </span>
                  <span className="font-mono text-[var(--accent)]">
                    {theme === 'gold' ? 'Black & Gold' : 'Midnight Blue'}
                  </span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
