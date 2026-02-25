import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
// import Experience from "./components/Experience";
import Contact from "./components/Contact";
// import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";

const pageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

function NoiseOverlay() {
  return (
    <div className="noise-overlay" aria-hidden="true">
      <div />
    </div>
  );
}

function BackToTop() {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-[9960] flex items-center justify-center
                 w-11 h-11 rounded-full
                 bg-surface-950/80 dark:bg-surface-50/80
                 text-surface-50 dark:text-surface-950
                 backdrop-blur-sm
                 border border-surface-800/20 dark:border-surface-200/20
                 shadow-elevated-lg dark:shadow-glass-dark-lg
                 hover:scale-105 active:scale-95
                 transition-all duration-300"
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.8 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.92 }}
      aria-label="Scroll to top"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4"
      >
        <line x1="12" y1="19" x2="12" y2="5" />
        <polyline points="5 12 12 5 19 12" />
      </svg>
    </motion.button>
  );
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 600);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent FOUC by ensuring theme class is applied immediately
  useEffect(() => {
    document.documentElement.style.opacity = "1";
  }, []);

  return (
    <>
      {/* Custom cursor – only renders on non-touch devices */}
      <CustomCursor />

      {/* Scroll progress bar at top of viewport */}
      <ScrollProgress />

      {/* Film grain noise overlay for texture */}
      <NoiseOverlay />

      {/* Sticky translucent navbar */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main content */}
      <AnimatePresence mode="wait">
        <motion.main
          key="main-content"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="relative"
        >
          {/* Hero Section — Fullscreen intro */}
          <Hero />

          {/* About Section — Bio + Skills */}
          <About />

          {/* Projects Section — Portfolio showcase */}
          <Projects />

          {/* Experience Section — Timeline */}
          {/* <Experience />*/}

          {/* Contact Section — Form + Social */}
          <Contact />

          {/* Footer — Ultra-minimal */}
          {/* <Footer />*/}
        </motion.main>
      </AnimatePresence>

      {/* Back to top button */}
      <AnimatePresence>{showBackToTop && <BackToTop />}</AnimatePresence>
    </>
  );
}
