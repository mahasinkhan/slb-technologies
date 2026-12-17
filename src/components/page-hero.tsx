"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type HeroArt = "streaks" | "aurora" | "tide" | "dawn" | "night";

export type HeroSlide = {
  key: string;
  label: string;
  title: [string, string?];
  body: string;
  cta: { label: string; href: string };
};

const SLIDE_MS = 7000;
const ease = [0.22, 1, 0.36, 1] as const;

/* Light artwork, drawn in CSS only (no images): pearl base, soft mint / aqua / sky glows
   and a faint green line pattern. Each slide gets its own arrangement. */
const glow = (c: string) => `radial-gradient(closest-side, ${c}, transparent)`;
const MINT = "rgb(191 238 219 / 0.95)";
const AQUA = "rgb(143 216 207 / 0.8)";
const SKY = "rgb(169 214 238 / 0.85)";

export function HeroArtwork({ kind }: { kind: HeroArt }) {
  const base = <div className="absolute inset-0 bg-[linear-gradient(135deg,#fbfcfa_0%,#f6faf8_55%,#e6f2ec_100%)]" />;
  if (kind === "streaks") {
    return (
      <div aria-hidden className="absolute inset-0">
        {base}
        <div className="absolute -right-[8%] -bottom-[35%] h-[120%] w-[70%]" style={{ background: glow(MINT) }} />
        <div className="absolute top-[-30%] right-[18%] h-[90%] w-[45%]" style={{ background: glow(SKY) }} />
        <div className="absolute inset-0 [background:repeating-linear-gradient(118deg,transparent_0_38px,rgb(6_116_74/0.07)_38px_39px,transparent_39px_90px)] [mask-image:linear-gradient(to_left,#000,transparent_75%)]" />
      </div>
    );
  }
  if (kind === "aurora") {
    return (
      <div aria-hidden className="absolute inset-0">
        {base}
        <div className="absolute -top-[25%] right-[2%] h-[95%] w-[55%]" style={{ background: glow(SKY) }} />
        <div className="absolute -bottom-[40%] right-[25%] h-[95%] w-[55%]" style={{ background: glow(AQUA) }} />
        <div className="absolute -bottom-[30%] -right-[10%] h-[80%] w-[40%]" style={{ background: glow(MINT) }} />
      </div>
    );
  }
  if (kind === "tide") {
    return (
      <div aria-hidden className="absolute inset-0">
        {base}
        <div className="absolute right-[5%] bottom-[-35%] h-[95%] w-[55%]" style={{ background: glow(AQUA) }} />
        <div className="absolute top-[-20%] right-[-5%] h-[70%] w-[40%]" style={{ background: glow(MINT) }} />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          {Array.from({ length: 18 }).map((_, i) => (
            <path key={i} d={`M ${560 + i * 22} 640 L ${560 + i * 22} ${300 - i * 6} Q ${560 + i * 22} ${120 - i * 10} ${760 + i * 8} ${120 - i * 10} Q ${1000 - i * 4} ${120 - i * 10} ${1000 - i * 4} ${300 - i * 6} L ${1000 - i * 4} 640`} fill="none" stroke="rgb(6 116 74 / 0.16)" strokeWidth="1" />
          ))}
        </svg>
      </div>
    );
  }
  if (kind === "dawn") {
    return (
      <div aria-hidden className="absolute inset-0">
        {base}
        <div className="absolute -right-[10%] top-[-20%] h-[100%] w-[60%]" style={{ background: glow(MINT) }} />
        <div className="absolute right-[20%] bottom-[-40%] h-[90%] w-[50%]" style={{ background: glow(SKY) }} />
        <svg className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_left,#000,transparent_80%)]" viewBox="0 0 1200 600" preserveAspectRatio="none">
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={i} x1={-200 + i * 70} y1={650} x2={300 + i * 70} y2={-50} stroke="rgb(6 116 74 / 0.12)" strokeWidth="1" />
          ))}
        </svg>
      </div>
    );
  }
  return (
    <div aria-hidden className="absolute inset-0">
      {base}
      <div className="absolute -right-[5%] bottom-[-30%] h-[100%] w-[60%]" style={{ background: glow(AQUA) }} />
      <div className="absolute right-[30%] top-[-35%] h-[80%] w-[45%]" style={{ background: glow(SKY) }} />
      <div className="absolute right-0 bottom-0 h-full w-[70%] [background:repeating-linear-gradient(135deg,transparent_0_26px,rgb(6_116_74/0.06)_26px_27px,transparent_27px_60px)] [mask-image:linear-gradient(to_top_left,#000,transparent_70%)]" />
    </div>
  );
}

// HCLTech-style hero: a soft light card with slide tabs, progress and play / pause.
export function PageHero({ slides, arts }: { slides: HeroSlide[]; arts: HeroArt[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) setPlaying(false);
  }, []);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);
  const running = playing && !hover;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(t);
  }, [running, index, next]);

  const s = slides[index];
  const art = arts[index % arts.length];

  return (
    <section className="bg-white pt-[calc(var(--header-space)+6px)] pb-8 md:pb-10 -mt-(--header-space)">
      <div className="container-wide">
        <div
          className="relative isolate flex min-h-[520px] flex-col overflow-hidden border border-line text-ink md:min-h-[600px]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <AnimatePresence initial={false}>
            <motion.div key={s.key} className="absolute inset-0 -z-10" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }}>
              <HeroArtwork kind={art} />
            </motion.div>
          </AnimatePresence>

          <div className="relative flex flex-1 flex-col px-6 pt-10 pb-5 sm:px-10 md:px-16 md:pt-14 lg:px-20">
            <AnimatePresence mode="wait">
              <motion.div key={s.key} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.55, ease }} className="max-w-2xl">
                <h1 className="text-[clamp(2rem,3.4vw,3.125rem)] leading-[1.2] font-bold tracking-[-0.01em]">
                  {s.title[0]}
                  {s.title[1] && <><br /><span className="text-highlight">{s.title[1]}</span></>}
                </h1>
                <p className="mt-5 max-w-xl text-[18px] leading-[1.4] text-ink-soft">{s.body}</p>
                <Link href={s.cta.href} className="btn btn-primary group mt-7">
                  {s.cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Slide tabs with a progress line on the active one, then play / pause */}
            <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-3 pt-8">
              <div role="tablist" aria-label="Highlights" className="flex flex-wrap gap-x-2 gap-y-2">
                {slides.map((x, i) => (
                  <button
                    key={x.key}
                    role="tab"
                    aria-selected={i === index}
                    onClick={() => setIndex(i)}
                    className={cn("relative overflow-hidden px-4 py-2 text-[13px] font-medium transition-colors", i === index ? "bg-white text-brand-deep ring-1 ring-brand/30" : "text-ink-soft hover:text-brand")}
                  >
                    {x.label}
                    {i === index && (
                    <span aria-hidden className="absolute inset-x-4 bottom-1 h-[2px] overflow-hidden bg-brand/15">
                      {(
                        <span key={`${x.key}-${running}`} className="block h-full origin-left bg-brand-soft" style={{ animation: running ? `bar-grow ${SLIDE_MS}ms linear forwards` : "none", transform: running ? undefined : "scaleX(0.35)" }} />
                      )}
                    </span>
                  )}
                </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause highlights" : "Play highlights"}
                className="ml-2 flex h-9 w-9 items-center justify-center border border-line bg-white text-brand transition-colors hover:border-brand"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
