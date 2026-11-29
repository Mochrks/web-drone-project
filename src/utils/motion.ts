import type { Variants } from "framer-motion";

export type MotionDirection = "left" | "right" | "up" | "down" | "";
export type MotionTransitionType = "tween" | "spring" | "inertia";

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_CONFIG = {
  once: false,
  amount: 0.14,
} as const;

export const navVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -14,
    transition: {
      type: "tween",
      duration: 0.45,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      duration: 0.65,
      delay: 0.05,
      ease: SMOOTH_EASE,
    },
  },
};

export const slideIn = (
  direction: MotionDirection,
  _type: MotionTransitionType = "tween",
  delay = 0,
  duration = 0.8
): Variants => ({
  hidden: {
    x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
    y: direction === "up" ? 24 : direction === "down" ? -24 : 0,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      delay: Math.min(delay, 0.35),
      duration: Math.min(duration, 0.9),
      ease: SMOOTH_EASE,
    },
  },
});

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0.04): Variants => ({
  hidden: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const textVariant = (delay = 0.05): Variants => ({
  hidden: {
    y: 22,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      duration: 0.85,
      delay: Math.min(delay, 0.35),
      ease: SMOOTH_EASE,
    },
  },
});

export const fadeIn = (
  direction: MotionDirection = "",
  _type: MotionTransitionType = "tween",
  delay = 0.05,
  duration = 0.85
): Variants => ({
  hidden: {
    x: direction === "left" ? 24 : direction === "right" ? -24 : 0,
    y: direction === "up" ? 22 : direction === "down" ? -22 : 0,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type: "tween",
      delay: Math.min(delay, 0.35),
      duration: Math.min(duration, 0.9),
      ease: SMOOTH_EASE,
    },
  },
});

export const zoomIn = (delay = 0.05, duration = 0.8): Variants => ({
  hidden: {
    scale: 0.95,
    opacity: 0,
    transition: {
      type: "tween",
      duration: 0.52,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "tween",
      delay: Math.min(delay, 0.3),
      duration: Math.min(duration, 0.85),
      ease: SMOOTH_EASE,
    },
  },
});

export const footerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    transition: {
      type: "tween",
      duration: 0.52,
      ease: SMOOTH_EASE,
    },
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      duration: 0.8,
      delay: 0.06,
      ease: SMOOTH_EASE,
    },
  },
};
