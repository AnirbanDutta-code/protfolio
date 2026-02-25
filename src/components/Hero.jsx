import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedBackground from './AnimatedBackground';
import { personalInfo, stats } from '../data/portfolio';

const letterVariants = {
  hidden: { opacity: 0, y: 50, rotateX: -40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.04,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const AnimatedHeading = ({ text, startDelay = 0 }) => {
  const words = text.split(' ');

  let charIndex = 0;

  return (
    <span className="inline" aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {word.split('').map((char) => {
            const idx = charIndex++;
            return (
              <motion.span
                key={`${wordIdx}-${idx}`}
                custom={idx + startDelay}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block"
                style={{ perspective: '600px' }}
              >
                {char}
              </motion.span>
            );
          })}
          {wordIdx < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  );
};

const ScrollIndicator = () => (
  <motion.div
    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2.2, duration: 0.8 }}
  >
    <span className="text-label-sm uppercase tracking-widest text-surface-400 dark:text-surface-500">
      Scroll
    </span>
    <motion.div
      className="w-px h-8 bg-gradient-to-b from-surface-300 dark:from-surface-600 to-transparent"
      animate={{ scaleY: [0, 1, 0] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
        repeatDelay: 0.5,
      }}
      style={{ transformOrigin: 'top' }}
    />
  </motion.div>
);

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.96]);

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <AnimatedBackground />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(var(--color-text-primary), 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--color-text-primary), 0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 container-custom w-full"
        style={{ opacity, y, scale }}
      >
        <div className="max-w-5xl mx-auto text-center">
          {/* Availability badge */}
          <motion.div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 md:mb-10
                       bg-surface-100/80 dark:bg-surface-800/60
                       border border-surface-200/60 dark:border-surface-700/40
                       backdrop-blur-sm"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-body-sm text-surface-600 dark:text-surface-400">
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Main heading */}
          <h1 className="hero-heading font-display font-bold tracking-tight text-surface-950 dark:text-surface-50 mb-6 md:mb-8">
            <AnimatedHeading text="Automating" startDelay={3} />
            <br className="hidden sm:block" />{' '}
            <AnimatedHeading text="the future," startDelay={12} />
            <br className="hidden sm:block" />{' '}
            <span className="text-gradient-accent">
              <AnimatedHeading text="one pixel" startDelay={21} />
            </span>
            <br className="hidden sm:block" />{' '}
            <AnimatedHeading text="at a time." startDelay={29} />
          </h1>

          {/* Subtitle */}
          <motion.p
            className="text-body-lg md:text-body-xl text-surface-500 dark:text-surface-400 max-w-xl mx-auto mb-10 md:mb-12"
            custom={1.0}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            custom={1.3}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.button
              onClick={handleScrollToProjects}
              className="btn-primary group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>View my work</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.button>

            <motion.button
              onClick={handleScrollToContact}
              className="btn-secondary group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Get in touch</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-[-1px]"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </motion.button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-20 md:mt-28 pt-10 md:pt-12
                       border-t border-surface-200/50 dark:border-surface-800/50"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 1.8 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="text-display-sm md:text-display-md font-bold text-surface-950 dark:text-surface-50 mb-1">
                  {stat.value}
                </div>
                <div className="text-body-sm text-surface-400 dark:text-surface-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <ScrollIndicator />

      {/* Bottom fade edge */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none
                   bg-gradient-to-t from-surface-50 dark:from-surface-950 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
