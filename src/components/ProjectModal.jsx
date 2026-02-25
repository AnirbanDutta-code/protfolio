import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 30,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 20,
    transition: {
      duration: 0.25,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const contentVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ProjectModal({ project, isOpen, onClose }) {
  // Lock body scroll when modal is open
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

  // Close on Escape
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Prevent background click propagation
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && project && (
        <motion.div
          key="modal-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-[9990] flex items-start justify-center overflow-y-auto
                     bg-black/50 dark:bg-black/70
                     backdrop-blur-md
                     px-4 py-10 md:py-16"
          role="dialog"
          aria-modal="true"
          aria-label={`Project details: ${project.title}`}
        >
          <motion.div
            key="modal-content"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleContentClick}
            className="relative w-full max-w-3xl rounded-3xl overflow-hidden
                       bg-white dark:bg-surface-900
                       border border-surface-200/60 dark:border-surface-800/60
                       shadow-premium dark:shadow-premium-dark"
          >
            {/* ── Close button ─────────────────────────────── */}
            <motion.button
              variants={contentVariants}
              onClick={onClose}
              className="absolute top-4 right-4 z-20 flex items-center justify-center
                         w-10 h-10 rounded-full
                         bg-white/80 dark:bg-surface-800/80
                         backdrop-blur-sm
                         border border-surface-200/40 dark:border-surface-700/40
                         text-surface-600 dark:text-surface-400
                         hover:text-surface-900 dark:hover:text-surface-100
                         hover:bg-white dark:hover:bg-surface-700
                         transition-all duration-300
                         shadow-elevated dark:shadow-glass-dark"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Close modal"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4.5 h-4.5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </motion.button>

            {/* ── Hero Image ───────────────────────────────── */}
            <motion.div
              variants={contentVariants}
              className="relative w-full aspect-[16/9] overflow-hidden bg-surface-100 dark:bg-surface-800"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Gradient overlay at bottom of image */}
              <div
                className="absolute inset-x-0 bottom-0 h-24
                           bg-gradient-to-t from-white dark:from-surface-900 to-transparent"
                aria-hidden="true"
              />

              {/* Year badge on image */}
              <div className="absolute top-4 left-4">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-body-xs font-medium
                             bg-white/80 dark:bg-surface-800/80
                             backdrop-blur-sm
                             text-surface-700 dark:text-surface-300
                             border border-surface-200/40 dark:border-surface-700/40"
                >
                  {project.year}
                </span>
              </div>
            </motion.div>

            {/* ── Content ──────────────────────────────────── */}
            <div className="px-6 md:px-10 pb-8 md:pb-10 -mt-4 relative z-10">
              {/* Title + Subtitle */}
              <motion.div variants={contentVariants} className="mb-6">
                <h2 className="text-display-md md:text-display-lg text-surface-950 dark:text-surface-50 mb-2">
                  {project.title}
                </h2>
                <p className="text-body-lg text-primary-500 dark:text-primary-400 font-medium">
                  {project.subtitle}
                </p>
              </motion.div>

              {/* Role */}
              {project.role && (
                <motion.div
                  variants={contentVariants}
                  className="flex items-center gap-2 mb-6"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 text-surface-400 dark:text-surface-500"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="text-body-sm text-surface-500 dark:text-surface-400">
                    {project.role}
                  </span>
                </motion.div>
              )}

              {/* Long Description */}
              <motion.p
                variants={contentVariants}
                className="text-body-md md:text-body-lg text-surface-600 dark:text-surface-400
                           leading-relaxed mb-8 max-w-reading"
              >
                {project.longDescription || project.description}
              </motion.p>

              {/* Tech Stack */}
              <motion.div variants={contentVariants} className="mb-8">
                <h3 className="text-label-md uppercase tracking-widest text-surface-400 dark:text-surface-500 mb-3">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg text-body-sm
                                 bg-surface-100/80 dark:bg-surface-800/60
                                 text-surface-600 dark:text-surface-400
                                 border border-surface-200/40 dark:border-surface-700/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Divider */}
              <motion.div
                variants={contentVariants}
                className="section-divider mb-8"
              />

              {/* Action Buttons */}
              <motion.div
                variants={contentVariants}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-center"
                  >
                    <span>View Live</span>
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
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                  </a>
                )}

                {project.githubUrl && project.githubUrl !== '#' && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-center"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    <span>Source Code</span>
                  </a>
                )}

                {/* Fallback buttons if URLs are placeholders */}
                {(!project.liveUrl || project.liveUrl === '#') &&
                  (!project.githubUrl || project.githubUrl === '#') && (
                    <div className="flex flex-col sm:flex-row gap-3 w-full">
                      <button className="btn-primary text-center opacity-60 cursor-not-allowed flex-1">
                        <span>Coming Soon</span>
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
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </button>
                    </div>
                  )}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
