"use client";

import { motion, useScroll, useTransform } from "motion/react";

// The page shifts from white to a soft mint near the bottom.
// A fixed layer behind the content fades in (opacity only), so scrolling never repaints the page.
export function PageTint() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.5, 0.82, 1], [0, 0.75, 1]);
  return (
    <motion.div
      aria-hidden
      style={{ opacity, background: "linear-gradient(180deg, #f1f8f5 0%, #e4f4f0 100%)" }}
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}
