"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, Phone, Sparkles } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- live mini visuals ---------- */

function AgentVisual() {
  const tasks = ["Read new enquiry", "Look up customer in CRM", "Draft personalised reply", "Send for approval"];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (tasks.length + 2)), 1100);
    return () => clearInterval(id);
  }, [tasks.length, inView]);
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center p-6">
      <div className="glass w-full max-w-[300px] rounded-2xl p-3">
        <div className="mb-2 flex items-center gap-2 px-1.5 pt-1 text-[11px] text-ink/60"><Sparkles className="h-3.5 w-3.5 text-brand-600" />SLB Agent &middot; working</div>
        {tasks.map((t, i) => {
          const done = step > i;
          const run = step === i;
          return (
            <div key={t} className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[12.5px] transition-colors duration-500 ${run ? "bg-white/80" : ""}`}>
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${done ? "bg-brand-200 text-brand-900" : run ? "bg-white ring-2 ring-aqua" : "bg-white/60"}`}>
                {done ? <Check className="h-3 w-3" /> : run ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-aqua" /> : null}
              </span>
              <span className={done ? "text-ink" : "text-ink/55"}>{t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VoiceVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const [sec, setSec] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setSec((s) => (s + 1) % 600), 1000);
    return () => clearInterval(id);
  }, [inView]);
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  return (
    <div ref={ref} className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/60 [animation-duration:2.2s]" />
        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lift"><Phone className="h-6 w-6 text-brand-700" /></span>
      </div>
      <div className="flex h-12 items-center gap-[3px]" aria-hidden>
        {Array.from({ length: 34 }).map((_, i) => (
          <span key={i} className="anim w-[3px] rounded-full bg-white/90" style={{ height: `${20 + ((i * 37) % 70)}%`, animation: `wave ${0.9 + ((i * 13) % 7) / 10}s ease-in-out ${(i % 9) * 0.07}s infinite alternate` }} />
        ))}
      </div>
      <span className="chip !text-xs"><span className="h-2 w-2 rounded-full bg-brand-300" />Inbound call &middot; {mm}:{ss} &middot; Booking confirmed</span>
    </div>
  );
}

function WhatsAppVisual() {
  const msgs = [
    { me: false, text: "Hi! Any slots tomorrow?" },
    { me: true, text: "Yes \u2014 10:30 or 2:00pm. Which suits you?" },
    { me: false, text: "10:30 please" },
    { me: true, text: "Booked for 10:30 \u2713 See you tomorrow!" },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setN((v) => (v >= msgs.length + 2 ? 0 : v + 1)), n === 0 ? 600 : 1300);
    return () => clearTimeout(id);
  }, [n, msgs.length, inView]);
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center p-6">
      <div className="glass flex h-[230px] w-full max-w-[290px] flex-col justify-end gap-2 overflow-hidden rounded-2xl p-3">
        <AnimatePresence initial={false}>
          {msgs.slice(0, Math.min(n, msgs.length)).map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className={`max-w-[82%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug shadow-soft ${m.me ? "self-end rounded-br-md bg-[#dcf8e8] text-ink" : "self-start rounded-bl-md bg-white text-ink"}`}>
              {m.text}
            </motion.div>
          ))}
        </AnimatePresence>
        {n > 0 && n < msgs.length && msgs[n]?.me && (
          <div className="flex gap-1 self-end rounded-2xl bg-[#dcf8e8] px-3 py-2.5">
            {[0, 1, 2].map((d) => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-700/50" style={{ animationDelay: `${d * 0.12}s` }} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function LeadsVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [count, setCount] = useState(118);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setCount((c) => (c >= 160 ? 118 : c + 1)), 260);
    return () => clearInterval(id);
  }, [inView]);
  const stages = [
    { label: "Found", w: 100 },
    { label: "Enriched", w: 74 },
    { label: "Qualified", w: 48 },
    { label: "Meetings", w: 26 },
  ];
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center p-6">
      <div className="glass w-full max-w-[300px] rounded-2xl p-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-ink/55">Qualified leads this week</p>
            <p className="font-display text-4xl leading-none text-ink tabular-nums">{count}</p>
          </div>
          <span className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] text-brand-800">+24%</span>
        </div>
        <div className="mt-4 space-y-2">
          {stages.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2 text-[11px] text-ink/60">
              <span className="w-16">{s.label}</span>
              <div className="h-2 flex-1 rounded-full bg-white/60">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-200 to-aqua" initial={{ width: 0 }} whileInView={{ width: `${s.w}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const visuals = { agents: AgentVisual, voice: VoiceVisual, whatsapp: WhatsAppVisual, leads: LeadsVisual };

export function ServiceVisual({ kind }: { kind: keyof typeof visuals }) {
  const Visual = visuals[kind];
  return <Visual />;
}
