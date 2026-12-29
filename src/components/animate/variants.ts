import type { Variants } from 'framer-motion';

export const varContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export function varFade(): { inUp: Variants } {
  return {
    inUp: {
      hidden: { opacity: 0, y: 24 },
      show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
    },
  };
}

export function varSlide(): { inRightLeft: Variants } {
  return {
    inRightLeft: {
      hidden: { opacity: 0, x: -32 },
      show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    },
  };
}
