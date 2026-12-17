import { Bot, CheckCircle2, MessageCircle, MessageSquareText, PhoneCall, type LucideIcon } from "lucide-react";
import { Aurora } from "./ui/aurora";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/industries";
import type { IndustryDetail } from "@/lib/industry-details";

const channels: Record<IndustryDetail["demo"]["channel"], { icon: LucideIcon; sub: string }> = {
  WhatsApp: { icon: MessageCircle, sub: "WhatsApp" },
  "Voice call": { icon: PhoneCall, sub: "Voice call, live transcript" },
  "Web chat": { icon: MessageSquareText, sub: "Website chat" },
  "AI agent": { icon: Bot, sub: "AI agent workspace" },
};

const wave = [0.45, 0.9, 0.6, 1, 0.7, 0.4];

// An example conversation for an industry page hero. Server-rendered; the messages appear with
// CSS animations only (no JavaScript), and the waveform pauses when the panel is off screen.
export function IndustryDemo({ demo, tone, audience }: { demo: IndustryDetail["demo"]; tone: Tone; audience: string }) {
  const meta = channels[demo.channel];
  const Icon = meta.icon;
  const at = (k: number) => ({ animationDelay: `${0.6 + k * 0.55}s` });
  return (
    <Aurora tone={tone} className="hairline rounded-[2rem] px-4 py-10 sm:px-10 sm:py-14">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.5),transparent_70%)]" />
      <figure className="glass relative mx-auto max-w-[440px] rounded-[1.6rem] p-4 shadow-lift sm:p-5">
        <figcaption className="flex items-center justify-between gap-3 border-b border-white/80 px-1 pb-4">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-700 shadow-soft">
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
            <span className="leading-tight">
              <span className="block text-[14px] font-medium text-ink">Your AI assistant</span>
              <span className="block text-[12px] text-ink/55">{meta.sub}</span>
            </span>
          </span>
          {demo.channel === "Voice call" ? (
            <span aria-hidden className="flex h-5 items-center gap-[3px]">
              {wave.map((h, k) => (
                <span key={k} className="anim block w-[3px] rounded-full bg-brand-500/70 [animation:wave_0.9s_ease-in-out_infinite_alternate]" style={{ height: `${h * 100}%`, animationDelay: `${k * 0.12}s` }} />
              ))}
            </span>
          ) : (
            <span className="rounded-full bg-white/85 px-2.5 py-1 text-[11px] text-brand-800">Example</span>
          )}
        </figcaption>
        <div className="space-y-2.5 px-1 py-5">
          {demo.lines.map((l, k) => (
            <div key={k} className={cn("demo-pop flex", l.from === "ai" ? "justify-start" : "justify-end")} style={at(k)}>
              <p className={cn("max-w-[86%] rounded-[1.1rem] px-4 py-2.5 text-[14px] leading-snug text-ink", l.from === "ai" ? "rounded-bl-md bg-white shadow-soft" : "rounded-br-md bg-[#dcf5e8]")}>
                {l.text}
              </p>
            </div>
          ))}
        </div>
        <div className="demo-pop flex items-center gap-2.5 rounded-2xl bg-white/90 px-4 py-3 text-[13px] text-ink shadow-soft" style={at(demo.lines.length)}>
          <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" strokeWidth={2} />
          <span>{demo.outcome}</span>
        </div>
      </figure>
      <p className="relative mt-5 text-center text-[12px] text-ink/50">Example conversation for {audience}</p>
    </Aurora>
  );
}
