// src/utils/motion.js
// CHANGED: Centralized cinematic motion presets for hero, cards, and sections.

export const motionEasing = [0.22, 1, 0.36, 1];

export const duration = {
  fast: 0.18,
  base: 0.5,
  slow: 0.85,
};

export const pageTransition = {
  duration: duration.base,
  ease: motionEasing,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.base, ease: motionEasing },
  },
};

export const stagger = (staggerAmount = 0.1, delayChildren = 0.15) => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: motionEasing,
      staggerChildren: staggerAmount,
      delayChildren,
    },
  },
});

export const heroReveal = {
  hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: duration.slow, ease: motionEasing },
  },
};

export const imageParallax = {
  hidden: { opacity: 0, scale: 1.08 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: duration.slow, ease: motionEasing },
  },
};

export const cardHover = {
  whileHover: { y: -6, scale: 1.01 },
  whileTap: { scale: 0.99 },
  transition: { duration: duration.fast, ease: motionEasing },
};

export const floatPulse = {
  animate: {
    y: [0, -6, 0],
    opacity: [0.6, 1, 0.6],
  },
  transition: {
    repeat: Infinity,
    duration: 4,
    ease: "easeInOut",
  },
};

