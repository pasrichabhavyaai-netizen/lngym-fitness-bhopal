import type { Transition, Variants } from 'motion/react';

export const easeReveal = [0.16, 1, 0.3, 1] as const;
export const easeSoft = [0.4, 0, 0.2, 1] as const;

export const revealTransition: Transition = {
  duration: 0.8,
  ease: easeReveal,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: revealTransition },
};

export const wordMask: Variants = {
  hidden: { y: '110%' },
  visible: (i: number = 0) => ({
    y: '0%',
    transition: {
      duration: 0.8,
      ease: easeReveal,
      delay: i * 0.06,
    },
  }),
};

export const imageClipReveal: Variants = {
  hidden: { clipPath: 'inset(0 0 0 100%)' },
  visible: {
    clipPath: 'inset(0 0 0 0%)',
    transition: { duration: 1.2, ease: easeReveal },
  },
};
