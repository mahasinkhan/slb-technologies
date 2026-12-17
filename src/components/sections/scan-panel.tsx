"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import { AlertTriangle, Check, Globe, MessageCircle, Smartphone } from "lucide-react";
import { Aurora } from "@/components/ui/aurora";
import { usePauseOffscreen } from "@/components/ui/pause-offscreen";

const ease = [0.22, 1, 0.36, 1] as const;
type Stage = 0 | 1 | 2; // scanning, flagged, approved

const stateChip = {
  live: { label: "Live", dot: "bg-brand-300" },
  draft: { label: "Draft", dot: "border border-ink/30 bg-transparent" },
  pending: { label: "Pending", dot: "bg-butter" },
  approved: { label: "Approved", dot: "bg-brand-300" },
} as const;
type ChipKind = keyof typeof stateChip;

type Tile = { h: number; chip: ChipKind; icon: typeof Globe; lines: number; media?: boolean };

// Three columns of tiles. Each column is rendered twice so the upward loop is seamless.
const columns: Tile[][] = [
  [
    { h: 250, chip: "live", icon: Globe, lines: 3, media: true },
    { h: 190, chip: "pending", icon: MessageCircle, lines: 4 },
    { h: 230, chip: "approved", icon: Smartphone, lines: 2, media: true },
    { h: 170, chip: "draft", icon: Globe, lines: 3 },
  ],
  [
    { h: 180, chip: "draft", icon: Smartphone, lines: 5 },
    { h: 260, chip: "live", icon: Globe, lines: 2, media: true },
    { h: 200, chip: "approved", icon: MessageCircle, lines: 4 },
    { h: 220, chip: "pending", icon: Globe, lines: 3, media: true },
  ],
  [
    { h: 220, chip: "approved", icon: MessageCircle, lines: 3, media: true },
    { h: 170, chip: "live", icon: Smartphone, lines: 4 },
    { h: 250, chip: "draft", icon: Globe, lines: 2, media: true },
    { h: 190, chip: "live", icon: MessageCircle, lines: 5 },
  ],
];

function TileCard({ t }: { t: Tile }) {
  const c = stateChip[t.chip];
  return (
    <div className="glass relative shrink-0 rounded-[1.25rem] p-4" style={{ height: t.h }}>
      {t.media && <div className="mb-4 h-[42%] rounded-xl bg-white/45" />}
      <div className="space-y-2">
        {Array.from({ length: t.lines }).map((_, i) => (
          <div key={i} className="h-2 rounded-full bg-white/55" style={{ width: `${[88, 62, 80, 46, 72][i % 5]}%` }} />
        ))}
      </div>
      <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
        <span className="chip !bg-white/75 !px-2.5 !py-1 !text-[11px] !text-ink/70"><span className={`h-2 w-2 rounded-full ${c.dot}`} />{c.label}</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/75"><t.icon className="h-3.5 w-3.5 text-ink/50" /></span>
      </div>
      <span className="absolute bottom-4 left-4 h-6 w-6 rounded-full bg-white/50" />
    </div>
  );
}

function Column({ tiles, duration, offset }: { tiles: Tile[]; duration: number; offset: number }) {
  const loop = [...tiles, ...tiles];
  return (
    <div className="relative h-full overflow-visible" style={{ marginTop: offset }}>
      <div className="anim flex flex-col gap-4" style={{ animation: `conveyor ${duration}s linear infinite` }}>
        {loop.map((t, i) => <TileCard key={i} t={t} />)}
      </div>
    </div>
  );
}

export function ScanPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const reveal = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const tilesY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const veilScale = useTransform(scrollYProgress, [0, 1], [1, 0.49]);
  const rails = useRef<HTMLDivElement>(null);
  usePauseOffscreen(rails);
  const inView = useInView(ref, { margin: "120px" });

  useEffect(() => {
    if (!inView) return;
    const times = [3200, 2600, 3000];
    const id = setTimeout(() => setStage(((stage + 1) % 3) as Stage), times[stage]);
    return () => clearTimeout(id);
  }, [stage, inView]);

  const scanLabel = ["SLB verification running", "2 issues found", "Approved \u00b7 shipping"][stage];
  const border = stage === 1 ? "border-blush-red" : stage === 2 ? "border-brand-300" : "border-white";

  return (
    <section id="platform" aria-label="How SLB verifies every release" className="relative pb-24 md:pb-32">
      {/* thin rails dropping from the hero into the panel */}
      <div ref={rails} aria-hidden className="container-x pointer-events-none relative h-28">
        {["34%", "66%"].map((x, i) => (
          <div key={x} className="anim absolute top-0 bottom-0 w-px origin-top bg-gradient-to-b from-transparent via-aqua to-aqua/60" style={{ left: x, animation: "line-grow 1.6s cubic-bezier(.22,1,.36,1) both" }}>
            <span className="anim absolute inset-0" style={{ animation: `drip-y 2.8s ease-in-out ${i * 1.1}s infinite` }}><span className="absolute top-0 -left-[3px] h-[7px] w-[7px] rounded-full bg-aqua shadow-[0_0_10px_rgb(143_216_207/0.9)]" /></span>
          </div>
        ))}
      </div>

      <div className="container-x">
        <div ref={ref} className="relative">
          <Aurora tone="ocean" className="h-[600px] rounded-[2rem] md:h-[680px]">
            {/* conveyor of content tiles */}
            <motion.div style={{ opacity: reveal, y: tilesY }} className="absolute inset-x-[4%] -top-10 bottom-0 grid grid-cols-2 gap-4 opacity-0 md:grid-cols-3 md:gap-6">
              <Column tiles={columns[0]} duration={38} offset={40} />
              <Column tiles={columns[1]} duration={38} offset={-60} />
              <div className="hidden md:block"><Column tiles={columns[2]} duration={38} offset={10} /></div>
            </motion.div>

            {/* white veil: the panel rises out of the white page */}
            <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[70%] origin-top" style={{ scaleY: veilScale, background: "linear-gradient(to bottom, #ffffff 0%, rgb(255 255 255 / 0.92) 35%, rgb(255 255 255 / 0) 100%)" }} />

            {/* the scan line */}
            <div aria-hidden className="absolute inset-x-0 top-[52%] h-px bg-[#5a6bb0]/55" />
            <div aria-hidden className="absolute inset-x-0 top-[52%] h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-white/25 to-transparent" />

            {/* focal card that gets checked as it passes the line */}
            <motion.div style={{ opacity: reveal }} className="absolute top-[26%] left-1/2 w-[min(78%,330px)] -translate-x-1/2 md:left-[50%]">
              <div className={`glass rounded-[1.5rem] border-2 !bg-white/85 p-3 shadow-lift transition-colors duration-700 ${border}`}>
                <div className="relative h-44 overflow-hidden rounded-2xl bg-white/70">
                  <div className="space-y-2 p-4">
                    {[90, 64, 78, 50].map((w, i) => <div key={i} className="h-2 rounded-full bg-ink/[0.06]" style={{ width: `${w}%` }} />)}
                  </div>
                  {stage === 0 && <div aria-hidden className="anim absolute inset-0" style={{ animation: "scan-y 2.6s ease-in-out infinite" }}><div className="h-12 bg-gradient-to-b from-transparent via-aqua/45 to-transparent" /></div>}
                  <AnimatePresence>
                    {stage >= 1 && [["38%", "18%"], ["64%", "70%"]].map(([top, left], i) => (
                      <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ delay: i * 0.12, type: "spring", stiffness: 400, damping: 20 }} className={`absolute flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold shadow-soft ${stage === 2 ? "bg-brand-200 text-brand-900" : "bg-white text-ink"}`} style={{ top, left }}>
                        {stage === 2 ? <Check className="h-3.5 w-3.5" /> : i + 1}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-500 ${stage === 2 ? "bg-brand-300 text-brand-900" : stage === 1 ? "bg-blush-red text-red-900" : "bg-butter text-amber-900"}`}>
                    {stage === 2 ? <Check className="h-4 w-4" /> : <span className="text-xs font-bold">!</span>}
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span key={stage} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} className="chip !text-xs">
                      <span className={`h-2.5 w-2.5 rounded-full ${stage === 2 ? "bg-brand-300" : stage === 1 ? "bg-blush-red" : "bg-butter"}`} />
                      {["In review", "Changes needed", "Approved"][stage]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              {/* flags that pop out of the card */}
              <AnimatePresence>
                {stage === 1 && (
                  <>
                    <motion.span key="f1" initial={{ opacity: 0, x: -10, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, ease }} className="chip absolute top-10 -left-24 hidden md:inline-flex"><AlertTriangle className="h-3.5 w-3.5 text-red-400" />Exposed API key</motion.span>
                    <motion.span key="f2" initial={{ opacity: 0, x: 10, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, delay: 0.15, ease }} className="chip absolute top-24 -right-28 hidden md:inline-flex"><AlertTriangle className="h-3.5 w-3.5 text-amber-400" />Contrast below AA</motion.span>
                  </>
                )}
              </AnimatePresence>
            </motion.div>

            {/* label riding on the scan line */}
            <motion.div style={{ opacity: reveal }} className="absolute top-[52%] right-[4%] -translate-y-1/2">
              <AnimatePresence mode="wait">
                <motion.span key={stage} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.45, ease }} className="flex items-center gap-3 rounded-xl bg-white py-2.5 pr-5 pl-3 text-[13px] text-ink shadow-lift">
                  <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden><path d="M9 20.5c1.4 1.5 3.6 2.4 6 2.4 3.3 0 5.6-1.6 5.6-4 0-5.4-10.6-3.2-10.6-8.2 0-2 1.9-3.5 4.8-3.5 2 0 3.7.6 5 1.7" fill="none" stroke="#1d6b4c" strokeWidth="2.6" strokeLinecap="round" /><circle cx="23" cy="9" r="2.2" fill="#3fbf8a" /></svg>
                  {scanLabel}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </Aurora>
        </div>
      </div>
    </section>
  );
}
