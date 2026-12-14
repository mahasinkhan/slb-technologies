"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { usePauseOffscreen } from "./pause-offscreen";

type Tone = "mint" | "ocean" | "forest";

const tones: Record<Tone, [string, string, string]> = {
  mint: ["#c3f0da", "#bde8e2", "#cfe6f5"],
  ocean: ["#c6e3f5", "#b4e4dd", "#d6f2e6"],
  forest: ["#aee8cb", "#a6dfd2", "#c3e6ef"],
};

const blob = (c: string) => `radial-gradient(closest-side, ${c}, transparent)`;

// A rounded panel whose colours drift and slowly shift between mint, aqua and sky.
// Soft radial gradients (no blur filter) moved with transform/opacity only: smooth on phones.
// `speed` is kept for compatibility; timing now lives in globals.css.
export function Aurora({ tone = "mint", className, children }: { tone?: Tone; className?: string; children?: React.ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  const [a, b, c] = tones[tone];
  return (
    <div ref={ref} className={cn("aurora aurora-grain is-paused", className)}>
      <div className="aurora-layer" aria-hidden>
        <span className="aurora-blob blob-a" style={{ background: blob(a), width: "78%", height: "90%", left: "-12%", top: "8%" }} />
        <span className="aurora-blob blob-b" style={{ background: blob(b), width: "72%", height: "86%", right: "-14%", top: "-18%" }} />
        <span className="aurora-blob blob-c" style={{ background: blob(c), width: "66%", height: "80%", left: "22%", bottom: "-30%" }} />
      </div>
      {children}
    </div>
  );
}
