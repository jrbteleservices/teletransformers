import { Variants } from 'framer-motion';

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.35 } }
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.28, ease: 'easeOut' } }
};

export const stagger = (delay = 0.06): Variants => ({
  show: { transition: { staggerChildren: delay } }
});

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.3, ease: 'easeIn' } }
};

export const hoverGrow: Variants = {
  hover: { scale: 1.02, transition: { duration: 0.18 } },
  tap: { scale: 0.98 }
};
