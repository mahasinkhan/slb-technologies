"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { DataPixelArcCanvas } from "@/shaders/data-pixel-arc/DataPixelArcCanvas";
import "@/shaders/data-pixel-arc/data-pixel-arc.css";

const d = (s: number) => ({ animationDelay: `${s}s` });

// Home hero: the Data Pixel Arc (ThreeUI Predictive Arc collection, "data-pixel" variant, light mode) in
// a framed panel, with the copy in the dark space inside the arc. The renderer files in
// src/shaders are byte-exact copies of the verified source; only this host boundary is ours.
// `pnpm verify:shaders` checks the hashes.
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
    <section className="-mt-(--header-space) pt-[calc(var(--header-space)+6px)] pb-8 md:pb-10" aria-label="Introduction">
      <div className="container-wide">
        {/* Framed like the source demo: the arc runs exactly as authored, nothing laid over its glow */}
        <div className="relative isolate flex min-h-[560px] flex-col overflow-hidden border border-line bg-[#f3f6f1] text-ink md:h-[min(78svh,760px)] md:min-h-[580px]">
          <div className="a-fade absolute inset-0 -z-10" style={d(0.1)}>
            <DataPixelArcCanvas mode="light" brightness={0.62} speed={speed} />
          </div>

          {/* Copy sits in the dark space inside the dome, below the brightest part of the arc */}
          <div className="relative mt-auto flex flex-col items-center px-6 pb-12 text-center max-md:bg-[radial-gradient(ellipse_80%_60%_at_50%_55%,rgb(243_246_241/0.92),rgb(243_246_241/0.6)_60%,transparent_100%)] max-md:pt-10 md:pb-14">
            <h1 className="max-w-4xl text-[clamp(2.1rem,4.4vw,4.1rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-balance [text-shadow:0_2px_24px_rgb(243_246_241/0.95)]">
              <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.25)}>AI-powered software for the</span></span>
              <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.37)}><span className="text-[#06744a]">intelligent</span> enterprise.</span></span>
            </h1>
            <p className="a-fade-up mt-5 max-w-xl text-[17px] leading-[1.6] text-ink-soft [text-shadow:0_1px_16px_rgb(243_246_241/0.95)]" style={d(0.55)}>
              AI agents, voice and WhatsApp automation and the web and mobile software around them, designed, built and verified in one place.
            </p>
            <div className="a-fade-up mt-8 flex flex-wrap items-center justify-center gap-3" style={d(0.7)}>
              <a href="/contact" className="btn btn-primary">Contact us <ArrowRight className="arrow h-4 w-4" /></a>
              <a href="/services" className="btn btn-outline bg-white/80">Explore services <ArrowRight className="arrow h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
