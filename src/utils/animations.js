// ─────────────────────────────────────────────────────────────
// Framer Motion animation variants & utilities
// Premium, Apple-inspired motion design system
// ─────────────────────────────────────────────────────────────

// Shared easing curves
export const easing = {
  premium: [0.16, 1, 0.3, 1],
  smooth: [0.25, 0.1, 0.25, 1],
  spring: [0.34, 1.56, 0.64, 1],
  outExpo: [0.19, 1, 0.22, 1],
  inOutCubic: [0.65, 0, 0.35, 1],
};

// ── Fade variants ────────────────────────────────────────────

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: easing.premium },
  },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing.premium },
  },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing.premium },
  },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easing.premium },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easing.premium },
  },
};

// ── Scale variants ───────────────────────────────────────────

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easing.premium },
  },
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.65, ease: easing.premium },
  },
};

// ── Blur variants ────────────────────────────────────────────

export const blurIn = {
  hidden: { opacity: 0, filter: 'blur(12px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: easing.premium },
  },
};

export const blurUp = {
  hidden: { opacity: 0, filter: 'blur(10px)', y: 30 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.8, ease: easing.premium },
  },
};

// ── Stagger containers ───────────────────────────────────────

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerSlow = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

export const staggerContainerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

// ── Stagger children ────────────────────────────────────────

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing.premium },
  },
};

export const staggerItemScale = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing.premium },
  },
};

// ── Navbar variants ──────────────────────────────────────────

export const navbarVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: easing.outExpo,
    },
  },
};

// ── Mobile menu variants ─────────────────────────────────────

export const mobileMenuVariants = {
  closed: {
    opacity: 0,
    scale: 0.96,
    y: -10,
    transition: {
      duration: 0.3,
      ease: easing.smooth,
    },
  },
  open: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easing.premium,
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

export const mobileMenuItemVariants = {
  closed: { opacity: 0, x: -16 },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: easing.premium },
  },
};

// ── Modal variants ───────────────────────────────────────────

export const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: easing.smooth },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: easing.smooth },
  },
};

export const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easing.premium,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: { duration: 0.25, ease: easing.smooth },
  },
};

// ── Hover / Tap presets ──────────────────────────────────────

export const hoverScale = {
  scale: 1.02,
  transition: { duration: 0.3, ease: easing.smooth },
};

export const hoverScaleLg = {
  scale: 1.04,
  transition: { duration: 0.3, ease: easing.smooth },
};

export const tapScale = {
  scale: 0.97,
  transition: { duration: 0.15 },
};

export const hoverLift = {
  y: -4,
  transition: { duration: 0.3, ease: easing.smooth },
};

export const hoverGlow = {
  boxShadow: '0 0 30px rgba(79, 125, 243, 0.15)',
  transition: { duration: 0.4, ease: easing.smooth },
};

// ── Timeline variants ────────────────────────────────────────

export const timelineLine = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: easing.premium },
  },
};

export const timelineDot = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: easing.spring },
  },
};

export const timelineCard = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easing.premium },
  },
};

// ── Page transitions ─────────────────────────────────────────

export const pageTransition = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.5, ease: easing.smooth },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: easing.smooth },
  },
};

// ── Scroll-triggered reveal ──────────────────────────────────

export const scrollReveal = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easing.premium,
    },
  },
};

export const scrollRevealLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easing.premium,
    },
  },
};

export const scrollRevealRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easing.premium,
    },
  },
};

// ── Utility: create stagger with custom delay/duration ───────

export function createStagger(stagger = 0.1, delay = 0.1) {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };
}

export function createFadeUp(duration = 0.7, distance = 40) {
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: easing.premium },
    },
  };
}

// ── Viewport / scroll trigger defaults ───────────────────────

export const viewportConfig = {
  once: true,
  amount: 0.2,
  margin: '-50px',
};

export const viewportConfigEager = {
  once: true,
  amount: 0.1,
  margin: '-20px',
};

// ── Spring configs ───────────────────────────────────────────

export const springConfig = {
  gentle: { type: 'spring', stiffness: 120, damping: 20 },
  medium: { type: 'spring', stiffness: 200, damping: 25 },
  snappy: { type: 'spring', stiffness: 300, damping: 30 },
  bouncy: { type: 'spring', stiffness: 400, damping: 15 },
};

// ── Letter animation (for hero headings) ─────────────────────

export const letterContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.2,
    },
  },
};

export const letterVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easing.premium,
    },
  },
};
