import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export default function SectionWrapper({
  children,
  id,
  className = '',
  containerClassName = '',
  fullWidth = false,
  noPadding = false,
  as = 'section',
  withDivider = false,
  viewportAmount = 0.15,
  delay = 0,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: viewportAmount,
    margin: '-60px',
  });

  const MotionTag = motion[as] || motion.section;

  return (
    <>
      {withDivider && (
        <div className="container-custom">
          <div className="section-divider" />
        </div>
      )}
      <MotionTag
        id={id}
        ref={ref}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={{
          ...sectionVariants,
          visible: {
            ...sectionVariants.visible,
            transition: {
              ...sectionVariants.visible.transition,
              delay,
            },
          },
        }}
        className={`relative ${noPadding ? '' : 'section-padding'} ${className}`}
      >
        {fullWidth ? (
          <div className={containerClassName}>{children}</div>
        ) : (
          <div className={`container-custom ${containerClassName}`}>
            {children}
          </div>
        )}
      </MotionTag>
    </>
  );
}

// ── Sub-component: animated heading block ────────────────────

const headingVariants = {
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

const subtitleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.1,
    },
  },
};

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  };

  return (
    <div className={`max-w-narrow mb-16 md:mb-20 ${alignmentClasses[align]} ${className}`}>
      {label && (
        <motion.span
          variants={headingVariants}
          className="inline-flex items-center gap-2 mb-4 text-label-md uppercase tracking-widest text-surface-400 dark:text-surface-500"
        >
          <span className="accent-dot" />
          {label}
        </motion.span>
      )}

      <motion.h2
        variants={headingVariants}
        className="text-display-md md:text-display-lg lg:text-display-xl text-surface-950 dark:text-surface-50"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={subtitleVariants}
          className="mt-5 text-body-lg text-surface-500 dark:text-surface-400 max-w-reading"
          style={align === 'center' ? { marginLeft: 'auto', marginRight: 'auto' } : {}}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

// ── Sub-component: stagger wrapper for child items ───────────

const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

export function StaggerContainer({
  children,
  className = '',
  stagger = 0.08,
  delayChildren = 0.15,
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Sub-component: stagger child item ────────────────────────

export function StaggerItem({
  children,
  className = '',
  direction = 'up',
}) {
  const directionMap = {
    up: { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } },
    down: { hidden: { opacity: 0, y: -24 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0 } },
    scale: { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } },
    none: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  };

  const variants = {
    hidden: directionMap[direction].hidden,
    visible: {
      ...directionMap[direction].visible,
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
}
