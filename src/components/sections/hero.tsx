"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { DataPixelArcCanvas } from "@/shaders/data-pixel-arc/DataPixelArcCanvas";
import "@/shaders/data-pixel-arc/data-pixel-arc.css";

const d = (s: number) => ({ animationDelay: `${s}s` });

// Home hero: the Data Pixel Arc (ThreeUI Predictive Arc collection, "data-pixel" variant, light mode)
// behind a centred headline and two actions. The renderer files in src/shaders are byte-exact copies
// of the verified source; only this host boundary is ours. `pnpm verify:shaders` checks the hashes.
export function Hero() {
  // Hold the arc still for people who ask for reduced motion (speed 0 freezes its wave)
  const [speed, setSpeed] = useState(1);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setSpeed(q.matches ? 0 : 1);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  return (
    <section className="under-header relative isolate flex min-h-[640px] flex-col overflow-hidden text-ink md:h-[100svh] md:min-h-[700px]" aria-label="Introduction">
      <div className="a-fade absolute inset-0 -z-20" style={d(0.1)}>
        <DataPixelArcCanvas mode="light" speed={speed} />
      </div>

      {/* Soft veil keeps the headline readable where the arc is brightest */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_44%_32%_at_50%_50%,rgb(248_250_246/0.97)_0%,rgb(248_250_246/0.85)_45%,transparent_78%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-white to-transparent" />

      <div className="container-x relative flex flex-1 flex-col items-center justify-center py-16 text-center">
        <h1 className="t-display max-w-5xl text-balance">
          <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.25)}>AI-powered software for the</span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.37)}><span className="text-brand">intelligent</span> enterprise.</span></span>
        </h1>
        <p className="a-fade-up t-body-lg mt-7 max-w-2xl text-ink-soft" style={d(0.55)}>
          AI agents, voice and WhatsApp automation and the web and mobile software around them, designed, built and verified in one place.
        </p>
        <div className="a-fade-up mt-10 flex flex-wrap items-center justify-center gap-4" style={d(0.7)}>
          <a href="/contact" className="btn btn-primary">Contact us <ArrowRight className="arrow h-4 w-4" /></a>
          <a href="/services" className="btn btn-outline bg-white/70">Explore services <ArrowRight className="arrow h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
