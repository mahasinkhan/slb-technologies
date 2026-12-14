"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";

// Smooth wheel scrolling on desktop only. Phones and tablets keep their native (already smooth) touch
// scrolling, and the Lenis code is never even downloaded there.
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const desktop = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!desktop || reduce) return;
    let raf = 0;
    let cancelled = false;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const instance = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true });
      lenis = instance;
      const loop = (t: number) => {
        instance.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  // reducedMotion="user": people who ask their device for less motion get calm, instant transitions
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
