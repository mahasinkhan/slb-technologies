"use client";

import { ArrowRight } from "lucide-react";
import { MatrixField } from "@/components/effects/matrix-field/MatrixField";

const d = (s: number) => ({ animationDelay: `${s}s` });

// Home hero: the Matrix Junction laser behind a centred headline and two actions. Nothing else.
export function Hero() {
  return (
    <section className="under-header relative isolate flex min-h-[640px] flex-col overflow-hidden bg-black text-white md:h-[100svh] md:min-h-[700px]" aria-label="Introduction">
      {/* Matrix Junction laser (raw WebGL, sandboxed), in its original blue */}
      <div className="a-fade absolute inset-0 -z-20" style={d(0.1)}>
        <MatrixField />
      </div>

      {/* Centre veil keeps the headline readable over the beams */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_50%_50%,rgb(0_0_0/0.7),transparent_75%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black to-transparent" />

      {/* Content ignores the pointer so the laser still reacts to the mouse; only the buttons take clicks */}
      <div className="pointer-events-none container-x relative flex flex-1 flex-col items-center justify-center py-16 text-center">
        <h1 className="t-display max-w-5xl text-balance">
          <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.25)}>AI-powered software for the</span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.37)}><span className="text-brand">intelligent</span> enterprise.</span></span>
        </h1>
        <p className="a-fade-up t-body-lg mt-7 max-w-2xl text-white/75" style={d(0.55)}>
          AI agents, voice and WhatsApp automation and the web and mobile software around them, designed, built and verified in one place.
        </p>
        <div className="a-fade-up pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4" style={d(0.7)}>
          <a href="/contact" className="btn btn-primary">Contact us <ArrowRight className="arrow h-4 w-4" /></a>
          <a href="/services" className="btn btn-outline-light">Explore services <ArrowRight className="arrow h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
