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

/* Gradient artwork, drawn in CSS only (no images). Each slide gets its own. */
export function HeroArtwork({ kind }: { kind: HeroArt }) {
  if (kind === "streaks") {
    return (
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#1f4fb8_0%,#2f6fe0_45%,#4f95f2_75%,#9fd4ff_100%)]" />
        <div className="absolute inset-0 opacity-70 [background:repeating-linear-gradient(118deg,transparent_0_38px,rgb(147_226_251/0.10)_38px_40px,transparent_40px_90px)]" />
        <div className="absolute -right-[10%] -bottom-[30%] h-[120%] w-[80%] rotate-[-18deg] bg-[radial-gradient(closest-side,rgb(120_200_255/0.55),transparent)] blur-2xl" />
        <div className="absolute top-[38%] -right-[5%] h-[2px] w-[70%] rotate-[-24deg] bg-gradient-to-r from-transparent via-white/80 to-transparent blur-[1px]" />
        <div className="absolute top-[52%] -right-[5%] h-[3px] w-[60%] rotate-[-24deg] bg-gradient-to-r from-transparent via-sky/70 to-transparent blur-[2px]" />
      </div>
    );
  }
  if (kind === "aurora") {
    return (
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#3a2f9e_0%,#534ed3_45%,#7b6fe6_75%,#a89cf0_100%)]" />
        <div className="absolute -top-[20%] right-[5%] h-[90%] w-[55%] bg-[radial-gradient(closest-side,rgb(83_78_211/0.75),transparent)] blur-3xl" />
        <div className="absolute -bottom-[35%] -left-[10%] h-[90%] w-[60%] bg-[radial-gradient(closest-side,rgb(214_120_170/0.45),transparent)] blur-3xl" />
        <div className="absolute right-[-10%] bottom-[-20%] h-[80%] w-[60%] bg-[radial-gradient(closest-side,rgb(23_112_127/0.6),transparent)] blur-3xl" />
      </div>
    );
  }
  if (kind === "tide") {
    return (
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(140deg,#17707f_0%,#2a8a99_45%,#4fb0bf_75%,#a8e6f7_120%)]" />
        <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="none">
          {Array.from({ length: 18 }).map((_, i) => (
            <path key={i} d={`M ${560 + i * 22} 640 L ${560 + i * 22} ${300 - i * 6} Q ${560 + i * 22} ${120 - i * 10} ${760 + i * 8} ${120 - i * 10} Q ${1000 - i * 4} ${120 - i * 10} ${1000 - i * 4} ${300 - i * 6} L ${1000 - i * 4} 640`} fill="none" stroke="#bdeefc" strokeWidth="1" />
          ))}
        </svg>
        <div className="absolute right-[5%] bottom-[-30%] h-[80%] w-[50%] bg-[radial-gradient(closest-side,rgb(147_226_251/0.45),transparent)] blur-3xl" />
      </div>
    );
  }
  if (kind === "dawn") {
    return (
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,#2b6fe8_0%,#6a8fe0_45%,#b48fd0_75%,#e8a4b8_100%)]" />
        <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 1200 600" preserveAspectRatio="none">
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={i} x1={-200 + i * 70} y1={650} x2={300 + i * 70} y2={-50} stroke="#ffffff" strokeWidth="1.2" />
          ))}
        </svg>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(20_40_110/0.35)_0%,transparent_65%)]" />
      </div>
    );
  }
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#2f4fc0_0%,#4a5fd8_40%,#6a6ee6_75%,#9a8ff0_100%)]" />
      <div className="absolute right-0 bottom-0 h-full w-[70%] opacity-80 [background:repeating-linear-gradient(135deg,transparent_0_26px,rgb(90_80_255/0.18)_26px_30px,transparent_30px_60px)] [mask-image:linear-gradient(to_top_left,#000,transparent_70%)]" />
      <div className="absolute -right-[10%] bottom-[-30%] h-[90%] w-[70%] bg-[radial-gradient(closest-side,rgb(120_90_255/0.6),transparent)] blur-3xl" />
    </div>
  );
}

// HCLTech-style hero: a gradient card with slide tabs, progress and play / pause.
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
          className="relative isolate flex min-h-[520px] flex-col overflow-hidden text-white md:min-h-[600px]"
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
                  {s.title[1] && <><br />{s.title[1]}</>}
                </h1>
                <p className="mt-5 max-w-xl text-[18px] leading-[1.4] font-light text-white/90">{s.body}</p>
                <Link href={s.cta.href} className="group mt-7 inline-flex h-[47px] items-center gap-2.5 bg-[#f2f2f7] px-6 text-[14px] font-medium text-[#14142b] transition-colors hover:bg-white">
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
                    className={cn("relative overflow-hidden px-4 py-2 text-[13px] font-medium transition-colors", i === index ? "bg-white/15 text-white ring-1 ring-white/50" : "text-white/60 hover:text-white")}
                  >
                    {x.label}
                    {i === index && (
                    <span aria-hidden className="absolute inset-x-4 bottom-1 h-[2px] overflow-hidden bg-white/20">
                      {(
                        <span key={`${x.key}-${running}`} className="block h-full origin-left bg-white" style={{ animation: running ? `bar-grow ${SLIDE_MS}ms linear forwards` : "none", transform: running ? undefined : "scaleX(0.35)" }} />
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
                className="ml-2 flex h-9 w-9 items-center justify-center bg-white/15 text-white transition-colors hover:bg-white/25"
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
