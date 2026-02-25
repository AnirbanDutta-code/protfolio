import { motion } from 'framer-motion';
import { personalInfo, socialLinks } from '../data/portfolio';

const footerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ─── Social Icons ────────────────────────────────────────────

function GitHubIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function DribbbleIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.81zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702C16.86 2.61 14.545 1.62 12 1.62c-.82 0-1.62.11-2.4.43zm10.335 3.483c-.218.29-1.91 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z" />
    </svg>
  );
}

const socialIconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: TwitterIcon,
  dribbble: DribbbleIcon,
};

function SocialLink({ link }) {
  const IconComponent = socialIconMap[link.icon];

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center justify-center w-10 h-10 rounded-full
                 text-surface-400 dark:text-surface-500
                 hover:text-surface-700 dark:hover:text-surface-300
                 hover:bg-surface-100 dark:hover:bg-surface-800/60
                 transition-all duration-300"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.92 }}
      aria-label={`Visit ${link.name}`}
      title={link.name}
    >
      {IconComponent && <IconComponent className="w-[18px] h-[18px] transition-colors duration-300" />}
    </motion.a>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
      className="relative border-t border-surface-200/50 dark:border-surface-800/50"
    >
      <div className="container-custom">
        {/* ── Main footer content ───────────────────────────── */}
        <div className="py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Left: Brand + tagline */}
            <motion.div variants={itemVariants} className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-surface-950 dark:bg-surface-50 transition-colors duration-300">
                  <span className="text-xs font-bold text-surface-50 dark:text-surface-950 leading-none">
                    {personalInfo.name.charAt(0)}
                  </span>
                </div>
                <span className="text-sm font-semibold tracking-tight text-surface-950 dark:text-surface-50">
                  {personalInfo.name}
                </span>
              </div>
              <p className="text-body-sm text-surface-400 dark:text-surface-500 max-w-xs leading-relaxed">
                {personalInfo.title}. {personalInfo.tagline}
              </p>
            </motion.div>

            {/* Center: Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-1">
              {socialLinks.map((link) => (
                <SocialLink key={link.name} link={link} />
              ))}
            </motion.div>

            {/* Right: Back to top */}
            <motion.div variants={itemVariants}>
              <motion.button
                onClick={scrollToTop}
                className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full
                           text-body-sm text-surface-500 dark:text-surface-400
                           hover:text-surface-700 dark:hover:text-surface-300
                           bg-surface-100/60 dark:bg-surface-800/40
                           hover:bg-surface-200/60 dark:hover:bg-surface-800/60
                           border border-surface-200/40 dark:border-surface-700/40
                           hover:border-surface-300/60 dark:hover:border-surface-600/40
                           transition-all duration-400"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                aria-label="Scroll to top"
              >
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="19" x2="12" y2="5" />
                  <polyline points="5 12 12 5 19 12" />
                </svg>
                <span>Back to top</span>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────── */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-between gap-4
                     py-6 border-t border-surface-200/30 dark:border-surface-800/30"
        >
          <p className="text-body-xs text-surface-400 dark:text-surface-600 font-light tracking-wide">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-body-xs text-surface-300 dark:text-surface-700 font-light">
              Designed & built with care
            </span>
            <span className="w-1 h-1 rounded-full bg-surface-300 dark:bg-surface-700" />
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-body-xs text-surface-400 dark:text-surface-500
                         hover:text-primary-500 dark:hover:text-primary-400
                         transition-colors duration-300 font-light link-underline"
            >
              {personalInfo.email}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-md h-px
                    bg-gradient-to-r from-transparent via-primary-500/20 dark:via-primary-400/15 to-transparent
                    pointer-events-none"
        aria-hidden="true"
      />
    </motion.footer>
  );
}
