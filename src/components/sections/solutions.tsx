"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { audiences } from "@/lib/content";
import { Aurora } from "@/components/ui/aurora";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const ease = [0.22, 1, 0.36, 1] as const;

function Bars() {
  const h = [38, 58, 82, 66, 92];
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-[5%] px-[12%] pb-[14%]" style={{ perspective: "800px" }}>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[38%] opacity-60 [background-image:linear-gradient(to_right,rgb(255_255_255/0.7)_1.5px,transparent_1.5px),linear-gradient(to_bottom,rgb(255_255_255/0.7)_1.5px,transparent_1.5px)] [background-size:44px_28px] [transform:rotateX(60deg)] origin-bottom" />
      {h.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: "6%" }}
          animate={{ height: `${v}%` }}
          transition={{ duration: 1.4, delay: 0.15 + i * 0.12, ease }}
          className="relative w-[11%] rounded-t-xl bg-gradient-to-b from-white/95 to-white/40 shadow-[inset_-8px_0_0_rgb(70_150_200/0.55),0_20px_40px_-20px_rgb(20_60_80/0.5)]"
        />
      ))}
    </div>
  );
}

function Nodes() {
  const pts = [[20, 30], [50, 18], [80, 32], [32, 66], [66, 70], [50, 46]];
  const links = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 1], [1, 2], [3, 4]];
  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
      {links.map(([a, b], i) => (
        <motion.line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="white" strokeWidth="0.5" strokeOpacity="0.9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.2 + i * 0.08, ease }} />
      ))}
      {pts.map(([x, y], i) => (
        <motion.g key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease }} style={{ transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r={i === 5 ? 7 : 4.2} fill="white" fillOpacity={i === 5 ? 0.95 : 0.75} />
          {i === 5 && <circle cx={x} cy={y} r="11" fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="0.4"><animate attributeName="r" values="8;14;8" dur="3s" repeatCount="indefinite" /></circle>}
        </motion.g>
      ))}
    </svg>
  );
}

function Rings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {[0, 1, 2, 3].map((i) => (
        <motion.span key={i} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, delay: i * 0.12, ease }} className="absolute rounded-full border border-white/80" style={{ width: `${30 + i * 18}%`, aspectRatio: "1" }} />
      ))}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5, ease }} className="glass relative w-[46%] rounded-2xl p-4">
        <p className="text-xs font-medium text-ink">Health &amp; Safety Level 2</p>
        <div className="mt-2 h-1.5 rounded-full bg-white/70"><motion.div initial={{ width: 0 }} animate={{ width: "78%" }} transition={{ duration: 1.4, delay: 0.8, ease }} className="h-full rounded-full bg-gradient-to-r from-brand-200 to-aqua" /></div>
        <p className="mt-2 text-[10px] text-ink/60">Certificate ready at 100%</p>
      </motion.div>
    </div>
  );
}

const visuals = { bars: Bars, nodes: Nodes, rings: Rings };
const tones = { bars: "ocean", nodes: "mint", rings: "forest" } as const;

export function Solutions() {
  const [active, setActive] = useState(0);
  const a = audiences[active];
  const Visual = visuals[a.visual];

  return (
    <section id="solutions" className="py-20 md:py-28">
      <div className="container-x">
        <Reveal><Eyebrow index="02" center className="mb-8">Who we work with</Eyebrow></Reveal>
        <Reveal className="flex justify-center">
          <div role="tablist" aria-label="Who we work with" className="hairline inline-flex flex-wrap justify-center gap-1 rounded-full bg-sage p-1.5 shadow-soft">
            {audiences.map((x, i) => (
              <button key={x.key} role="tab" aria-selected={i === active} onClick={() => setActive(i)} className={`relative rounded-full px-5 py-2.5 text-[15px] transition-colors ${i === active ? "text-ink" : "text-ink-soft hover:text-ink"}`}>
                {i === active && <motion.span layoutId="tab-pill" className="absolute inset-0 -z-0 rounded-full bg-white shadow-soft" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{x.tab}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="hairline mt-8 grid gap-10 rounded-[1.75rem] bg-pearl p-6 shadow-soft md:grid-cols-2 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={a.key} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }} className="flex flex-col justify-end py-4 md:py-8">
                <h3 className="font-display text-4xl leading-[1.08] md:text-[2.75rem]">
                  {a.title.split(" ").map((w, i) => (
                    <motion.span key={a.key + i} className="mr-[0.25em] inline-block" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: i * 0.06, ease }}>{w}</motion.span>
                  ))}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{a.body}</p>
                <ul className="mt-8 border-t border-line">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 border-b border-line py-4 text-[15px] text-ink"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage"><CheckCircle2 className="h-4 w-4 text-brand-600" strokeWidth={1.8} /></span>{p}</li>
                  ))}
                </ul>
                <div className="mt-8"><Button href={a.key === "education" ? "https://trainifyhub.co.uk" : "#contact"} arrow className="pr-3">{a.cta}</Button></div>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div key={a.key} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.5, ease }}>
                <Aurora tone={tones[a.visual]} className="hairline aspect-square w-full rounded-[1.5rem] md:aspect-auto md:h-full md:min-h-[520px]">
                  <Visual />
                </Aurora>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
