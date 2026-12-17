import { ArrowRight } from "lucide-react";

const d = (s: number) => ({ animationDelay: `${s}s` });

// Home hero: a square grid that is deep green at the top and fades lighter until it disappears
// into the page at the bottom. Pure CSS (no canvas), so it costs nothing to render.
export function Hero() {
  return (
    <section className="under-header relative isolate flex min-h-[600px] flex-col overflow-hidden text-ink md:h-[min(86svh,820px)] md:min-h-[640px]" aria-label="Introduction">
      {/* Colour wash: deep at the top, lighter lower down, white at the bottom */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#bfe8d3_0%,#dcf3e7_30%,#f1faf5_60%,#ffffff_100%)]" />
      {/* Grid lines: strongest at the top, fading out completely towards the bottom */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgb(6_116_74/0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgb(6_116_74/0.18)_1px,transparent_1px)] [background-position:center_top] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom,#000_0%,rgb(0_0_0/0.75)_35%,rgb(0_0_0/0.25)_70%,transparent_95%)]"
      />
      <div className="container-x relative flex flex-1 flex-col items-center justify-center pt-[var(--header-space)] pb-16 text-center">
        <h1 className="t-display max-w-5xl text-balance">
          <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.15)}>AI-powered software for the</span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span className="a-rise block" style={d(0.27)}><span className="text-brand">intelligent</span> enterprise.</span></span>
        </h1>
        <p className="a-fade-up t-body-lg mt-7 max-w-2xl text-ink-soft" style={d(0.45)}>
          AI agents, voice and WhatsApp automation and the web and mobile software around them, designed, built and verified in one place.
        </p>
        <div className="a-fade-up mt-10 flex flex-wrap items-center justify-center gap-4" style={d(0.6)}>
          <a href="/contact" className="btn btn-primary">Contact us <ArrowRight className="arrow h-4 w-4" /></a>
          <a href="/services" className="btn btn-outline bg-white/80">Explore services <ArrowRight className="arrow h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
