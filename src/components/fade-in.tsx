"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const variants = {
  up: {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    show: { opacity: 1, scale: 1 },
  },
} as const;

export function FadeIn({
  children,
  delay = 0,
  amount = 0.4,
  variant = "up",
  className,
}: {
  children: ReactNode;
  delay?: number;
  /** Fraction of the element that must be visible before it animates in. */
  amount?: number;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { hidden, show } = variants[variant];

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? undefined : hidden}
      whileInView={shouldReduceMotion ? undefined : show}
      viewport={{ once: false, amount }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
