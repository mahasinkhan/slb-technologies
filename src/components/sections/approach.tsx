import { ArrowRight, Globe, MessageCircle, Smartphone } from "lucide-react";
import { BuildScene } from "./approach-build";
import { capabilities } from "@/lib/content";
import { Aurora } from "@/components/ui/aurora";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

function RunScene() {
  const tiles = [
    { x: "4%", y: "6%", w: "30%", h: "40%", icon: Globe },
    { x: "38%", y: "-6%", w: "30%", h: "34%", icon: MessageCircle },
    { x: "72%", y: "10%", w: "30%", h: "42%", icon: Smartphone },
    { x: "4%", y: "52%", w: "30%", h: "44%", icon: Smartphone },
    { x: "38%", y: "36%", w: "30%", h: "44%", icon: Globe },
    { x: "72%", y: "58%", w: "30%", h: "40%", icon: MessageCircle },
  ];
  return (
    <div className="absolute inset-0">
      {tiles.map((t, i) => (
        <div key={i} className="glass absolute rounded-2xl" style={{ left: t.x, top: t.y, width: t.w, height: t.h }}>
          <span className="absolute right-3 bottom-3 flex items-center gap-1.5">
            <span className="chip !py-1 !text-[11px]">
              <span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-brand-400 opacity-70" style={{ animationDelay: `${i * 0.4}s` }} /><span className="relative h-2 w-2 rounded-full bg-brand-300" /></span>
              Live
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow"><t.icon className="h-3.5 w-3.5 text-brand-700" /></span>
          </span>
        </div>
      ))}
      <div aria-hidden className="anim absolute inset-0" style={{ animation: "scan-y 6s ease-in-out infinite" }}><div className="h-px bg-white shadow-[0_0_16px_rgb(255_255_255/0.9)]" /></div>
    </div>
  );
}

function Orbit() {
  const r = 44; // % radius
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div className="absolute inset-[6%] rounded-full border border-white/70" />
      <div className="absolute inset-[24%] rounded-full border border-white/50" />
      <div className="anim absolute inset-0" style={{ animation: "orbit 60s linear infinite" }}>
        {capabilities.map((c, i) => {
          const ang = (i / capabilities.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div key={c} className="absolute" style={{ left: `${50 + r * Math.cos(ang)}%`, top: `${50 + r * Math.sin(ang)}%`, transform: "translate(-50%,-50%)" }}>
              <span className="anim chip block !px-3 !py-1.5 !text-[12px]" style={{ animation: "orbit-rev 60s linear infinite" }}>{c}</span>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-[33%] flex items-center justify-center rounded-full bg-white/90 shadow-[0_30px_80px_-30px_rgb(10_60_50/0.5)]">
        <span className="font-display text-5xl text-brand-700 md:text-6xl">S<span className="text-aqua">.</span></span>
        <span className="anim absolute inset-0 rounded-full border border-brand-200" style={{ animation: "pop 3s ease-out infinite" }} />
      </div>
    </div>
  );
}

function Caption({ title, body }: { title: string; body: string }) {
  return (
    <a href="#contact" className="group mt-6 block">
      <div className="flex items-start justify-between gap-6">
        <h3 className="font-display text-[1.75rem] leading-tight">{title}</h3>
        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-soft transition-all duration-300 group-hover:bg-mint"><ArrowRight className="h-4 w-4 text-ink/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-900" /></span>
      </div>
      <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-soft">{body}</p>
    </a>
  );
}

export function Approach() {
  return (
    <section id="approach" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeading index="04" label="How we work" title="From idea to live, and everything after" body={"SLB connects the design, engineering and checks that keep software dependable \u2014 from the first sketch to long after launch."} />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <Reveal>
            <Aurora tone="ocean" className="h-[360px] rounded-[1.5rem] md:h-[430px]"><BuildScene /></Aurora>
            <Caption title="Every release tested and approved" body="Automated tests, security checks and human review on every change, so you ship faster without losing control." />
          </Reveal>
          <Reveal delay={0.1}>
            <Aurora tone="mint" className="h-[360px] rounded-[1.5rem] md:h-[430px]"><RunScene /></Aurora>
            <Caption title="Live products, monitored around the clock" body="Web, mobile and messaging channels watched continuously, so issues surface and get fixed before your customers notice." />
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <Aurora tone="mint" speed={0.7} className="rounded-[2rem] px-6 py-14 md:py-20"><Orbit /></Aurora>
          <Caption title="One team, every capability, backed by research" body={"Design, engineering, AI, cloud and security from a single partner \u2014 with SL Brothers' Research & Innovation division working on ways to make AI dependable before it acts."} />
        </Reveal>
      </div>
    </section>
  );
}
