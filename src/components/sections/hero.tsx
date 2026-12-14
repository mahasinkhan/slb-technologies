"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { Button, Orb } from "@/components/ui/button";
import { usePauseOffscreen } from "@/components/ui/pause-offscreen";
import { heroImage } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;
const d = (s: number) => ({ animationDelay: `${s}s` });

/* A headline line that slides up out of a mask (pure CSS, plays before JavaScript loads) */
function Line({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <span className={`hero-rise block ${className ?? ""}`} style={d(delay)}>{children}</span>
    </span>
  );
}

/* Live London time, rendered after mount so server and client markup match */
function LondonClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Europe/London" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--:--"}</span>;
}

/* Moves its child with the mouse; bigger depth = moves more (desktop only) */
function Depth({ mx, my, depth, className, children }: { mx: MotionValue<number>; my: MotionValue<number>; depth: number; className?: string; children: React.ReactNode }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return <motion.div style={{ x, y }} className={className}>{children}</motion.div>;
}

const transcript = [
  { who: "Caller", text: "Can I book a demo for Thursday?" },
  { who: "SLB Agent", text: "Of course \u2014 10:30 or 2:00pm?" },
  { who: "Caller", text: "10:30 works, thanks." },
  { who: "SLB Agent", text: "Booked. I've sent it on WhatsApp." },
];

function VoiceCard() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "120px" });
  const [sec, setSec] = useState(42);
  const [line, setLine] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const a = setInterval(() => setSec((s) => (s >= 239 ? 42 : s + 1)), 1000);
    const b = setInterval(() => setLine((v) => (v + 1) % transcript.length), 2600);
    return () => { clearInterval(a); clearInterval(b); };
  }, [visible]);
  const time = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  const l = transcript[line];
  return (
    <div ref={ref} className="w-[330px] rounded-[22px] border border-white/80 bg-white/80 p-4 shadow-lift">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-soft">
            <Phone className="h-4 w-4 text-brand-700" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand-400" />
          </span>
          <div className="leading-tight">
            <p className="text-[13px] font-medium text-ink">AI Voice Agent</p>
            <p className="text-[11.5px] text-ink/55">Inbound &middot; English</p>
          </div>
        </div>
        <span className="rounded-full bg-sage px-2.5 py-1 font-mono text-[11px] text-ink/70 tabular-nums">{time}</span>
      </div>
      <div className="mt-4 flex h-10 items-center gap-[3px]" aria-hidden>
        {Array.from({ length: 46 }).map((_, i) => (
          <span key={i} className="anim w-[3px] rounded-full bg-gradient-to-t from-brand-300 to-aqua" style={{ height: `${18 + ((i * 41) % 78)}%`, animation: `wave ${0.8 + ((i * 17) % 8) / 10}s ease-in-out ${(i % 11) * 0.06}s infinite alternate` }} />
        ))}
      </div>
      <div className="mt-3 h-[42px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p key={line} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }} className="text-[13px] leading-snug text-ink">
            <span className={`mr-1.5 font-mono text-[10px] tracking-[0.12em] uppercase ${l.who === "Caller" ? "text-ink/45" : "text-brand-700"}`}>{l.who}</span>
            {l.text}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function WhatsAppChip() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 py-2.5 pr-3 pl-2.5 shadow-lift">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#dcf7e7]"><MessageCircle className="h-4 w-4 text-[#13814a]" /></span>
      <div className="leading-tight">
        <p className="text-[13px] font-medium whitespace-nowrap text-ink">Demo booked &middot; Thu 10:30</p>
        <p className="text-[11.5px] text-ink/55">WhatsApp &middot; just now</p>
      </div>
      <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-200"><Check className="h-3 w-3 text-brand-900" /></span>
    </div>
  );
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  usePauseOffscreen(frame, "0px");
  const [src, setSrc] = useState(heroImage.src);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 55, damping: 18 });
  const my = useSpring(rawY, { stiffness: 55, damping: 18 });

  // scroll effects: transform/opacity only, so they stay on the GPU
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const contentFade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section ref={section} className="hero-shell relative h-[100svh] min-h-[640px] md:min-h-[680px]" aria-label="Introduction">
      <motion.div
        ref={frame}
        style={{ scale: frameScale }}
        className="hero-aperture group relative h-full origin-top overflow-hidden rounded-[26px] bg-[#e6ebea] md:rounded-[36px]"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = e.clientX - r.left;
          const py = e.clientY - r.top;
          e.currentTarget.style.setProperty("--mx", `${px}px`);
          e.currentTarget.style.setProperty("--my", `${py}px`);
          rawX.set((px / r.width - 0.5) * 30);
          rawY.set((py / r.height - 0.5) * 30);
        }}
        onMouseLeave={() => { rawX.set(0); rawY.set(0); }}
      >
        {/* photo: parallax on scroll, slow settle on load */}
        <motion.div style={{ y: imgY }} className="absolute inset-x-0 -top-[4%] h-[110%]">
          <div className="hero-settle relative h-full w-full">
            <Image
              src={src}
              alt={heroImage.alt}
              fill
              preload
              quality={75}
              sizes="100vw"
              onError={() => { if (src !== heroImage.fallback) setSrc(heroImage.fallback); }}
              className="object-cover object-[72%_50%] lg:object-[60%_50%]"
              style={{ filter: "hue-rotate(-32deg) saturate(0.92) brightness(1.04)" }}
            />
          </div>
        </motion.div>

        {/* colour drift: mint and sky washes crossfade slowly (opacity only) */}
        <div aria-hidden className="anim pointer-events-none absolute inset-0" style={{ background: "linear-gradient(125deg, rgba(196,238,219,0.5) 0%, rgba(255,255,255,0) 58%)", animation: "tint-a 16s ease-in-out infinite" }} />
        <div aria-hidden className="anim pointer-events-none absolute inset-0" style={{ background: "linear-gradient(305deg, rgba(186,222,243,0.45) 0%, rgba(255,255,255,0) 58%)", animation: "tint-b 16s ease-in-out infinite" }} />

        {/* legibility veils: horizontal on desktop, bottom-up on phones and tablets */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.86) 26%, rgba(255,255,255,0.6) 42%, rgba(255,255,255,0.16) 60%, rgba(255,255,255,0) 76%)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block" style={{ background: "radial-gradient(ellipse 46% 52% at 22% 66%, rgba(255,255,255,0.7), rgba(255,255,255,0) 70%)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 lg:hidden" style={{ background: "linear-gradient(0deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.82) 42%, rgba(255,255,255,0.3) 70%, rgba(255,255,255,0.05) 88%)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/75 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-white/65 to-transparent" />

        {/* soft light that follows the cursor (desktop only) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-700 group-hover:opacity-100 md:block" style={{ background: "radial-gradient(560px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.32), transparent 62%)" }} />
        <div aria-hidden className="grain pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65)]" />

        {/* content */}
        <motion.div style={{ y: contentY, opacity: contentFade }} className="relative z-10 flex h-full flex-col">
          <div className="hero-inner flex flex-1 flex-col pt-[96px] pb-6 md:pt-[108px] md:pb-9">
            <div className="hero-fade flex items-center justify-between font-mono text-[10.5px] tracking-[0.18em] text-ink/60 uppercase md:text-[11px]" style={d(0.5)}>
              <span className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_0_3px_rgb(51_207_137/0.22)]" />
                <span>AI agents &middot; Voice &middot; WhatsApp<span className="hidden sm:inline"> &middot; Software</span></span>
              </span>
              <span className="hidden items-center gap-2 sm:flex">London <LondonClock /></span>
            </div>

            <div className="flex-1" />

            <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] xl:gap-16">
              <div>
                <h1 className="font-display text-[clamp(3.25rem,8.6vw,10.5rem)] leading-[0.9] tracking-[-0.045em] text-ink">
                  <Line delay={0.3}>Software,</Line>
                  <Line delay={0.42} className="text-soft-gradient pr-[0.05em] italic">verified.</Line>
                </h1>
                <p className="hero-fade-up mt-6 max-w-[28rem] text-[17px] leading-relaxed text-ink-soft md:text-xl lg:max-w-[30rem] 2xl:max-w-[34rem] 2xl:text-[1.375rem]" style={d(0.65)}>
                  AI agents, voice &amp; WhatsApp automation and software &mdash; built and checked by one senior team.
                </p>
                <div className="hero-fade-up mt-8 flex flex-wrap items-center gap-6" style={d(0.78)}>
                  <Button href="#contact" arrow className="h-14 pr-4 pl-4 text-base"><Orb /> Start a project</Button>
                  <a href="#services" className="link-underline pb-0.5 text-[15px] text-ink">Explore services</a>
                </div>
              </div>

              <div className="hidden origin-bottom-right flex-col items-end gap-4 pb-1 lg:flex 2xl:scale-[1.08]">
                <Depth mx={mx} my={my} depth={1.1}>
                  <div className="hero-slide-in" style={d(0.95)}>
                    <div className="anim" style={{ animation: "float 8s ease-in-out 2s infinite" }}><VoiceCard /></div>
                  </div>
                </Depth>
                <Depth mx={mx} my={my} depth={2} className="mr-16 xl:mr-32 2xl:mr-44">
                  <div className="hero-slide-in" style={d(1.15)}>
                    <div className="anim" style={{ animation: "float 9.5s ease-in-out 2.4s infinite" }}><WhatsAppChip /></div>
                  </div>
                </Depth>
              </div>
            </div>

            <div className="hero-fade mt-9 flex items-center justify-between border-t border-ink/10 pt-5 font-mono text-[10.5px] tracking-[0.18em] text-ink/50 uppercase" style={d(1.1)}>
              <a href="#platform" className="flex items-center gap-3 transition-colors hover:text-ink">
                Scroll
                <span className="relative h-px w-12 overflow-hidden bg-ink/15">
                  <span className="anim absolute inset-y-0 left-0 w-1/2 bg-brand-500" style={{ animation: "scroll-cue 1.8s ease-in-out infinite" }} />
                </span>
              </a>
              <span className="hidden font-sans text-[11px] tracking-normal normal-case md:inline">{heroImage.credit}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
