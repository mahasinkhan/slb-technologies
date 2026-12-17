import { Bot, Check, MessageCircle, MessageSquareText, PhoneCall, type LucideIcon } from "lucide-react";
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

// Example conversation for an industry page hero. Server-rendered, CSS animations only.
// `tone` is kept for compatibility with existing data.
export function IndustryDemo({ demo, audience, bare }: { demo: IndustryDetail["demo"]; tone?: Tone; audience: string; bare?: boolean }) {
  const meta = channels[demo.channel];
  const Icon = meta.icon;
  const at = (k: number) => ({ animationDelay: `${0.6 + k * 0.55}s` });
  return (
    <div className={cn("relative", bare ? "" : "border border-line bg-[#e6f1f5] p-5 sm:p-10")}>
      {!bare && <div aria-hidden className="absolute top-0 right-0 h-24 w-24 bg-brand" />}
      <figure className="relative mx-auto max-w-[460px] bg-white p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
        <figcaption className="flex items-center justify-between gap-3 border-b border-line pb-4">
          <span className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-brand text-white"><Icon className="h-[18px] w-[18px]" strokeWidth={1.8} /></span>
            <span className="leading-tight">
              <span className="block text-[14px] font-semibold text-ink">Your AI assistant</span>
              <span className="t-label-sm mt-0.5 block text-ink-soft">{meta.sub}</span>
            </span>
          </span>
          {demo.channel === "Voice call" ? (
            <span aria-hidden className="flex h-5 items-center gap-[3px]">
              {wave.map((h, k) => <span key={k} className="block w-[3px] bg-brand [animation:wave_0.9s_ease-in-out_infinite_alternate]" style={{ height: `${h * 100}%`, animationDelay: `${k * 0.12}s` }} />)}
            </span>
          ) : (
            <span className="chip">Example</span>
          )}
        </figcaption>
        <div className="space-y-3 py-5">
          {demo.lines.map((l, k) => (
            <div key={k} className={cn("demo-pop flex", l.from === "ai" ? "justify-start" : "justify-end")} style={at(k)}>
              <p className={cn("max-w-[86%] px-4 py-3 text-[14px] leading-snug", l.from === "ai" ? "border-l-[3px] border-brand bg-surface text-ink" : "bg-brand-deep text-white")}>{l.text}</p>
            </div>
          ))}
        </div>
        <div className="demo-pop flex items-center gap-3 border border-line px-4 py-3 text-[13px] font-medium text-ink" style={at(demo.lines.length)}>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-brand"><Check className="h-3 w-3 text-white" strokeWidth={3} /></span>
          <span>{demo.outcome}</span>
        </div>
      </figure>
      <p className={cn("relative mt-4 text-center", bare ? "text-[13px] text-white/70" : "t-label-sm text-white/50")}>Example conversation for {audience}</p>
    </div>
  );
}
