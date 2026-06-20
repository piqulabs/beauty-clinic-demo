"use client";

import { useReducedMotion } from "framer-motion";

export function useMotionSafe() {
  const prefersReducedMotion = useReducedMotion();
  return !prefersReducedMotion;
}

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

export const transition = {
  fast: { duration: 0.2, ease: [0.25, 0.1, 0.25, 1] as const },
  normal: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const },
  slow: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
};
