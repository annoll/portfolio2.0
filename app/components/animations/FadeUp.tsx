"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  /** Delay in milliseconds — use `index * 75` to stagger list items */
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 18, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.1, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: reduceMotion ? 0 : delay / 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
