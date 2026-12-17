"use client";

import { useEffect, type RefObject } from "react";

// Adds the "is-paused" class while the element is off screen. globals.css pauses the looping
// animations inside a paused element (only elements tagged .anim / .blob-*), so phones do no
// work for panels you cannot see.
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>, margin = "160px") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.remove("is-paused");
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle("is-paused", !entry.isIntersecting);
    }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
}
