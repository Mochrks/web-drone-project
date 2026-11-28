import type { Variants } from "framer-motion";

export type MotionDirection = "left" | "right" | "up" | "down" | "";
export type MotionTransitionType = "tween" | "spring" | "inertia";

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

export const navVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 20,
      delay: 0.15,
    },
  },
};

export const slideIn = (
  direction: MotionDirection,
  type: MotionTransitionType = "tween",
  delay = 0,
  duration = 0.75
): Variants => ({
  hidden: {
    x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
    y: direction === "up" ? "100%" : direction === "down" ? "-100%" : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      delay,
      duration,
      ease: "easeOut",
    },
  },
});

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0.1): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const textVariant = (delay = 0.1): Variants => ({
  hidden: {
    y: 32,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 18,
      delay,
    },
  },
});

export const fadeIn = (
  direction: MotionDirection = "",
  type: MotionTransitionType = "tween",
  delay = 0.1,
  duration = 0.75
): Variants => ({
  hidden: {
    x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
    y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      delay,
      duration,
      ease: "easeOut",
    },
  },
});

export const zoomIn = (delay = 0.1, duration = 0.65): Variants => ({
  hidden: {
    scale: 0.92,
    opacity: 0,
  },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "tween",
      delay,
      duration,
      ease: "easeOut",
    },
  },
});

export const footerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 20,
      delay: 0.15,
    },
  },
};
