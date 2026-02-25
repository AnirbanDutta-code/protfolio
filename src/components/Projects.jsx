import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const modalOverlayVariants = {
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

const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 12,
    transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ─── Arrow Icon ──────────────────────────────────────────────
function ArrowUpRight({ className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

// ─── External Link Icon ──────────────────────────────────────
function ExternalLinkIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

// ─── GitHub Icon ─────────────────────────────────────────────
function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

// ─── Close Icon ──────────────────────────────────────────────
function CloseIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ─── Project Card ────────────────────────────────────────────
function ProjectCard({ project, index, onSelect }) {
  const isLarge = index < 2;

  return (
    <motion.article
      variants={cardVariants}
      className={`group relative cursor-pointer ${
        isLarge ? 'md:col-span-1' : 'md:col-span-1'
      }`}
      onClick={() => onSelect(project)}
      whileHover={{ y: -6, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
      layout
    >
      <div
        className="relative overflow-hidden rounded-2xl lg:rounded-3xl
                    bg-surface-100 dark:bg-surface-900
                    border border-surface-200/50 dark:border-surface-800/50
                    shadow-elevated dark:shadow-glass-dark
                    group-hover:shadow-elevated-xl dark:group-hover:shadow-glass-dark-lg
                    group-hover:border-primary-500/15 dark:group-hover:border-primary-400/10
                    transition-all duration-600 ease-premium"
      >
        {/* ── Image Container ─────────────────────────── */}
        <div
          className={`relative overflow-hidden ${
            isLarge ? 'aspect-[16/10]' : 'aspect-[16/10]'
          }`}
        >
          <motion.img
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            className="w-full h-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
            loading="lazy"
          />

          {/* Gradient overlay on hover */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Floating hover CTA */}
          <div
            className="absolute inset-0 flex items-center justify-center
                        opacity-0 group-hover:opacity-100 transition-all duration-500"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full
                         bg-white/90 dark:bg-white/95
                         text-surface-900 text-sm font-medium
                         shadow-premium backdrop-blur-sm
                         translate-y-2 group-hover:translate-y-0
                         transition-transform duration-500 ease-premium"
            >
              <span>View Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.div>
          </div>

          {/* Year badge */}
          <div
            className="absolute top-4 right-4 px-3 py-1 rounded-full
                        bg-white/80 dark:bg-black/50 backdrop-blur-md
                        text-body-xs font-medium text-surface-700 dark:text-surface-300
                        border border-white/20 dark:border-white/10
                        opacity-0 group-hover:opacity-100
                        translate-y-1 group-hover:translate-y-0
                        transition-all duration-500 ease-premium"
          >
            {project.year}
          </div>

          {/* Featured badge */}
          {project.featured && (
            <div
              className="absolute top-4 left-4 px-3 py-1 rounded-full
                          bg-primary-500/90 dark:bg-primary-400/90 backdrop-blur-sm
                          text-body-xs font-medium text-white
                          shadow-sm"
            >
              Featured
            </div>
          )}
        </div>

        {/* ── Content ─────────────────────────────────── */}
        <div className="p-5 md:p-6 lg:p-7">
          {/* Title row */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3
              className="text-display-xs md:text-display-sm font-semibold
                         text-surface-950 dark:text-surface-50
                         group-hover:text-primary-600 dark:group-hover:text-primary-400
                         transition-colors duration-400 leading-tight"
            >
              {project.title}
            </h3>
            <div
              className="flex-shrink-0 mt-1 text-surface-400 dark:text-surface-500
                          group-hover:text-primary-500 dark:group-hover:text-primary-400
                          transition-all duration-300
                          group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <p className="text-body-sm text-surface-500 dark:text-surface-400 mb-4 line-clamp-2">
            {project.subtitle}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-1 rounded-md text-body-xs
                           bg-surface-100/80 dark:bg-surface-800/60
                           text-surface-500 dark:text-surface-400
                           border border-surface-200/50 dark:border-surface-700/40
                           transition-colors duration-300
                           group-hover:border-primary-500/10 dark:group-hover:border-primary-400/10"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span
                className="inline-flex items-center px-2.5 py-1 rounded-md text-body-xs
                           text-surface-400 dark:text-surface-500"
              >
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* Project Links */}
          {(project.github || project.live) && (
            <div className="flex gap-3 mt-4 pt-4 border-t border-surface-200/50 dark:border-surface-700/40">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-body-xs font-medium
                             bg-surface-900 dark:bg-surface-100
                             text-white dark:text-surface-900
                             hover:bg-surface-800 dark:hover:bg-surface-200
                             transition-colors duration-300"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-body-xs font-medium
                             bg-primary-500 dark:bg-primary-400
                             text-white
                             hover:bg-primary-600 dark:hover:bg-primary-500
                             transition-colors duration-300"
                >
                  <ExternalLinkIcon className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Project Detail Modal ────────────────────────────────────
function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <motion.div
      variants={modalOverlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-md" />

      {/* Modal Content */}
      <motion.div
        variants={modalContentVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-3xl max-h-[85vh] overflow-y-auto
                   bg-white dark:bg-surface-900
                   rounded-2xl lg:rounded-3xl
                   border border-surface-200/50 dark:border-surface-800/50
                   shadow-premium dark:shadow-premium-dark
                   no-scrollbar"
      >
        {/* Close button */}
        <motion.button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex items-center justify-center
                     w-9 h-9 rounded-full
                     bg-white/80 dark:bg-surface-800/80 backdrop-blur-sm
                     border border-surface-200/50 dark:border-surface-700/50
                     text-surface-600 dark:text-surface-400
                     hover:text-surface-900 dark:hover:text-surface-100
                     hover:bg-white dark:hover:bg-surface-800
                     transition-all duration-300 shadow-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Close modal"
        >
          <CloseIcon className="w-4 h-4" />
        </motion.button>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl lg:rounded-t-3xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          {/* Floating title on image */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-label-sm uppercase tracking-widest text-white/70">
                {project.year}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="text-label-sm uppercase tracking-widest text-white/70">
                {project.role}
              </span>
            </div>
            <h2 className="text-display-md md:text-display-lg font-bold text-white leading-tight">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Subtitle */}
          <p className="text-body-lg text-primary-600 dark:text-primary-400 font-medium mb-4">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="text-body-md text-surface-600 dark:text-surface-400 leading-relaxed mb-6">
            {project.longDescription || project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-8">
            <h4 className="text-label-md uppercase tracking-widest text-surface-400 dark:text-surface-500 mb-3">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="tag"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-surface-200/50 dark:border-surface-800/50">
            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                <ExternalLinkIcon className="w-4 h-4" />
                <span>Live Preview</span>
              </a>
            )}
            {project.githubUrl && project.githubUrl !== '#' && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
            {((project.liveUrl === '#') || (!project.liveUrl)) &&
             ((project.githubUrl === '#') || (!project.githubUrl)) && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-100 dark:bg-surface-800 text-body-sm text-surface-500 dark:text-surface-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Case study coming soon</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Projects Section ───────────────────────────────────
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
    margin: '-60px',
  });

  const featuredProjects = projects.filter((p) => p.featured);
  const displayedProjects = showAll ? projects : featuredProjects;

  // Lock body scroll when modal is open
  const handleSelectProject = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  // Close modal on Escape key
  if (typeof window !== 'undefined') {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        handleCloseModal();
      }
    };

    // We use a useEffect-like pattern but we handle it inside the component
    // to avoid the conditional hook warning in a simpler way
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
  }

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        className="relative section-padding overflow-hidden"
      >
        {/* Divider */}
        <div className="container-custom mb-0">
          <div className="section-divider" />
        </div>

        <div className="container-custom pt-24 md:pt-32">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={containerVariants}
          >
            {/* ── Section Header ───────────────────────────── */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-18">
              <div>
                <motion.span
                  variants={itemVariants}
                  className="inline-flex items-center gap-2 mb-4 text-label-md uppercase tracking-widest text-surface-400 dark:text-surface-500"
                >
                  <span className="accent-dot" />
                  Selected Work
                </motion.span>
                <motion.h2
                  variants={itemVariants}
                  className="text-display-md md:text-display-lg lg:text-display-xl
                             text-surface-950 dark:text-surface-50 max-w-lg"
                >
                  Projects that
                  <br />
                  <span className="text-gradient-accent">define craft</span>
                </motion.h2>
              </div>

              <motion.p
                variants={itemVariants}
                className="text-body-lg text-surface-500 dark:text-surface-400 max-w-sm"
              >
                A curated selection of projects that showcase my approach to design and development.
              </motion.p>
            </div>

            {/* ── Project Grid ─────────────────────────────── */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8"
            >
              {displayedProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={handleSelectProject}
                />
              ))}
            </motion.div>

            {/* ── Show All Toggle ──────────────────────────── */}
            {projects.length > featuredProjects.length && (
              <motion.div
                variants={itemVariants}
                className="flex justify-center mt-12 md:mt-16"
              >
                <motion.button
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn-secondary group"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>{showAll ? 'Show Featured' : 'View All Projects'}</span>
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    animate={{ rotate: showAll ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </motion.svg>
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Background decorations */}
        <div
          className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full
                      bg-primary-500/[0.025] dark:bg-primary-400/[0.035] blur-[120px]
                      pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-1/4 -right-40 w-[400px] h-[400px] rounded-full
                      bg-primary-500/[0.02] dark:bg-primary-400/[0.03] blur-[100px]
                      pointer-events-none"
          aria-hidden="true"
        />
      </section>

      {/* ── Modal ─────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}
