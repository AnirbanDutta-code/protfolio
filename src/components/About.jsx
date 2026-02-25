import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills, stats, personalInfo } from '../data/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Skill category icon components
const SkillIcons = {
  palette: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  ),
  code: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  server: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  tool: () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
};

function SkillCard({ skill, index }) {
  const IconComponent = SkillIcons[skill.icon] || SkillIcons.code;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -4,
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
      }}
      className="group relative rounded-2xl p-6 md:p-7
                 bg-white/60 dark:bg-surface-900/50
                 border border-surface-200/60 dark:border-surface-800/60
                 shadow-elevated dark:shadow-glass-dark
                 hover:border-primary-500/20 dark:hover:border-primary-400/15
                 hover:shadow-elevated-lg dark:hover:shadow-glass-dark-lg
                 transition-all duration-500 ease-premium"
    >
      {/* Subtle gradient hover overlay */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                    transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(79,125,243,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        {/* Icon + Category header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-xl
                        bg-primary-500/8 dark:bg-primary-400/10
                        text-primary-600 dark:text-primary-400
                        group-hover:bg-primary-500/12 dark:group-hover:bg-primary-400/15
                        transition-colors duration-400"
          >
            <IconComponent />
          </div>
          <h3 className="text-display-xs text-surface-950 dark:text-surface-50 tracking-tight">
            {skill.category}
          </h3>
        </div>

        {/* Skill tags */}
        <div className="flex flex-wrap gap-2">
          {skill.items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-body-sm
                         bg-surface-100/80 dark:bg-surface-800/60
                         text-surface-600 dark:text-surface-400
                         border border-surface-200/40 dark:border-surface-700/40
                         group-hover:border-primary-500/10 dark:group-hover:border-primary-400/10
                         transition-colors duration-400"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function StatItem({ stat }) {
  return (
    <motion.div
      variants={statVariants}
      className="text-center px-4 py-5"
    >
      <div className="text-display-md md:text-display-lg text-surface-950 dark:text-surface-50 mb-1">
        {stat.value}
      </div>
      <div className="text-body-sm text-surface-400 dark:text-surface-500 tracking-wide">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
    margin: '-60px',
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      <div className="container-custom">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          {/* ── Section Label ──────────────────────────────────── */}
          <motion.div variants={itemVariants} className="mb-16 md:mb-20">
            <span className="inline-flex items-center gap-2 mb-4 text-label-md uppercase tracking-widest text-surface-400 dark:text-surface-500">
              <span className="accent-dot" />
              About
            </span>
          </motion.div>

          {/* ── Two-column layout ──────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 md:mb-28">
            {/* Left column — heading + bio */}
            <div className="lg:col-span-5">
              <motion.h2
                variants={itemVariants}
                className="text-display-md md:text-display-lg lg:text-display-xl
                           text-surface-950 dark:text-surface-50 mb-6 "
              >
                <br className=""/>
                <span className="text-gradient-accent"> building </span>
                <br />
               with precision.
              </motion.h2>

              <motion.div
                variants={itemVariants}
                className="flex items-center gap-3 mt-8"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-body-sm text-surface-500 dark:text-surface-400">
                  {personalInfo.availability}
                </span>
              </motion.div>
            </div>

            {/* Right column — detailed bio */}
            <div className="lg:col-span-7 lg:pt-2">
              <motion.p
                variants={itemVariants}
                className="text-body-xl text-surface-600 dark:text-surface-400
                           leading-relaxed mb-6 max-w-reading"
              >
                {personalInfo.description}
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-body-lg text-surface-500 dark:text-surface-500
                           leading-relaxed mb-8 max-w-reading"
              >
                I believe great digital products emerge from the intersection of thoughtful
                design and robust engineering. Every pixel, every interaction, every line of
                code should serve a purpose — creating experiences that feel natural,
                effortless, and delightful.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-body-lg text-surface-500 dark:text-surface-500
                           leading-relaxed max-w-reading"
              >
                When I&apos;m not crafting interfaces, you&apos;ll find me exploring new
                creative tools, contributing to open source projects, or refining my
                understanding of design systems and accessibility.
              </motion.p>
            </div>
          </div>

          {/* ── Stats Row ─────────────────────────────────────── */}
          {/* <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 md:mb-28
                       p-4 md:p-6 rounded-2xl
                       bg-surface-100/50 dark:bg-surface-900/30
                       border border-surface-200/40 dark:border-surface-800/40"
          >
            {stats.map((stat, index) => (
              <StatItem key={stat.label} stat={stat} />
            ))}
          </motion.div>*/}

          {/* ── Skills Grid ───────────────────────────────────── */}
          <div>
            <motion.h3
              variants={itemVariants}
              className="text-display-xs md:text-display-sm text-surface-950 dark:text-surface-50
                         mb-10 md:mb-12"
            >
              Skills & Expertise
            </motion.h3>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5"
            >
              {skills.map((skill, index) => (
                <SkillCard key={skill.category} skill={skill} index={index} />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Subtle background decoration */}
      <div
        className="absolute top-1/4 -right-32 w-96 h-96 rounded-full
                    bg-primary-500/[0.03] dark:bg-primary-400/[0.04] blur-[100px]
                    pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full
                    bg-primary-500/[0.02] dark:bg-primary-400/[0.03] blur-[80px]
                    pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
