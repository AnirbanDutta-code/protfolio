import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, personalInfo } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';
import { useScrollDirection } from '../hooks/useScrollPosition';

const navbarVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.19, 1, 0.22, 1] },
  },
};

const mobileMenuVariants = {
  closed: {
    opacity: 0,
    scale: 0.96,
    y: -8,
    transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
  },
  open: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

const mobileItemVariants = {
  closed: { opacity: 0, x: -12 },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
};

// Hamburger line variants
const topLineVariants = {
  closed: { rotate: 0, y: 0 },
  open: { rotate: 45, y: 6 },
};

const middleLineVariants = {
  closed: { opacity: 1, scaleX: 1 },
  open: { opacity: 0, scaleX: 0 },
};

const bottomLineVariants = {
  closed: { rotate: 0, y: 0 },
  open: { rotate: -45, y: -6 },
};

export default function Navbar({ isDark, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollDirection, isAtTop } = useScrollDirection(40);

  // Determine if navbar should be visible
  const shouldShow = scrollDirection === 'up' || isAtTop;

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (isOpen) {
      const handleScroll = () => setIsOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      setIsOpen(false);

      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    []
  );

  const scrollToTop = useCallback(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <motion.header
        variants={navbarVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-[9980] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          shouldShow ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div
          className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isAtTop
              ? 'bg-transparent'
              : 'glass shadow-glass dark:shadow-glass-dark'
          }`}
        >
          <nav
            className="container-custom flex items-center justify-between h-16 md:h-18"
            role="navigation"
            aria-label="Main navigation"
          >
            {/* ── Logo ──────────────────────────────────── */}
            <motion.button
              onClick={scrollToTop}
              className="relative z-10 flex items-center gap-2 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Scroll to top"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-surface-950 dark:bg-surface-50 transition-colors duration-300">
                <span className="text-sm font-bold text-surface-50 dark:text-surface-950 leading-none">
                  {personalInfo.name.charAt(0)}
                </span>
              </div>
              <span className="hidden sm:inline text-sm font-semibold tracking-tight text-surface-950 dark:text-surface-50">
                {personalInfo.name}
              </span>
            </motion.button>

            {/* ── Desktop Navigation Links ───────────────── */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                      isActive
                        ? 'text-surface-950 dark:text-surface-50'
                        : 'text-surface-500 dark:text-surface-400 hover:text-surface-800 dark:hover:text-surface-200'
                    }`}
                  >
                    {link.label}

                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-surface-100 dark:bg-surface-800/60 -z-10"
                        transition={{
                          type: 'spring',
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* ── Right side: Theme Toggle + Hamburger ──── */}
            <div className="relative z-10 flex items-center gap-1">
              <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />

              {/* Mobile hamburger */}
              <motion.button
                onClick={() => setIsOpen((prev) => !prev)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-200/60 dark:hover:bg-surface-800/60 transition-colors duration-300"
                whileTap={{ scale: 0.9 }}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                <div className="relative w-5 h-3.5 flex flex-col justify-between">
                  <motion.span
                    className="block w-full h-[1.5px] bg-surface-900 dark:bg-surface-100 rounded-full origin-center"
                    variants={topLineVariants}
                    animate={isOpen ? 'open' : 'closed'}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.span
                    className="block w-full h-[1.5px] bg-surface-900 dark:bg-surface-100 rounded-full origin-center"
                    variants={middleLineVariants}
                    animate={isOpen ? 'open' : 'closed'}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.span
                    className="block w-full h-[1.5px] bg-surface-900 dark:bg-surface-100 rounded-full origin-center"
                    variants={bottomLineVariants}
                    animate={isOpen ? 'open' : 'closed'}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </motion.button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* ── Mobile Menu Overlay ──────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[9970] bg-black/20 dark:bg-black/40 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Menu Panel */}
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-[72px] left-4 right-4 z-[9975] glass rounded-2xl shadow-elevated-xl dark:shadow-premium-dark overflow-hidden"
            >
              <nav className="p-4" aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {navLinks.map((link) => {
                    const sectionId = link.href.replace('#', '');
                    const isActive = activeSection === sectionId;

                    return (
                      <motion.li key={link.href} variants={mobileItemVariants}>
                        <a
                          href={link.href}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                            isActive
                              ? 'text-surface-950 dark:text-surface-50 bg-surface-100 dark:bg-surface-800/60'
                              : 'text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-200 hover:bg-surface-50 dark:hover:bg-surface-800/30'
                          }`}
                        >
                          {isActive && (
                            <span className="accent-dot flex-shrink-0" />
                          )}
                          {link.label}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Mobile menu footer */}
                <motion.div
                  variants={mobileItemVariants}
                  className="mt-4 pt-4 border-t border-surface-200/50 dark:border-surface-800/50"
                >
                  <div className="flex items-center justify-between px-4">
                    <span className="text-body-xs text-surface-400 dark:text-surface-500">
                      {personalInfo.availability}
                    </span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-body-xs font-medium text-primary-500 dark:text-primary-400 hover:underline"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
