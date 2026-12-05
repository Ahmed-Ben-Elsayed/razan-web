"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function ScrollReveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ target, prefix = "", suffix = "", label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.55 });
  const count = useMotionValue(0);
  const roundedCount = useTransform(count, (value) => Math.round(value));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => roundedCount.on("change", setDisplayValue), [roundedCount]);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, target, { duration: 1.8, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isInView, target]);

  return (
    <span ref={ref} aria-label={label}>
      <span aria-hidden="true">{prefix}{displayValue}{suffix}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
